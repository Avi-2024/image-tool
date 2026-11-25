import { LIMITS, MIME } from '@/lib/converter/constants';
import { validateDimensions, verifyOutput } from '@/lib/converter/helpers';
import type { Format } from '@/lib/converter/types';

export interface DimensionInput {
  srcWidth: number;
  srcHeight: number;
  mode: 'pixels' | 'percent';
  width?: number;
  height?: number;
  percent?: number;
  lockAspect: boolean;
}

export function calculateTargetDimensions(input: DimensionInput): { width: number; height: number } {
  const { srcWidth, srcHeight, mode, lockAspect } = input;
  if (srcWidth < 1 || srcHeight < 1) {
    throw new Error('Source image dimensions are invalid.');
  }

  let outW: number;
  let outH: number;

  if (mode === 'percent') {
    const pct = Math.max(1, Math.min(400, Number(input.percent || 100)));
    outW = Math.max(1, Math.round((srcWidth * pct) / 100));
    outH = Math.max(1, Math.round((srcHeight * pct) / 100));
  } else {
    const reqW = input.width && input.width > 0 ? Math.round(input.width) : undefined;
    const reqH = input.height && input.height > 0 ? Math.round(input.height) : undefined;

    if (!reqW && !reqH) {
      outW = srcWidth;
      outH = srcHeight;
    } else if (lockAspect) {
      if (reqW && !reqH) {
        outW = reqW;
        outH = Math.max(1, Math.round((reqW / srcWidth) * srcHeight));
      } else if (!reqW && reqH) {
        outH = reqH;
        outW = Math.max(1, Math.round((reqH / srcHeight) * srcWidth));
      } else {
        const scale = Math.min(reqW! / srcWidth, reqH! / srcHeight);
        outW = Math.max(1, Math.round(srcWidth * scale));
        outH = Math.max(1, Math.round(srcHeight * scale));
      }
    } else {
      outW = reqW || srcWidth;
      outH = reqH || srcHeight;
    }
  }

  validateDimensions(outW, outH);
  return { width: outW, height: outH };
}

export function parseSvgDimensions(svgText: string): { width: number; height: number } {
  const viewBoxMatch = svgText.match(/viewBox\s*=\s*["']\s*[-+]?[\d.]+\s+[-+]?[\d.]+\s+([\d.]+)\s+([\d.]+)\s*["']/i);
  const wMatch = svgText.match(/<svg[^>]*\bwidth\s*=\s*["']\s*([\d.]+)(?:px)?\s*["']/i);
  const hMatch = svgText.match(/<svg[^>]*\bheight\s*=\s*["']\s*([\d.]+)(?:px)?\s*["']/i);

  let width = wMatch ? Math.round(parseFloat(wMatch[1])) : 0;
  let height = hMatch ? Math.round(parseFloat(hMatch[1])) : 0;

  if ((!width || !height) && viewBoxMatch) {
    const vw = Math.round(parseFloat(viewBoxMatch[1]));
    const vh = Math.round(parseFloat(viewBoxMatch[2]));
    if (vw > 0 && vh > 0) {
      if (!width && !height) {
        width = vw;
        height = vh;
      } else if (!width) {
        width = Math.max(1, Math.round((height / vh) * vw));
      } else {
        height = Math.max(1, Math.round((width / vw) * vh));
      }
    }
  }

  if (!width || !height) {
    width = 1024;
    height = 1024;
  }

  // Clamp defaults if malformed SVG declares tiny <svg> without valid size
  return {
    width: Math.max(16, Math.min(LIMITS.dimension, width)),
    height: Math.max(16, Math.min(LIMITS.dimension, height)),
  };
}

export function sanitizeSvgText(svgText: string): string {
  if (!/<svg[\s>]/i.test(svgText)) {
    throw new Error('This file does not contain a valid <svg> element.');
  }
  return svgText
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
}

async function renderToCanvasBlob(
  file: Blob,
  targetW: number,
  targetH: number,
  format: Format,
  quality: number,
  background = '#ffffff'
): Promise<Blob> {
  validateDimensions(targetW, targetH);
  const url = URL.createObjectURL(file);
  const image = new Image();
  const canvas = document.createElement('canvas');
  try {
    image.src = url;
    await image.decode();
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable in this browser.');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (format === 'jpg') {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, targetW, targetH);
    }
    ctx.drawImage(image, 0, 0, targetW, targetH);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(b => (b ? resolve(b) : reject(new Error('Failed to encode image.'))), MIME[format], quality);
    });
    await verifyOutput(blob, format);
    return blob;
  } finally {
    URL.revokeObjectURL(url);
    image.src = '';
    canvas.width = 1;
    canvas.height = 1;
  }
}

export async function resizeImageFile(
  file: Blob,
  targetW: number,
  targetH: number,
  format: Format,
  quality = 0.92,
  background = '#ffffff'
): Promise<{ blob: Blob; width: number; height: number }> {
  const blob = await renderToCanvasBlob(file, targetW, targetH, format, quality, background);
  return { blob, width: targetW, height: targetH };
}

export async function compressImageFile(
  file: File,
  srcWidth: number,
  srcHeight: number,
  options: {
    mode: 'quality' | 'targetKb';
    format: 'jpg' | 'webp';
    quality: number;
    targetKb?: number;
    background?: string;
  }
): Promise<{ blob: Blob; width: number; height: number; hitTarget: boolean; qualityUsed: number }> {
  const bg = options.background || '#ffffff';

  if (options.mode === 'quality' || !options.targetKb) {
    const blob = await renderToCanvasBlob(file, srcWidth, srcHeight, options.format, options.quality, bg);
    return { blob, width: srcWidth, height: srcHeight, hitTarget: true, qualityUsed: options.quality };
  }

  const targetBytes = Math.max(2048, options.targetKb * 1024);
  const scales = [1, 0.85, 0.72, 0.58, 0.45, 0.35, 0.25];
  let bestUnder: { blob: Blob; width: number; height: number; qualityUsed: number } | null = null;
  let smallestOverall: { blob: Blob; width: number; height: number; qualityUsed: number } | null = null;

  for (const scale of scales) {
    const w = Math.max(16, Math.round(srcWidth * scale));
    const h = Math.max(16, Math.round(srcHeight * scale));
    let low = 0.15;
    let high = 0.94;
    let bestAtScale: { blob: Blob; width: number; height: number; qualityUsed: number } | null = null;

    // Quick check at minimum quality for this scale: if already too big, skip binary search and scale down
    const minBlob = await renderToCanvasBlob(file, w, h, options.format, low, bg);
    if (!smallestOverall || minBlob.size < smallestOverall.blob.size) {
      smallestOverall = { blob: minBlob, width: w, height: h, qualityUsed: low };
    }
    if (minBlob.size > targetBytes) {
      continue;
    }

    bestAtScale = { blob: minBlob, width: w, height: h, qualityUsed: low };
    for (let step = 0; step < 6; step++) {
      const mid = (low + high) / 2;
      const probe = await renderToCanvasBlob(file, w, h, options.format, mid, bg);
      if (probe.size <= targetBytes) {
        bestAtScale = { blob: probe, width: w, height: h, qualityUsed: mid };
        low = mid;
      } else {
        high = mid;
      }
    }

    bestUnder = bestAtScale;
    break;
  }

  if (bestUnder) {
    return { ...bestUnder, hitTarget: true };
  }
  return { ...smallestOverall!, hitTarget: false };
}
