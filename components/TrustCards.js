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
              <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </div>
          <h3>7-Day Money-Back Guarantee</h3>
          <p>
            Join with total confidence. If StreamerZone is not right for you, message us within 7
            days and we will refund your plan — no fuss, no forms.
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
