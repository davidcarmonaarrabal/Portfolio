import { useId } from 'react';
import { cn } from '@/lib/utils';

/** Subtle isometric (triangular) grid used as a decorative background. */
export default function IsoGrid({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg aria-hidden="true" className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}>
      <defs>
        <pattern id={id} width="56" height="32.33" patternUnits="userSpaceOnUse">
          <path
            d="M0 0 56 32.33M56 0 0 32.33M0 0h56"
            stroke="currentColor"
            strokeWidth=".6"
            fill="none"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
