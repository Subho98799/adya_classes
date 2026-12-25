'use client';

import { useState } from 'react';
import { faqs } from '@/data/site';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <div className="faq__head" data-reveal>
          <p className="eyebrow">09 / Questions</p>
          <h2 className="h2" id="faq-title">
            Before you <em>ask.</em>
          </h2>
          <p className="faq__aside">
            If your question is not here, send one WhatsApp message. A person replies, not a bot.
          </p>
        </div>

        <div className="faq__list" data-reveal>
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div className="acc" key={faq.q}>
                <h3>
                  <button
                    type="button"
                    className="acc__btn"
                    id={`acc-btn-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`acc-panel-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    {faq.q}
                    <span className="acc__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  className="acc__panel"
                  id={`acc-panel-${index}`}
                  role="region"
                  aria-labelledby={`acc-btn-${index}`}
                  data-open={isOpen}
                  inert={!isOpen}
                >
                  <div>
                    <p>{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
