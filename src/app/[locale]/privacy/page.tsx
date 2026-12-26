import {getTranslations} from 'next-intl/server';

export default async function PrivacyPage() {
  const t = await getTranslations('Legal');
  return (
    <div className="max-w-3xl mx-auto px-4 py-32">
      <h1 className="font-display text-4xl font-bold text-church-primary">{t('privacyTitle')}</h1>
      <div className="mt-6 space-y-4 text-slate-600 leading-relaxed">
        <p>{t('privacyIntro')}</p>
        <p>{t('privacyData')}</p>
        <p>{t('privacyContact')}</p>
      </div>
    </div>
  );
}