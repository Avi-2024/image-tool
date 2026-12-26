'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Download, LoaderCircle, ShieldCheck, X } from 'lucide-react';
import { LIMITS } from '@/lib/converter/constants';
import { difference, outputNames, saveBlob, size, uniqueId, validateDimensions, validateInput } from '@/lib/converter/helpers';
import type { Format } from '@/lib/converter/types';
import { fitAndCompressImageFile } from '@/lib/tools/image-processor';
import { downloadFilesAsZip } from '@/lib/tools/zip-helper';
import Dropzone from '@/components/converter/Dropzone';

export type FittedToolMode = 'passport' | 'signature' | 'crop';

interface FittedPreset {
  id: string;
  label: string;
  width: number;
  height: number;
  targetKb?: number;
}

const PRESETS: Record<FittedToolMode, FittedPreset[]> = {
  passport: [
    { id: 'in-passport', label: 'India 3.5×4.5cm (413×531px, ≤50KB)', width: 413, height: 531, targetKb: 50 },
    { id: 'ssc-photo', label: 'SSC / IBPS (200×230px, ≤20KB)', width: 200, height: 230, targetKb: 20 },
    { id: 'pan-photo', label: 'PAN NSDL (413×295px, ≤50KB)', width: 413, height: 295, targetKb: 50 },
    { id: 'us-visa', label: 'US / Visa 2×2in (600×600px, ≤240KB)', width: 600, height: 600, targetKb: 240 },
    { id: 'custom', label: 'Custom pixels & KB', width: 413, height: 531, targetKb: 50 },
  ],
  signature: [
    { id: 'ssc-sign', label: 'SSC / IBPS (140×60px, ≤20KB)', width: 140, height: 60, targetKb: 20 },
    { id: 'min-300x100', label: '300×100px Signature (≤50KB)', width: 300, height: 100, targetKb: 50 },
    { id: 'gate-sign', label: 'GATE / NEET (280×80px, ≤50KB)', width: 280, height: 80, targetKb: 50 },
    { id: 'pan-sign', label: 'PAN NSDL (531×236px, ≤50KB)', width: 531, height: 236, targetKb: 50 },
    { id: 'upsc-sign', label: 'UPSC HD (350×350px, ≤100KB)', width: 350, height: 350, targetKb: 100 },
    { id: 'custom', label: 'Custom pixels & KB', width: 140, height: 60, targetKb: 20 },
  ],
  crop: [
    { id: 'square', label: '1:1 Square (1080×1080)', width: 1080, height: 1080 },
    { id: 'portrait', label: '4:5 Portrait (1080×1350)', width: 1080, height: 1350 },
    { id: 'wide', label: '16:9 Widescreen (1920×1080)', width: 1920, height: 1080 },
    { id: 'vertical', label: '9:16 Reels (1080×1920)', width: 1080, height: 1920 },
    { id: 'classic', label: '4:3 Classic (1600×1200)', width: 1600, height: 1200 },
    { id: 'custom', label: 'Custom size', width: 1080, height: 1080 },
  ],
};

interface FittedItem {
  id: string;
  file: File;
  preview?: string;
  width?: number;
  height?: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
  result?: { blob: Blob; width: number; height: number; hitTarget: boolean };
}

export default function FittedToolWorkspace({
  mode,
  initialPresetId,
}: {
  mode: FittedToolMode;
  initialPresetId?: string;
}) {
  const railway = mode === 'signature' && initialPresetId === 'rrb-ug-07';
  const modePresets: FittedPreset[] = railway ? [
    {id:'rrb-ug-07',label:'RRB NTPC UG 07/2025 · 30–49 KB',width:1050,height:600,targetKb:49}
  ] : PRESETS[mode];
  const initialPreset = modePresets.find(p => p.id === initialPresetId) || modePresets[0];
  const [items, setItems] = useState<FittedItem[]>([]);
  const [presetId, setPresetId] = useState<string>(initialPreset.id);
  const [targetWidth, setTargetWidth] = useState<number>(initialPreset.width);
  const [targetHeight, setTargetHeight] = useState<number>(initialPreset.height);
  const [targetKb, setTargetKb] = useState<number>(initialPreset.targetKb || 0);
  const [format, setFormat] = useState<Format>(mode === 'crop' ? 'webp' : 'jpg');
  const [cleanInk, setCleanInk] = useState<boolean>(mode === 'signature');
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');
  const currentRef = useRef<FittedItem[]>([]);
  currentRef.current = items;

  useEffect(() => {
    document.documentElement.setAttribute('data-converter-hydrated', 'true');
    return () => {
      for (const item of currentRef.current) {
        if (item.preview) URL.revokeObjectURL(item.preview);
      }
    };
  }, []);

  const invalidateResults = (nextItems?: FittedItem[]) => {
    setItems(prev =>
      (nextItems || prev).map(item => ({
        ...item,
        result: undefined,
        status: item.preview ? 'pending' : 'failed',
      }))
    );
  };

  const applyPreset = (p: FittedPreset) => {
    setPresetId(p.id);
    if (p.id !== 'custom') {
      setTargetWidth(p.width);
      setTargetHeight(p.height);
      if (typeof p.targetKb === 'number') setTargetKb(p.targetKb);
    }
    invalidateResults();
  };

  const handleAdd = async (files: File[]) => {
    if (busy || adding) return;
    setAdding(true);
    setMessage('');
    const slots = LIMITS.files - items.length;
    if (files.length > slots) {
      setMessage(`You can select up to ${LIMITS.files} images. ${files.length - slots} extra files were skipped.`);
    }
    const added: FittedItem[] = [];
    for (const file of files.slice(0, slots)) {
      const entry: FittedItem = { id: uniqueId(), file, status: 'pending' };
      try {
        await validateInput(file, 'any');
        const url = URL.createObjectURL(file);
        const img = new window.Image();
        try {
          img.src = url;
          await img.decode();
          validateDimensions(img.naturalWidth, img.naturalHeight);
          entry.width = img.naturalWidth;
          entry.height = img.naturalHeight;
          entry.preview = url;
        } catch {
          URL.revokeObjectURL(url);
          throw new Error('Could not decode this image.');
        } finally {
          img.src = '';
        }
      } catch (err) {
        entry.status = 'failed';
        entry.error = err instanceof Error ? err.message : 'Unsupported image file.';
      }
      added.push(entry);
    }
    setItems(prev => [...prev, ...added]);
    setAdding(false);
  };

  const handleProcess = async () => {
    if (busy) return;
    setBusy(true);
    setMessage('');
    const fitMode = mode === 'signature' ? 'contain' : 'cover';
    const w = Math.max(16, Math.min(LIMITS.dimension, Math.round(targetWidth || 400)));
    const h = Math.max(16, Math.min(LIMITS.dimension, Math.round(targetHeight || 400)));

    for (const item of items) {
      if (!item.preview || !item.width || !item.height) continue;
      setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'processing', error: undefined } : x)));
      try {
        const res = await fitAndCompressImageFile(item.file, item.width, item.height, {
          targetWidth: w,
          targetHeight: h,
          format,
          fitMode,
          targetKb: mode === 'crop' || format === 'png' || !targetKb ? undefined : targetKb,
          cleanInk: mode === 'signature' && cleanInk,
        });
        if (railway) {
          if (res.width < 140 || res.height < 60 || res.blob.type !== 'image/jpeg')
            throw new Error('Use JPG with at least 140 × 60 pixels.');
          if (res.blob.size < 30*1024)
            throw new Error('Below 30 KB. Try a higher-resolution scan, increase canvas dimensions or turn off paper cleanup.');
          if (res.blob.size > 49*1024)
            throw new Error('Above 49 KB. Reduce the canvas dimensions and try again.');
        }
        setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'completed', result: res } : x)));
      } catch (err) {
        setItems(prev =>
          prev.map(x =>
            x.id === item.id
              ? { ...x, status: 'failed', error: err instanceof Error ? err.message : 'Processing failed.' }
              : x
          )
        );
      }
    }
    setBusy(false);
  };

  const removeOne = (id: string) => {
    if (busy) return;
    setItems(prev => {
      const found = prev.find(x => x.id === id);
      if (found?.preview) URL.revokeObjectURL(found.preview);
      return prev.filter(x => x.id !== id);
    });
  };

  const clearAll = () => {
    if (busy) return;
    for (const item of items) if (item.preview) URL.revokeObjectURL(item.preview);
    setItems([]);
    setMessage('');
  };

  const names = outputNames(items.map(i => i.file.name), format);
  const doneItems = items.map((item, idx) => ({ item, name: names[idx] })).filter(({ item }) => Boolean(item.result));
  const readyToRun = items.some(i => i.preview && i.status !== 'completed');

  const downloadAll = async () => {
    if (doneItems.length === 1) {
      saveBlob(doneItems[0].item.result!.blob, doneItems[0].name);
      return;
    }
    if (doneItems.length > 1) {
      await downloadFilesAsZip(doneItems.map(({ item, name }) => ({ name, blob: item.result!.blob })), `${mode}-images.zip`);
    }
  };

  const titleLabel =
    mode === 'passport' ? 'Passport Photo Resizer' : mode === 'signature' ? 'Signature Resizer' : 'Aspect Ratio Cropper';
  const badgeLabel = mode === 'passport' ? 'EXACT PX + KB' : mode === 'signature' ? 'CONTAIN FIT + CLEAN' : 'CENTER CROP';
  const actionLabel =
    mode === 'passport' ? 'Create passport photo' : mode === 'signature' ? 'Resize signature' : 'Crop images';

  return (
    <section id="converter" className={`converter ${items.length ? 'has-files' : ''}`} aria-label={titleLabel}>
      <div className="workspace-heading">
        <span className="workspace-title">
          {titleLabel} <span className="workspace-format">{badgeLabel}</span>
        </span>
        <span className="local-label"><ShieldCheck size={15} />On your device</span>
      </div>

      <div className="settings">
        <div className="format-controls">
          <fieldset className="field-label output-field is-selected" disabled={busy}>
            <legend>Output format</legend>
            <div className="format-options">
              {(railway ? (['jpg'] as const) : mode === 'crop' ? (['webp', 'jpg', 'png'] as const) : (['jpg', 'webp'] as const)).map(fmt => (
                <button
                  key={fmt}
                  type="button"
                  aria-pressed={format === fmt}
                  onClick={() => {
                    setFormat(fmt);
                    invalidateResults();
                  }}
                >
                  {fmt.toUpperCase()}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="settings-extra">
          <div className="quality-control">
            <span className="control-heading">
              Presets <output>{targetWidth}×{targetHeight}{mode !== 'crop' && targetKb ? ` · ≤${targetKb} KB` : ''}</output>
            </span>
            <div className="quality-presets" role="group" aria-label="Portal presets">
              {modePresets.map(p => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={presetId === p.id}
                  disabled={busy}
                  onClick={() => applyPreset(p)}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
              <label style={{ flex: '1 1 90px', fontSize: '0.82rem' }}>
                Width (px)
                <input
                  type="number"
                  min={16}
                  max={16384}
                  value={targetWidth}
                  disabled={busy}
                  onChange={e => {
                    setPresetId('custom');
                    setTargetWidth(Math.max(16, Math.min(16384, Number(e.target.value) || 16)));
                    invalidateResults();
                  }}
                  style={{ width: '100%', height: '36px', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface)', color: 'var(--text)', padding: '0 8px' }}
                />
              </label>
              <label style={{ flex: '1 1 90px', fontSize: '0.82rem' }}>
                Height (px)
                <input
                  type="number"
                  min={16}
                  max={16384}
                  value={targetHeight}
                  disabled={busy}
                  onChange={e => {
                    setPresetId('custom');
                    setTargetHeight(Math.max(16, Math.min(16384, Number(e.target.value) || 16)));
                    invalidateResults();
                  }}
                  style={{ width: '100%', height: '36px', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface)', color: 'var(--text)', padding: '0 8px' }}
                />
              </label>
              {mode !== 'crop' && (
                <label style={{ flex: '1 1 90px', fontSize: '0.82rem' }}>
                  Max KB
                  <input
                    type="number"
                    min={5}
                    max={2048}
                    readOnly={railway} value={targetKb || 50}
                    disabled={busy}
                    onChange={e => {
                      setPresetId('custom');
                      setTargetKb(railway ? 49 : Math.max(5, Math.min(2048, Number(e.target.value) || 20)));
                      invalidateResults();
                    }}
                    style={{ width: '100%', height: '36px', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface)', color: 'var(--text)', padding: '0 8px' }}
                  />
                </label>
              )}
            </div>

            {mode === 'signature' && (
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '8px', fontSize: '0.85rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={cleanInk}
                  disabled={busy}
                  onChange={e => {
                    setCleanInk(e.target.checked);
                    invalidateResults();
                  }}
                />
                <span>Clean paper background (boost ink contrast)</span>
              </label>
            )}
          </div>
        </div>
      </div>

      {items.length === 0 && <Dropzone from="any" compact={false} disabled={busy || adding} onAdd={handleAdd} />}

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
            {items.map((item, idx) => (
              <li key={item.id} className={`file-row status-${item.status}`}>
                <div className="file-preview">
                  {item.preview ? <Image src={item.preview} alt="" width={52} height={52} unoptimized /> : <span aria-hidden="true">!</span>}
                </div>
                <div className="file-info">
                  <span className="filename">{item.file.name}</span>
                  <span className="file-meta">
                    {size(item.file.size)}
                    {item.width && item.height ? ` · ${item.width}×${item.height}` : ''}
                    {item.result ? ` → ${item.result.width}×${item.result.height}` : ''}
                  </span>
                  {item.error && <span className="file-error">{item.error}</span>}
                </div>
                <div className="file-result">
                  {item.result ? (
                    <>
                      <span className="result-size">{format.toUpperCase()} · {size(item.result.blob.size)}</span>
                      <span className="size-difference">{difference(item.file.size, item.result.blob.size)}</span>
                    </>
                  ) : (
                    <span className="target-label">
                      {targetWidth}×{targetHeight}{mode !== 'crop' && targetKb ? ` · ≤${targetKb} KB` : ''}
                    </span>
                  )}
                </div>
                <span className={`file-status ${item.status}`}>
                  {item.status === 'completed' ? (
                    <><Check size={14} />{item.result?.hitTarget === false ? 'Min size' : 'Ready'}</>
                  ) : item.status === 'processing' ? (
                    <><LoaderCircle size={14} className="spin" />Processing</>
                  ) : item.status === 'failed' ? 'Failed' : 'Queued'}
                </span>
                <div className="file-actions">
                  {item.result && (
                    <button type="button" className="icon-button download-button" aria-label={`Download ${names[idx]}`} onClick={() => saveBlob(item.result!.blob, names[idx])}>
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

          <div className="queue-footer">
            {readyToRun && (
              <button type="button" className="primary-action" disabled={busy || adding} onClick={handleProcess}>
                {actionLabel} <ArrowRight size={17} />
              </button>
            )}
            {doneItems.length > 0 && (
              <button type="button" className="secondary-action" disabled={busy} onClick={downloadAll}>
                <Download size={16} /> {doneItems.length > 1 ? 'Download all (ZIP)' : 'Download result'}
              </button>
            )}
          </div>
        </div>
      )}

      {message && <p className="inline-notice" role="status">{message}</p>}
    </section>
  );
}
