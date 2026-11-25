'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Download, FileImage, LoaderCircle, ShieldCheck, X } from 'lucide-react';
import { LIMITS } from '@/lib/converter/constants';
import { outputNames, saveBlob, size, uniqueId } from '@/lib/converter/helpers';
import { parseSvgDimensions, resizeImageFile, sanitizeSvgText } from '@/lib/tools/image-processor';
import { downloadFilesAsZip } from '@/lib/tools/zip-helper';

interface SvgItem {
  id: string;
  file: File;
  cleanSvgBlob?: Blob;
  preview?: string;
  baseWidth?: number;
  baseHeight?: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
  result?: { blob: Blob; width: number; height: number };
}

export default function SvgConverterWorkspace() {
  const [items, setItems] = useState<SvgItem[]>([]);
  const [scale, setScale] = useState<number>(2);
  const [format, setFormat] = useState<'png' | 'jpg'>('png');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const currentRef = useRef<SvgItem[]>([]);
  currentRef.current = items;

  useEffect(() => {
    document.documentElement.setAttribute('data-converter-hydrated', 'true');
    return () => {
      for (const item of currentRef.current) if (item.preview) URL.revokeObjectURL(item.preview);
    };
  }, []);

  const invalidate = () => setItems(prev => prev.map(i => ({ ...i, result: undefined, status: i.cleanSvgBlob ? 'pending' : 'failed' })));

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || busy) return;
    const files = Array.from(fileList).slice(0, LIMITS.files - items.length);
    const added: SvgItem[] = [];
    for (const file of files) {
      const entry: SvgItem = { id: uniqueId(), file, status: 'pending' };
      try {
        if (file.size === 0 || file.size > 10 * 1024 * 1024) throw new Error('Choose an SVG under 10 MB.');
        const text = await file.text();
        const safe = sanitizeSvgText(text);
        const dims = parseSvgDimensions(safe);
        const blob = new Blob([safe], { type: 'image/svg+xml' });
        entry.cleanSvgBlob = blob;
        entry.baseWidth = dims.width;
        entry.baseHeight = dims.height;
        entry.preview = URL.createObjectURL(blob);
      } catch (err) {
        entry.status = 'failed';
        entry.error = err instanceof Error ? err.message : 'Invalid SVG file.';
      }
      added.push(entry);
    }
    setItems(prev => [...prev, ...added]);
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleConvert = async () => {
    if (busy) return;
    setBusy(true);
    const snapshot = [...items];
    for (const item of snapshot) {
      if (!item.cleanSvgBlob || !item.baseWidth || !item.baseHeight) continue;
      setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'processing', error: undefined } : x)));
      try {
        const w = Math.min(LIMITS.dimension, item.baseWidth * scale);
        const h = Math.min(LIMITS.dimension, item.baseHeight * scale);
        const res = await resizeImageFile(item.cleanSvgBlob, w, h, format, 0.94, '#ffffff');
        setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'completed', result: res } : x)));
      } catch (err) {
        setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'failed', error: err instanceof Error ? err.message : 'SVG render failed.' } : x)));
      }
    }
    setBusy(false);
  };

  const names = outputNames(items.map(i => i.file.name), format);
  const doneItems = items.map((item, idx) => ({ item, name: names[idx] })).filter(({ item }) => Boolean(item.result));
  const readyToRun = items.some(i => i.cleanSvgBlob && i.status !== 'completed');

  const removeOne = (id: string) => {
    setItems(prev => {
      const f = prev.find(x => x.id === id);
      if (f?.preview) URL.revokeObjectURL(f.preview);
      return prev.filter(x => x.id !== id);
    });
  };

  const clearAll = () => {
    for (const i of items) if (i.preview) URL.revokeObjectURL(i.preview);
    setItems([]);
  };

  const downloadAll = async () => {
    if (doneItems.length === 1) saveBlob(doneItems[0].item.result!.blob, doneItems[0].name);
    else if (doneItems.length > 1) {
      await downloadFilesAsZip(doneItems.map(({ item, name }) => ({ name, blob: item.result!.blob })), 'svg-converted.zip');
    }
  };

  return (
    <section id="converter" className={`converter ${items.length ? 'has-files' : ''}`} aria-label="SVG converter">
      <div className="workspace-heading">
        <span className="workspace-title">SVG to PNG / JPG <span className="workspace-format">1× / 2× / 3× / 4× DPI</span></span>
        <span className="local-label"><ShieldCheck size={15} />On your device</span>
      </div>

      <div className="settings">
        <div className="format-controls">
          <fieldset className="field-label output-field is-selected" disabled={busy}>
            <legend>Output format</legend>
            <div className="format-options">
              <button type="button" aria-pressed={format === 'png'} onClick={() => { setFormat('png'); invalidate(); }}>PNG (Transparent)</button>
              <button type="button" aria-pressed={format === 'jpg'} onClick={() => { setFormat('jpg'); invalidate(); }}>JPG</button>
            </div>
          </fieldset>
          <fieldset className="field-label output-field" disabled={busy}>
            <legend>Resolution scale</legend>
            <div className="format-options">
              {[1, 2, 3, 4].map(s => (
                <button key={s} type="button" aria-pressed={scale === s} onClick={() => { setScale(s); invalidate(); }}>{s}×</button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <input ref={inputRef} type="file" accept=".svg,image/svg+xml" multiple className="visually-hidden" aria-label="SVG files"
        onChange={e => handleFiles(e.target.files)} />

      {items.length === 0 ? (
        <div className="dropzone">
          <button type="button" className="dropzone-trigger" disabled={busy} onClick={() => inputRef.current?.click()}>
            <span className="upload-symbol"><span className="upload-sheet sheet-front"><FileImage size={28} /></span></span>
            <span className="upload-copy">
              <span className="upload-title">Drop SVG files or browse</span>
              <span className="upload-description">Render logos, icons and vector artwork to sharp PNGs without server uploads.</span>
            </span>
            <span className="upload-cta">
              <span className="button primary browse-button">Choose SVGs</span>
            </span>
          </button>
        </div>
      ) : (
        <div className="queue-section">
          <div className="queue-heading">
            <span>{items.length} SVG{items.length === 1 ? '' : 's'}</span>
            <div className="queue-tools">
              <button type="button" className="text-button" disabled={busy} onClick={() => inputRef.current?.click()}>+ Add SVG</button>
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
                    {item.baseWidth && item.baseHeight ? `${item.baseWidth}×${item.baseHeight} → ${item.baseWidth * scale}×${item.baseHeight * scale} px` : size(item.file.size)}
                  </span>
                  {item.error && <span className="file-error">{item.error}</span>}
                </div>
                <div className="file-result">
                  {item.result ? (
                    <>
                      <span className="result-size">{format.toUpperCase()} · {size(item.result.blob.size)}</span>
                      <span className="size-difference">{item.result.width}×{item.result.height} px</span>
                    </>
                  ) : (
                    <span className="target-label">{scale}× {format.toUpperCase()}</span>
                  )}
                </div>
                <span className={`file-status ${item.status}`}>
                  {item.status === 'completed' ? <><Check size={14} />Ready</> : item.status === 'processing' ? <><LoaderCircle size={14} className="spin" />Rendering</> : item.status === 'failed' ? 'Failed' : 'Queued'}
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
        </div>
      )}

      <div className="workspace-footer">
        <div className="workspace-feedback" role="status" aria-live="polite">
          <ShieldCheck size={15} />Vector rendering executes offline in your browser.
        </div>
        {items.length > 0 && (
          <div className="batch-actions">
            {readyToRun ? (
              <button type="button" className="button primary" disabled={busy} onClick={handleConvert}>
                Convert SVGs <ArrowRight size={17} />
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
