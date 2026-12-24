'use client';

import { useState } from 'react';

function extractYoutubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) return url.pathname.split('/').filter(Boolean)[0] || null;
    if (url.searchParams.get('v')) return url.searchParams.get('v');
    const parts = url.pathname.split('/').filter(Boolean);
    const idx = parts.findIndex((p) => p === 'shorts' || p === 'embed' || p === 'live');
    if (idx !== -1 && parts[idx + 1]) return parts[idx + 1];
  } catch {
    return null;
  }
  return null;
}

const QUALITIES = [
  { key: 'maxresdefault', label: 'HD MaxRes (1280×720)' },
  { key: 'sddefault', label: 'SD Standard (640×480)' },
  { key: 'hqdefault', label: 'HQ High (480×360)' },
  { key: 'mqdefault', label: 'MQ Medium (320×180)' },
];

export default function YoutubeThumbnailWorkspace() {
  const [urlInput, setUrlInput] = useState('');
  const [videoId, setVideoId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleFetch = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYoutubeId(urlInput);
    if (!id) {
      setError('Please enter a valid YouTube video or Shorts URL.');
      setVideoId(null);
      return;
    }
    setError('');
    setVideoId(id);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <form onSubmit={handleFetch} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="Paste YouTube URL (e.g. https://www.youtube.com/watch?v=...)"
          className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Fetch Thumbnails
        </button>
      </form>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {videoId && (
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {QUALITIES.map((q) => {
            const imgUrl = `https://i.ytimg.com/vi/${videoId}/${q.key}.jpg`;
            return (
              <div key={q.key} className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3">
                <img src={imgUrl} alt={`${q.label} thumbnail`} className="aspect-video w-full rounded-lg object-cover" />
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-700">{q.label}</span>
                  <a
                    href={imgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={`${videoId}-${q.key}.jpg`}
                    className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Open / Save JPG
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
