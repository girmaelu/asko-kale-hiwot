'use client';
import {useState, useEffect, useMemo} from 'react';
import {usePathname} from 'next/navigation';
import {useTranslations, useLocale} from 'next-intl';
import {BookOpen, X} from 'lucide-react';

const VERSES = [
  {
    ref: 'John 3:16',
    en: 'For God so loved the world that he gave his only Son, so that everyone who believes in him may not perish but may have eternal life.',
    am: 'በእርሱ የሚያምን ሁሉ የዘላለም ሕይወት እንዲኖረው እንጂ እንዳይጠፋ እግዚአብሔር አንድያ ልጁን እስኪሰጥ ድረስ ዓለሙን እንዲሁ ወዶአልና።',
  },
  {
    ref: 'Psalm 23:1',
    en: 'The Lord is my shepherd, I shall not want.',
    am: 'እግዚአብሔር እረኛዬ ነው፥ የሚያሳጣኝም የለም።',
  },
  {
    ref: 'Philippians 4:13',
    en: 'I can do all things through him who strengthens me.',
    am: 'ኃይልን በሚሰጠኝ በክርስቶስ ሁሉን እችላለሁ።',
  },
  {
    ref: 'Romans 8:28',
    en: 'We know that all things work together for good for those who love God.',
    am: 'እግዚአብሔርንም ለሚወዱት እንደ አሳቡም ለተጠሩት ነገር ሁሉ ለበጎ እንዲደረግ እናውቃለን።',
  },
  {
    ref: 'Isaiah 41:10',
    en: 'Do not fear, for I am with you; do not be dismayed, for I am your God.',
    am: 'እኔ ከአንተ ጋር ነኝና አትፍራ፤ እኔ አምላክህ ነኝና አትደንግጥ፤ አበረታሃለሁ፥ እረዳህማለሁ፥ በጽድቄም ቀኝ ደግፌ እይዝሃለሁ።',
  },
  {
    ref: 'Jeremiah 29:11',
    en: 'I know the plans I have for you, says the Lord, plans for your welfare and not for harm, to give you a future with hope.',
    am: 'ለእናንተ የማስባትን አሳብ እኔ አውቃለሁ፤ ፍጻሜና ተስፋ እሰጣችሁ ዘንድ የሰላም አሳብ ነው እንጂ የክፉ ነገር አይደለም።',
  },
  {
    ref: 'Proverbs 3:5',
    en: 'Trust in the Lord with all your heart, and do not rely on your own insight.',
    am: 'በፍጹም ልብህ በእግዚአብሔር ታመን፥ በራስህም ማስተዋል አትደገፍ፤',
  },
  {
    ref: 'Matthew 11:28',
    en: 'Come to me, all you that are weary and are carrying heavy burdens, and I will give you rest.',
    am: 'እናንተ ደካሞች ሸክማችሁ የከበደ ሁሉ፥ ወደ እኔ ኑ፥ እኔም አሳርፋችኋለሁ።',
  },
  {
    ref: 'Psalm 46:1',
    en: 'God is our refuge and strength, a very present help in trouble.',
    am: 'አምላካችን መጠጊያችንና ኃይላችን፥ ባገኘን በታላቅ መከራም ረዳታችን ነው።',
  },
  {
    ref: 'Joshua 1:9',
    en: 'Be strong and courageous; do not be frightened or dismayed, for the Lord your God is with you wherever you go.',
    am: 'በምትሄድበት ሁሉ አምላክህ እግዚአብሔር ከአንተ ጋር ነውና ጽና፥ አይዞህ አትፍራ፥ አትደንግጥ ብዬ አላዘዝሁህምን?',
  },
];

export default function DailyVerse({variant = 'inline'}: {variant?: 'inline' | 'float'}) {
  const locale = useLocale();
  const t = useTranslations('Home');
  const pathname = usePathname();

  const isHome = pathname === '/' || pathname === '/am' || pathname === '/en' || pathname === '';
  const isGallery = pathname?.includes('/gallery');

  // Lazy initial dismissed state from localStorage (client only)
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('verseDismissed') === '1';
  });

  const [visible, setVisible] = useState(true);

  // Scroll hide only — no setState on mount
  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.body.scrollHeight - window.innerHeight;
      setVisible(scrolled < total - 400);
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem('verseDismissed', '1');
    } catch {}
  };

  // Stable day-of-year computation, computed inside useMemo (still safe — runs once on mount)
  const verse = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
    return VERSES[dayOfYear % VERSES.length];
  }, []);

  const text = locale === 'am' ? verse.am : verse.en;

  // Inline (Home)
  if (variant === 'inline') {
    return (
      <section className="py-12 md:py-16 bg-church-light border-y border-slate-100">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 text-church-primary font-semibold tracking-wider uppercase text-xs mb-4">
            <BookOpen aria-hidden="true" className="w-4 h-4" />
            {t('dailyVerseLabel')}
          </div>
          <blockquote className="font-display text-xl md:text-2xl text-church-primary italic leading-relaxed">
            “{text}”
          </blockquote>
          <p className="mt-4 text-sm text-slate-500 font-semibold tracking-wide">
            — {verse.ref}
          </p>
        </div>
      </section>
    );
  }

  // Floating pill (non-home pages, dismissible, not on gallery, not on mobile)
  if (dismissed || !visible || isHome || isGallery) return null;

  return (
    <div
      className="hidden sm:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-2xl px-4"
      role="status"
    >
      <div className="flex items-start gap-3 bg-church-dark/95 backdrop-blur text-white rounded-2xl shadow-2xl border border-white/10 px-5 py-3">
        <BookOpen aria-hidden="true" className="w-5 h-5 text-church-secondary shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="text-church-secondary-light text-[11px] font-semibold uppercase tracking-wider mb-1">
            {t('dailyVerseLabel')}
          </p>
          <p className="italic leading-snug">“{text}”</p>
          <p className="text-xs text-slate-400 mt-1">— {verse.ref}</p>
        </div>
        <button
          onClick={dismiss}
          aria-label="Dismiss verse"
          className="ml-2 w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center shrink-0"
        >
          <X aria-hidden="true" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}