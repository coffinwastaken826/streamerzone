import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: "About StreamerZone | One Subscription, Everything On",
  description: "StreamerZone brings live football, films and box sets together in one Firestick subscription. Free trial, honest pricing, support that answers.",
  path: '/about',
});

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / About</p>
          <p className="sec-kicker">About Us</p>
          <h1>Made by Viewers, <span className="grad-text">For Viewers</span></h1>
          <p>StreamerZone started with a simple frustration: paying five different companies to watch one football match and one film.</p>
        </div>
      </section>

      <main>
      <section className="section">
        <div className="wrap prose">
          <p>Like most UK households, we were juggling a sports package here, a film subscription there, and a box set service on top — and the bill kept climbing while the good stuff stayed locked behind yet another paywall.</p>
          <p>StreamerZone is our answer: one Firestick subscription that brings live football, blockbuster films and complete box sets together in HD, 4K and 8K, with a proper TV guide and catch-up, at a price that makes sense. No contracts, no channel packs, no surprise fees.</p>
          <h2>What We Stand For</h2>
          <ul>
            <li><b>Try before you buy.</b> Every viewer can test StreamerZone free on their own device first.</li>
            <li><b>Honest pricing.</b> The price on the plan card is the price you pay. Everything is included.</li>
            <li><b>Support that answers.</b> Real people on WhatsApp, seven days a week, who actually watch the same matches.</li>
            <li><b>Quality first.</b> Anti-freeze servers and fast channel zapping, because buffering ruins match day.</li>
          </ul>
          <p>Thousands of viewers across the UK have already made the switch — and rated us five stars for it. Claim a free trial and see why.</p>
          <div className="callout"><p><b>Ready when you are.</b> <a href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20please." target="_blank" rel="noopener">Claim your free trial on WhatsApp</a> and be watching in minutes.</p></div>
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
