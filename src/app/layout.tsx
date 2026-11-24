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
    default: 'Adya Classes | 1-on-1 home tuition across Jharkhand',
    template: '%s | Adya Classes',
  },
  description: site.description,
  alternates: { canonical: './' },
  keywords: [
    'home tuition Ranchi',
    'home tutor Jamshedpur',
    'CBSE tuition Jharkhand',
    'ICSE home tutor Dhanbad',
    'JAC board tuition Bokaro',
  ],
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_IN',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name}, one to one home tuition across Jharkhand` }],
  },
  twitter: { card: 'summary_large_image' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: site.name,
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  areaServed: site.cities.map((city) => ({ '@type': 'City', name: city })),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ranchi',
    addressRegion: 'Jharkhand',
    addressCountry: 'IN',
  },
  knowsAbout: ['CBSE home tuition', 'ICSE home tuition', 'JAC board tuition', 'JEE foundation', 'NEET foundation'],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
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
