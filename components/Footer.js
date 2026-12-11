import Link from 'next/link';
import { questionLink, WHATSAPP_DISPLAY } from '../lib/site';

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5.1 2.4 7.2L4 29l7.1-2.3c1.5.8 3.2 1.2 4.9 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2 1 1-3.1-.2-.3c-.9-1.4-1.4-3-1.4-4.7C7.6 10.6 11.4 6.9 16 6.9s8.4 3.7 8.4 8.4-3.8 9.5-8.4 9.5zm4.6-7.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 .9-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.3-.7.3-1.2.2-1.4-.1-.1-.2-.2-.5-.3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link className="brand" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo.png" alt="StreamerZone logo" width="36" height="36" />
              Streamer<span className="zone">Zone</span>
            </Link>
            <p>
              One Firestick subscription for live football, blockbuster films and binge-worthy box
              sets — in HD, 4K and 8K, with a full TV guide and catch-up.
            </p>
            <a className="foot-wa" href={questionLink} target="_blank" rel="noopener">
              <WhatsAppIcon /> {WHATSAPP_DISPLAY}
            </a>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link href="/pricing">Pricing &amp; Plans</Link>
              </li>
              <li>
                <Link href="/channels">Channels &amp; Categories</Link>
              </li>
              <li>
                <Link href="/sports">Live Sport &amp; Events</Link>
              </li>
              <li>
                <Link href="/free-trial">Free Trial</Link>
              </li>
              <li>
                <Link href="/setup">Setup Guide</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li>
                <Link href="/faq">FAQs</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
              <li>
                <Link href="/about">About StreamerZone</Link>
              </li>
              <li>
                <Link href="/refund">Money-Back Guarantee</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li>
                <Link href="/terms">Terms of Service</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/refund">Refund Policy</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} StreamerZone. All rights reserved.</span>
          <span>
            StreamerZone is not affiliated with Amazon, Sky or any broadcaster. Firestick is a
            trademark of Amazon.
          </span>
        </div>
      </div>
    </footer>
  );
}
