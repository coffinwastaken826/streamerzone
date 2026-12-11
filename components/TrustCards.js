import { trialLink } from '../lib/site';

export default function TrustCards() {
  return (
    <>
      <div className="grid-3">
        <article className="card tilt reveal">
          <div className="big-stars">★★★★★</div>
          <div className="score">5.0 / 5</div>
          <h3>Rated Five Stars</h3>
          <p>
            Our viewers give StreamerZone full marks for picture quality, reliability and support
            that actually replies when you need it.
          </p>
        </article>
        <article className="card tilt reveal">
          <div className="icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />
            </svg>
          </div>
          <h3>Instant Activation</h3>
          <p>
            No waiting around. Claim your plan on WhatsApp and your login is sent within
            minutes, ready to watch tonight.
          </p>
        </article>
        <article className="card tilt reveal">
          <div className="icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M10 8.5v7l6-3.5-6-3.5z" />
            </svg>
          </div>
          <h3>Free Trial — No Card Needed</h3>
          <p>
            Test every channel, film and series on your own device first. One WhatsApp message and
            your trial login is on its way.
          </p>
        </article>
      </div>
      <div className="center-cta reveal">
        <a className="btn btn-grad" href={trialLink} target="_blank" rel="noopener">
          Claim Free Trial
        </a>
      </div>
    </>
  );
}
