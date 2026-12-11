import { pageMetadata } from '../../lib/seo';
import PricingCards from '../../components/PricingCards';
import FaqAccordion from '../../components/FaqAccordion';
import { pricingFaqs } from '../../lib/content-data';
import JsonLd from '../../components/JsonLd';

export const metadata = pageMetadata({
  title: "Pricing & Plans | StreamerZone Firestick Subscription",
  description: "StreamerZone plans from £20: 1, 3, 6 and 12 months, everything included. Free trial and 7-day money-back guarantee on every plan.",
  path: '/pricing',
});

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "StreamerZone Firestick Subscription",
    "description": "Firestick subscription with 25,000+ live channels and 60,000+ films & series in HD, 4K and 8K, with EPG, catch-up TV and PPV events.",
    "brand": {
      "@type": "Brand",
      "name": "StreamerZone"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "214"
    },
    "offers": [
      {
        "@type": "Offer",
        "name": "1 month plan",
        "price": "20",
        "priceCurrency": "GBP",
        "availability": "https://schema.org/InStock",
        "url": "https://streamerzoneuk.vercel.app/pricing"
      },
      {
        "@type": "Offer",
        "name": "3 months plan",
        "price": "30",
        "priceCurrency": "GBP",
        "availability": "https://schema.org/InStock",
        "url": "https://streamerzoneuk.vercel.app/pricing"
      },
      {
        "@type": "Offer",
        "name": "6 months plan",
        "price": "45",
        "priceCurrency": "GBP",
        "availability": "https://schema.org/InStock",
        "url": "https://streamerzoneuk.vercel.app/pricing"
      },
      {
        "@type": "Offer",
        "name": "12 months plan",
        "price": "65",
        "priceCurrency": "GBP",
        "availability": "https://schema.org/InStock",
        "url": "https://streamerzoneuk.vercel.app/pricing"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do all plans include everything?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Every StreamerZone plan — from 1 month to 12 months — includes all 25,000+ live channels, the full 60,000+ film and series library, live sport, EPG and catch-up TV. Longer plans simply cost less per month."
        }
      },
      {
        "@type": "Question",
        "name": "Can I try before I buy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Claim a free trial on WhatsApp and test StreamerZone on your own device first. No card details are needed for the trial."
        }
      },
      {
        "@type": "Question",
        "name": "What if it is not for me?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Every paid plan comes with a 7-day money-back guarantee. Message us within 7 days of purchase and we will refund your plan in full."
        }
      }
    ]
  }
];

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / Pricing</p>
          <p className="sec-kicker">Pricing</p>
          <h1>One Price. <span className="grad-text">Everything Included.</span></h1>
          <p>No channel packs, no sports add-ons, no surprise fees. Pick how long you want to save for — the longer the plan, the less you pay each month.</p>
        </div>
      </section>

      <main>
      <section className="section">
        <div className="wrap">
          <PricingCards />
          <p className="pricing-note">Every plan is covered by our <a href="/refund">7-day money-back guarantee</a>. Prefer to test first? <a href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20please." target="_blank" rel="noopener">Claim a free trial</a>.</p>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-kicker">Included as Standard</p>
            <h2>Every Plan Comes With the Lot</h2>
            <p>Whichever plan you choose, nothing is held back behind a pricier tier.</p>
          </div>
          <div className="grid-3">
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M7 6H4a2 2 0 0 0 2 4h1M17 6h3a2 2 0 0 1-2 4h-1"/></svg></div><h3>All Live Sport</h3><p>Football, F1, boxing, cricket and PPV events in HD, 4K and 8K — included, never an add-on.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg></div><h3>Films &amp; Box Sets</h3><p>60,000+ films and complete series on demand, with fresh releases added every single week.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 15h4M7 18h7"/></svg></div><h3>EPG &amp; Catch-Up</h3><p>A full programme guide and catch-up TV, so your evening plans itself around kick-off.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div><h3>Every Device</h3><p>Firestick, Smart TV, Android, iOS, Windows and Mac — one login, all your screens.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg></div><h3>Instant Activation</h3><p>Your login arrives on WhatsApp within minutes of payment. Watching tonight, not next week.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg></div><h3>Money-Back Promise</h3><p>Change your mind in the first 7 days and we refund your plan. That is the deal.</p></article>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-head reveal"><p className="sec-kicker">Questions</p><h2>Pricing FAQs</h2></div>
          <FaqAccordion items={pricingFaqs} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cta-band reveal">
            <div className="score">5.0</div>
            <div className="stars">★★★★★</div>
            <h2>Rated Five Stars by Our Viewers</h2>
            <p>Picture quality, reliability and support that actually answers — that is why viewers switch to StreamerZone and stay. Try it free on your own device before you spend a penny.</p>
            <a className="btn btn-grad" href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20please." target="_blank" rel="noopener">Start Watching Today</a>
          </div>
        </div>
      </section>

      </main>
    </>
  );
}
