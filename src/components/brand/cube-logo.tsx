import { cn } from '@/lib/utils';

/** Isometric cube inspired by the Crea-me 3D mark: teal faces, orange face, ink edges. */
export default function CubeLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn('size-9', className)}>
      <path d="M32 4 58 19 32 34 6 19Z" fill="var(--brand-bright)" />
      <path d="M6 19 32 34V62L6 47Z" fill="var(--brand-bright)" opacity=".72" />
      <path d="M58 19 32 34V62L58 47Z" fill="var(--ember-bright)" />
      <path
        d="M32 34V62M32 34 6 19M32 34l26-15"
        stroke="var(--ink)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
