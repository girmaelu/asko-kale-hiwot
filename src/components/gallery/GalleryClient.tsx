'use client';
import {useState, useMemo} from 'react';
import {useTranslations} from 'next-intl';
import {ZoomIn, Image as ImageIcon} from 'lucide-react';
import Lightbox, {GalleryItem} from '@/components/gallery/Lightbox';
import data from '@/data/gallery.json';

const PHOTOS: GalleryItem[] = (data as GalleryItem[]) || [];

export default function GalleryClient() {
  const t = useTranslations('Gallery');
  const [index, setIndex] = useState<number>(-1);

  const filtered = useMemo(() => PHOTOS, []);

  const labels = {
    close: t('close'),
    prev: t('prev'),
    next: t('next'),
    of: t('of'),
    share: t('share'),
  };

  if (filtered.length === 0) {
    return (
      <div className="text-center py-20">
        <ImageIcon aria-hidden="true" className="w-12 h-12 mx-auto text-white/40 mb-4" />
        <p className="text-slate-300">{t('empty')}</p>
      </div>
    );
  }

  return (
    <>
      {/* Count pill */}
      <div className="flex justify-end mb-4">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-white/80 bg-white/10 border border-white/15 rounded-full px-3 py-1">
          {filtered.length} {t('photoCount')}
        </span>
      </div>

      {/* Uniform photo wall — every tile identical, calm rhythm */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 pb-28">
        {filtered.map((p, i) => (
          <button
            key={p.src + i}
            onClick={() => setIndex(i)}
            className="group relative block w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-800 ring-1 ring-white/10 hover:ring-2 hover:ring-church-secondary transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-church-secondary"
            aria-label={`Open ${p.alt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.src}
              alt={p.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                <ZoomIn aria-hidden="true" className="w-5 h-5 text-white" />
              </div>
              {p.caption && (
                <p className="absolute bottom-3 left-3 right-3 text-white text-sm font-semibold text-left">
                  {p.caption}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {index >= 0 && (
        <Lightbox
          items={filtered}
          index={index}
          onClose={() => setIndex(-1)}
          onPrev={() => setIndex((i) => (i - 1 + filtered.length) % filtered.length)}
          onNext={() => setIndex((i) => (i + 1) % filtered.length)}
          onSelect={(i) => setIndex(i)}
          labels={labels}
        />
      )}
    </>
  );
}