import { useTranslations } from 'next-intl';
import { ArrowUp } from 'lucide-react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import CubeLogo from '@/components/brand/cube-logo';
import { contactInfo } from '@/data/contact';

export default function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  const links = [
    { href: '#about', label: nav('about') },
    { href: '#projects', label: nav('projects') },
    { href: '#technologies', label: nav('stack') },
    { href: '#contact', label: nav('contact') },
  ];

  const socials = [
    { href: contactInfo.github, label: 'GitHub', Icon: FaGithub, external: true },
    { href: contactInfo.linkedin, label: 'LinkedIn', Icon: FaLinkedin, external: true },
    { href: `mailto:${contactInfo.email}`, label: 'Email', Icon: FaEnvelope, external: false },
  ];

  return (
    <footer className="relative border-t border-border">
      <div aria-hidden="true" className="bg-brand-gradient absolute inset-x-0 -top-px h-px opacity-60" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-12 md:flex-row md:justify-between">
        <a href="#hero" className="flex items-center gap-3">
          <CubeLogo className="size-9" />
          <span>
            <span className="block font-brand text-sm font-bold tracking-[0.2em]">
              DAVID<span className="text-brand">CA</span>
            </span>
            <span className="block text-xs text-muted-foreground">{t('builtWith')}</span>
          </span>
        </a>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-brand">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {socials.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="grid size-10 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-brand"
            >
              <Icon className="size-[18px]" />
            </a>
          ))}
          <a
            href="#hero"
            aria-label={t('backToTop')}
            title={t('backToTop')}
            className="ml-2 grid size-10 place-items-center rounded-full border border-border transition hover:border-ember-bright hover:text-ember"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
      <p className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} David Carmona Arrabal. {t('rights')}
      </p>
    </footer>
  );
}
