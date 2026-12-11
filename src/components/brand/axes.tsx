import { cn } from '@/lib/utils';

/** The three 3D axes from the Crea-me 3D logo: up, down-left and down-right. */
export default function Axes({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={cn('text-ink', className)} fill="none">
      <defs>
        <marker id="axis-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10Z" fill="currentColor" />
        </marker>
      </defs>
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#axis-arrow)">
        <path d="M200 210V12" />
        <path d="M200 210 30 308" />
        <path d="M200 210 370 308" />
      </g>
    </svg>
  );
}
