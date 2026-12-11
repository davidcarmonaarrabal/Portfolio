import { cn } from '@/lib/utils';

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
};

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', className }: Props) {
  return (
    <div className={cn('mb-14 max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <p
        className={cn(
          'inline-flex items-center gap-2 font-brand text-xs font-semibold uppercase tracking-[0.25em] text-brand',
        )}
      >
        <span aria-hidden="true" className="h-px w-6 bg-ember-bright" />
        {eyebrow}
        {align === 'center' && <span aria-hidden="true" className="h-px w-6 bg-ember-bright" />}
      </p>
      <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-pretty text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
