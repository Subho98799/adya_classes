'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from './icons';

export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const book = document.getElementById('book');
    let passedHero = false;
    let bookInView = false;

    const update = () => setShow(passedHero && !bookInView);

    const onScroll = () => {
      passedHero = window.scrollY > 560;
      update();
    };

    let observer: IntersectionObserver | null = null;
    if (book && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          bookInView = entries.some((entry) => entry.isIntersecting);
          update();
        },
        { rootMargin: '0px 0px -30% 0px', threshold: 0 },
      );
      observer.observe(book);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="sticky-cta" data-show={show} aria-hidden={!show} inert={!show}>
      <a href="#book" className="btn sticky-cta__btn">
        Book a free demo
        <ArrowRight />
      </a>
    </div>
  );
}
