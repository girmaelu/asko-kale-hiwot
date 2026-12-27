'use client';
import Link from 'next/link';
import {useLocale, useTranslations} from 'next-intl';
import {Heart} from 'lucide-react';

export default function FloatingDonate() {
  const locale = useLocale();
  const t = useTranslations('Nav');
  return (
    <Link
      href={`/${locale}/donate`}
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 bg-church-secondary hover:bg-church-secondary-light text-church-dark font-semibold px-5 py-3 rounded-full shadow-2xl transition-all hover:-translate-y-1"
      aria-label={t('donate')}
    >
      <Heart aria-hidden="true" className="w-5 h-5" />
      <span className="hidden sm:inline">{t('donate')}</span>
    </Link>
  );
}