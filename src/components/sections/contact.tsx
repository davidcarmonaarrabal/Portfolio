'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { CheckCircle2, Loader2, Mail, Phone, Send, XCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import FadeIn from '@/components/animations/fade-in';
import SectionHeading from '@/components/section-heading';
import IsoGrid from '@/components/brand/iso-grid';
import { contactInfo } from '@/data/contact';

type Status = 'idle' | 'loading' | 'success' | 'error';
const emptyForm = { name: '', email: '', message: '', website: '' };

const inputClass =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground transition placeholder:text-muted-foreground/60 focus:border-brand focus:ring-4 focus:ring-brand/15 focus:outline-none';

export default function Contact() {
  const t = useTranslations('contact');
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
      setForm(emptyForm);
    } catch {
      setStatus('error');
    }
  };

  const details = [
    { icon: Mail, label: t('emailLabel'), value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    {
      icon: Phone,
      label: t('phoneLabel'),
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone.replace(/\s/g, '')}`,
    },
  ];

  return (
    <section id="contact" className="relative py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-muted/50 dark:bg-card/40" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <FadeIn>
            <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} align="left" className="mb-10" />

            <ul className="space-y-3">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition hover:border-brand-bright/50"
                  >
                    <span className="grid size-12 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-brand-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        {label}
                      </span>
                      <span className="block font-medium break-all">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{t('socialLabel')}</span>
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
              {[
                { href: contactInfo.github, label: 'GitHub', Icon: FaGithub },
                { href: contactInfo.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-border bg-card transition hover:-translate-y-0.5 hover:border-ember-bright hover:text-ember"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="relative isolate overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-8"
            >
              <IsoGrid className="mask-fade-b -z-10 text-ink/5" />
              <div aria-hidden="true" className="bg-brand-gradient absolute inset-x-0 top-0 h-1" />

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">{t('name')}</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">{t('email')}</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    maxLength={200}
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </label>
              </div>

              <label className="mt-5 block">
                <span className="mb-2 block text-sm font-semibold">{t('message')}</span>
                <textarea
                  name="message"
                  rows={6}
                  maxLength={5000}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-y`}
                  required
                />
              </label>

              {/* Honeypot: hidden from people, bots tend to fill it in. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
                </label>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-brand-foreground shadow-lg shadow-brand-bright/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:pointer-events-none disabled:opacity-70"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> {t('sending')}
                  </>
                ) : (
                  <>
                    {t('send')}
                    <Send className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>

              <div aria-live="polite" className="min-h-0">
                {status === 'success' && (
                  <p className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="size-4 shrink-0" /> {t('success')}
                  </p>
                )}
                {status === 'error' && (
                  <p className="mt-4 flex items-center gap-2 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                    <XCircle className="size-4 shrink-0" /> {t('error')}
                  </p>
                )}
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
