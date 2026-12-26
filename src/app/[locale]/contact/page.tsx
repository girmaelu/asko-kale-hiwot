import {getTranslations} from 'next-intl/server';
import {MapPin, Phone, Mail, Clock} from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export default async function ContactPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations('Contact');

  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-church-primary via-church-primary-light to-church-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-church-secondary rounded-full blur-3xl" />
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

      {/* Contact Content */}
      <section className="py-20 bg-church-light">
        <div className="max-w-6xl mx-auto px-4 grid gap-10 lg:grid-cols-2">
          {/* Info cards */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center">
                <MapPin aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-church-primary">{t('addressLabel')}</h3>
                <p className="mt-1 text-slate-600">{t('address')}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center">
                <Phone aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-church-primary">{t('phoneLabel')}</h3>
                <a href={`tel:${t('phone')}`} className="mt-1 text-slate-600 hover:text-church-primary">
                  {t('phone')}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center">
                <Mail aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-church-primary">{t('emailLabel')}</h3>
                <a href={`mailto:${t('email')}`} className="mt-1 text-slate-600 hover:text-church-primary">
                  {t('email')}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-church-secondary/10 text-church-secondary flex items-center justify-center">
                <Clock aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-church-primary">{t('hoursLabel')}</h3>
                <p className="mt-1 text-slate-600">{t('hours')}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h2 className="font-display text-2xl font-bold text-church-primary">
              {t('formTitle')}
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}