'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks, trialLink } from '../lib/site';

export default function Header() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      <header className="nav-pill">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo.png" alt="StreamerZone logo" width="36" height="36" />
          Streamer<span className="zone">Zone</span>
        </Link>
        <nav className="nav-links" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? 'active' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a className="nav-cta" href={trialLink} target="_blank" rel="noopener">
          Free Trial
        </a>
        <button
          className="burger"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>
      <nav className={`mobile-menu${open ? ' open' : ''}`} aria-label="Mobile">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={isActive(link.href) ? 'active' : undefined}
          >
            {link.label}
          </Link>
        ))}
        <a className="nav-cta" href={trialLink} target="_blank" rel="noopener">
          Claim Free Trial
        </a>
      </nav>
    </>
  );
}
