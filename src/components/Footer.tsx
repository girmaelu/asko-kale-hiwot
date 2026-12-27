import {useTranslations, useLocale} from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import {MapPin, Phone, Clock} from 'lucide-react';

function FacebookIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
    </svg>
  );
}

function InstagramIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.6 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-3.2 1.6-4.8 4.9-4.9 1.3-.1 1.7-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-9.6a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z" />
    </svg>
  );
}

function TelegramIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.9 0C5.3 0 0 5.3 0 11.9s5.3 11.9 11.9 11.9 11.9-5.3 11.9-11.9S18.5 0 11.9 0zm5.8 8.1l-2 9.4c-.1.7-.6.9-1.2.6l-3.3-2.4-1.6 1.5c-.2.2-.3.3-.7.3l.2-3.3 6-5.4c.3-.2 0-.3-.4-.1l-7.4 4.7-3.2-1c-.7-.2-.7-.7.1-1l12.5-4.8c.6-.2 1.1.1.9.9z" />
    </svg>
  );
}

export default function Footer() {
  const t = useTranslations('Footer');
  const locale = useLocale();

  const socials = [
    {href: 'https://facebook.com/yourpage', icon: FacebookIcon, label: 'Facebook'},
    {href: 'https://youtube.com/@yourchannel', icon: YoutubeIcon, label: 'YouTube'},
    {href: 'https://instagram.com/yourpage', icon: InstagramIcon, label: 'Instagram'},
    {href: 'https://t.me/yourchannel', icon: TelegramIcon, label: 'Telegram'},
  ];

  const links = [
    {href: '/about', label: t('about')},
    {href: '/events', label: t('events')},
    {href: '/sermons', label: t('sermons')},
    {href: '/gallery', label: t('gallery')},
    {href: '/contact', label: t('contact')},
    {href: '/donate', label: t('donate')},
    {href: '/privacy', label: t('privacy')},
    {href: '/terms', label: t('terms')},
  ];

  return (
    <footer className="bg-church-dark text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link href={`/${locale}`} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0">
              <Image
                src="/images/logo.png"
                alt="Asko Kale Hiwot Church Logo"
                width={36}
                height={36}
                className="object-contain w-full h-full"
              />
            </div>
            <span className="font-display font-bold text-lg text-white">
              Asko Kale Hiwot Church
            </span>
          </Link>

          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {t('tagline')}
          </p>

          <div className="flex gap-3 mt-6">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-church-secondary hover:text-church-dark text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            {t('quickLinks')}
          </h3>
          <ul className="space-y-3 text-sm">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={`/${locale}${item.href}`}
                  className="text-slate-400 hover:text-church-secondary transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            {t('contact')}
          </h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin aria-hidden="true" className="w-4 h-4 mt-0.5 text-church-secondary shrink-0" />
              <span>{t('address')}</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone aria-hidden="true" className="w-4 h-4 mt-0.5 text-church-secondary shrink-0" />
              <span>{t('phone')}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            {t('serviceTimes')}
          </h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <Clock aria-hidden="true" className="w-4 h-4 mt-0.5 text-church-secondary shrink-0" />
              <div>
                <p className="text-white font-medium">{t('sunday')}</p>
                <p>4:00 - 6:00</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {t('churchName')}. {t('rights')}
          </p>
          <p>{t('madeWith')}</p>
        </div>
      </div>
    </footer>
  );
}