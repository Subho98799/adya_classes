import { site } from '@/data/site';
import { ArrowDown, ArrowRight, Check } from './icons';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__meta mono" data-intro-fade>
          <span>{site.slogan}</span>
          <span>Sindri / Dhanbad / Online</span>
        </div>

        <h1 className="hero__title" id="hero-title">
          <span className="line" data-intro-line>
            <span>Every child</span>
          </span>
          <span className="line" data-intro-line>
            <span>deserves</span>
          </span>
          <span className="line line--hl" data-intro-line>
            <span>
              the{' '}
              <span className="hero__hl">
                <span className="hero__hl-bar" aria-hidden="true" />
                right
              </span>
            </span>
          </span>
          <span className="line line--mark">
            <span className="hero__mark" data-intro-mark>
              guidance.
            </span>
          </span>
        </h1>

        <div className="hero__body" data-intro-fade>
          <p className="hero__sub">
            Classes 1st to 12th, all subjects. Home tuition in Sindri and nearby Dhanbad, or live online,
            with a free demo class before you decide.
          </p>

          <div className="hero__actions">
            <a href="#book" className="btn">
              Book a free demo class
              <ArrowRight />
            </a>
            <a href="#doubt" className="link">
              Tell us what you&apos;re stuck on
              <ArrowRight size={12} />
            </a>
          </div>
        </div>

        <div className="hero__collage" data-intro-fade aria-hidden="true">
          <article className="slip">
            <div className="slip__head">
              <span>
                <strong>Form 00</strong> / Free demo
              </span>
              <span>No fee / no card</span>
            </div>

            <p className="slip__kicker">Today&apos;s doubt</p>
            <p className="slip__doubt">&ldquo;I don&apos;t get electrostatics.&rdquo;</p>

            <ul className="slip__steps">
              <li>
                <span>01</span>
                Matched with the teacher who explains it best
              </li>
              <li>
                <span>02</span>
                One free class, at home or live online
              </li>
              <li>
                <span>03</span>
                Keep the teacher only if it clicks
              </li>
            </ul>

            <div className="slip__foot">
              <span className="slip__tag">Classes 1st&ndash;12th</span>
              <span className="slip__tag slip__tag--pen">All subjects</span>
              <span className="slip__tag slip__tag--coral">Teacher replacement</span>
            </div>
          </article>

          <span className="hero__stamp">
            <span>1&ndash;12</span>
            <small>all subjects</small>
          </span>
          <span className="hero__chip hero__chip--yellow">Free demo class</span>
          <span className="hero__chip hero__chip--pen">Home tuition &amp; online</span>
        </div>

        <div className="hero__foot" data-intro-fade>
          <ul className="trust">
            <li>
              <Check /> Free demo classes
            </li>
            <li>
              <Check /> Teacher replacement
            </li>
            <li>
              <Check /> Home tuition &amp; online
            </li>
          </ul>
          <a href="#doubt" className="hero__scroll">
            Start here
            <ArrowDown />
          </a>
        </div>
      </div>
    </section>
  );
}
