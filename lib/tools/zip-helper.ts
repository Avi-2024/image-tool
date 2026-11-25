import { zipSync } from 'fflate';
import { saveBlob } from '@/lib/converter/helpers';

export async function downloadFilesAsZip(items: { name: string; blob: Blob }[], zipFilename: string) {
  const entries: Record<string, Uint8Array> = {};
  const used = new Set<string>();

  for (const item of items) {
    let candidate = item.name;
    let counter = 1;
    const dot = candidate.lastIndexOf('.');
    const stem = dot > 0 ? candidate.slice(0, dot) : candidate;
    const ext = dot > 0 ? candidate.slice(dot) : '';
    while (used.has(candidate.toLowerCase())) {
      candidate = `${stem}-${counter++}${ext}`;
    }
    used.add(candidate.toLowerCase());
    entries[candidate] = new Uint8Array(await item.blob.arrayBuffer());
  }

  const zipped = zipSync(entries, { level: 0 });
  saveBlob(new Blob([zipped as unknown as BlobPart], { type: 'application/zip' }), zipFilename);
}
