'use client';
import {useEffect} from 'react';
import {usePathname, useRouter} from 'next/navigation';

export default function ForceDefaultLocale() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Only once per session, and only if no explicit language choice was made
    if (typeof window === 'undefined') return;
    const chosen = sessionStorage.getItem('localeChosen');
    if (chosen) return;

    // If we accidentally landed on /en at first load, send to /am once
    if (pathname === '/en' || pathname === '/en/' || pathname.startsWith('/en/')) {
      sessionStorage.setItem('localeChosen', '1');
      const rest = pathname.replace(/^\/en/, '');
      router.replace(`/am${rest || ''}`);
    } else {
      sessionStorage.setItem('localeChosen', '1');
    }
  }, [pathname, router]);

  return null;
}