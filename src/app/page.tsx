import { Hero } from '@/components/Hero';
import { Ticker } from '@/components/Ticker';
import { DoubtDesk } from '@/components/DoubtDesk';
import { Method } from '@/components/Method';
import { Classroom } from '@/components/Classroom';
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
      <Classroom />
      <Tutors />

      <section className="parents section" id="parents" aria-labelledby="parents-title">
        <div className="wrap parents__grid">
          <div className="parents__head" data-reveal>
            <p className="eyebrow eyebrow--light">06 / For parents</p>
            <h2 className="parents__quote" id="parents-title">
              Your child, our <em>priority.</em>
            </h2>
            <p className="parents__copy">
              Because every child deserves the right guidance. We do not just teach subjects: we build
              confidence, skills and a strong foundation, and we keep you in the loop the whole way.
            </p>
            <p className="parents__checks">
              <span>
                <ShieldCheck /> Qualified teachers
              </span>
              <span>
                <Check /> Teacher replacement
              </span>
              <span>
                <Check /> Weekly progress notes
              </span>
            </p>

            <div className="parents__stamp" aria-hidden="true">
              <strong>1&ndash;12</strong>
              <span>classes</span>
              <span>all subjects</span>
            </div>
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
      </section>

      <Stories />
      <QueryForm />
      <Faq />

      <section className="cta" aria-labelledby="cta-title">
        <div className="wrap cta__inner">
          <h2 className="cta__title" id="cta-title">
            Let&rsquo;s build a brighter future <em>together.</em>
          </h2>
          <div className="cta__side">
            <a href="#book" className="btn">
              Book a free demo class
              <ArrowRight />
            </a>
            <p className="cta__note">
              <Check /> Free demo classes available for all classes
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
