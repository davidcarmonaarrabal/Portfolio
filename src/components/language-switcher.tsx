'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

const labels: Record<Locale, string> = { es: 'Español', en: 'English' };

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('nav');

  return (
    <div
      role="group"
      aria-label={t('language')}
      className="flex h-10 items-center rounded-full border border-border bg-card/60 p-1 font-brand text-[11px] font-bold tracking-wider"
    >
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          replace
          scroll={false}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? 'true' : undefined}
          aria-label={labels[l]}
          className={cn(
            'grid h-full place-items-center rounded-full px-2.5 uppercase transition focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none',
            l === locale ? 'bg-brand text-brand-foreground' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
