import { useTranslations } from 'next-intl';
import { Sparkles } from 'lucide-react';
import FadeIn from '@/components/animations/fade-in';
import SectionHeading from '@/components/section-heading';
import IsoGrid from '@/components/brand/iso-grid';
import CubeLogo from '@/components/brand/cube-logo';
import { projects } from '@/data/projects';
import { mainStack, technologies } from '@/data/technologies';

const rich = {
  b: (chunks: React.ReactNode) => <strong className="font-semibold text-foreground">{chunks}</strong>,
  em: (chunks: React.ReactNode) => <em className="font-medium text-brand not-italic">{chunks}</em>,
};

export default function About() {
  const t = useTranslations('about');

  const stats = [
    { value: '23', label: t('stats.age') },
    { value: `${projects.length}+`, label: t('stats.projects') },
    { value: `${technologies.length}`, label: t('stats.technologies') },
  ];

  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <SectionHeading eyebrow={t('eyebrow')} title={t('title')} align="left" />
        </FadeIn>

        <div className="grid gap-5 md:grid-cols-3">
          {/* Bio */}
          <FadeIn className="md:col-span-2 md:row-span-2">
            <div className="relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-10">
              <CubeLogo className="absolute -top-6 -right-6 size-40 opacity-[0.06]" />
              <div className="relative space-y-5 text-lg leading-relaxed text-muted-foreground">
                <p>{t.rich('paragraph1', rich)}</p>
                <p>{t.rich('paragraph2', rich)}</p>
                <p>{t.rich('paragraph3', rich)}</p>
              </div>
            </div>
          </FadeIn>

          {/* Stats */}
          <FadeIn delay={0.1}>
            <div className="grid h-full grid-cols-3 divide-x divide-border rounded-3xl border border-border bg-card py-8">
              {stats.map((stat) => (
                <div key={stat.label} className="px-2 text-center">
                  <p className="font-brand text-3xl font-bold text-brand sm:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Main stack */}
          <FadeIn delay={0.2}>
            <div className="relative isolate h-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#02969e] to-[#016a70] p-8 text-white shadow-xl shadow-brand-bright/20">
              <IsoGrid className="-z-10 text-white/10" />
              <div aria-hidden="true" className="absolute -right-10 -bottom-10 -z-10 size-40 rounded-full bg-ember-bright/40 blur-3xl" />
              <h3 className="font-display text-2xl font-bold">{t('stackTitle')}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {mainStack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Other work */}
          <FadeIn delay={0.1} className="md:col-span-3">
            <div className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-8 sm:flex-row sm:items-center">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ember-bright/15 text-ember">
                <Sparkles className="size-7" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold">{t('otherWorkTitle')}</h3>
                <p className="mt-1 text-muted-foreground">{t('otherWorkDescription')}</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
