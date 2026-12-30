import {getTranslations} from 'next-intl/server';
import GalleryClient from '@/components/gallery/GalleryClient';

export default async function GalleryPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations('Gallery');

  return (
    <section className="relative bg-church-primary pt-24 pb-20 overflow-hidden">
      {/* soft glow blobs */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] bg-church-secondary/15 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute top-10 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 bg-church-primary-light/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Slim welcome strip — only label + title */}
        <div className="text-center mb-10 md:mb-12">
          <p className="text-church-secondary-light font-semibold tracking-[0.2em] uppercase text-[11px] md:text-xs">
            {t('landingLabel')}
          </p>
          <h1 className="mt-2 font-display text-3xl md:text-5xl font-bold text-white">
            {t('landingTitle')}
          </h1>
        </div>

        <GalleryClient />
      </div>
    </section>
  );
}