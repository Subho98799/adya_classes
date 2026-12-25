import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Motion } from '@/components/Motion';
import { site } from '@/data/site';
import { body, display, mono } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Adya Classes | Home tuition & online classes, Classes 1st to 12th, Sindri',
    template: '%s | Adya Classes',
  },
  description: site.description,
  alternates: { canonical: './' },
  keywords: [
    'home tuition Sindri',
    'home tutor Dhanbad',
    'online tuition Jharkhand',
    'CBSE tuition Sindri',
    'ICSE home tutor Dhanbad',
    'JAC tuition Bokaro',
    'all subjects Classes 1 to 12',
  ],
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_IN',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: `${site.name}, Classes 1st to 12th, all subjects. Home tuition and online classes from Sindri.`,
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: site.name,
  alternateName: 'ADYA Classes',
  slogan: site.tagline,
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  sameAs: [site.instagramUrl],
  contactPoint: [site.phone, site.phone2].map((telephone) => ({
    '@type': 'ContactPoint',
    telephone,
    contactType: 'admissions',
    areaServed: 'IN',
    availableLanguage: ['en', 'hi'],
  })),
  areaServed: [...site.cities, 'Online'].map((city) => ({ '@type': 'Place', name: city })),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Sindri',
    addressRegion: 'Jharkhand',
    addressCountry: 'IN',
  },
  knowsAbout: [
    'CBSE home tuition',
    'ICSE home tuition',
    'JAC board tuition',
    'Classes 1 to 12',
    'Mathematics tuition',
    'Science tuition',
    'English tuition',
    'Social Science tuition',
    'Hindi tuition',
    'Online tuition',
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <Motion />
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
