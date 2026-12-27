import {getTranslations} from 'next-intl/server';
import {Landmark, Users, CheckCircle} from 'lucide-react';
import {
  TelebirrIcon,
  BirhanBankIcon,
  CbeIcon,
  AwashBankIcon,
  AbyssiniaBankIcon,
  DashenBankIcon,
  OromiaBankIcon,
} from '@/components/BankIcons';

export default async function DonatePage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations('Donation');

  const bankList = [
    {key: 'birhan', Icon: BirhanBankIcon},
    {key: 'cbe', Icon: CbeIcon},
    {key: 'awash', Icon: AwashBankIcon},
    {key: 'abyssinia', Icon: AbyssiniaBankIcon},
    {key: 'dashen', Icon: DashenBankIcon},
    {key: 'oromia', Icon: OromiaBankIcon},
  ];

  const isAm = locale === 'am';

  return (
    <>
      {/* TOP HERO — Big 1177 + subtitle */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-church-primary via-church-primary-light to-church-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-church-secondary rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          {/* Big 1177 */}
          <div className="inline-block">
            <span className="font-display text-7xl sm:text-8xl md:text-9xl font-black text-church-secondary drop-shadow-lg tracking-tight">
              {t('heroShortCode')}
            </span>
          </div>

          {/* Subtitle: ንግድ ባንክ (violet) ወይም ብርሃን ባንክ (golden) */}
          <p className="mt-4 text-xl sm:text-2xl md:text-3xl font-bold">
            <span className="text-violet-400">{t('heroSubtitlePrefix')}</span>{' '}
            <span className="text-slate-300 font-normal text-lg md:text-xl">{t('heroSubtitleMiddle')}</span>{' '}
            <span className="text-church-secondary">{t('heroSubtitleSuffix')}</span>
          </p>

          <p className="mt-6 text-base md:text-lg text-slate-300 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-lg text-slate-700 leading-relaxed">{t('body')}</p>
        </div>
      </section>

      {/* BANK ACCOUNTS — now UP */}
      <section className="py-16 bg-church-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-church-primary">
              {t('banksTitle')}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {t('accountHolder')}: <strong className="text-slate-700">{t('accountHolderName')}</strong>
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bankList.map(({key, Icon}) => {
              const name = t(`banks.${key}.name` as any);
              const account = t(`banks.${key}.account` as any);
              const shortCode = t(`banks.${key}.shortCode` as any);
              return (
                <div
                  key={key}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="w-11 h-11 rounded-lg shrink-0" />
                    <h3 className="font-semibold text-church-primary leading-tight text-lg">{name}</h3>
                  </div>

                  <p className="text-xs uppercase tracking-wider text-slate-400">
                    {isAm ? 'የሂሳብ ቁጥር' : 'Account Number'}
                  </p>
                  <p className="font-mono text-lg font-bold text-slate-900 break-all mt-1">
                    {account}
                  </p>

                  {shortCode && (
                    <p className="mt-3 text-sm text-slate-600">
                      <span className="text-slate-400">{t('shortCode')}: </span>
                      <span className="font-semibold">{shortCode}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WAYS TO GIVE / METHODS — now DOWN */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-church-primary text-center mb-12">
            {t('methodsTitle')}
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Telebirr with official icon */}
            <div className="bg-church-light rounded-2xl p-8 shadow-sm border border-slate-100">
              <div className="flex items-center gap-4">
                <TelebirrIcon className="w-14 h-14 rounded-xl shrink-0" />
                <h3 className="font-display text-2xl font-bold text-church-primary">
                  {t('telebirr')}
                </h3>
              </div>
              <p className="mt-4 text-3xl font-bold text-slate-900 font-mono">
                {t('telebirrNumber')}
              </p>
            </div>

            {/* In Person */}
            <div className="bg-church-light rounded-2xl p-8 shadow-sm border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-church-primary/10 text-church-primary flex items-center justify-center shrink-0">
                  <Users aria-hidden="true" className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-church-primary">
                  {t('inPerson')}
                </h3>
              </div>
              <p className="mt-4 text-slate-600 leading-relaxed">{t('inPersonDesc')}</p>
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