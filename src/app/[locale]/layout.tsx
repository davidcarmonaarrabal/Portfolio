import '../globals.css';
import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Exo_2, Geist, Geist_Mono, Orbitron } from 'next/font/google';
import { routing, type Locale } from '@/i18n/routing';
import { ogLocales, siteUrl } from '@/lib/site';
import Providers from '@/components/providers';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const exo = Exo_2({ variable: '--font-exo', subsets: ['latin'] });
const orbitron = Orbitron({ variable: '--font-orbitron', subsets: ['latin'] });

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
 
export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });

  const ogLocale = ogLocales[locale as Locale] ?? ogLocales[routing.defaultLocale];

  return {
    metadataBase: new URL(siteUrl),
    title: t('title'),
    description: t('description'),
    authors: [{ name: 'David Carmona Arrabal', url: siteUrl }],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
        'x-default': `/${routing.defaultLocale}`,
      },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `/${locale}`,
      siteName: 'David Carmona Arrabal',
      locale: ogLocale,
      alternateLocale: Object.values(ogLocales).filter((l) => l !== ogLocale),
      type: 'profile',
      firstName: 'David',
      lastName: 'Carmona Arrabal',
      images: [{ url: '/img/me.jpeg', width: 800, height: 800, alt: 'David Carmona Arrabal' }],
    },
    twitter: {
      card: 'summary',
      title: t('title'),
      description: t('description'),
      images: ['/img/me.jpeg'],
    },
    icons: {
      icon: [
        { url: '/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      ],
      apple: '/icons/apple-touch-icon.png',
    },
    manifest: '/icons/site.webmanifest',
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${exo.variable} ${orbitron.variable} antialiased`}
      >
        <Providers>
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </Providers>
      </body>
    </html>
  );
}
