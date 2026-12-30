import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations} from 'next-intl/server';
import {routing} from '@/i18n/routing';
import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingDonate from '@/components/FloatingDonate';
import DailyVerse from '@/components/DailyVerse';
import FloatingContact from '@/components/FloatingContact';
import ForceDefaultLocale from '@/components/ForceDefaultLocale';
import '../globals.css';
import {Analytics} from '@vercel/analytics/next';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'Meta'});
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://askokalehiwotchurch.org.et';

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t('title'),
      template: `%s | ${t('siteName')}`,
    },
    description: t('description'),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        am: '/am',
        'x-default': '/am',
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'am' ? 'am_ET' : 'en_US',
      url: `/${locale}`,
      siteName: t('siteName'),
      title: t('title'),
      description: t('description'),
      images: [{url: '/images/og-image.jpg', width: 1200, height: 630}],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: ['/images/og-image.jpg'],
    },
    robots: {index: true, follow: true},
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  if (!routing.locales.includes(locale as 'en' | 'am')) notFound();

  const messages = await getMessages();
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://askokalehiwotchurch.org.et';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Church',
    name: 'Asko Kale Hiwot Church',
    alternateName: 'አስኮ ቃለ ህይወት ቤተክርስቲያን',
    url: siteUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    telephone: '+251112700173',
    email: 'askokalehiwotechurch@gmail.com',
  };

  return (
    <html lang={locale}>
      <body className="min-h-screen flex flex-col">
        <Analytics />
        <ForceDefaultLocale />
        <a href="#main-content" className="skip-link">
          {locale === 'am' ? 'ወደ ዋና ይዘት ዝለል' : 'Skip to main content'}
        </a>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer />
          <FloatingDonate />
          <FloatingContact />
          <DailyVerse variant='float' />
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
        />
      </body>
    </html>
  );
}