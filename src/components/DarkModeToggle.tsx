'use client';
import {useEffect, useState} from 'react';
import {Moon, Sun} from 'lucide-react';

function readInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('theme') === 'dark';
}

export default function DarkModeToggle() {
  const [dark, setDark] = useState<boolean>(readInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((d) => !d)}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
    >
      {dark ? <Sun aria-hidden="true" className="w-5 h-5" /> : <Moon aria-hidden="true" className="w-5 h-5" />}
    </button>
  );
}