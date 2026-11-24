import Link from 'next/link';
import { nav, site } from '@/data/site';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <p className="footer__brand">
              Adya Classes<i>.</i>
            </p>
            <p className="footer__stmt">
              One to one home tuition across Jharkhand, taught at the student&rsquo;s pace and reported to
              the parent every Sunday.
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
            <p className="footer__label">Cities served</p>
            <p className="footer__cities">{site.cities.join(', ')}</p>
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
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>{site.hours}</li>
            </ul>
          </div>
        </div>

        <p className="footer__word" aria-hidden="true">
          Adya<i>.</i>
        </p>

        <div className="footer__bottom">
          <span>&copy; 2026 {site.name}. Ranchi, Jharkhand.</span>
          <span>Demo, fees and tutor details confirmed on WhatsApp before the first class.</span>
        </div>
      </div>
    </footer>
  );
}
