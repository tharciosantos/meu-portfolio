import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Navbar from './components/Navbar';
import { LanguageProvider } from './components/LanguageProvider';
import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from '@/data/constants';

const siteName = 'Tharcio Santos';
const siteTitle = 'Tharcio Santos · Desenvolvedor full stack júnior';
const siteDescription =
  'Portfólio de Tharcio Santos, desenvolvedor full stack júnior: ManutFlow, HelpFlow e DevLinks.';

const localAddress = {
  '@type': 'PostalAddress',
  addressLocality: 'Caeté',
  addressRegion: 'MG',
  addressCountry: 'BR',
};

const personJsonLd = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Tharcio Santos',
  url: SITE_URL,
  jobTitle: 'Desenvolvedor Full Stack Júnior',
  description: siteDescription,
  image: `${SITE_URL}/images/profile.webp`,
  sameAs: [GITHUB_URL, LINKEDIN_URL],
  address: localAddress,
  homeLocation: {
    '@type': 'Place',
    name: 'Caeté, Minas Gerais, Brasil',
    address: localAddress,
  },
  workLocation: {
    '@type': 'Place',
    name: 'Belo Horizonte, Minas Gerais, Brasil',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Belo Horizonte',
      addressRegion: 'MG',
      addressCountry: 'BR',
    },
  },
  knowsAbout: [
    'Next.js',
    'React',
    'TypeScript',
    'JavaScript',
    'Tailwind CSS',
    'PostgreSQL',
    'Supabase',
    'Prisma',
    'NextAuth',
    'Zod',
    'Vitest',
    'Cypress',
    'Git',
  ],
};

const websiteJsonLd = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: 'Portfólio de Tharcio Santos',
  author: { '@id': `${SITE_URL}/#person` },
};

const profilePageJsonLd = {
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}/#profilepage`,
  url: SITE_URL,
  name: siteTitle,
  mainEntity: { '@id': `${SITE_URL}/#person` },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [personJsonLd, websiteJsonLd, profilePageJsonLd],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: siteName,
  title: {
    default: siteTitle,
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    'Tharcio Santos',
    'Desenvolvedor Full Stack Júnior',
    'ManutFlow',
    'HelpFlow',
    'DevLinks',
    'Next.js',
    'React',
    'TypeScript',
    'PostgreSQL',
    'Supabase',
    'Prisma',
    'Belo Horizonte',
    'Caeté',
    'Minas Gerais',
    'Remoto',
  ],
  authors: [{ name: 'Tharcio Santos', url: GITHUB_URL }],
  creator: 'Tharcio Santos',
  publisher: 'Tharcio Santos',
  category: 'portfolio',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: SITE_URL,
    siteName,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Portfólio de Tharcio Santos, desenvolvedor full stack júnior',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'e4de6438b9a53e05',
    other: {
      'msvalidate.01': 'A2F86C71345CC471E5F8AA5578E27914',
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.json',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b0b0c',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          <Navbar />
          <div id="conteudo-principal">{children}</div>
        </LanguageProvider>
      </body>
    </html>
  );
}
