export type TechGroup = 'languages' | 'frameworks' | 'tools' | 'others';

export type Technology = {
  name: string;
  url: string;
  image: string;
  group: TechGroup;
};

export const techGroups: TechGroup[] = ['languages', 'frameworks', 'tools', 'others'];

export const mainStack = ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Java', 'Python'];

export const technologies: Technology[] = [
  { name: 'TypeScript', url: 'https://www.typescriptlang.org/', image: '/img/techs/typescript.png', group: 'languages' },
  { name: 'JavaScript', url: 'https://developer.mozilla.org/docs/Web/JavaScript', image: '/img/techs/javascript.png', group: 'languages' },
  { name: 'Java', url: 'https://www.java.com/', image: '/img/techs/java.png', group: 'languages' },
  { name: 'Python', url: 'https://www.python.org/', image: '/img/techs/python.png', group: 'languages' },
  { name: 'PHP', url: 'https://www.php.net/', image: '/img/techs/php.png', group: 'languages' },
  { name: 'PostgreSQL', url: 'https://www.postgresql.org/', image: '/img/techs/pg.png', group: 'languages' },
  { name: 'MySQL', url: 'https://www.mysql.com/', image: '/img/techs/mysql.png', group: 'languages' },
  { name: 'Microsoft SQL', url: 'https://www.microsoft.com/sql-server', image: '/img/techs/microsoft.png', group: 'languages' },
  { name: 'CSS', url: 'https://developer.mozilla.org/docs/Web/CSS', image: '/img/techs/css.png', group: 'languages' },
  { name: 'HTML5', url: 'https://developer.mozilla.org/docs/Web/HTML', image: '/img/techs/html.png', group: 'languages' },

  { name: 'React', url: 'https://react.dev/', image: '/img/techs/react.png', group: 'frameworks' },
  { name: 'Next.js', url: 'https://nextjs.org/', image: '/img/techs/nextjs.png', group: 'frameworks' },
  { name: 'Tailwind CSS', url: 'https://tailwindcss.com/', image: '/img/techs/tailwind.png', group: 'frameworks' },
  { name: 'Node.js', url: 'https://nodejs.org/', image: '/img/techs/nodejs.png', group: 'frameworks' },
  { name: 'Laravel', url: 'https://laravel.com/', image: '/img/techs/laravel.png', group: 'frameworks' },
  { name: 'JavaFX', url: 'https://openjfx.io/', image: '/img/techs/javafx.png', group: 'frameworks' },
  { name: 'Odoo', url: 'https://www.odoo.com/', image: '/img/techs/odoo.png', group: 'frameworks' },

  { name: 'Git', url: 'https://git-scm.com/', image: '/img/techs/git.png', group: 'tools' },
  { name: 'GitHub', url: 'https://github.com/', image: '/img/techs/github.png', group: 'tools' },
  { name: 'Upstash', url: 'https://upstash.com/', image: '/img/techs/upstash.png', group: 'tools' },
  { name: 'NextAuth', url: 'https://next-auth.js.org/', image: '/img/techs/nextauth.png', group: 'tools' },
  { name: 'Prisma', url: 'https://www.prisma.io/', image: '/img/techs/prisma.png', group: 'tools' },
  { name: 'Neon', url: 'https://neon.tech/', image: '/img/techs/neon.png', group: 'tools' },
  { name: 'Hostinger', url: 'https://www.hostinger.com/', image: '/img/techs/hostinger.png', group: 'tools' },
  { name: 'SendGrid', url: 'https://sendgrid.com/', image: '/img/techs/sendgrid.png', group: 'tools' },
  { name: 'Vercel', url: 'https://vercel.com/', image: '/img/techs/vercel.png', group: 'tools' },
  { name: 'Firebase', url: 'https://firebase.google.com/', image: '/img/techs/firebase.png', group: 'tools' },
  { name: 'Google Cloud', url: 'https://cloud.google.com/', image: '/img/techs/gcloud.png', group: 'tools' },
  { name: 'Cloudinary', url: 'https://cloudinary.com/', image: '/img/techs/cloudinary.png', group: 'tools' },

  { name: 'Adobe Photoshop', url: 'https://www.adobe.com/products/photoshop.html', image: '/img/techs/photoshop.png', group: 'others' },
  { name: 'Adobe Premiere', url: 'https://www.adobe.com/products/premiere.html', image: '/img/techs/premiere.png', group: 'others' },
  { name: 'OBS', url: 'https://obsproject.com/', image: '/img/techs/obs.png', group: 'others' },
  { name: 'EDIUS', url: 'https://www.edius.es/', image: '/img/techs/edius.png', group: 'others' },
  { name: 'vMix', url: 'https://www.vmix.com/', image: '/img/techs/vmix.png', group: 'others' },
  { name: 'Sony Vegas', url: 'https://www.vegascreativesoftware.com/', image: '/img/techs/vegas.png', group: 'others' },
];
