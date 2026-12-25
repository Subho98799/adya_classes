import Link from 'next/link';
import { nav, site } from '@/data/site';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <Logo className="footer__logo" />
            <p className="footer__tag">{site.tagline}</p>
            <p className="footer__stmt">
              At Adya Classes we don&rsquo;t just teach subjects. We build confidence, skills and a strong
              foundation for life, so every child can learn, grow and achieve their dreams.
            </p>
          </div>
          <a
            className="footer__call"
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.phone}
          </a>
        </div>

        <div className="footer__grid">
          <div>
            <p className="footer__label">Where we teach</p>
            <p className="footer__cities">{site.cities.join(' · ')} · Live online</p>
            <p className="footer__cities">Office: {site.office}</p>
          </div>

          <div>
            <p className="footer__label">Index</p>
            <ul className="footer__list">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/#faq">Questions parents ask</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer__label">Contact</p>
            <ul className="footer__list">
              <li>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp / {site.phone}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone2.replace(/\s/g, '')}`}>{site.phone2}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram / @{site.instagram}
                </a>
              </li>
              <li>{site.hours}</li>
            </ul>
          </div>
        </div>

        <p className="footer__word" aria-hidden="true">
          Adya<i>.</i>
        </p>

        <div className="footer__bottom">
          <span>&copy; 2026 {site.name}. {site.office}.</span>
          <span>
            <a href={site.url} target="_blank" rel="noopener noreferrer">
              {site.url.replace('https://', '')}
            </a>{' '}
            / Free demo classes for all classes.
          </span>
        </div>
      </div>
    </footer>
  );
}
