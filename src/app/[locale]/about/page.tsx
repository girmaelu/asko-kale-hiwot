import {getTranslations} from 'next-intl/server';
import Link from 'next/link';
import {BookOpen, Heart, Users, Cross, Shield, Star} from 'lucide-react';

export default async function AboutPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations('About');

  const beliefs = [
    {icon: Cross, title: t('belief1Title'), desc: t('belief1Desc')},
    {icon: BookOpen, title: t('belief2Title'), desc: t('belief2Desc')},
    {icon: Heart, title: t('belief3Title'), desc: t('belief3Desc')},
    {icon: Users, title: t('belief4Title'), desc: t('belief4Desc')},
  ];

  const stats = [
    {value: '1000+', label: t('statsMembers')},
    {value: '30+', label: t('statsYears')},
    {value: '6', label: t('statsMinistries')},
    {value: '+', label: t('statsVolunteers')},
  ];

  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-church-primary via-church-primary-light to-church-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-church-secondary rounded-full blur-3xl" />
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

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-church-primary text-center">
            {t('storyTitle')}
          </h2>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed text-center">
            {t('story')}
          </p>
          <div className="mt-6 text-center">
            <Link
              href={`/${locale}/events`}
              className="text-church-primary font-semibold underline underline-offset-2 hover:text-church-primary-dark"
            >
              {locale === 'am' ? 'የአስኮ ቃለ ህይወት ቤተክርስቲያንን ታሪክ ያንብቡ' : 'Read Asko Kale Hiwot Church History'}
            </Link>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-church-light">
        <div className="max-w-6xl mx-auto px-4 grid gap-8 md:grid-cols-2">
          <div className="bg-white rounded-2xl p-10 shadow-sm border border-slate-100">
            <div className="w-14 h-14 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center">
              <Star aria-hidden="true" className="w-7 h-7" />
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold text-church-primary">
              {t('missionTitle')}
            </h3>
            <p className="mt-3 text-slate-600 leading-relaxed">{t('mission')}</p>
          </div>

          <div className="bg-white rounded-2xl p-10 shadow-sm border border-slate-100">
            <div className="w-14 h-14 rounded-xl bg-church-secondary/10 text-church-secondary flex items-center justify-center">
              <Shield aria-hidden="true" className="w-7 h-7" />
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold text-church-primary">
              {t('visionTitle')}
            </h3>
            <p className="mt-3 text-slate-600 leading-relaxed">{t('vision')}</p>
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-church-primary text-center">
            {t('beliefsTitle')}
          </h2>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {beliefs.map((b, i) => {
              const Icon = b.icon;
              return (
                <div key={i} className="flex gap-5 p-6 rounded-2xl hover:bg-church-light transition-colors">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center">
                    <Icon aria-hidden="true" className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-church-primary">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-slate-600 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-church-primary">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={i}>
                <p className="font-display text-4xl md:text-5xl font-bold text-church-secondary">
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-slate-300 uppercase tracking-wider">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-church-primary">
            {t('leadershipTitle')}
          </h2>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            {t('leadershipBody')}
          </p>
        </div>
      </section>
    </>
  );
}