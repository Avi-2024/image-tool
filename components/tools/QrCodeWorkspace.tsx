'use client';

import { useState } from 'react';

export default function QrCodeWorkspace() {
  const [text, setText] = useState('https://toolvaluelab.com');
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=512x512&data=${encodeURIComponent(text || 'https://toolvaluelab.com')}`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter URL or text for QR code..."
          className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        />
        <a
          href={qrUrl}
          target="_blank"
          rel="noopener noreferrer"
          download="qrcode-512x512.png"
          className="rounded-xl bg-blue-600 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700"
        >
          Open / Save PNG
        </a>
      </div>
      <div className="mt-6 flex justify-center rounded-xl border border-slate-200 bg-slate-50 p-6">
        <img src={qrUrl} alt="Generated QR Code" width={240} height={240} className="rounded-lg bg-white p-2 shadow-sm" />
      </div>
    </div>
  );
}
