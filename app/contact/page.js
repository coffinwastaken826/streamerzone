import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: "Contact Us | StreamerZone WhatsApp Support",
  description: "Contact StreamerZone on WhatsApp for free trials, plans and setup help. Fast replies from a real person, seven days a week.",
  path: '/contact',
});

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / Contact</p>
          <p className="sec-kicker">Contact</p>
          <h1>Talk to a <span className="grad-text">Real Human</span></h1>
          <p>No ticket queues, no robot menus. Message us on WhatsApp and a real person from the StreamerZone team will get back to you.</p>
        </div>
      </section>

      <main>
      <section className="section">
        <div className="wrap">
          <div className="grid-3">
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="2" y="13" width="4" height="7" rx="2"/><rect x="18" y="13" width="4" height="7" rx="2"/><path d="M20 20a4 4 0 0 1-4 2h-2"/></svg></div><h3>WhatsApp Support</h3><p>Message us any day of the week for trials, plans, setup help or billing questions.</p><p style={{marginTop: '14px'}}><a className="foot-wa" href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%20have%20a%20question%20about%20your%20Firestick%20subscription." target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5.1 2.4 7.2L4 29l7.1-2.3c1.5.8 3.2 1.2 4.9 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2 1 1-3.1-.2-.3c-.9-1.4-1.4-3-1.4-4.7C7.6 10.6 11.4 6.9 16 6.9s8.4 3.7 8.4 8.4-3.8 9.5-8.4 9.5zm4.6-7.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 .9-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.3-.7.3-1.2.2-1.4-.1-.1-.2-.2-.5-.3z"/></svg> +44 7877 815180</a></p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg></div><h3>Fast Replies</h3><p>Most messages are answered within minutes during the day and evening — especially around kick-off.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5-6-3.5z"/></svg></div><h3>Free Trial First</h3><p>Not sure yet? Start with a free trial on your own device and see the quality for yourself.</p><p style={{marginTop: '14px'}}><a className="btn btn-grad" href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20please." target="_blank" rel="noopener">Claim Free Trial</a></p></article>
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
