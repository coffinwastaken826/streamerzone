// Central site constants. Change the WhatsApp number here and every
// link on the site follows.
export const SITE_URL = 'https://streamerzoneuk.vercel.app';
export const WHATSAPP_NUMBER = '447877815180'; // placeholder — Aqib will supply a new number
export const WHATSAPP_DISPLAY = '+44 7877 815180';

export function waLink(message) {
  const text = encodeURIComponent(message)
    .replace(/'/g, '%27')
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export const trialLink = waLink("Hi StreamerZone, I'd like to claim my free trial please.");
export const questionLink = waLink(
  'Hi StreamerZone, I have a question about your Firestick subscription.'
);

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/channels', label: 'Channels' },
  { href: '/sports', label: 'Sports' },
  { href: '/setup', label: 'Setup' },
  { href: '/blog', label: 'Blog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

const planFeatures = [
  '25,000+ live channels',
  '60,000+ films & series',
  'Live sport in HD, 4K & 8K',
  'Full EPG guide & catch-up TV',
  'Works on Firestick & Smart TV',
  'Friendly WhatsApp support',
];

export const plans = [
  { name: '1 Month', price: 20, months: 1, perMonth: '£20.00 a month', popular: false },
  { name: '3 Months', price: 30, months: 3, perMonth: '£10.00 a month', popular: false },
  { name: '6 Months', price: 45, months: 6, perMonth: '£7.50 a month', popular: true },
  { name: '12 Months', price: 65, months: 12, perMonth: '£5.42 a month', popular: false },
].map((plan) => ({
  ...plan,
  features: planFeatures,
  link: waLink(
    `Hi StreamerZone, I'd like the ${plan.months} month${plan.months > 1 ? 's' : ''} plan (£${plan.price}) please.`
  ),
}));
