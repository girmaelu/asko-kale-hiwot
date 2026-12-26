import Link from 'next/link';
import {useTranslations, useLocale} from 'next-intl';

export default function NotFound() {
  const t = useTranslations('NotFound');
  const locale = useLocale();
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="font-display text-7xl font-bold text-church-primary">404</p>
        <h1 className="mt-4 font-display text-2xl md:text-3xl font-bold text-slate-900">{t('title')}</h1>
        <p className="mt-3 text-slate-600 max-w-md mx-auto">{t('desc')}</p>
        <Link
          href={`/${locale}`}
          className="mt-8 inline-flex items-center gap-2 bg-church-primary hover:bg-church-primary-dark text-white font-semibold px-6 py-3 rounded-full transition"
        >
          {t('back')}
        </Link>
      </div>
    </div>
  );
}