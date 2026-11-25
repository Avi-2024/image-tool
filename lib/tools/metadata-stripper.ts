export interface MetadataInspection {
  format: 'jpg' | 'png' | 'other';
  segments: string[];
  metadataBytes: number;
  hasExif: boolean;
  hasGpsHint: boolean;
}

export interface StripResult {
  bytes: Uint8Array;
  removedSegments: string[];
  removedBytes: number;
  lossless: boolean;
}

function ascii(bytes: Uint8Array, start: number, len: number): string {
  let s = '';
  const end = Math.min(bytes.length, start + len);
  for (let i = start; i < end; i++) {
    s += String.fromCharCode(bytes[i]);
  }
  return s;
}

export function isJpeg(bytes: Uint8Array): boolean {
  return bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
}

export function isPng(bytes: Uint8Array): boolean {
  return bytes.length >= 16 && [137, 80, 78, 71, 13, 10, 26, 10].every((v, i) => bytes[i] === v);
}

/**
 * Inspects JPEG APP/COM markers or PNG ancillary text/EXIF chunks without uploading data.
 */
export function inspectImageMetadata(bytes: Uint8Array): MetadataInspection {
  if (isJpeg(bytes)) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const segments = new Set<string>();
    let metadataBytes = 0;
    let hasExif = false;
    let hasGpsHint = false;
    let at = 2;

    while (at + 1 < bytes.length) {
      if (bytes[at] !== 0xff) break;
      while (at < bytes.length && bytes[at] === 0xff) at++;
      if (at >= bytes.length) break;
      const marker = bytes[at++];
      if (marker === 0xda || marker === 0xd9) break; // SOS or EOI
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) continue;
      if (at + 2 > bytes.length) break;
      const segLen = view.getUint16(at);
      if (segLen < 2 || at + segLen > bytes.length) break;

      if (marker === 0xfe) {
        segments.add('COM (Comment)');
        metadataBytes += 2 + segLen;
      } else if (marker >= 0xe1 && marker <= 0xef) {
        const headerText = ascii(bytes, at + 2, Math.min(32, segLen - 2));
        if (marker === 0xe1 && headerText.startsWith('Exif')) {
          segments.add('EXIF (APP1)');
          hasExif = true;
          const fullText = ascii(bytes, at + 2, segLen - 2);
          if (fullText.includes('GPS') || fullText.includes('\x88\x25')) {
            hasGpsHint = true;
          }
        } else if (marker === 0xe1 && headerText.includes('adobe.com/xap')) {
          segments.add('XMP (APP1)');
          hasExif = true;
        } else if (marker === 0xed) {
          segments.add('IPTC / Photoshop (APP13)');
          hasExif = true;
        } else if (marker === 0xe2) {
          segments.add('Color Profile / ICC (APP2)');
        } else {
          segments.add(`APP${marker - 0xe0}`);
        }
        if (marker !== 0xe2) {
          metadataBytes += 2 + segLen;
        }
      }
      at += segLen;
    }

    return { format: 'jpg', segments: [...segments], metadataBytes, hasExif, hasGpsHint };
  }

  if (isPng(bytes)) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const segments = new Set<string>();
    let metadataBytes = 0;
    let hasExif = false;
    let at = 8;

    while (at + 12 <= bytes.length) {
      const length = view.getUint32(at);
      const type = ascii(bytes, at + 4, 4);
      if (length > bytes.length - at - 12) break;
      if (['eXIf', 'tEXt', 'zTXt', 'iTXt', 'tIME'].includes(type)) {
        segments.add(`PNG ${type}`);
        metadataBytes += 12 + length;
        if (type === 'eXIf') hasExif = true;
      }
      if (type === 'IEND') break;
      at += 12 + length;
    }

    return { format: 'png', segments: [...segments], metadataBytes, hasExif, hasGpsHint: false };
  }

  return { format: 'other', segments: [], metadataBytes: 0, hasExif: false, hasGpsHint: false };
}

/**
 * Losslessly strips EXIF (APP1), XMP, IPTC (APP13), other privacy APPn markers,
 * and COM comments from JPEG bytes while preserving APP0 (JFIF), APP2 (ICC color),
 * and compressed scan entropy intact.
 */
export function stripJpegMetadata(bytes: Uint8Array): StripResult {
  if (!isJpeg(bytes)) {
    throw new Error('Not a valid JPEG bitstream.');
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const kept: Uint8Array[] = [bytes.slice(0, 2)]; // SOI 0xFFD8
  const removedSegments = new Set<string>();
  let removedBytes = 0;
  let at = 2;

  while (at < bytes.length) {
    if (bytes[at] !== 0xff) {
      kept.push(bytes.slice(at));
      break;
    }
    const markerStart = at;
    while (at < bytes.length && bytes[at] === 0xff) at++;
    if (at >= bytes.length) break;
    const marker = bytes[at++];

    // Start of Scan (0xDA) or End of Image (0xD9): copy remainder of scan stream untouched
    if (marker === 0xda) {
      kept.push(bytes.slice(markerStart));
      break;
    }
    if (marker === 0xd9) {
      kept.push(bytes.slice(markerStart, at));
      break;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      kept.push(bytes.slice(markerStart, at));
      continue;
    }
    if (at + 2 > bytes.length) {
      kept.push(bytes.slice(markerStart));
      break;
    }

    const segLen = view.getUint16(at);
    const totalLen = (at - markerStart) + segLen;
    if (segLen < 2 || at + segLen > bytes.length) {
      kept.push(bytes.slice(markerStart));
      break;
    }

    // Strip COM (0xFE) and APP1..APP15 except APP2 ICC color profile (0xE2)
    const isPrivacyMarker = marker === 0xfe || (marker >= 0xe1 && marker <= 0xef && marker !== 0xe2);
    if (isPrivacyMarker) {
      const tag = marker === 0xfe ? 'COM' : marker === 0xe1 ? 'EXIF/XMP (APP1)' : marker === 0xed ? 'IPTC (APP13)' : `APP${marker - 0xe0}`;
      removedSegments.add(tag);
      removedBytes += totalLen;
    } else {
      kept.push(bytes.slice(markerStart, markerStart + totalLen));
    }

    at += segLen;
  }

  const outLen = kept.reduce((acc, part) => acc + part.length, 0);
  const out = new Uint8Array(outLen);
  let offset = 0;
  for (const part of kept) {
    out.set(part, offset);
    offset += part.length;
  }

  return { bytes: out, removedSegments: [...removedSegments], removedBytes, lossless: true };
}

/**
 * Losslessly removes eXIf, tEXt, zTXt, iTXt, and tIME metadata chunks from PNG bytes.
 */
export function stripPngMetadata(bytes: Uint8Array): StripResult {
  if (!isPng(bytes)) {
    throw new Error('Not a valid PNG bitstream.');
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const kept: Uint8Array[] = [bytes.slice(0, 8)]; // PNG signature
  const removedSegments = new Set<string>();
  let removedBytes = 0;
  let at = 8;

  while (at + 12 <= bytes.length) {
    const length = view.getUint32(at);
    const type = ascii(bytes, at + 4, 4);
    const chunkEnd = at + 12 + length;
    if (chunkEnd > bytes.length) {
      kept.push(bytes.slice(at));
      break;
    }

    if (['eXIf', 'tEXt', 'zTXt', 'iTXt', 'tIME'].includes(type)) {
      removedSegments.add(`PNG ${type}`);
      removedBytes += 12 + length;
    } else {
      kept.push(bytes.slice(at, chunkEnd));
    }

    at = chunkEnd;
    if (type === 'IEND') break;
  }

  const outLen = kept.reduce((acc, part) => acc + part.length, 0);
  const out = new Uint8Array(outLen);
  let offset = 0;
  for (const part of kept) {
    out.set(part, offset);
    offset += part.length;
  }

  return { bytes: out, removedSegments: [...removedSegments], removedBytes, lossless: true };
}
