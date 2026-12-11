import { Fredoka, Nunito } from 'next/font/google';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import ClientEffects from '../components/ClientEffects';
import JsonLd from '../components/JsonLd';
import { SITE_URL, WHATSAPP_DISPLAY } from '../lib/site';

// Option 4 look: rounded, friendly type — Fredoka display, Nunito body.
const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fredoka',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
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
    <html lang="en-GB" className={`${fredoka.variable} ${nunito.variable}`}>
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
