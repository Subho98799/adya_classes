import { ArrowDown, ArrowRight, Check } from './icons';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__meta mono" data-intro-fade>
          <span>01 / Free first class</span>
          <span>One to one / across Jharkhand</span>
        </div>

        <h1 className="hero__title" id="hero-title">
          <span className="line" data-intro-line>
            <span>The chapter</span>
          </span>
          <span className="line" data-intro-line>
            <span>
              <span className="hero__hl">
                <span className="hero__hl-bar" aria-hidden="true" />
                finally
              </span>
            </span>
          </span>
          <span className="line line--mark">
            <span className="hero__mark" data-intro-mark>
              clicks.
              <svg className="hero__pen" viewBox="0 0 520 190" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M34 106C46 54 150 22 286 20c116-2 206 24 210 62 4 40-100 76-236 82C138 169 34 148 22 116 12 88 74 58 168 44"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </span>
        </h1>

        <div className="hero__body" data-intro-fade>
          <p className="hero__sub">
            One hour at home with a verified mentor who teaches the way your child learns. Class 6 to 12,
            CBSE, ICSE and JAC, in eight cities across Jharkhand.
          </p>

          <div className="hero__actions">
            <a href="#book" className="btn">
              Book a free demo
              <ArrowRight />
            </a>
            <a href="#doubt" className="link">
              Tell us what you&apos;re stuck on
              <ArrowRight size={12} />
            </a>
          </div>
        </div>

        <figure className="hero__media" data-intro-fade>
          <div className="hero__frame">
            <span className="hero__tape" aria-hidden="true" />
            <img
              src="/hero-desk.webp"
              width={1400}
              height={1750}
              alt="A Class 10 chemistry answer sheet on a desk: an unbalanced equation struck through in red pen, the balanced version circled, with a chai cup and a weekly progress slip beside it."
              fetchPriority="high"
              decoding="async"
            />
            <span className="hero__stamp" aria-hidden="true">
              <span>7 / 8</span>
              <small>checked</small>
            </span>
          </div>
          <figcaption className="hero__caption">
            <span className="mono">Sheet 02 / Ch. 04</span>
            <span>One page from a demo class, marked in pen by Ananya Sinha, M.Sc. Chemistry, Ranchi.</span>
          </figcaption>
        </figure>

        <div className="hero__foot" data-intro-fade>
          <ul className="trust">
            <li>
              <Check /> 100% free first demo
            </li>
            <li>
              <Check /> Aadhaar verified mentors
            </li>
            <li>
              <Check /> Female tutors available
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
