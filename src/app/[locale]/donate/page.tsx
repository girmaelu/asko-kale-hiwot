import {getTranslations} from 'next-intl/server';
import {Heart, Smartphone, Landmark, Users, CheckCircle} from 'lucide-react';

export default async function DonatePage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations('Donation');

  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-church-primary via-church-primary-light to-church-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-church-secondary rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <Heart aria-hidden="true" className="w-10 h-10 mx-auto text-church-secondary-light mb-4" />
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white">{t('title')}</h1>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-lg text-slate-700 leading-relaxed">{t('body')}</p>
        </div>
      </section>

      <section className="py-16 bg-church-light">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-church-primary text-center mb-12">
            {t('methodsTitle')}
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Telebirr */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
              <div className="w-14 h-14 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center">
                <Smartphone aria-hidden="true" className="w-7 h-7" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-church-primary">{t('telebirr')}</h3>
              <p className="mt-3 text-2xl font-bold text-slate-800">{t('telebirrNumber')}</p>
            </div>

            {/* Bank */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
              <div className="w-14 h-14 rounded-xl bg-church-secondary/10 text-church-secondary flex items-center justify-center">
                <Landmark aria-hidden="true" className="w-7 h-7" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-church-primary">{t('bank')}</h3>
              <div className="mt-3 text-slate-700 space-y-1 text-sm">
                <p><strong>{t('bankName')}</strong></p>
                <p>{t('bankHolder')}</p>
                <p className="font-mono text-base text-slate-900">{t('bankAccount')}</p>
              </div>
            </div>

            {/* In Person */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
              <div className="w-14 h-14 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center">
                <Users aria-hidden="true" className="w-7 h-7" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-church-primary">{t('inPerson')}</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{t('inPersonDesc')}</p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="inline-flex items-center gap-2 text-church-primary font-semibold">
              <CheckCircle aria-hidden="true" className="w-5 h-5" />
              {t('thanks')}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}