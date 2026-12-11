import { SITE_URL } from './site';

// Per-page metadata helper (Next metadata API). Titles and descriptions
// are carried over from the static site.
export function pageMetadata({ title, description, path }) {
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'StreamerZone',
      title,
      description,
      url: path,
      images: ['/assets/og-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/assets/og-image.png'],
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
        { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      ],
      apple: '/apple-touch-icon.png',
    },
  };
}
