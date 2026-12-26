import {getTranslations} from 'next-intl/server';
import {Calendar, Clock, MapPin, ArrowRight} from 'lucide-react';

export default async function EventsPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations('Events');
  const tHome = await getTranslations('Home');

  const events = [1, 2, 3, 4].map(n => ({
    title: t(`events.${n}.title` as any),
    date: t(`events.${n}.date` as any),
    time: t(`events.${n}.time` as any),
    location: t(`events.${n}.location` as any),
    desc: t(`events.${n}.desc` as any),
  }));

  return (
    <>
      {/* Page Header */}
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
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-church-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            {events.map((e, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center group-hover:bg-church-primary group-hover:text-white transition-colors">
                    <Calendar aria-hidden="true" className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-church-secondary/10 text-church-secondary">
                    {e.date}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-church-primary">
                  {e.title}
                </h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{e.desc}</p>

                <div className="mt-6 space-y-2 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Clock aria-hidden="true" className="w-4 h-4 text-church-secondary" />
                    <span>{e.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin aria-hidden="true" className="w-4 h-4 text-church-secondary" />
                    <span>{e.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-church-primary">
            {tHome('ctaTitle')}
          </h2>
          <p className="mt-4 text-lg text-slate-600">{tHome('ctaBody')}</p>
          <a
            href={`/${locale}/contact`}
            className="mt-8 inline-flex items-center gap-2 bg-church-primary hover:bg-church-primary-light text-white font-semibold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            {tHome('ctaButton')}
            <ArrowRight aria-hidden="true" className="w-4 h-4" />
          </a>
        </div>
      </section>
    </>
  );
}