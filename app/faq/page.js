import { pageMetadata } from '../../lib/seo';
import FaqAccordion from '../../components/FaqAccordion';
import { faqFaqs } from '../../lib/content-data';
import JsonLd from '../../components/JsonLd';

export const metadata = pageMetadata({
  title: "FAQs | StreamerZone Firestick Subscription",
  description: "StreamerZone FAQs: free trial, 7-day money-back guarantee, devices, setup time, internet speed, payments and renewals — answered in plain English.",
  path: '/faq',
});

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How does the free trial work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Send us one WhatsApp message and we will switch on a free trial login for your device. You can test the live channels, films and series for yourself before paying anything — no card details needed."
        }
      },
      {
        "@type": "Question",
        "name": "What does the 7-day money-back guarantee cover?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Every paid plan is covered for your first 7 days. If StreamerZone is not right for you, message us on WhatsApp within that window and we will refund your plan in full. Simple as that."
        }
      },
      {
        "@type": "Question",
        "name": "Which devices can I watch on?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Firestick and Fire TV, Samsung and LG Smart TVs, Android TV boxes, Android and iOS phones and tablets, plus Windows and Mac. Popular player apps such as Smarters Pro, TiviMate, XCIPTV and IBO Player are all supported."
        }
      },
      {
        "@type": "Question",
        "name": "How fast is setup?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Around five minutes on a Firestick. Claim your trial or plan on WhatsApp, we send your login with a simple step-by-step guide for your device, and you are watching before the kettle boils."
        }
      },
      {
        "@type": "Question",
        "name": "What internet speed do I need?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For smooth HD we recommend at least 15 Mbps, and 25 Mbps or more for 4K. Most UK fibre connections handle StreamerZone comfortably, even with other people streaming in the house."
        }
      },
      {
        "@type": "Question",
        "name": "How do I pay and get my login?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Pick a plan on WhatsApp and we will talk you through payment and send your login details straight away. Activation is instant once payment is confirmed — no waiting around for emails."
        }
      },
      {
        "@type": "Question",
        "name": "Can I watch on more than one device?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Your login works across your devices — Firestick in the living room, phone on the train, tablet in bed. If your household needs simultaneous streams on several TVs at once, ask us on WhatsApp about multi-room options."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need a VPN?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. StreamerZone works on a standard UK broadband connection without any extra software. If your provider throttles streaming at peak times, a VPN can help, but it is entirely optional."
        }
      },
      {
        "@type": "Question",
        "name": "What happens when my plan ends?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nothing scary — your login simply pauses. Message us on WhatsApp to renew, and most viewers pick a longer plan second time around because the per-month price drops so much."
        }
      },
      {
        "@type": "Question",
        "name": "Is there a contract or minimum term?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No contract, no minimum term, no exit fees. You pay for the plan length you choose, and the 7-day money-back guarantee covers every plan if you change your mind at the start."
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
