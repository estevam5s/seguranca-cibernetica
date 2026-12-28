import type { Metadata } from 'next';
import { SEO_CONFIG, SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    default: SEO_CONFIG.DEFAULT_TITLE,
    template: `%s | ${SITE_CONFIG.name}`
  },
  description: SEO_CONFIG.DEFAULT_DESCRIPTION,
  keywords: SEO_CONFIG.DEFAULT_KEYWORDS.split(', '),
  authors: [{ name: SITE_CONFIG.author }],
  creator: SITE_CONFIG.author,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_CONFIG.url,
    title: SEO_CONFIG.DEFAULT_TITLE,
    description: SEO_CONFIG.DEFAULT_DESCRIPTION,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SEO_CONFIG.DEFAULT_IMAGE,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_CONFIG.DEFAULT_TITLE,
    description: SEO_CONFIG.DEFAULT_DESCRIPTION,
    site: SEO_CONFIG.TWITTER_HANDLE,
    creator: SEO_CONFIG.TWITTER_HANDLE,
    images: [SEO_CONFIG.DEFAULT_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#22c55e',
      },
    ],
  },
  manifest: '/site.webmanifest',
  category: 'technology',
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
    other: {
      'msvalidate.01': 'bing-verification-code',
    },
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: SITE_CONFIG.name,
  },
  applicationName: SITE_CONFIG.name,
  generator: 'Next.js',
  other: {
    'apple-mobile-web-app-title': SITE_CONFIG.name,
    'application-name': SITE_CONFIG.name,
    'msapplication-TileColor': '#22c55e',
    'msapplication-config': '/browserconfig.xml',
  },
};

export function generatePageMetadata({
  title,
  description,
  keywords,
  image,
  path = '/',
  noIndex = false,
}: {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_CONFIG.name}` : SEO_CONFIG.DEFAULT_TITLE;
  const fullDescription = description || SEO_CONFIG.DEFAULT_DESCRIPTION;
  const fullKeywords = keywords ? [...keywords, ...SEO_CONFIG.DEFAULT_KEYWORDS.split(', ')] : SEO_CONFIG.DEFAULT_KEYWORDS.split(', ');
  const fullImage = image || SEO_CONFIG.DEFAULT_IMAGE;
  const fullUrl = `${SITE_CONFIG.url}${path}`;

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: fullKeywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url: fullUrl,
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: title || SITE_CONFIG.name,
        },
      ],
    },
    twitter: {
      title: fullTitle,
      description: fullDescription,
      images: [fullImage],
    },
    robots: noIndex ? {
      index: false,
      follow: false,
    } : {
      index: true,
      follow: true,
    },
  };
}

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/logo.png`,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+55-11-99999-9999',
    contactType: 'customer service',
    availableLanguage: ['Portuguese', 'English'],
  },
  sameAs: [
    SITE_CONFIG.social.linkedin,
    SITE_CONFIG.social.twitter,
    SITE_CONFIG.social.youtube,
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Paulista, 1000 - Sala 1001',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    postalCode: '01310-100',
    addressCountry: 'BR',
  },
  foundingDate: '2020',
  numberOfEmployees: '50-100',
  industry: 'Computer Security',
  serviceArea: {
    '@type': 'Country',
    name: 'Brazil',
  },
};
