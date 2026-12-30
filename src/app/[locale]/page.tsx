import {getTranslations} from 'next-intl/server';
import Link from 'next/link';
import Image from 'next/image';
import {Clock, MapPin, Calendar, ArrowRight, Heart, BookOpen, Users} from 'lucide-react';
import DailyVerse from '@/components/DailyVerse';

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3939.938787670032!2d38.6870192!3d9.0693414!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b885a16b90777%3A0x634a5e803263a7f!2sAsko%20Kale%20Hiwote%20Church!5e0!3m2!1sen!2set!4v1798405134634!5m2!1sen!2set';

export default async function HomePage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations('Home');

  const services = [
    {day: t('sunday'), time: t('sundayTime'), desc: t('sundayDesc'), icon: Calendar},
    {day: t('sunday'), time: t('sundayYouthTime'), desc: t('sundayYouthDesc'), icon: Users},
    {day: t('wednesday'), time: t('wednesdayTime'), desc: t('wednesdayDesc'), icon: Clock},
    {day: t('thursday'), time: t('thursdayTime'), desc: t('thursdayDesc'), icon: BookOpen},
    {day: t('saturday'), time: t('saturdayTime'), desc: t('saturdayDesc'), icon: Heart},
    {day: t('saturday'), time: t('saturdayTeensTime'), desc: t('saturdayTeensDesc'), icon: Users},
    {day: t('saturday'), time: t('saturdaySistersTime'), desc: t('saturdaySistersDesc'), icon: Heart},
  ];

  const values = [
    {icon: Heart, title: t('valueFaith'), desc: t('valueFaithDesc')},
    {icon: Users, title: t('valueCommunity'), desc: t('valueCommunityDesc')},
    {icon: BookOpen, title: t('valueWord'), desc: t('valueWordDesc')},
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-church-dark/80 via-church-dark/70 to-church-dark/90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-church-secondary-light text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-church-secondary animate-pulse" />
            {t('badge')}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight">
            {t('welcome')}
          </h1>

          <p className="mt-6 text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
            {t('subtitle')}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${locale}/about`}
              className="group bg-church-secondary hover:bg-church-secondary-light text-church-dark font-semibold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 justify-center"
            >
              {t('learnMore')}
              <ArrowRight aria-hidden="true" className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="border-2 border-white/40 hover:bg-white hover:text-church-dark text-white font-semibold px-8 py-4 rounded-full transition-all justify-center"
            >
              {t('planVisit')}
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      <DailyVerse />

      {/* WELCOME / INTRO */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-church-primary font-semibold tracking-wider uppercase text-sm">
            {t('introLabel')}
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-church-primary">
            {t('introTitle')}
          </h2>
          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {t('introBody')}
          </p>
        </div>
      </section>

      {/* SERVICE TIMES */}
      <section className="py-20 md:py-28 bg-church-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-church-primary font-semibold tracking-wider uppercase text-sm">
              {t('joinUsLabel')}
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-church-primary">
              {t('serviceTimes')}
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={i}
                  className="group bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center group-hover:bg-church-primary group-hover:text-white transition-colors">
                    <Icon aria-hidden="true" className="w-7 h-7" />
                  </div>
                  <p className="mt-5 text-church-primary font-semibold text-sm uppercase tracking-wide">
                    {s.day}
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-church-primary">
                    {s.time}
                  </p>
                  <p className="mt-2 text-slate-600">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-church-primary font-semibold tracking-wider uppercase text-sm">
              {t('valuesLabel')}
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-church-primary">
              {t('valuesTitle')}
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="text-center p-6">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-church-primary/10 text-church-primary flex items-center justify-center">
                    <Icon aria-hidden="true" className="w-8 h-8" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-church-primary">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISIT US — GOOGLE MAP */}
      <section className="py-20 md:py-28 bg-church-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-church-primary font-semibold tracking-wider uppercase text-sm">
              {t('ctaButton')}
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-church-primary">
              {t('ctaTitle')}
            </h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              {t('ctaBody')}
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white">
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="480"
              style={{border: 0}}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Asko Kale Hiwote Church Location"
              className="w-full"
            />
          </div>

          <div className="mt-8 text-center">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 bg-church-primary hover:bg-church-primary-dark text-white font-semibold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <MapPin aria-hidden="true" className="w-5 h-5" />
              {t('ctaButton')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}