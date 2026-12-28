'use client';
import {useTranslations, useLocale} from 'next-intl';
import {useState} from 'react';
import Image from 'next/image';
import {Image as ImageIcon} from 'lucide-react';

export default function GalleryPage() {
  const t = useTranslations('Gallery');
  const locale = useLocale();
  const [filter, setFilter] = useState('all');

  const photos = [
    {src: '/images/gallery/worship-1.jpg', category: 'worship', alt: 'Sunday worship service'},
    {src: '/images/gallery/worship-2.jpg', category: 'worship', alt: 'Praise and prayer'},
    {src: '/images/gallery/event-1.jpg', category: 'events', alt: 'Church event'},
    {src: '/images/gallery/event-2.jpg', category: 'events', alt: 'Community gathering'},
	{src: '/images/gallery/event-3.jpg', category: 'events', alt: '25th Year'},
    {src: '/images/gallery/community-1.jpg', category: 'community', alt: 'Community outreach'},
    {src: '/images/gallery/community-2.jpg', category: 'community', alt: 'Youth fellowship'},
	{src: '/images/gallery/community-3.jpg', category: 'community', alt: 'Children fellowship'},
	{src: '/images/gallery/community-4.jpg', category: 'community', alt: 'Youth fellowship'},
  ];

  const filters = [
    {key: 'all', label: t('filterAll')},
    {key: 'worship', label: t('filterWorship')},
    {key: 'events', label: t('filterEvents')},
    {key: 'community', label: t('filterCommunity')},
  ];

  const filtered = filter === 'all' ? photos : photos.filter((p) => p.category === filter);

  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-church-primary via-church-primary-light to-church-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-church-secondary rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <p className="text-church-secondary-light font-semibold tracking-wider uppercase text-sm">
            {t('label')}
          </p>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold text-white">
            {t('title')}
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </section>

      <section className="py-16 bg-church-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === f.key
                    ? 'bg-church-primary text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-church-primary/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-slate-500 py-12">{t('empty')}</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 group"
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}