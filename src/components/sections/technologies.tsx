'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { AnimatePresence, motion } from 'framer-motion';
import FadeIn from '@/components/animations/fade-in';
import SectionHeading from '@/components/section-heading';
import { techGroups, technologies, type TechGroup } from '@/data/technologies';
import { cn } from '@/lib/utils';

type Filter = TechGroup | 'all';

export default function Technologies() {
  const t = useTranslations('technologies');
  const [filter, setFilter] = useState<Filter>('all');

  const filters: Filter[] = ['all', ...techGroups];
  const visible = filter === 'all' ? technologies : technologies.filter((tech) => tech.group === filter);
  const countFor = (f: Filter) => (f === 'all' ? technologies.length : technologies.filter((x) => x.group === f).length);

  return (
    <section id="technologies" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div
            role="group"
            aria-label={t('title')}
            className="mx-auto mb-12 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-3xl border border-border bg-card p-1.5 sm:rounded-full"
          >
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none',
                  filter === f ? 'text-brand-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {filter === f && (
                  <motion.span
                    layoutId="tech-filter"
                    className="absolute inset-0 -z-0 rounded-full bg-brand"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative">
                  {f === 'all' ? t('all') : t(`groups.${f}`)}
                  <span className="ml-1.5 font-mono text-xs opacity-60">{countFor(f)}</span>
                </span>
              </button>
            ))}
          </div>
        </FadeIn>

        <motion.ul layout className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((tech) => (
              <motion.li
                key={tech.name}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25 }}
              >
                <a
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-card px-2 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-bright/50 hover:shadow-xl hover:shadow-brand-bright/10 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
                >
                  <span className="relative grid size-14 place-items-center rounded-2xl bg-white ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-110">
                    <Image src={tech.image} alt="" width={36} height={36} className="size-9 object-contain" />
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground transition-colors group-hover:text-foreground sm:text-sm">
                    {tech.name}
                  </span>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
