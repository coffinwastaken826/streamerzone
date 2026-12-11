import { Inter } from 'next/font/google';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import ClientEffects from '../components/ClientEffects';
import JsonLd from '../components/JsonLd';
import { SITE_URL, WHATSAPP_DISPLAY } from '../lib/site';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
});

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'StreamerZone',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/logo.png`,
  description:
    'UK Firestick subscription with 25,000+ live channels and 60,000+ films & series in HD, 4K and 8K, with EPG, catch-up TV and PPV events.',
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: WHATSAPP_DISPLAY,
      contactType: 'customer support',
      areaServed: 'GB',
      availableLanguage: 'English',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={inter.variable}>
      <body>
        <JsonLd data={organization} />
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <ClientEffects />
      </body>
    </html>
  );
}
