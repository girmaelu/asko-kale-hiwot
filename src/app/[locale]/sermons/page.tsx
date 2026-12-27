import {getTranslations} from 'next-intl/server';
import {PlayCircle, Mic, Clock, User} from 'lucide-react';

export default async function SermonsPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations('Sermons');

  const sermons = [
    {
      title: locale === 'am' ? 'በእምነት መራመድ' : 'Walking in Faith',
      speaker: locale === 'am' ? 'ጳጳስ ዮሐንስ' : 'Pastor Yohannes',
      date: locale === 'am' ? 'ታህሳስ 20, 2026' : 'Dec 20, 2026',
      duration: '42 min',
      series: locale === 'am' ? 'ተከታታይ ትምህርት' : 'Faith Series',
    },
    {
      title: locale === 'am' ? 'የጸጋ ሕይወት' : 'The Life of Grace',
      speaker: locale === 'am' ? 'ጳጳስ ዳንኤል' : 'Pastor Daniel',
      date: locale === 'am' ? 'ታህሳስ 13, 2026' : 'Dec 13, 2026',
      duration: '38 min',
      series: locale === 'am' ? 'ተከታታይ ትምህርት' : 'Grace Series',
    },
    {
      title: locale === 'am' ? 'ቤተሰብ በክርስቶስ' : 'Family in Christ',
      speaker: locale === 'am' ? 'ጳጳስ ሳሙኤል' : 'Pastor Samuel',
      date: locale === 'am' ? 'ታህሳስ 6, 2026' : 'Dec 6, 2026',
      duration: '45 min',
      series: locale === 'am' ? 'ቤተሰብ' : 'Family Series',
    },
    {
      title: locale === 'am' ? 'ጸሎት እና ኃይል' : 'Prayer and Power',
      speaker: locale === 'am' ? 'ጳጳስ ዮሐንስ' : 'Pastor Yohannes',
      date: locale === 'am' ? 'ህዳር 29, 2026' : 'Nov 29, 2026',
      duration: '50 min',
      series: locale === 'am' ? 'ጸሎት' : 'Prayer Series',
    },
  ];

  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-church-primary via-church-primary-light to-church-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-church-secondary rounded-full blur-3xl" />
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
          <h2 className="font-display text-3xl font-bold text-church-primary mb-10">
            {t('recentTitle')}
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {sermons.map((s, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border border-slate-100 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center shrink-0 group-hover:bg-church-primary group-hover:text-white transition-colors">
                    <PlayCircle aria-hidden="true" className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-semibold uppercase tracking-wider text-church-secondary">
                      {s.series}
                    </span>
                    <h3 className="font-display text-xl font-bold text-church-primary mt-1">
                      {s.title}
                    </h3>
                    <div className="mt-3 space-y-1.5 text-sm text-slate-600">
                      <p className="flex items-center gap-2">
                        <User aria-hidden="true" className="w-4 h-4 text-church-primary" />
                        {s.speaker}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock aria-hidden="true" className="w-4 h-4 text-church-primary" />
                        {s.date} · {s.duration}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}