import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { extraTools, getExtraToolBySlug } from '@/config/extra-tools';
import { calculateTargetDimensions, parseSvgDimensions, sanitizeSvgText } from '@/lib/tools/image-processor';
import { inspectImageMetadata, isJpeg, isPng, stripJpegMetadata, stripPngMetadata } from '@/lib/tools/metadata-stripper';

function buildJpegWithExif(baseJpg: Uint8Array): Uint8Array {
  // Construct fake APP1 Exif payload ("Exif\0\0...GPS...") right after SOI (FF D8)
  const exifText = new TextEncoder().encode('Exif\0\0FAKE_CAMERA_GPS_TAGS');
  const segLen = 2 + exifText.length;
  const app1 = new Uint8Array(2 + segLen);
  app1[0] = 0xff;
  app1[1] = 0xe1;
  app1[2] = (segLen >> 8) & 0xff;
  app1[3] = segLen & 0xff;
  app1.set(exifText, 4);

  const out = new Uint8Array(2 + app1.length + (baseJpg.length - 2));
  out.set(baseJpg.slice(0, 2), 0);
  out.set(app1, 2);
  out.set(baseJpg.slice(2), 2 + app1.length);
  return out;
}

function buildPngWithTextChunk(basePng: Uint8Array): Uint8Array {
  // Insert synthetic tEXt chunk right before trailing 12-byte IEND chunk
  const payload = new TextEncoder().encode('Software\0SecretCameraApp');
  const chunk = new Uint8Array(12 + payload.length);
  const view = new DataView(chunk.buffer);
  view.setUint32(0, payload.length);
  chunk.set([116, 69, 88, 116], 4); // "tEXt"
  chunk.set(payload, 8);
  // CRC zero placeholder (sufficient for chunk framing tests)
  const split = basePng.length - 12;
  const out = new Uint8Array(basePng.length + chunk.length);
  out.set(basePng.slice(0, split), 0);
  out.set(chunk, split);
  out.set(basePng.slice(split), split + chunk.length);
  return out;
}

describe('lossless metadata inspection & stripping', () => {
  it('inspects and losslessly strips APP1 EXIF/GPS markers from JPEG bytes', () => {
    const cleanPhoto = new Uint8Array(readFileSync('tests/fixtures/photo.jpg'));
    const dirtyPhoto = buildJpegWithExif(cleanPhoto);

    const inspected = inspectImageMetadata(dirtyPhoto);
    expect(inspected.format).toBe('jpg');
    expect(inspected.hasExif).toBe(true);
    expect(inspected.hasGpsHint).toBe(true);
    expect(inspected.segments).toContain('EXIF (APP1)');

    const stripped = stripJpegMetadata(dirtyPhoto);
    expect(stripped.lossless).toBe(true);
    expect(stripped.removedSegments).toContain('EXIF/XMP (APP1)');
    expect(isJpeg(stripped.bytes)).toBe(true);
    expect(inspectImageMetadata(stripped.bytes).hasExif).toBe(false);
  });

  it('strips PNG text/metadata chunks losslessly without dropping image header', () => {
    const basePng = new Uint8Array(readFileSync('tests/fixtures/alpha.png'));
    const dirtyPng = buildPngWithTextChunk(basePng);

    expect(inspectImageMetadata(dirtyPng).segments).toContain('PNG tEXt');
    const stripped = stripPngMetadata(dirtyPng);
    expect(isPng(stripped.bytes)).toBe(true);
    expect(stripped.removedSegments).toContain('PNG tEXt');
    expect(inspectImageMetadata(stripped.bytes).segments).not.toContain('PNG tEXt');
  });
});

describe('resize & svg calculation helpers', () => {
  it('calculates proportional width/height preserving aspect ratio', () => {
    expect(calculateTargetDimensions({
      srcWidth: 1600,
      srcHeight: 900,
      mode: 'pixels',
      width: 800,
      height: 0,
      lockAspect: true,
    })).toEqual({ width: 800, height: 450 });

    expect(calculateTargetDimensions({
      srcWidth: 1000,
      srcHeight: 500,
      mode: 'percent',
      percent: 50,
      lockAspect: true,
    })).toEqual({ width: 500, height: 250 });
  });

  it('parses SVG viewBox dimensions and strips active script tags defensively', () => {
    const rawSvg = '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script><rect width="10" height="10" onclick="x()"/></svg>';
    const clean = sanitizeSvgText(rawSvg);
    expect(clean).not.toMatch(/<script|onclick/i);
    expect(parseSvgDimensions(clean)).toEqual({ width: 640, height: 360 });
  });
});

describe('extra SEO tool routes integrity', () => {
  it('defines four unique live extra tools with valid FAQs and steps', () => {
    expect(extraTools).toHaveLength(4);
    expect(new Set(extraTools.map(t => t.slug)).size).toBe(4);
    expect(new Set(extraTools.map(t => t.title)).size).toBe(4);
    expect(new Set(extraTools.map(t => t.metaDescription)).size).toBe(4);
    for (const tool of extraTools) {
      expect(getExtraToolBySlug(tool.slug)).toBeDefined();
      expect(tool.howToSteps.length).toBeGreaterThanOrEqual(4);
      expect(tool.faqs.length).toBeGreaterThanOrEqual(3);
    }
  });
});
