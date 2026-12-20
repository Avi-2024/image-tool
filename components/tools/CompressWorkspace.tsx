'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Download, LoaderCircle, ShieldCheck, X } from 'lucide-react';
import { LIMITS } from '@/lib/converter/constants';
import { difference, outputNames, saveBlob, size, uniqueId, validateDimensions, validateInput } from '@/lib/converter/helpers';
import { compressImageFile } from '@/lib/tools/image-processor';
import { downloadFilesAsZip } from '@/lib/tools/zip-helper';
import Dropzone from '@/components/converter/Dropzone';

interface CompressItem {
  id: string;
  file: File;
  preview?: string;
  width?: number;
  height?: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
  result?: { blob: Blob; width: number; height: number; hitTarget: boolean };
}

export default function CompressWorkspace({ initialTargetKb = 50 }: { initialTargetKb?: number }) {
  const [items, setItems] = useState<CompressItem[]>([]);
  const [mode, setMode] = useState<'targetKb' | 'quality'>('targetKb');
  const [target,setTarget]=useState(String(initialTargetKb));
  const targetKb=Number(target);
  const invalidTarget=mode==='targetKb' && (!Number.isInteger(targetKb)||targetKb<5||targetKb>5000);
  const [quality, setQuality] = useState<number>(0.72);
  const [format, setFormat] = useState<'jpg' | 'webp'>('jpg');
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');
  const currentRef = useRef<CompressItem[]>([]);
  currentRef.current = items;

  useEffect(() => {
    document.documentElement.setAttribute('data-converter-hydrated', 'true');
    return () => {
      for (const item of currentRef.current) {
        if (item.preview) URL.revokeObjectURL(item.preview);
      }
    };
  }, []);

  const invalidateResults = (nextItems?: CompressItem[]) => {
    setItems(prev => (nextItems || prev).map(item => ({ ...item, result: undefined, status: item.preview ? 'pending' : 'failed' })));
  };

  const handleAdd = async (files: File[]) => {
    if (busy || adding) return;
    setAdding(true);
    setMessage('');
    const slots = LIMITS.files - items.length;
    if (files.length > slots) {
      setMessage(`You can select up to ${LIMITS.files} images. ${files.length - slots} extra files were skipped.`);
    }
    const added: CompressItem[] = [];
    for (const file of files.slice(0, slots)) {
      const entry: CompressItem = { id: uniqueId(), file, status: 'pending' };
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

  const handleCompress = async () => {
    if (busy) return;
    setBusy(true);
    setMessage('');
    const snapshot = [...items];
    for (const item of snapshot) {
      if (item.status === 'completed' || !item.preview || !item.width || !item.height) continue;
      setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'processing', error: undefined } : x)));
      try {
        const res = await compressImageFile(item.file, item.width, item.height, {
          mode,
          format,
          quality,
          targetKb,
        });
        setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'completed', result: res } : x)));
      } catch (err) {
        setItems(prev => prev.map(x => (x.id === item.id ? { ...x, status: 'failed', error: err instanceof Error ? err.message : 'Compression failed.' } : x)));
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

  const within = doneItems.filter(({item}) => item.result!.blob.size <= targetKb * 1024);
  const downloadMatching = async () => {
    setBusy(true);
    try {
      const files = within.map(({item,name}) => ({name,blob:item.result!.blob}));
      if (files.length === 1) saveBlob(files[0].blob,files[0].name);
      else if (files.length) await downloadFilesAsZip(files,'within-limit.zip');
    } catch { setMessage('Could not build the ZIP. Download each matching file separately.'); }
    finally { setBusy(false); }
  };

  const downloadAll = async () => {
    if (doneItems.length === 1) {
      saveBlob(doneItems[0].item.result!.blob, doneItems[0].name);
      return;
    }
    if (doneItems.length > 1) {
      await downloadFilesAsZip(doneItems.map(({ item, name }) => ({ name, blob: item.result!.blob })), 'compressed-images.zip');
    }
  };

  return (
    <section id="converter" className={`converter ${items.length ? 'has-files' : ''}`} aria-label="Image compressor">
      <div className="workspace-heading">
        <span className="workspace-title">Image compressor <span className="workspace-format">TARGET KB / QUALITY</span></span>
        <span className="local-label"><ShieldCheck size={15} />On your device</span>
      </div>

      {items.length === 0 && <Dropzone from="any" compact={false} disabled={busy || adding} onAdd={handleAdd} />}
      <div className="settings" style={{paddingTop:items.length?20:0}}>
        <div className="format-controls">
          <fieldset className="field-label output-field is-selected" disabled={busy}>
            <legend>Compression mode</legend>
            <div className="format-options">
              <button type="button" aria-pressed={mode === 'targetKb'} onClick={() => { setMode('targetKb'); invalidateResults(); }}>
                Target KB
              </button>
              <button type="button" aria-pressed={mode === 'quality'} onClick={() => { setMode('quality'); invalidateResults(); }}>
                Quality %
              </button>
            </div>
          </fieldset>
          <fieldset className="field-label output-field" disabled={busy}>
            <legend>Output format</legend>
            <div className="format-options">
              <button type="button" aria-pressed={format === 'jpg'} onClick={() => { setFormat('jpg'); invalidateResults(); }}>JPG</button>
              <button type="button" aria-pressed={format === 'webp'} onClick={() => { setFormat('webp'); invalidateResults(); }}>WEBP</button>
            </div>
          </fieldset>
        </div>

        <div className="settings-extra">
          {mode === 'targetKb' ? (
            <div className="quality-control">
              <span className="control-heading">Max size target <output>{targetKb} KB</output></span>
              <div className="quality-presets" role="group" aria-label="KB presets">
                {([20, 50, 100, 200] as const).map(kb => (
                  <button key={kb} type="button" aria-pressed={targetKb === kb} disabled={busy}
                    onClick={() => { setTarget(String(kb)); invalidateResults(); }}>
                    {kb} KB
                  </button>
                ))}
              </div>
              <input
                aria-label="Target file size in KB"
                type="number"
                min={5}
                max={5000}
                value={target} aria-invalid={invalidTarget} aria-describedby="kb-help"
                disabled={busy}
                onChange={e => { setTarget(e.target.value); invalidateResults(); }}
                style={{ width: '100%', height: '38px', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface)', color: 'var(--text)', padding: '0 10px' }}
              />
              <small id="kb-help" style={{color:invalidTarget?'var(--error)':'var(--secondary)'}}>{invalidTarget?'Enter a whole number from 5 to 5,000 KB.':'Maximum per image · 5–5,000 KB'}</small>
              <span className="control-note">Scales quality &amp; dimensions cleanly if needed.</span>
            </div>
          ) : (
            <div className="quality-control">
              <span className="control-heading">Quality <output>{Math.round(quality * 100)}%</output></span>
              <div className="quality-presets" role="group" aria-label="Compression presets">
                {([['Strong', 0.5], ['Balanced', 0.72], ['Light', 0.86]] as const).map(([label, q]) => (
                  <button key={label} type="button" aria-pressed={quality === q} disabled={busy}
                    onClick={() => { setQuality(q); invalidateResults(); }}>
                    {label}
                  </button>
                ))}
              </div>
              <input aria-label="Compression quality" type="range" min="15" max="95" value={Math.round(quality * 100)} disabled={busy}
                onChange={e => { setQuality(Number(e.target.value) / 100); invalidateResults(); }} />
            </div>
          )}
        </div>
      </div>



      {items.length > 0 && (
        <div className="queue-section">
          <div className="queue-heading">
            <span>{items.length} image{items.length === 1 ? '' : 's'}</span>
            <div className="queue-tools">
              <Dropzone from="any" compact disabled={busy || adding} onAdd={handleAdd} />
              <button type="button" className="text-button" disabled={busy||adding} onClick={clearAll}>Clear all</button>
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
                    {item.result && (item.result.width !== item.width || item.result.height !== item.height) ? ` → ${item.result.width}×${item.result.height}` : ''}
                  </span>
                  {item.result && item.preview && <Compare original={item.preview} file={item.file} output={item.result.blob}/>}
                  {item.error && <span className="file-error">{item.error}</span>}
                </div>
                <div className="file-result">
                  {item.result ? (
                    <>
                      <span className="result-size">{format.toUpperCase()} · {size(item.result.blob.size)}</span>
                      <span className="size-difference">{difference(item.file.size, item.result.blob.size)}</span>
                    </>
                  ) : (
                    <span className="target-label">{mode === 'targetKb' ? `Target ≤ ${targetKb} KB` : `${Math.round(quality * 100)}% quality`}</span>
                  )}
                </div>
                <span className={`file-status ${item.status}`}>
                  {item.status === 'completed' ? (mode === 'targetKb' && item.result && item.result.blob.size > targetKb*1024 ? <strong style={{color:'#963b06'}}>Over limit</strong> : <><Check size={14} />Ready</>) : item.status === 'processing' ? <><LoaderCircle size={14} className="spin" />Compressing</> : item.status === 'failed' ? 'Failed' : 'Queued'}
                </span>
                <div className="file-actions">
                  {item.result && (
                    <button type="button" className="icon-button download-button" aria-label={`Download ${names[idx]}`} onClick={() => saveBlob(item.result!.blob, names[idx])}>
                      <Download size={17} /><span className="row-action-label">Download</span>
                    </button>
                  )}
                  <button type="button" className="icon-button remove-button" aria-label={`Remove ${item.file.name}`} disabled={busy||adding} onClick={() => removeOne(item.id)}>
                    <X size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {mode==='targetKb' && doneItems.length>0 && !busy && (
        <div style={{padding:'14px 20px'}} role="status">
          <strong>{within.length} of {doneItems.length} outputs within {targetKb} KB</strong> · {Math.floor(targetKb*1024).toLocaleString('en-US')} bytes per image
          {within.length<doneItems.length && <p>Download all includes oversized files. Lower the dimensions or try another format for files above the limit.</p>}
          {within.length>0 && within.length<doneItems.length && <button className="button" type="button" disabled={adding} onClick={downloadMatching}>Download only matching files ({within.length})</button>}
        </div>
      )}
      {message && <p role="alert" className="converter-alert">{message}</p>}

      <div className="workspace-footer">
        <div className="workspace-feedback" role="status" aria-live="polite">
          {adding ? <><LoaderCircle size={15} className="spin" />Reading images…</> : busy ? <><LoaderCircle size={15} className="spin" />Compressing locally…</> : <><ShieldCheck size={15} />Compression runs strictly in your browser.</>}
        </div>
        {items.length > 0 && (
          <div className="batch-actions">
            {readyToRun ? (
              <button type="button" className="button primary" disabled={busy || adding || invalidTarget} onClick={handleCompress}>
                Compress images <ArrowRight size={17} />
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

function Compare({original,file,output}:{original:string;file:File;output:Blob}){
 const modal=useRef<HTMLDialogElement>(null);
 const [url,setUrl]=useState('');
 const [split,setSplit]=useState(50);
 useEffect(()=>{
   if(!url)return;
   modal.current?.showModal();
   return ()=>URL.revokeObjectURL(url);
 },[url]);
 return <>
 <button type="button" className="text-button" style={{alignSelf:'flex-start',fontWeight:650,textDecoration:'underline',paddingLeft:0}} aria-label={'Compare before and after '+file.name} onClick={()=>{setSplit(50);setUrl(URL.createObjectURL(output));}}>Compare before &amp; after</button>
 {url && <dialog ref={modal} aria-label="Compare image quality" onClose={()=>setUrl('')} style={{margin:'auto',width:'min(92vw,800px)',maxHeight:'92dvh',overflow:'auto',background:'var(--surface)',color:'var(--text)',padding:'clamp(12px,3vw,24px)',borderRadius:18,border:'1px solid var(--border)',boxShadow:'0 0 0 100vmax #071627a8'}}>
  <div style={{display:'flex',alignItems:'center',gap:10,justifyContent:'space-between'}}>
   <strong style={{overflowWrap:'anywhere'}}>{file.name}</strong>
   <button className="text-button" type="button" onClick={()=>modal.current?.close()}>Close <X size={16}/></button>
  </div>
  <div style={{display:'flex',justifyContent:'space-between',gap:12,fontSize:14,margin:'8px 0'}}>
   <span>Original · {size(file.size)}</span><span>Compressed · {size(output.size)}</span>
  </div>
  <div style={{position:'relative',height:'min(46dvh,440px)',overflow:'hidden',background:'#eef2f6',borderRadius:10}}>
   <Image src={url} alt="Compressed output" fill unoptimized style={{objectFit:'contain'}}/>
   <div style={{position:'absolute',inset:0,background:'#eef2f6',clipPath:'inset(0 '+(100-split)+'% 0 0)'}}>
    <Image src={original} alt="Original image" fill unoptimized style={{objectFit:'contain'}}/>
   </div>
   <div style={{position:'absolute',insetBlock:0,left:split+'%',width:2,background:'white',boxShadow:'0 0 4px #152238'}}/>
  </div>
  <input type="range" min="0" max="100" value={split} aria-label="Original image reveal" aria-valuetext={split+'% original'} onChange={e=>setSplit(Number(e.target.value))} style={{width:'100%',height:44,cursor:'ew-resize'}}/>
  <div style={{display:'flex',justifyContent:'space-between',gap:8}}>
   <button type="button" className="text-button" onClick={()=>setSplit(0)}>Compressed</button>
   <button type="button" className="text-button" onClick={()=>setSplit(50)}>Split</button>
   <button type="button" className="text-button" onClick={()=>setSplit(100)}>Original</button>
  </div>
 </dialog>}
 </>
}
