import { useTranslations } from 'next-intl';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import IsoGrid from '@/components/brand/iso-grid';
import FadeIn from '@/components/animations/fade-in';
import HeroVisual from './hero-visual';
import { contactInfo } from '@/data/contact';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <section id="hero" className="relative isolate flex min-h-[min(100svh,60rem)] items-center overflow-hidden pt-24 pb-16">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <IsoGrid className="mask-fade text-ink/10" />
        <div className="absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-brand-bright/20 blur-[120px] dark:bg-brand-bright/15" />
        <div className="absolute right-[-10rem] bottom-[-10rem] size-[30rem] rounded-full bg-ember-bright/15 blur-[120px] dark:bg-ember-bright/10" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.15fr_1fr]">
        <FadeIn className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-brand/25 bg-brand/10 px-4 py-1.5 text-sm font-medium text-brand">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full motion-safe:animate-ping-slow rounded-full bg-brand-bright opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-bright" />
            </span>
            {t('badge')}
          </p>

          <h1 className="mt-8 font-display font-extrabold tracking-tight">
            <span className="block text-xl font-semibold text-muted-foreground sm:text-2xl">{t('greeting')}</span>
            <span className="mt-2 block text-5xl leading-[1.05] sm:text-6xl xl:text-7xl">
              David <span className="text-gradient">Carmona Arrabal</span>
            </span>
          </h1>

          <p className="mt-6 font-brand text-sm font-semibold tracking-[0.2em] text-ember uppercase sm:text-base">
            {'<'} {t('role')} {'/>'}
          </p>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground lg:mx-0">
            {t('description')}
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground shadow-lg shadow-brand-bright/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-bright/30"
            >
              {t('ctaProjects')}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-ember-bright hover:text-ember"
            >
              {t('ctaContact')}
            </a>
            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid size-11 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <FaGithub className="size-5" />
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid size-11 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <FaLinkedin className="size-5" />
              </a>
            </div>
          </div>
        </FadeIn>

        <HeroVisual alt={t('photoAlt')} />
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-brand text-[10px] tracking-[0.3em] text-muted-foreground uppercase transition hover:text-brand md:flex"
      >
        {t('scroll')}
        <ArrowDown className="size-4 motion-safe:animate-bounce" />
      </a>
    </section>
  );
}
