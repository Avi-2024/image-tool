'use client';

import { useState } from 'react';

const PRESETS = [
  { id: 'yt-banner', label: 'YouTube Banner (2560×1440)', w: 2560, h: 1440 },
  { id: 'li-banner', label: 'LinkedIn Cover (1584×396)', w: 1584, h: 396 },
  { id: 'ig-post', label: 'Instagram Square Post (1080×1080)', w: 1080, h: 1080 },
  { id: 'ig-story', label: 'Instagram Story / Reels Cover (1080×1920)', w: 1080, h: 1920 },
  { id: 'dp-square', label: 'Profile DP (400×400)', w: 400, h: 400 },
];

export default function SocialBannerWorkspace() {
  const [presetId, setPresetId] = useState('yt-banner');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState('social-banner');

  const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name.replace(/\.[^.]+$/, ''));
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = preset.w;
      canvas.height = preset.h;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, preset.w, preset.h);
      const scale = Math.max(preset.w / img.width, preset.h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (preset.w - dw) / 2, (preset.h - dh) / 2, dw, dh);
      setPreviewUrl(canvas.toDataURL('image/png'));
    };
    img.src = URL.createObjectURL(file);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              presetId === p.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center hover:border-blue-500">
        <span className="text-sm font-semibold text-slate-800">Click to select image for {preset.label}</span>
        <span className="mt-1 text-xs text-slate-500">100% client-side • PNG / JPG / WebP</span>
        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
      </label>

      {previewUrl && (
        <div className="mt-6 space-y-3">
          <img src={previewUrl} alt="Resized preview" className="max-h-72 w-full rounded-xl border border-slate-200 object-contain bg-slate-950" />
          <a
            href={previewUrl}
            download={`${fileName}-${preset.w}x${preset.h}.png`}
            className="inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Download {preset.w}×{preset.h} PNG
          </a>
        </div>
      )}
    </div>
  );
}
