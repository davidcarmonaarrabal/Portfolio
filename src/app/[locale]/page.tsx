import { setRequestLocale, getTranslations } from 'next-intl/server';
import Navbar from '@/components/navbar';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Projects from '@/components/sections/projects';
import Technologies from '@/components/sections/technologies';
import Contact from '@/components/sections/contact';
import Footer from '@/components/sections/footer';
import { contactInfo } from '@/data/contact';
import { siteUrl } from '@/lib/site';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('nav');
  const hero = await getTranslations('hero');
  const meta = await getTranslations('metadata');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${siteUrl}/${locale}`,
    name: meta('title'),
    description: meta('description'),
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'David Carmona Arrabal',
      jobTitle: hero('role'),
      description: hero('description'),
      image: `${siteUrl}/img/me.jpeg`,
      url: siteUrl,
      sameAs: [contactInfo.github, contactInfo.linkedin],
      knowsAbout: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Java', 'Python'],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-foreground"
      >
        {t('skipToContent')}
      </a>
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <About />
        <Projects />
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
