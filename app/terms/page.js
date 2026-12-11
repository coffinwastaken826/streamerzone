import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: "Terms of Service | StreamerZone",
  description: "StreamerZone terms of service in plain English: plans, free trials, money-back guarantee, fair use and availability.",
  path: '/terms',
});

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / Terms</p>
          <p className="sec-kicker">Legal</p>
          <h1>Terms of <span className="grad-text">Service</span></h1>
          <p>The plain-English terms that apply when you use StreamerZone.</p>
        </div>
      </section>

      <main>
      <section className="section">
        <div className="wrap prose">
          <p className="meta">Last updated: 11 December 2026</p>
          <h2>1. The Service</h2>
          <p>StreamerZone provides access to a streaming subscription service for use on compatible devices such as Firestick, Smart TVs, phones, tablets and computers. Channel line-ups and library content may change over time as providers update their catalogues.</p>
          <h2>2. Plans and Payment</h2>
          <p>Plans run for the length you choose — 1, 3, 6 or 12 months — starting from the day your login is activated. Prices are shown in pounds sterling (GBP). There is no contract and no automatic renewal; when your plan ends, your login pauses until you choose to renew.</p>
          <h2>3. Free Trials</h2>
          <p>Free trials are offered so you can test the service on your own device before buying. Trial access may be time-limited and is limited to one trial per household unless we agree otherwise.</p>
          <h2>4. Money-Back Guarantee</h2>
          <p>Every paid plan is covered by our <a href="/refund">7-day money-back guarantee</a>. If you change your mind within 7 days of purchase, contact us on WhatsApp for a full refund of that plan.</p>
          <h2>5. Fair Use</h2>
          <p>Your login is for your household. Please do not share, resell or redistribute your login details. Accounts found to be shared commercially may be suspended without refund.</p>
          <h2>6. Availability</h2>
          <p>We work hard to keep StreamerZone running smoothly around the clock, but occasional maintenance or provider issues can affect individual channels. If something is not working, message us on WhatsApp and we will help.</p>
          <h2>7. Your Responsibilities</h2>
          <p>You are responsible for your internet connection and device. For smooth HD streaming we recommend at least 15 Mbps, and 25 Mbps or more for 4K. You are also responsible for ensuring your use of the service complies with the laws that apply to you.</p>
          <h2>8. Changes to These Terms</h2>
          <p>We may update these terms from time to time. The version on this page is the current one, and continuing to use StreamerZone after a change means you accept the updated terms.</p>
          <h2>9. Contact</h2>
          <p>Questions about these terms? Message us on WhatsApp at <b>+44 7877 815180</b>.</p>
        </div>
      </section>
      </main>
    </>
  );
}
