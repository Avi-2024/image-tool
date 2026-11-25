'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Download, LoaderCircle, ShieldCheck, X } from 'lucide-react';
import { LIMITS, MIME } from '@/lib/converter/constants';
import { outputNames, saveBlob, size, uniqueId, validateInput } from '@/lib/converter/helpers';
import type { Format } from '@/lib/converter/types';
import { resizeImageFile } from '@/lib/tools/image-processor';
import { inspectImageMetadata, stripJpegMetadata, stripPngMetadata } from '@/lib/tools/metadata-stripper';
import { downloadFilesAsZip } from '@/lib/tools/zip-helper';
import Dropzone from '@/components/converter/Dropzone';

interface ScrubberItem {
  id: string;
  file: File;
  source?: Format;
  preview?: string;
  width?: number;
  height?: number;
  detectedSegments: string[];
  detectedBytes: number;
  hasGpsHint: boolean;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
  result?: { blob: Blob; removedBytes: number; removedSegments: string[]; lossless: boolean };
}

export default function ExifScrubberWorkspace() {
  const [items, setItems] = useState<ScrubberItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const currentRef = useRef<ScrubberItem[]>([]);
  currentRef.current = items;

  useEffect(() => {
    document.documentElement.setAttribute('data-converter-hydrated', 'true');
    return () => {
      for (const item of currentRef.current) if (item.preview) URL.revokeObjectURL(item.preview);
    };
  }, []);

  const handleAdd = async (files: File[]) => {
    if (busy || adding) return;
    setAdding(true);
    const slots = LIMITS.files - items.length;
    const added: ScrubberItem[] = [];
    for (const file of files.slice(0, slots)) {
      const entry: ScrubberItem = { id: uniqueId(), file, detectedSegments: [], detectedBytes: 0, hasGpsHint: false, status: 'pending' };
      try {
        entry.source = await validateInput(file, 'any');
        const bytes = new Uint8Array(await file.arrayBuffer());
        const info = inspectImageMetadata(bytes);
        entry.detectedSegments = info.segments;
        entry.detectedBytes = info.metadataBytes;
        entry.hasGpsHint = info.hasGpsHint;
        const url = URL.createObjectURL(file);
        const img = new window.Image();
        try {
          img.src = url;
          await img.decode();
          entry.width = img.naturalWidth;
          entry.height = img.naturalHeight;
          entry.preview = url;
        } catch {
          URL.revokeObjectURL(url);
          throw new Error('Could not decode image.');
        } finally {
          img.src = '';
        }
      } catch (err) {
        entry.status = 'failed';
        entry.error = err instanceof Error ? err.message : 'Unsupported image.';
      }
      added.push(entry);
    }
    setItems(prev => [...prev, ...added]);
    setAdding(false);
  };

  const handleScrub = async () => {
    if (busy) return;
    setBusy(true);
    const snapshot = [...items];
    for (const item of snapshot) {
      if (!item.preview || !item.source) continue;
      setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'processing', error: undefined } : x)));
      try {
        const bytes = new Uint8Array(await item.file.arrayBuffer());
        if (item.source === 'jpg') {
          const res = stripJpegMetadata(bytes);
          const blob = new Blob([res.bytes as unknown as BlobPart], { type: MIME.jpg });
          setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'completed', result: { blob, removedBytes: res.removedBytes, removedSegments: res.removedSegments, lossless: true } } : x)));
        } else if (item.source === 'png') {
          const res = stripPngMetadata(bytes);
          const blob = new Blob([res.bytes as unknown as BlobPart], { type: MIME.png });
          setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'completed', result: { blob, removedBytes: res.removedBytes, removedSegments: res.removedSegments, lossless: true } } : x)));
        } else {
          const clean = await resizeImageFile(item.file, item.width!, item.height!, 'webp', 0.95);
          setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'completed', result: { blob: clean.blob, removedBytes: Math.max(0, item.file.size - clean.blob.size), removedSegments: ['WebP Re-encoded'], lossless: false } } : x)));
        }
      } catch (err) {
        setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'failed', error: err instanceof Error ? err.message : 'Metadata strip failed.' } : x)));
      }
    }
    setBusy(false);
  };

  const removeOne = (id: string) => {
    if (busy) return;
    setItems(prev => {
      const f = prev.find(x => x.id === id);
      if (f?.preview) URL.revokeObjectURL(f.preview);
      return prev.filter(x => x.id !== id);
    });
  };

  const clearAll = () => {
    if (busy) return;
    for (const item of items) if (item.preview) URL.revokeObjectURL(item.preview);
    setItems([]);
  };

  const getOutName = (item: ScrubberItem) => outputNames([item.file.name], item.source || 'jpg')[0];
  const doneItems = items.filter(i => Boolean(i.result));
  const readyToRun = items.some(i => i.preview && i.status !== 'completed');

  const downloadAll = async () => {
    if (doneItems.length === 1) saveBlob(doneItems[0].result!.blob, getOutName(doneItems[0]));
    else if (doneItems.length > 1) {
      await downloadFilesAsZip(doneItems.map(item => ({ name: getOutName(item), blob: item.result!.blob })), 'clean-no-exif-images.zip');
    }
  };

  return (
    <section id="converter" className={`converter ${items.length ? 'has-files' : ''}`} aria-label="EXIF metadata scrubber">
      <div className="workspace-heading">
        <span className="workspace-title">EXIF &amp; GPS privacy scrubber <span className="workspace-format">LOSSLESS JPG / PNG</span></span>
        <span className="local-label"><ShieldCheck size={15} />On your device</span>
      </div>

      {items.length === 0 && <div style={{ marginTop: '20px' }}><Dropzone from="any" compact={false} disabled={busy || adding} onAdd={handleAdd} /></div>}

      {items.length > 0 && (
        <div className="queue-section">
          <div className="queue-heading">
            <span>{items.length} image{items.length === 1 ? '' : 's'}</span>
            <div className="queue-tools">
              <Dropzone from="any" compact disabled={busy || adding} onAdd={handleAdd} />
              <button type="button" className="text-button" disabled={busy} onClick={clearAll}>Clear all</button>
            </div>
          </div>
          <ul className="file-list">
            {items.map(item => (
              <li key={item.id} className={`file-row status-${item.status}`}>
                <div className="file-preview">
                  {item.preview ? <Image src={item.preview} alt="" width={52} height={52} unoptimized /> : <span aria-hidden="true">!</span>}
                </div>
                <div className="file-info">
                  <span className="filename">{item.file.name}</span>
                  <span className="file-meta">
                    {size(item.file.size)} · {item.detectedSegments.length > 0 ? `Found: ${item.detectedSegments.join(', ')}${item.hasGpsHint ? ' (GPS tags present)' : ''}` : 'No EXIF/text metadata detected'}
                  </span>
                  {item.error && <span className="file-error">{item.error}</span>}
                </div>
                <div className="file-result">
                  {item.result ? (
                    <>
                      <span className="result-size">{size(item.result.blob.size)}</span>
                      <span className="size-difference">{item.result.removedBytes > 0 ? `Removed ${size(item.result.removedBytes)}` : 'Already clean'}</span>
                    </>
                  ) : (
                    <span className="target-label">{item.detectedBytes > 0 ? `${size(item.detectedBytes)} metadata` : 'Inspect ready'}</span>
                  )}
                </div>
                <span className={`file-status ${item.status}`}>
                  {item.status === 'completed' ? <><Check size={14} />Scrubbed</> : item.status === 'processing' ? <><LoaderCircle size={14} className="spin" />Cleaning</> : item.status === 'failed' ? 'Failed' : 'Queued'}
                </span>
                <div className="file-actions">
                  {item.result && (
                    <button type="button" className="icon-button download-button" aria-label={`Download ${getOutName(item)}`} onClick={() => saveBlob(item.result!.blob, getOutName(item))}>
                      <Download size={17} /><span className="row-action-label">Download</span>
                    </button>
                  )}
                  <button type="button" className="icon-button remove-button" aria-label={`Remove ${item.file.name}`} disabled={busy} onClick={() => removeOne(item.id)}>
                    <X size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="workspace-footer">
        <div className="workspace-feedback" role="status" aria-live="polite">
          {adding ? <><LoaderCircle size={15} className="spin" />Inspecting headers…</> : <><ShieldCheck size={15} />Lossless binary stripping for JPG and PNG — pixels stay untouched.</>}
        </div>
        {items.length > 0 && (
          <div className="batch-actions">
            {readyToRun ? (
              <button type="button" className="button primary" disabled={busy || adding} onClick={handleScrub}>
                Scrub metadata <ArrowRight size={17} />
              </button>
            ) : doneItems.length > 0 ? (
              <button type="button" className="button primary" disabled={busy} onClick={downloadAll}>
                <Download size={17} /> {doneItems.length === 1 ? 'Download clean image' : 'Download all · ZIP'}
              </button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
