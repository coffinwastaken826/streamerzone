import { pageMetadata } from '../../lib/seo';
import FaqAccordion from '../../components/FaqAccordion';
import { faqFaqs } from '../../lib/content-data';
import JsonLd from '../../components/JsonLd';

export const metadata = pageMetadata({
  title: "FAQs | StreamerZone Firestick Subscription",
  description: "StreamerZone FAQs: free trial, devices, setup time, internet speed, payments and renewals — answered in plain English.",
  path: '/faq',
});

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqFaqs.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": { "@type": "Answer", "text": item.a },
    })),
  }
];

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / FAQ</p>
          <p className="sec-kicker">FAQs</p>
          <h1>Questions? <span className="grad-text">Answered.</span></h1>
          <p>The things viewers ask us most, in plain English. Anything else, our WhatsApp is one tap away.</p>
        </div>
      </section>

      <main>
      <section className="section">
        <div className="wrap">
          <FaqAccordion items={faqFaqs} />
          <p className="pricing-note">Still unsure? <a href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%20have%20a%20question%20about%20your%20Firestick%20subscription." target="_blank" rel="noopener">Ask us on WhatsApp</a> — a real person will reply.</p>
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
