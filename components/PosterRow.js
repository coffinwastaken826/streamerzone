'use client';

import { useEffect, useState } from 'react';
import { trialLink } from '../lib/site';

export default function PosterRow({ posters }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <>
      <div className="poster-row">
        {posters.map((poster) => (
          <article
            key={poster.title}
            className={`poster ${poster.art}`}
            tabIndex={0}
            role="button"
            aria-label={`View details for ${poster.title}`}
            onClick={() => setSelected(poster)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(poster);
              }
            }}
          >
            <div className="poster-art">
              <span className="tag">{poster.kind}</span>
              <span className="play" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
            <h4>{poster.title}</h4>
            <p>{poster.genre}</p>
          </article>
        ))}
      </div>
      {selected && (
        <div className="modal-backdrop open" onClick={() => setSelected(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" aria-label="Close" onClick={() => setSelected(null)}>
              &times;
            </button>
            <div className="modal-play">
              <svg viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="modal-kind">{selected.kind}</p>
            <h3 id="modal-title">{selected.title}</h3>
            <p className="modal-genre">{selected.genre}</p>
            <p className="modal-text">
              {selected.title} is streaming now on StreamerZone in HD and 4K, alongside 60,000+
              films &amp; series. Claim a free trial on WhatsApp and watch it on your Firestick
              tonight — no card needed.
            </p>
            <a className="btn btn-grad" target="_blank" rel="noopener" href={trialLink}>
              Watch With a Free Trial
            </a>
          </div>
        </div>
      )}
    </>
  );
}
