'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { nav, site } from '@/data/site';
import { ArrowRight, WhatsApp } from './icons';
import { Logo } from './Logo';

export function Header() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const closeOnNavigate = () => setOpen(false);
    window.addEventListener('adya:scroll', closeOnNavigate);
    return () => window.removeEventListener('adya:scroll', closeOnNavigate);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const previous = menuBtn.current;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        previous?.focus();
        return;
      }
      if (event.key !== 'Tab' || !panel.current) return;
      const items = [
        ...panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="wrap header__inner">
          <Link className="brand brand--logo" href="/">
            <Logo priority />
          </Link>

          <nav className="nav" aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="nav__link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <a
              className="header__wa"
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={13} />
              {site.phone.replace('+91 ', '')}
            </a>
            <a href="#book" className="btn btn--sm btn--yellow header__cta">
              Book a free demo
              <ArrowRight />
            </a>
            <button
              ref={menuBtn}
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
        <span className="progress" aria-hidden="true" />
      </header>

      <div
        className="menu"
        id="site-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
        data-open={open}
      >
        <div className="menu__top">
          <div>
            <Logo className="menu__logo" />
            <p className="menu__tag">{site.tagline}</p>
          </div>
          <button ref={closeBtn} type="button" className="menu__close" onClick={() => setOpen(false)}>
            Close
            <span aria-hidden="true">&#10005;</span>
          </button>
        </div>

        <div className="menu__links">
          {nav.map((item, index) => (
            <Link key={item.href} href={item.href} className="menu__link" onClick={() => setOpen(false)}>
              {item.label}
              <span>0{index + 1}</span>
            </Link>
          ))}
          <a
            href={`https://wa.me/${site.whatsapp}`}
            className="menu__link"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            WhatsApp us
            <span>{site.phone}</span>
          </a>
        </div>

        <div className="menu__cta">
          <a href="#book" className="btn btn--light" onClick={() => setOpen(false)}>
            Book a free demo
            <ArrowRight />
          </a>
        </div>

        <div className="menu__foot">
          <span>{site.office}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
            @{site.instagram}
          </a>
        </div>
      </div>
    </>
  );
}
