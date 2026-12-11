'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Axes from '@/components/brand/axes';

const chips = [
  { name: 'Next.js', image: '/img/techs/nextjs.png', className: 'top-[8%] -left-2 sm:left-0', delay: 0 },
  { name: 'TypeScript', image: '/img/techs/typescript.png', className: 'top-[42%] -right-4 sm:-right-6', delay: 1.2 },
  { name: 'Java', image: '/img/techs/java.png', className: 'bottom-[6%] left-[4%]', delay: 2.4 },
];

export default function HeroVisual({ alt }: { alt: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-square w-full max-w-[26rem]"
    >
      {/* 3D axes from the Crea-me 3D mark */}
      <Axes className="absolute inset-0 h-full w-full opacity-60 dark:opacity-40" />

      {/* Rotating dashed orbit */}
      <div
        aria-hidden="true"
        className="absolute inset-[6%] motion-safe:animate-spin-slow rounded-full border-2 border-dashed border-brand-bright/30"
      />

      {/* Hexagon photo with gradient border */}
      <div className="absolute inset-[16%]">
        <div className="hexagon bg-cube-faces absolute inset-0 shadow-2xl" />
        <div className="hexagon absolute inset-[3%] overflow-hidden bg-muted">
          <Image
            src="/img/me.jpeg"
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 300px, 70vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Floating tech chips */}
      {chips.map((chip) => (
        <div
          key={chip.name}
          className={`absolute ${chip.className} motion-safe:animate-float`}
          style={{ animationDelay: `${chip.delay}s` }}
        >
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-card/90 py-2 pr-4 pl-2 shadow-xl backdrop-blur">
            <span className="relative grid size-8 place-items-center rounded-xl bg-white">
              <Image src={chip.image} alt="" width={22} height={22} className="object-contain" />
            </span>
            <span className="text-sm font-semibold">{chip.name}</span>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
