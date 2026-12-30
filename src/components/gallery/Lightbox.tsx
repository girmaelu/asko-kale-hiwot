'use client';
import {useEffect, useCallback} from 'react';
import {X, ChevronLeft, ChevronRight, Share2} from 'lucide-react';

export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
};

export default function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
  onSelect,
  labels,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelect?: (i: number) => void;
  labels: {close: string; prev: string; next: string; of: string; share: string};
}) {
  const item = items[index];

  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onKey]);

  useEffect(() => {
    let startX = 0;
    const onStart = (e: TouchEvent) => (startX = e.touches[0].clientX);
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) {
        if (dx < 0) onNext();
        else onPrev();
      }
    };
    document.addEventListener('touchstart', onStart);
    document.addEventListener('touchend', onEnd);
    return () => {
      document.removeEventListener('touchstart', onStart);
      document.removeEventListener('touchend', onEnd);
    };
  }, [onPrev, onNext]);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({title: item.caption || 'Gallery', url}); } catch {}
    } else {
      try { await navigator.clipboard.writeText(url); } catch {}
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur flex flex-col items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-4 z-10">
        <span className="text-slate-400 text-sm">
          {index + 1} {labels.of} {items.length}
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); share(); }}
          aria-label={labels.share}
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"
        >
          <Share2 aria-hidden="true" className="w-4 h-4" /> {labels.share}
        </button>
        <button
          onClick={onClose}
          aria-label={labels.close}
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
        >
          <X aria-hidden="true" className="w-6 h-6" />
        </button>
      </div>

      {/* Prev / Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label={labels.prev}
        className="absolute left-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
      >
        <ChevronLeft aria-hidden="true" className="w-7 h-7" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label={labels.next}
        className="absolute right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
      >
        <ChevronRight aria-hidden="true" className="w-7 h-7" />
      </button>

      {/* Image */}
      <div className="max-w-6xl w-full px-16" onClick={(e) => e.stopPropagation()}>
        <div className="relative max-h-[70vh] bg-black rounded-xl overflow-hidden flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[70vh] w-auto object-contain transition-opacity duration-300"
          />
        </div>
        {item.caption && (
          <p className="mt-3 text-slate-300 text-sm text-center">{item.caption}</p>
        )}
      </div>

      {/* Thumbnail filmstrip */}
      <div
        className="absolute bottom-4 left-0 right-0 flex justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex gap-2 px-3 py-2 rounded-2xl bg-white/5 backdrop-blur max-w-full overflow-x-auto">
          {items.map((it, i) => (
            <button
              key={it.src + i}
              onClick={() => onSelect && onSelect(i)}
              className={`relative w-16 h-16 rounded-lg overflow-hidden shrink-0 transition-all ${
                i === index ? 'ring-2 ring-church-secondary scale-105' : 'opacity-60 hover:opacity-100'
              }`}
              aria-label={`Go to image ${i + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}