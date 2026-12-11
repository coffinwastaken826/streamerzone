import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: "Channels & Categories | StreamerZone",
  description: "Browse 25,000+ live channels on StreamerZone: sport, movies, kids, news, documentary and international channels from 100+ countries in 4K.",
  path: '/channels',
});

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / Channels</p>
          <p className="sec-kicker">Channels</p>
          <h1>25,000+ Channels. <span className="grad-text">Zero Filler.</span></h1>
          <p>From Saturday kick-offs to Sunday documentaries, StreamerZone lines up live channels from over 100 countries — plus a film and series library that never sleeps.</p>
        </div>
      </section>

      <main>
      <section className="section">
        <div className="wrap">
          <div className="chips reveal"><span className="chip">Premier League</span><span className="chip">Champions League</span><span className="chip">F1 & Motorsport</span><span className="chip">Boxing & PPV</span><span className="chip">Cricket</span><span className="chip">Movies</span><span className="chip">Box Sets</span><span className="chip">Kids & Family</span><span className="chip">News 24/7</span><span className="chip">Documentaries</span><span className="chip">Music</span><span className="chip">Comedy</span><span className="chip">Drama</span><span className="chip">International</span><span className="chip">US Channels</span><span className="chip">European Channels</span><span className="chip">Asian Channels</span><span className="chip">African Channels</span><span className="chip">Catch-Up TV</span><span className="chip">4K & 8K</span></div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap split">
          <div className="reveal">
            <p className="sec-kicker">Live Sport</p>
            <h2>Match Day, <span className="grad-text">Sorted</span></h2>
            <p className="lead">The matches you actually care about, in the quality they deserve. Anti-freeze servers keep the picture smooth when the whole country tunes in at once.</p>
            <ul className="tick-list">
              <li><span className="tick"><svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span><span><b>Football</b> — Premier League, European nights, cups and internationals</span></li>
              <li><span className="tick"><svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span><span><b>Motorsport</b> — every F1 session live, plus bikes and touring cars</span></li>
              <li><span className="tick"><svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span><span><b>Boxing &amp; PPV</b> — title fights and main events included in your plan</span></li>
              <li><span className="tick"><svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></span><span><b>Cricket, rugby, darts, golf</b> — the full sporting calendar covered</span></li>
            </ul>
            <a className="btn btn-grad" href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20please." target="_blank" rel="noopener">Watch the Next Match Free</a>
          </div>
          <div className="photo reveal"><img src="/assets/live-sport.webp" alt="Footballer striking the ball under stadium floodlights" loading="lazy" /></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-kicker">Categories</p>
            <h2>Something for <span className="grad-text">Every Mood</span></h2>
            <p>Browse by category with a full programme guide, so finding tonight&rsquo;s watch takes seconds, not scrolling marathons.</p>
          </div>
          <div className="grid-3">
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M7 6H4a2 2 0 0 0 2 4h1M17 6h3a2 2 0 0 1-2 4h-1"/></svg></div><h3>Sport</h3><p>Football, F1, boxing, cricket and more — live and in HD, 4K and 8K, with catch-up if you miss the start.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg></div><h3>Movies &amp; Series</h3><p>60,000+ films and complete box sets on demand, from brand-new releases to all-time classics.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5-6-3.5z"/></svg></div><h3>Kids &amp; Family</h3><p>Cartoons, animated films and family favourites that keep little viewers happy for hours.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 15h4M7 18h7"/></svg></div><h3>News &amp; Documentary</h3><p>24/7 news from the UK and around the world, plus nature, history and true-crime documentaries.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div><h3>International</h3><p>Channels from 100+ countries across Europe, the US, Asia, Africa and beyond — home from home.</p></article>
            <article className="card tilt reveal"><div className="icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg></div><h3>4K &amp; 8K Showcase</h3><p>A dedicated line-up of ultra-HD streams that show exactly what your TV was built for.</p></article>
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
