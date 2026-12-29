export type ProjectKind = 'web';

export type Project = {
  /** Key inside `projects.items` in the messages files. */
  id: 'creame3d' | 'utdrSprites' | 'fundario' | 'tcgShopFinder';
  url: string;
  /** Whether the link points to source code rather than a live site. */
  isRepo?: boolean;
  image: string;
  kind: ProjectKind;
  tags: string[];
  featured?: boolean;
};

/** Ordered as they appear on the page. */
export const projects: Project[] = [
  {
    id: 'creame3d',
    url: 'https://creame3d.es',
    image: '/img/creame3d.png',
    kind: 'web',
    tags: ['Next.js', 'Neon', 'Vercel'],
    featured: true,
  },
  {
    id: 'fundario',
    url: 'https://github.com/davidcarmonaarrabal/fundario',
    isRepo: true,
    image: '/img/fundario.png',
    kind: 'web',
    tags: ['React', 'Vite', 'Supabase', 'PWA'],
    featured: true,
  },
  {
    id: 'utdrSprites',
    url: 'https://github.com/davidcarmonaarrabal/UTDRSpriteWeb',
    isRepo: true,
    image: '/img/Undertale.png',
    kind: 'web',
    tags: ['Next.js', 'Tailwind CSS'],
  },
  {
    id: 'tcgShopFinder',
    url: 'https://tcg-shop-backend-git-main-davidcarmonaarrabals-projects.vercel.app/',
    image: '/img/tcgshopfinder-logo.png',
    kind: 'web',
    tags: ['Next.js', 'Vercel'],
  },
];
