'use client';
import {useTranslations, useLocale} from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {useState, useEffect} from 'react';
import {Menu, X, Languages, Church, Heart} from 'lucide-react';

export default function Header() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const nav = [
    {href: '', label: t('home')},
    {href: '/about', label: t('about')},
    {href: '/events', label: t('events')},
    {href: '/sermons', label: t('sermons')},
    {href: '/gallery', label: t('gallery')},
    {href: '/contact', label: t('contact')},
  ];

  const isActive = (href: string) => {
    const target = `/${locale}${href}`;
    return href === ''
      ? pathname === `/${locale}` || pathname === `/${locale}/`
      : pathname === target || pathname.startsWith(target + '/');
  };

  const switchLocale = (newLocale: string) => {
    const parts = pathname.split('/');
    parts[1] = newLocale;
    return parts.join('/') || `/${newLocale}`;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link
  href={`/${locale}`}
  className="flex items-center gap-3 group"
  aria-label="Asko Kale Hiwot Church — Home"
>
  <div className="w-10 h-10 rounded-lg bg-white p-1.5 shadow-sm flex items-center justify-center shrink-0">
    <Image
      src="/images/logo.png"
      alt="Asko Kale Hiwot Church Logo"
      width={36}
      height={36}
      className="object-contain w-full h-full"
      priority
    />
  </div>
  <span
    className={`font-display font-bold text-lg transition-colors ${
      scrolled ? 'text-church-primary' : 'text-white'
    }`}
  >
    Asko Kale Hiwot Church
  </span>
</Link>
          <div
            className={`p-2 rounded-lg transition-colors ${
              scrolled ? 'bg-church-primary text-white' : 'bg-white/10 text-white backdrop-blur-sm'
            }`}
          >
            <Church aria-hidden="true" className="w-6 h-6" />
          </div>
          <span
            className={`font-display font-bold text-lg transition-colors ${
              scrolled ? 'text-church-primary' : 'text-white'
            }`}
          >
            Asko Kale Hiwot
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`text-sm font-medium transition-colors relative group ${
                scrolled ? 'text-slate-700 hover:text-church-primary' : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-church-secondary transition-all ${
                  isActive(item.href) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Donate button */}
          <Link
            href={`/${locale}/donate`}
            aria-label={t('donate')}
            className={`hidden sm:inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all ${
              scrolled
                ? 'bg-church-secondary text-church-dark hover:bg-church-secondary-light shadow-md'
                : 'bg-church-secondary/90 text-church-dark hover:bg-church-secondary shadow-md backdrop-blur-sm'
            }`}
          >
            <Heart aria-hidden="true" className="w-4 h-4" />
            {t('donate')}
          </Link>

          <Link
            href={switchLocale(locale === 'en' ? 'am' : 'en')}
            lang={locale === 'en' ? 'am' : 'en'}
            hrefLang={locale === 'en' ? 'am' : 'en'}
            aria-label={locale === 'en' ? 'Switch to Amharic' : 'Switch to English'}
            className={`text-sm font-medium px-4 py-2 rounded-full border transition-all flex items-center gap-1.5 ${
              scrolled
                ? 'border-slate-200 text-slate-700 hover:bg-church-light'
                : 'border-white/30 text-white hover:bg-white/10 backdrop-blur-sm'
            }`}
          >
            <Languages aria-hidden="true" className="w-4 h-4" />
            {locale === 'en' ? 'አማርኛ' : 'EN'}
          </Link>

          <button
            type="button"
            className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-slate-700' : 'text-white'}`}
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X aria-hidden="true" className="w-6 h-6" /> : <Menu aria-hidden="true" className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-[28rem]' : 'max-h-0'}`}
      >
        <nav className="bg-white shadow-xl mx-4 mt-2 rounded-xl p-2 space-y-1" aria-label="Mobile navigation">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className="block px-4 py-3 rounded-lg text-slate-700 hover:bg-church-light font-medium"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={`/${locale}/donate`}
            onClick={() => setOpen(false)}
            className="block px-4 py-3 rounded-lg bg-church-secondary text-church-dark font-semibold text-center"
          >
            {t('donate')}
          </Link>
        </nav>
      </div>
    </header>
  );
}