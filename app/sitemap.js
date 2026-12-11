import { SITE_URL } from '../lib/site';

const routes = [
  ['/', 1.0],
  ['/pricing', 0.9],
  ['/sports', 0.8],
  ['/channels', 0.9],
  ['/free-trial', 0.9],
  ['/setup', 0.8],
  ['/faq', 0.8],
  ['/blog', 0.8],
  ['/about', 0.6],
  ['/contact', 0.6],
  ['/refund', 0.5],
  ['/terms', 0.4],
  ['/privacy', 0.4],
  ['/blog/best-firestick-apps-for-iptv', 0.7],
  ['/blog/how-to-install-iptv-on-firestick', 0.7],
  ['/blog/firestick-packages-explained', 0.7],
  ['/blog/fix-iptv-buffering-firestick', 0.7],
  ['/blog/is-iptv-legal-uk', 0.7],
  ['/blog/iptv-on-sky-glass', 0.7],
  ['/blog/watch-football-on-firestick', 0.7],
  ['/blog/epg-catch-up-tv-guide', 0.7],
];

export const dynamic = 'force-static';

export default function sitemap() {
  return routes.map(([path, priority]) => ({
    url: `${SITE_URL}${path === '/' ? '/' : `${path}/`}`,
    lastModified: new Date('2026-12-11'),
    priority,
  }));
}
