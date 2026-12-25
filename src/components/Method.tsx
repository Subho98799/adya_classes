import { steps } from '@/data/site';
import { Check } from './icons';

export function Method() {
  return (
    <section className="method section" id="method" aria-labelledby="method-title">
      <div className="wrap">
        <div className="method__head">
          <div data-reveal>
            <p className="eyebrow">03 / How it works</p>
            <h2 className="h2" id="method-title">
              How the free <em>hour</em> works.
            </h2>
          </div>
          <p className="method__intro" data-reveal>
            No sales call, no package, no annual contract. One free class, at home or online, decides the
            rest.
          </p>
        </div>

        <div className="method__rail">
          <span className="method__line" aria-hidden="true" />
          <ol className="method__list" data-reveal-group>
            {steps.map((step) => (
              <li className="method__step" key={step.n} data-reveal-item>
                <span className="method__n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="method__note" data-reveal>
          <Check />
          Free demo classes
          <span aria-hidden="true">/</span>
          Teacher replacement
          <span aria-hidden="true">/</span>
          Quality education
        </p>
      </div>
    </section>
  );
}
