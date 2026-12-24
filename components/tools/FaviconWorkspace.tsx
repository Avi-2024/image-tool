'use client';

import { useState } from 'react';

const SIZES = [16, 32, 180, 512];

export default function FaviconWorkspace() {
  const [icons, setIcons] = useState<{ size: number; url: string }[]>([]);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const generated = SIZES.map((size) => {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, size, size);
        return { size, url: canvas.toDataURL('image/png') };
      });
      setIcons(generated);
    };
    img.src = URL.createObjectURL(file);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center hover:border-blue-500">
        <span className="text-sm font-semibold text-slate-800">Upload square logo or icon</span>
        <span className="mt-1 text-xs text-slate-500">Generates 16×16, 32×32, 180×180 & 512×512 PNGs locally</span>
        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
      </label>

      {icons.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {icons.map((ic) => (
            <div key={ic.size} className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-4">
              <img src={ic.url} alt={`${ic.size}x${ic.size} favicon`} className="h-14 w-14 rounded-lg border border-slate-200 bg-white object-contain p-1" />
              <span className="mt-2 text-xs font-semibold text-slate-700">{ic.size}×{ic.size} px</span>
              <a
                href={ic.url}
                download={`favicon-${ic.size}x${ic.size}.png`}
                className="mt-2 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Download
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
