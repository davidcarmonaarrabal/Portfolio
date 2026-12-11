'use client';

import { useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

const labels: Record<Locale, string> = { es: 'Español', en: 'English' };

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const t = useTranslations('nav');

  const switchTo = (next: Locale) => {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next, scroll: false });
    });
  };

  return (
    <div
      role="group"
      aria-label={t('language')}
      className={cn(
        'flex h-10 items-center rounded-full border border-border bg-card/60 p-1 font-brand text-[11px] font-bold tracking-wider',
        isPending && 'opacity-60',
      )}
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => switchTo(l)}
          aria-pressed={l === locale}
          aria-label={labels[l]}
          className={cn(
            'h-full rounded-full px-2.5 uppercase transition focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none',
            l === locale ? 'bg-brand text-brand-foreground' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
