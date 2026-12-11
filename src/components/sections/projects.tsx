import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import FadeIn from '@/components/animations/fade-in';
import SectionHeading from '@/components/section-heading';
import IsoGrid from '@/components/brand/iso-grid';
import { projects, type Project } from '@/data/projects';
import { cn } from '@/lib/utils';

export default function Projects() {
  const t = useTranslations('projects');

  return (
    <section id="projects" className="relative py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-muted/50 dark:bg-card/40" />
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />
        </FadeIn>

        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <li key={project.id}>
              <FadeIn delay={(i % 3) * 0.08} className="h-full">
                <ProjectCard project={project} index={i} />
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const t = useTranslations('projects');
  const title = t(`items.${project.id}.title`);
  const featured = project.featured;

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-bright/50 hover:shadow-2xl hover:shadow-brand-bright/10 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
    >
      {/* Accent line */}
      <span
        aria-hidden="true"
        className="bg-brand-gradient absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
      />

      {/* Visual */}
      <div
        className={cn(
          'relative isolate grid place-items-center overflow-hidden bg-gradient-to-br from-brand-bright/15 via-transparent to-ember-bright/15',
          'aspect-[16/10]',
        )}
      >
        <IsoGrid className="-z-10 text-ink/10" />
        <span className="absolute top-4 left-5 font-brand text-sm font-bold text-ink/30">
          {String(index + 1).padStart(2, '0')}
        </span>
        {featured && (
          <span className="absolute top-4 right-4 rounded-full bg-ember-bright px-3 py-1 text-xs font-bold tracking-wide text-white uppercase shadow-lg shadow-ember-bright/30">
            {t('featured')}
          </span>
        )}
        <div
          className={cn(
            'relative rounded-3xl bg-white shadow-xl ring-1 ring-black/5 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2',
            'size-40 sm:size-48',
          )}
        >
          <Image
            src={project.image}
            alt={t('imageAlt', { title })}
            fill
            sizes='192px'
            className="object-contain p-4"
          />
        </div>
      </div>

      {/* Content */}
      <div className={'flex flex-1 flex-col gap-4 p-8'}>
        <div>
          <p className="font-brand text-[11px] font-semibold tracking-[0.2em] text-ember uppercase">
            {t(`kinds.${project.kind}`)}
          </p>
          <h3
            className={cn(
              'mt-1.5 font-display font-bold transition-colors group-hover:text-brand',
              'text-2xl sm:text-3xl',
            )}
          >
            {title}
          </h3>
          <p className={'mt-2 leading-relaxed text-muted-foreground'}>
            {t(`items.${project.id}.description`)}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
                {tag}
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
            {project.isRepo ? <FaGithub className="size-4" /> : null}
            {project.isRepo ? t('code') : t('visit')}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </a>
  );
}
