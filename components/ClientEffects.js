'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Scroll-reveal + card tilt, carried over from the static site's script.
export default function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    let io;
    if ('IntersectionObserver' in window && revealEls.length) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('in'));
    }

    const cleanups = [];
    if (window.matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('.tilt').forEach((card) => {
        const onMove = (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform =
            'perspective(900px) rotateY(' +
            (x * 8).toFixed(2) +
            'deg) rotateX(' +
            (-y * 8).toFixed(2) +
            'deg) translateY(-4px)';
        };
        const onLeave = () => {
          card.style.transform = '';
        };
        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('mousemove', onMove);
          card.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    return () => {
      if (io) io.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
