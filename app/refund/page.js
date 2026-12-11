import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: "Refund Policy | StreamerZone 7-Day Money-Back Guarantee",
  description: "Every StreamerZone plan is covered by a 7-day money-back guarantee. Here is how to claim a full refund, in plain English.",
  path: '/refund',
});

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / Refund Policy</p>
          <p className="sec-kicker">Money-Back Guarantee</p>
          <h1>7 Days to <span className="grad-text">Change Your Mind</span></h1>
          <p>Every StreamerZone plan is covered by our 7-day money-back guarantee. Here is exactly how it works, in plain English.</p>
        </div>
      </section>

      <main>
      <section className="section">
        <div className="wrap prose">
          <h2>The Promise</h2>
          <p>If StreamerZone is not right for you, tell us within 7 days of buying your plan and we will refund the full price of that plan. No forms, no exit interview, no hard feelings.</p>
          <h2>How to Claim</h2>
          <ol>
            <li>Message us on WhatsApp at <b>+44 7877 815180</b> within 7 days of your purchase.</li>
            <li>Tell us the name or number your plan was set up under.</li>
            <li>We confirm the refund and send it back to your original payment method.</li>
          </ol>
          <p>Refunds are processed as quickly as we can; depending on your bank, the money may take a few working days to appear.</p>
          <h2>The Small Print</h2>
          <ul>
            <li>The guarantee covers your first 7 days on a paid plan. After day 7, plans run to the end of their term.</li>
            <li>Free trials are, of course, free — there is nothing to refund.</li>
            <li>If we cannot get the service working on your device and it is our fault, we will always make it right, guarantee window or not.</li>
          </ul>
          <div className="callout"><p>Still deciding? <a href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20please." target="_blank" rel="noopener">Start with a free trial</a> and only pay once you have seen the quality on your own screen.</p></div>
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
