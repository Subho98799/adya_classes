import { Hero } from '@/components/Hero';
import { Ticker } from '@/components/Ticker';
import { DoubtDesk } from '@/components/DoubtDesk';
import { Method } from '@/components/Method';
import { Tutors } from '@/components/Tutors';
import { Stories } from '@/components/Stories';
import { QueryForm } from '@/components/QueryForm';
import { Faq } from '@/components/Faq';
import { parentPoints } from '@/data/site';
import { ArrowRight, Check, ShieldCheck } from '@/components/icons';

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <DoubtDesk />
      <Method />
      <Tutors />

      <section className="parents section" id="parents" aria-labelledby="parents-title">
        <div className="wrap parents__grid">
          <div className="parents__head" data-reveal>
            <p className="eyebrow eyebrow--light">05 / For parents</p>
            <h2 className="parents__quote" id="parents-title">
              A background check does not tell you whether your daughter will understand <em>optics.</em>
            </h2>
            <p className="parents__copy">
              So we check both: the paperwork, and how the person teaches a live class before they meet
              your child.
            </p>
            <p className="parents__checks">
              <span>
                <ShieldCheck /> Aadhaar verified
              </span>
              <span>
                <Check /> Address checked
              </span>
              <span>
                <Check /> Replacement in 48 hours
              </span>
            </p>
          </div>

          <div className="parents__list" data-reveal-group>
            {parentPoints.map((point) => (
              <div className="parent-row" key={point.n} data-reveal-item>
                <p className="parent-row__n">{point.n}</p>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="parents__stamp" aria-hidden="true">
          <strong>5</strong>
          <span>checks</span>
          <span>verified</span>
        </div>
      </section>

      <Stories />
      <QueryForm />
      <Faq />

      <section className="cta" aria-labelledby="cta-title">
        <div className="wrap cta__inner">
          <h2 className="cta__title" id="cta-title">
            The next exam is closer than you <em>think.</em>
          </h2>
          <div className="cta__side">
            <a href="#book" className="btn">
              Book a free demo
              <ArrowRight />
            </a>
            <p className="cta__note">
              <Check /> First class free / reply in 12 hours
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
