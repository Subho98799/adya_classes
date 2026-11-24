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
              How the hour <em>works.</em>
            </h2>
          </div>
          <p className="method__intro" data-reveal>
            No sales call, no package, no annual contract. One class at your dining table decides it.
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
          Free first class
          <span aria-hidden="true">/</span>
          Replacement in 48 hours
          <span aria-hidden="true">/</span>
          Fees agreed in writing
        </p>
      </div>
    </section>
  );
}
