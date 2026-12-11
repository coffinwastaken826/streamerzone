import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: "Setup Guide | StreamerZone in 5 Minutes",
  description: "Set up StreamerZone on Firestick, Smart TV, Android or iOS in about five minutes. Simple steps, instant login, WhatsApp help if you need it.",
  path: '/setup',
});

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / Setup</p>
          <p className="sec-kicker">Setup Guide</p>
          <h1>Watching in <span className="grad-text">Five Minutes</span></h1>
          <p>No engineer, no dish, no drilling holes in the wall. If you can install an app, you can set up StreamerZone.</p>
        </div>
      </section>

      <main>
      <section className="section">
        <div className="wrap">
          <div className="steps">
            <article className="step reveal"><h3>Message Us on WhatsApp</h3><p>Claim your free trial or pick a plan. Tell us which device you will watch on.</p></article>
            <article className="step reveal"><h3>Get Your Login</h3><p>We send your username, password and a simple guide for your exact device, within minutes.</p></article>
            <article className="step reveal"><h3>Install the Player App</h3><p>Download the recommended app — Smarters Pro, TiviMate, XCIPTV or IBO Player — from your device store.</p></article>
            <article className="step reveal"><h3>Sign In &amp; Watch</h3><p>Enter your login, let the channels and guide load, and pick something to watch. That is it.</p></article>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-kicker">Device Guides</p>
            <h2>Setup for <span className="grad-text">Your Screen</span></h2>
            <p>Whichever screen you own, the steps are short and we will walk you through them on WhatsApp if you get stuck.</p>
          </div>
          <div className="grid-3">
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5-6-3.5z"/></svg></div><h3>Firestick &amp; Fire TV</h3><p>Our most popular setup. We send you the app link and login; most people are watching inside five minutes of messaging us.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div><h3>Smart TVs</h3><p>Samsung, LG and Android TV sets run StreamerZone through popular player apps from the TV app store — no extra box needed.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg></div><h3>Phones, Tablets &amp; Computers</h3><p>Android, iOS, Windows and Mac are all covered, so the match travels with you from sofa to train to hotel room.</p></article>
          </div>
          <p className="pricing-note">Stuck on any step? <a href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%20have%20a%20question%20about%20your%20Firestick%20subscription." target="_blank" rel="noopener">Message us on WhatsApp</a> and we will get you sorted.</p>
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
