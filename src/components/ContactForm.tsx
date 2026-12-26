'use client';
import {useTranslations} from 'next-intl';
import {useState} from 'react';
import {Send, CheckCircle, AlertCircle} from 'lucide-react';

export default function ContactForm() {
  const t = useTranslations('Contact');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT!, {
        method: 'POST',
        body: data,
        headers: {Accept: 'application/json'},
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate={false}>
      {/* Honeypot spam trap */}
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label htmlFor="contact-name" className="sr-only">
          {t('namePlaceholder')}
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          placeholder={t('namePlaceholder')}
          required
          autoComplete="name"
          className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-church-primary/30 focus:border-church-primary"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="sr-only">
          {t('emailPlaceholder')}
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          placeholder={t('emailPlaceholder')}
          required
          autoComplete="email"
          className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-church-primary/30 focus:border-church-primary"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="sr-only">
          {t('messagePlaceholder')}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder={t('messagePlaceholder')}
          required
          className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-church-primary/30 focus:border-church-primary"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full inline-flex items-center justify-center gap-2 bg-church-primary hover:bg-church-primary-dark text-white font-semibold px-6 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-60"
      >
        <Send aria-hidden="true" className="w-4 h-4" />
        {status === 'sending' ? t('sending') : t('send')}
      </button>

      <div aria-live="polite" role="status">
        {status === 'success' && (
          <p className="flex items-center gap-2 text-green-700 text-sm bg-green-50 border border-green-200 rounded-lg px-4 py-3">
            <CheckCircle aria-hidden="true" className="w-4 h-4" /> {t('success')}
          </p>
        )}
        {status === 'error' && (
          <p className="flex items-center gap-2 text-red-700 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            <AlertCircle aria-hidden="true" className="w-4 h-4" /> {t('error')}
          </p>
        )}
      </div>
    </form>
  );
}