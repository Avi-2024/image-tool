'use client';
import { useState } from 'react';
import { validateDimensions, validateInput } from '@/lib/converter/helpers';

type Details = {name:string; width:number; height:number; format:string; bytes:number};
const field = {display:'block',width:'100%',padding:10,border:'1px solid #8594a7',borderRadius:8,background:'var(--surface)',color:'var(--text)',marginTop:6};
export default function UploadCheck({signature=false}:{signature?:boolean}) {
 const [photo,setPhoto]=useState<Details>();
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [limits,setLimits]=useState(signature?['140','60','10','20']:['','','','']);
 const [format,setFormat]=useState(signature?'jpg':'');
 const [unit,setUnit]=useState(1024);
 async function read(file:File){
  setBusy(true); setError(''); setPhoto(undefined);
  try {
   const kind=await validateInput(file,'any');
   const src=URL.createObjectURL(file);
   try {
    const image=new Image();
    image.src=src;
    await image.decode();
    validateDimensions(image.naturalWidth,image.naturalHeight);
    setPhoto({name:file.name,width:image.naturalWidth,height:image.naturalHeight,format:kind,bytes:file.size});
   } finally { URL.revokeObjectURL(src); }
  } catch(e){ setError(e instanceof Error?e.message:'Unable to read this image.'); }
  finally {setBusy(false);}
 }
 const [w,h,min,max]=limits.map(Number);
 const invalid=limits.some((v,i)=>v!==''&&(!/^\d+(?:\.\d+)?$/.test(v)||!Number.isFinite(Number(v))||Number(v)<0||(i<2&&(!Number.isInteger(Number(v))||!Number(v)))||(i===3&&!Number(v))))||!!max&&min>max;
 const problems:string[]=[];
 if(photo){
  if(w&&w!==photo.width) problems.push('Width must be '+w+' px.');
  if(h&&h!==photo.height) problems.push('Height must be '+h+' px.');
  if(format&&format!==photo.format) problems.push('Convert to '+format.toUpperCase()+'.');
  if(photo.bytes<min*unit) problems.push('Below the minimum by '+Math.ceil(min*unit-photo.bytes)+' bytes.');
  if(max&&photo.bytes>max*unit) problems.push('Over the limit by '+Math.ceil(photo.bytes-max*unit)+' bytes.');
 }
 return <section className="section" aria-label="Check image requirements" style={{padding:'clamp(16px,3vw,32px)',border:'1px solid var(--border)',background:'var(--surface)',borderRadius:18}}>
 <details>
 <summary style={{cursor:'pointer',fontSize:'clamp(16px,2vw,20px)',fontWeight:650,color:'var(--text)',paddingBlock:9}}>Check a saved image · pixels, KB &amp; format</summary>
 <p>Choose the saved file to see its dimensions, format and size. Enter the limits from your application notice. Leave unused fields blank. {signature?'The 140 × 60 JPG and 10–20 KB values are editable examples.':''}</p>
 <input style={{margin:'18px 0',maxWidth:'100%'}} type="file" aria-label="Choose saved image to check" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e=>{const f=e.target.files?.[0];e.target.value='';if(f)void read(f);}}/>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(155px,100%),1fr))',gap:14}}>
 {['Width (px)','Height (px)','Min KB','Max KB'].map((label,i)=><label key={label}>{label}<input style={field} type="text" inputMode={i<2?'numeric':'decimal'} placeholder="Optional" value={limits[i]} onChange={e=>setLimits(limits.map((v,j)=>j===i?e.target.value.trim():v))}/></label>)}
 <label>Format<select style={field} value={format} onChange={e=>setFormat(e.target.value)}><option value="">Any supported</option>{['jpg','png','webp'].map(f=><option key={f} value={f}>{f.toUpperCase()}</option>)}</select></label>
 <label>1 KB equals<select style={field} value={unit} onChange={e=>setUnit(Number(e.target.value))}><option value={1024}>1,024 bytes</option><option value={1000}>1,000 bytes</option></select></label>
 </div>
 <div role="status" style={{marginTop:16,overflowWrap:'anywhere'}}>
 {busy?'Reading locally…':error}
 {photo&&<p><strong>{photo.name}</strong> · {photo.width} × {photo.height} px · {photo.format.toUpperCase()} · {photo.bytes.toLocaleString('en-US')} bytes ({(photo.bytes/unit).toFixed(2)} KB)</p>}
 {invalid?<p>Enter positive whole pixels and valid size limits with minimum ≤ maximum.</p>:photo&&<strong>{problems.length?problems.join(' '):limits.some(Boolean)||format?'Matches the entered limits. Check clarity and portal instructions separately.':'Enter requirements above to compare.'}</strong>}
 </div>
 <button className="button" type="button" disabled={busy} style={{marginTop:14}} onClick={()=>{setLimits(['','','','']);setFormat('');setError('');setPhoto(undefined);setUnit(1024);}}>Clear file and limits</button>
 </details>
 </section>;
}
