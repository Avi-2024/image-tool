'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Download, LoaderCircle, ShieldCheck, X } from 'lucide-react';
import { LIMITS } from '@/lib/converter/constants';
import { outputNames, saveBlob, size, uniqueId, validateDimensions, validateInput } from '@/lib/converter/helpers';
import type { Format } from '@/lib/converter/types';
import { calculateTargetDimensions, resizeImageFile } from '@/lib/tools/image-processor';
import { downloadFilesAsZip } from '@/lib/tools/zip-helper';
import Dropzone from '@/components/converter/Dropzone';

interface ResizeItem {
  id: string;
  file: File;
  source?: Format;
  preview?: string;
  width?: number;
  height?: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
  result?: { blob: Blob; width: number; height: number; format: Format };
}

export default function ResizeWorkspace() {
  const [items, setItems] = useState<ResizeItem[]>([]);
  const [mode, setMode] = useState<'pixels' | 'percent'>('pixels');
  const [width, setWidth] = useState<number>(1280);
  const [height, setHeight] = useState<number>(0);
  const [percent, setPercent] = useState<number>(50);
  const [lockAspect, setLockAspect] = useState<boolean>(true);
  const [outputFormat, setOutputFormat] = useState<'keep' | Format>('keep');
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');
  const currentRef = useRef<ResizeItem[]>([]);
  currentRef.current = items;

  useEffect(() => {
    document.documentElement.setAttribute('data-converter-hydrated', 'true');
    return () => {
      for (const item of currentRef.current) if (item.preview) URL.revokeObjectURL(item.preview);
    };
  }, []);

  const invalidate = () => setItems(prev => prev.map(i => ({ ...i, result: undefined, status: i.preview ? 'pending' : 'failed' })));

  const handleAdd = async (files: File[]) => {
    if (busy || adding) return;
    setAdding(true);
    setMessage('');
    const slots = LIMITS.files - items.length;
    const added: ResizeItem[] = [];
    for (const file of files.slice(0, slots)) {
      const entry: ResizeItem = { id: uniqueId(), file, status: 'pending' };
      try {
        entry.source = await validateInput(file, 'any');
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

  const applyPreset = (w: number, h: number) => {
    setMode('pixels');
    setWidth(w);
    setHeight(h);
    invalidate();
  };

  const handleResize = async () => {
    if (busy) return;
    setBusy(true);
    setMessage('');
    const snapshot = [...items];
    for (const item of snapshot) {
      if (!item.preview || !item.width || !item.height || !item.source) continue;
      setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'processing', error: undefined } : x)));
      try {
        const target = calculateTargetDimensions({
          srcWidth: item.width,
          srcHeight: item.height,
          mode,
          width,
          height,
          percent,
          lockAspect,
        });
        const fmt: Format = outputFormat === 'keep' ? item.source : outputFormat;
        const res = await resizeImageFile(item.file, target.width, target.height, fmt);
        setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'completed', result: { ...res, format: fmt } } : x)));
      } catch (err) {
        setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'failed', error: err instanceof Error ? err.message : 'Resize failed.' } : x)));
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
    setMessage('');
  };

  const getItemOutputName = (item: ResizeItem) => {
    const fmt = item.result?.format || (outputFormat === 'keep' ? (item.source || 'jpg') : outputFormat);
    return outputNames([item.file.name], fmt)[0];
  };

  const doneItems = items.filter(i => Boolean(i.result));
  const readyToRun = items.some(i => i.preview && i.status !== 'completed');

  const downloadAll = async () => {
    if (doneItems.length === 1) {
      saveBlob(doneItems[0].result!.blob, getItemOutputName(doneItems[0]));
      return;
    }
    if (doneItems.length > 1) {
      await downloadFilesAsZip(
        doneItems.map(item => ({ name: getItemOutputName(item), blob: item.result!.blob })),
        'resized-images.zip'
      );
    }
  };

  return (
    <section id="converter" className={`converter ${items.length ? 'has-files' : ''}`} aria-label="Image resizer">
      <div className="workspace-heading">
        <span className="workspace-title">Image resizer <span className="workspace-format">PIXELS / % / PRESETS</span></span>
        <span className="local-label"><ShieldCheck size={15} />On your device</span>
      </div>

      <div className="pdf-workspace-body" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="pdf-settings" style={{ marginTop: 0 }}>
          <label>
            Mode
            <select value={mode} disabled={busy} onChange={e => { setMode(e.target.value as 'pixels' | 'percent'); invalidate(); }}>
              <option value="pixels">Exact pixels</option>
              <option value="percent">Scale percentage</option>
            </select>
          </label>

          {mode === 'pixels' ? (
            <>
              <label>
                Width (px, 0 = auto)
                <input type="number" min={0} max={16384} value={width} disabled={busy}
                  onChange={e => { setWidth(Math.max(0, Number(e.target.value) || 0)); invalidate(); }} />
              </label>
              <label>
                Height (px, 0 = auto)
                <input type="number" min={0} max={16384} value={height} disabled={busy}
                  onChange={e => { setHeight(Math.max(0, Number(e.target.value) || 0)); invalidate(); }} />
              </label>
              <label>
                Aspect ratio
                <select value={lockAspect ? 'lock' : 'free'} disabled={busy} onChange={e => { setLockAspect(e.target.value === 'lock'); invalidate(); }}>
                  <option value="lock">Lock proportion</option>
                  <option value="free">Exact stretch</option>
                </select>
              </label>
            </>
          ) : (
            <label>
              Scale %
              <input type="number" min={5} max={400} value={percent} disabled={busy}
                onChange={e => { setPercent(Math.max(5, Math.min(400, Number(e.target.value) || 50))); invalidate(); }} />
            </label>
          )}

          <label>
            Output format
            <select value={outputFormat} disabled={busy} onChange={e => { setOutputFormat(e.target.value as 'keep' | Format); invalidate(); }}>
              <option value="keep">Keep original</option>
              <option value="jpg">JPG</option>
              <option value="png">PNG</option>
              <option value="webp">WebP</option>
            </select>
          </label>
        </div>

        <div className="quality-presets" style={{ marginTop: '14px' }} role="group" aria-label="Dimension presets">
          <button type="button" disabled={busy} onClick={() => applyPreset(1280, 0)}>HD 1280w</button>
          <button type="button" disabled={busy} onClick={() => applyPreset(1920, 0)}>Full HD 1920w</button>
          <button type="button" disabled={busy} onClick={() => applyPreset(1080, 1080)}>Square 1080</button>
          <button type="button" disabled={busy} onClick={() => applyPreset(1200, 630)}>Social 1200×630</button>
          <button type="button" disabled={busy} onClick={() => applyPreset(600, 600)}>ID Frame 600×600</button>
        </div>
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
                    {item.width && item.height ? `${item.width}×${item.height}` : size(item.file.size)}
                    {item.result ? ` → ${item.result.width}×${item.result.height}` : ''}
                  </span>
                  {item.error && <span className="file-error">{item.error}</span>}
                </div>
                <div className="file-result">
                  {item.result ? (
                    <>
                      <span className="result-size">{item.result.format.toUpperCase()} · {size(item.result.blob.size)}</span>
                      <span className="size-difference">{item.result.width} × {item.result.height} px</span>
                    </>
                  ) : (
                    <span className="target-label">{mode === 'percent' ? `${percent}% scale` : `${width || 'auto'} × ${height || 'auto'}`}</span>
                  )}
                </div>
                <span className={`file-status ${item.status}`}>
                  {item.status === 'completed' ? <><Check size={14} />Ready</> : item.status === 'processing' ? <><LoaderCircle size={14} className="spin" />Resizing</> : item.status === 'failed' ? 'Failed' : 'Queued'}
                </span>
                <div className="file-actions">
                  {item.result && (
                    <button type="button" className="icon-button download-button" aria-label={`Download ${getItemOutputName(item)}`} onClick={() => saveBlob(item.result!.blob, getItemOutputName(item))}>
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

      {message && <p role="alert" className="converter-alert">{message}</p>}

      <div className="workspace-footer">
        <div className="workspace-feedback" role="status" aria-live="polite">
          <ShieldCheck size={15} />Images stay privately inside your browser.
        </div>
        {items.length > 0 && (
          <div className="batch-actions">
            {readyToRun ? (
              <button type="button" className="button primary" disabled={busy || adding} onClick={handleResize}>
                Resize images <ArrowRight size={17} />
              </button>
            ) : doneItems.length > 0 ? (
              <button type="button" className="button primary" disabled={busy} onClick={downloadAll}>
                <Download size={17} /> {doneItems.length === 1 ? 'Download image' : 'Download all · ZIP'}
              </button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
