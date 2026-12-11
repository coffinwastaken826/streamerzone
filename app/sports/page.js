import { pageMetadata } from '../../lib/seo';
import EventCards from '../../components/EventCards';
import { sportsEvents } from '../../lib/content-data';
import PosterRow from '../../components/PosterRow';
import { sportsPosters } from '../../lib/content-data';

export const metadata = pageMetadata({
  title: "Live Sport & Upcoming Matches | StreamerZone",
  description: "Premier League, European football, boxing, cricket, F1 and cinema premieres — live on StreamerZone in HD and 4K with a free trial.",
  path: '/sports',
});

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> / Sports</p>
          <p className="sec-kicker">Live Sport</p>
          <h1>Live Sport &amp; <span className="grad-text">Upcoming Matches</span></h1>
          <p>Premier League, European football, heavyweight boxing, Big Bash cricket, F1 and the biggest cinema premieres — live on StreamerZone in HD and 4K.</p>
        </div>
      </section>
      <main>
      <section className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-kicker">Coming Up Live</p>
            <h2>Upcoming Matches &amp; Events</h2>
            <p>Every big night on the calendar, included in your subscription — no pay-per-view fees on top.</p>
          </div>
          <EventCards events={sportsEvents} />
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-kicker">Premieres</p>
            <h2>Upcoming Movies</h2>
            <p>The biggest cinema premieres on the way — tap any poster for the details, then catch every premiere in stunning 4K with StreamerZone.</p>
          </div>
          <PosterRow posters={sportsPosters} />
          <div className="center-cta reveal"><a className="btn btn-grad" href="https://wa.me/447877815180?text=Hi%20StreamerZone%2C%20I%27d%20like%20to%20claim%20my%20free%20trial%20please." target="_blank" rel="noopener">Start Your Free Trial</a></div>
        </div>
      </section>
      </main>
    </>
  );
}
