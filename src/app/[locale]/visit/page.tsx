import {getTranslations} from 'next-intl/server';
import Link from 'next/link';
import {MapPin, Clock, Users, Heart, ArrowRight} from 'lucide-react';

export default async function VisitPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations('Visit');

  const steps = [
    {icon: MapPin, title: t('step1Title'), desc: t('step1Desc')},
    {icon: Clock, title: t('step2Title'), desc: t('step2Desc')},
    {icon: Users, title: t('step3Title'), desc: t('step3Desc')},
    {icon: Heart, title: t('step4Title'), desc: t('step4Desc')},
  ];

  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-church-primary via-church-primary-light to-church-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-church-secondary rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <p className="text-church-secondary-light font-semibold tracking-wider uppercase text-sm">
            {t('label')}
          </p>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold text-white">
            {t('title')}
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-church-primary text-center mb-12">
            {t('stepsTitle')}
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="bg-church-light rounded-2xl p-8 flex gap-5">
                  <div className="w-14 h-14 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center shrink-0">
                    <Icon aria-hidden="true" className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-church-primary">{s.title}</h3>
                    <p className="mt-2 text-slate-600 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-church-light">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h2 className="font-display text-2xl font-bold text-church-primary mb-4">
              {t('faqTitle')}
            </h2>
            <div className="space-y-4 text-slate-600">
              <div>
                <p className="font-semibold text-slate-800">{t('faq1Q')}</p>
                <p className="mt-1">{t('faq1A')}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-800">{t('faq2Q')}</p>
                <p className="mt-1">{t('faq2A')}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-800">{t('faq3Q')}</p>
                <p className="mt-1">{t('faq3A')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-church-primary">{t('ctaTitle')}</h2>
          <p className="mt-4 text-lg text-slate-600">{t('ctaBody')}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://maps.app.goo.gl/4SF6mucyKYHTBzts9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-church-secondary hover:bg-church-secondary-light text-church-dark font-semibold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 justify-center"
            >
              <MapPin aria-hidden="true" className="w-5 h-5" />
              {t('directions')}
            </a>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 border-2 border-church-primary text-church-primary hover:bg-church-primary hover:text-white font-semibold px-8 py-4 rounded-full transition-all justify-center"
            >
              {t('contactUs')}
              <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}