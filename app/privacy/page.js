import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: "Privacy Policy | StreamerZone",
  description: "StreamerZone privacy policy: what we collect, what we never do, cookies, data retention and your rights — in plain English.",
  path: '/privacy',
});

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / Privacy</p>
          <p className="sec-kicker">Legal</p>
          <h1>Privacy <span className="grad-text">Policy</span></h1>
          <p>What information we hold, why we hold it, and the choices you have. Short version: as little as possible.</p>
        </div>
      </section>

      <main>
      <section className="section">
        <div className="wrap prose">
          <p className="meta">Last updated: 11 December 2026</p>
          <h2>What We Collect</h2>
          <p>When you message us on WhatsApp to claim a trial or buy a plan, we see the details you share in that conversation — typically your name, phone number, device type and the plan you choose. That is all we need to set up and support your subscription.</p>
          <h2>What We Do Not Do</h2>
          <ul>
            <li>We do not sell your personal information to anyone. Ever.</li>
            <li>We do not track what you watch.</li>
            <li>We do not send marketing messages unless you have asked us to.</li>
          </ul>
          <h2>How We Use Your Information</h2>
          <p>We use your details only to activate and support your subscription, process refunds under our money-back guarantee, and reply to your messages. Payment details are handled by the payment provider you choose; we do not store card numbers.</p>
          <h2>Cookies</h2>
          <p>This website is a simple static site. It does not set advertising or tracking cookies. Your browser may store basic preferences locally, which you can clear at any time.</p>
          <h2>Keeping Your Data</h2>
          <p>We keep your contact details while your subscription is active and for a reasonable period afterwards in case you return or need support. Ask us at any time and we will delete what we hold about you.</p>
          <h2>Your Rights</h2>
          <p>You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Just message us on WhatsApp at <b>+44 7877 815180</b> and we will sort it out.</p>
        </div>
      </section>
      </main>
    </>
  );
}
