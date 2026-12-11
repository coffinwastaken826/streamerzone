import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: "Free Trial | Try StreamerZone on Your Firestick",
  description: "Claim a free StreamerZone trial on WhatsApp — no card needed. Test 25,000+ channels and 60,000+ films & series on your own device tonight.",
  path: '/free-trial',
});

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / Free Trial</p>
          <p className="sec-kicker">Free Trial</p>
          <h1>Try StreamerZone <span className="grad-text">Free Tonight</span></h1>
          <p>No card details. No commitment. Just the full StreamerZone experience on your own device, so you can judge the quality for yourself.</p>
        </div>
      </section>

      <main>
      <section className="section">
        <div className="wrap">
          <div className="steps">
            <article className="step reveal"><h3>Send One Message</h3><p>Tap the button below and say hello on WhatsApp. Tell us which device you watch on.</p></article>
            <article className="step reveal"><h3>We Switch It On</h3><p>Your trial login is activated straight away and sent to you with a simple setup guide.</p></article>
            <article className="step reveal"><h3>Install &amp; Sign In</h3><p>Download the player app, enter your login, and let the channels and guide load.</p></article>
            <article className="step reveal"><h3>Watch Everything</h3><p>Live sport, films, series, catch-up — the full service, free, on your own screen.</p></article>
          </div>
          <div style={{textAlign: 'center', marginTop: '44px'}}>
            <a className="btn btn-wa" href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20please." target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5.1 2.4 7.2L4 29l7.1-2.3c1.5.8 3.2 1.2 4.9 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2 1 1-3.1-.2-.3c-.9-1.4-1.4-3-1.4-4.7C7.6 10.6 11.4 6.9 16 6.9s8.4 3.7 8.4 8.4-3.8 9.5-8.4 9.5zm4.6-7.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 .9-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.3-.7.3-1.2.2-1.4-.1-.1-.2-.2-.5-.3z"/></svg> Claim My Free Trial</a>
            <p className="pricing-note">Loved it? Plans start at £20 and every one carries our <a href="/refund">7-day money-back guarantee</a>.</p>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap split">
          <div className="photo reveal"><img src="/assets/remote-tv.webp" alt="Streaming menu on a smart TV with remote in hand" loading="lazy" /></div>
          <div className="reveal">
            <p className="sec-kicker">What You Get</p>
            <h2>The Full Service, <span className="grad-text">Not a Demo</span></h2>
            <p className="lead">Your trial is the real StreamerZone — the same channels, library and picture quality our paying viewers enjoy.</p>
            <ul className="tick-list">
              <li><span className="tick"><svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span><span><b>25,000+ live channels</b> including all the sport</span></li>
              <li><span className="tick"><svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span><span><b>60,000+ films &amp; series</b> on demand in HD and 4K</span></li>
              <li><span className="tick"><svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span><span><b>EPG guide &amp; catch-up</b> so you can plan your evening</span></li>
              <li><span className="tick"><svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span><span><b>WhatsApp help</b> while you set up, if you need it</span></li>
            </ul>
          </div>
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
