import Link from 'next/link';
import { pageMetadata } from '../lib/seo';
import { trialLink } from '../lib/site';
import {
  trendingPosters,
  familyPosters,
  homeEvents,
  homeFaqs,
} from '../lib/content-data';
import JsonLd from '../components/JsonLd';
import StatsBand from '../components/StatsBand';
import TrustCards from '../components/TrustCards';
import PosterRow from '../components/PosterRow';
import PricingCards from '../components/PricingCards';
import EventCards from '../components/EventCards';
import FaqAccordion from '../components/FaqAccordion';

export const metadata = pageMetadata({
  title: 'StreamerZone | Firestick Subscription UK in 4K & 8K',
  description:
    'StreamerZone: 25,000+ live channels, 60,000+ films & series in 4K on Firestick. Free trial, 7-day money-back guarantee, setup in minutes.',
  path: '/',
});

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'StreamerZone Firestick Subscription',
    description:
      'Firestick subscription with 25,000+ live channels and 60,000+ films & series in HD, 4K and 8K, with EPG, catch-up TV and PPV events.',
    brand: { '@type': 'Brand', name: 'StreamerZone' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '5.0', reviewCount: '214' },
    offers: [
      { '@type': 'Offer', name: '1 month plan', price: '20', priceCurrency: 'GBP', availability: 'https://schema.org/InStock', url: 'https://streamerzoneuk.vercel.app/pricing' },
      { '@type': 'Offer', name: '3 months plan', price: '30', priceCurrency: 'GBP', availability: 'https://schema.org/InStock', url: 'https://streamerzoneuk.vercel.app/pricing' },
      { '@type': 'Offer', name: '6 months plan', price: '45', priceCurrency: 'GBP', availability: 'https://schema.org/InStock', url: 'https://streamerzoneuk.vercel.app/pricing' },
      { '@type': 'Offer', name: '12 months plan', price: '65', priceCurrency: 'GBP', availability: 'https://schema.org/InStock', url: 'https://streamerzoneuk.vercel.app/pricing' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
];

const tick = (
  <span className="tick">
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  </span>
);

const features = [
  {
    title: 'Live Sport, Zero Stress',
    text: 'Premier League, European nights, F1, boxing and PPV events in smooth HD and 4K, backed by anti-freeze server technology.',
    icon: (
      <>
        <path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0V4z" />
        <path d="M7 6H4a2 2 0 0 0 2 4h1M17 6h3a2 2 0 0 1-2 4h-1" />
      </>
    ),
  },
  {
    title: 'New Films Every Week',
    text: 'The latest cinema releases and complete series box sets, refreshed constantly so there is always something new worth watching.',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4" />
      </>
    ),
  },
  {
    title: 'A Picture That Wows',
    text: 'HD, Full HD, 4K and 8K streams with fast channel zapping and rock-solid servers that hold up on the biggest nights.',
    icon: (
      <>
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
  },
  {
    title: 'EPG & Catch-Up TV',
    text: 'A full electronic programme guide plus catch-up, so you can plan your evening and rewatch anything you missed.',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4M7 15h4M7 18h7" />
      </>
    ),
  },
  {
    title: 'Instant Activation',
    text: 'Claim your plan on WhatsApp and start watching within minutes. No waiting for parcels, cards or activation letters.',
    icon: <path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />,
  },
  {
    title: 'Friendly UK Support',
    text: 'Real help from real people on WhatsApp, every day. Setup help, app help, anything at all — just ask us.',
    icon: (
      <>
        <path d="M4 13a8 8 0 0 1 16 0" />
        <rect x="2" y="13" width="4" height="7" rx="2" />
        <rect x="18" y="13" width="4" height="7" rx="2" />
        <path d="M20 20a4 4 0 0 1-4 2h-2" />
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <main>
      <JsonLd data={jsonLd} />
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="hero-badge">★ Rated 5 out of 5 by our customers</span>
              <h1>
                Every Game. Every Film.
                <br />
                <span className="grad-text">One Firestick Subscription.</span>
              </h1>
              <p className="hero-sub">
                Why pay for five different services? StreamerZone brings you 25,000+ live channels
                and 60,000+ films &amp; series in crystal-clear 4K — live football, blockbuster
                premieres and binge-worthy box sets, all in one place.
              </p>
              <p className="hero-trust">
                <span className="stars">★★★★★</span> 5.0 out of 5 · Free trial · 7-day money-back
                guarantee · Set up in 5 minutes
              </p>
            </div>
            <div className="hero-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hero-stadium.webp"
                alt="Packed football stadium under floodlights on match night"
                fetchPriority="high"
              />
              <span className="hero-sticker">
                <small>Start with a</small>
                Free Trial
                <small>★ no card ★</small>
              </span>
            </div>
          </div>
          <StatsBand />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <TrustCards />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-kicker">Trending Now</p>
            <h2>Trending Now — Trailers &amp; Details</h2>
            <p>
              The biggest new films everyone is talking about. Tap any poster to see the details,
              then stream it in HD and 4K tonight.
            </p>
          </div>
          <PosterRow posters={trendingPosters} />
          <div className="sec-head reveal" style={{ marginTop: '56px' }}>
            <p className="sec-kicker">Family Favourites</p>
            <h2>Family Favourites — Cartoons &amp; Animated Hits</h2>
            <p>
              Movie night for the whole family. Tap any poster for the details, from first cartoons
              for little ones to animated adventures everyone loves.
            </p>
          </div>
          <PosterRow posters={familyPosters} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="reveal">
            <p className="sec-kicker">Devices</p>
            <h2>
              Watch on Every Screen <span className="grad-text">You Own</span>
            </h2>
            <p className="lead">
              One subscription, every device in the house. StreamerZone works beautifully on the
              screens you already have — no new box required, no complicated setup.
            </p>
            <ul className="tick-list">
              <li>
                {tick}
                <span>
                  <b>Firestick &amp; Fire TV</b> — up and running in about five minutes
                </span>
              </li>
              <li>
                {tick}
                <span>
                  <b>Smart TVs</b> — Samsung, LG, Android TV and more
                </span>
              </li>
              <li>
                {tick}
                <span>
                  <b>Phones &amp; tablets</b> — Android and iOS, at home or on the go
                </span>
              </li>
              <li>
                {tick}
                <span>
                  <b>Top player apps</b> — Smarters Pro, TiviMate, XCIPTV &amp; IBO Player
                </span>
              </li>
              <li>
                {tick}
                <span>
                  <b>Full EPG guide &amp; catch-up</b> — never miss a kick-off or a finale again
                </span>
              </li>
            </ul>
            <Link className="btn btn-ghost" href="/setup">
              See the Easy Setup Guide
            </Link>
          </div>
          <div className="photo reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/remote-tv.webp"
              alt="Hand holding a remote in front of a smart TV streaming menu"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-kicker">Why StreamerZone</p>
            <h2>
              Why UK Viewers Choose <span className="grad-text">StreamerZone</span>
            </h2>
            <p>Everything you need for match day and movie night — built for UK viewers.</p>
          </div>
          <div className="grid-3">
            {features.map((feature) => (
              <article key={feature.title} className="card tilt reveal">
                <div className="icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {feature.icon}
                  </svg>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="photo reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/family-movie.webp"
              alt="Family enjoying a movie night together on the sofa"
              loading="lazy"
            />
          </div>
          <div className="reveal">
            <p className="sec-kicker">Movie Nights</p>
            <h2>
              Family Movie Nights <span className="grad-text">You&rsquo;ll All Love</span>
            </h2>
            <p className="lead">
              From the newest blockbusters to the series everyone at work is talking about,
              StreamerZone turns your living room into the best seat in the house — for less than a
              single cinema ticket a month. 60,000+ films &amp; series on demand, kids&rsquo;
              favourites in one place, and you can start on the TV and finish on your phone.
            </p>
            <a className="btn btn-grad" href={trialLink} target="_blank" rel="noopener">
              Try It Free Tonight
            </a>
          </div>
        </div>
      </section>

      <section className="section alt" id="pricing">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-kicker">Pricing</p>
            <h2>
              Simple Pricing, <span className="grad-text">Serious Value</span>
            </h2>
            <p>
              Every plan includes all channels, all films &amp; series, live sport, EPG and
              catch-up. No hidden fees, ever.
            </p>
          </div>
          <PricingCards />
          <p className="pricing-note">
            Not sure yet?{' '}
            <a href={trialLink} target="_blank" rel="noopener">
              Start with a free trial
            </a>{' '}
            — and every paid plan is covered by our{' '}
            <Link href="/refund">7-day money-back guarantee</Link>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-kicker">Coming Up Live</p>
            <h2>Upcoming Matches &amp; Events</h2>
            <p>
              Boxing, Premier League, cricket, cinema premieres and F1 — here is what is coming up
              live on StreamerZone.
            </p>
          </div>
          <EventCards events={homeEvents} />
          <div className="center-cta reveal">
            <Link className="btn btn-ghost" href="/sports">
              See All Upcoming Events
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cta-band reveal">
            <div className="score">5.0</div>
            <div className="stars">★★★★★</div>
            <h2>Rated 5 Out of 5 by Our Customers</h2>
            <p>
              Five-star picture quality, five-star reliability and five-star support. Join the
              viewers who made the switch — and try it free before you spend a penny.
            </p>
            <a className="btn btn-grad" href={trialLink} target="_blank" rel="noopener">
              Start Watching Today
            </a>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-kicker">Questions</p>
            <h2>Frequently Asked Questions</h2>
            <p>Everything most people ask before they start. Anything else, just message us on WhatsApp.</p>
          </div>
          <FaqAccordion items={homeFaqs} />
        </div>
      </section>
    </main>
  );
}
