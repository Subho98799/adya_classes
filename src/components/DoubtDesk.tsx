'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { tutors } from '@/data/site';
import { ArrowRight } from './icons';

const rules: { id: string; keys: string[] }[] = [
  {
    id: 'subhojeet-mandal',
    keys: ['computer', 'coding', 'code', 'python', 'programming', 'java', 'javascript', 'html', 'web', 'ai', 'artificial intelligence', 'machine learning', 'algorithm', 'software'],
  },
  {
    id: 'ananya-sinha',
    keys: ['organic', 'chemistry', 'chemical', 'bond', 'mole', 'periodic', 'acid', 'base', 'salt', 'electrochem'],
  },
  {
    id: 'rohan-verma',
    keys: ['electrostat', 'electric', 'charge', 'field', 'current', 'magnet', 'circuit', 'physics', 'optics', 'force', 'motion', 'kinematics', 'thermo', 'jee', 'math', 'trigono', 'calculus', 'algebra', 'integral', 'derivative', 'geometry', 'probability'],
  },
  {
    id: 'saurabh-jha',
    keys: ['social', 'history', 'geography', 'civics', 'political', 'economic', 'sst', 'map'],
  },
  {
    id: 'neha-kumari',
    keys: ['biology', 'cell', 'genetic', 'diagram', 'neet', 'botany', 'zoology', 'reproduction', 'photosynthesis'],
  },
  {
    id: 'priya-chatterjee',
    keys: ['account', 'balance sheet', 'commerce', 'business', 'journal', 'ledger', 'partnership'],
  },
  {
    id: 'dilip-mandal',
    keys: ['english', 'essay', 'grammar', 'literature', 'writing', 'comprehension', 'poem'],
  },
  {
    id: 'vikash-kumar-mahto',
    keys: ['english', 'essay', 'grammar', 'literature', 'writing', 'comprehension', 'poem'],
  },
];

const chips = ['electrostatics', 'organic chemistry', 'python coding', 'balance sheets', 'biology diagrams'];

function findTutor(raw: string) {
  const query = raw.trim().toLowerCase();
  if (query.length < 3) return null;

  const byName = tutors.find(
    (t) => query.includes(t.first.toLowerCase()) || query.includes(t.name.toLowerCase()),
  );
  if (byName) return byName;

  const rule = rules.find((r) => r.keys.some((key) => query.includes(key)));
  return rule ? (tutors.find((t) => t.id === rule.id) ?? null) : null;
}

export function DoubtDesk() {
  const [query, setQuery] = useState('');
  const result = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const ready = query.trim().length >= 3;
  const match = findTutor(query);
  const none = ready && !match;

  useEffect(() => {
    if (!result.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = result.current.firstElementChild;
    if (!card || typeof card.animate !== 'function') return;
    const animation = card.animate(
      [
        { transform: 'translateY(16px)', opacity: 0 },
        { transform: 'translateY(0)', opacity: 1 },
      ],
      { duration: 450, easing: 'cubic-bezier(0.165, 0.84, 0.44, 1)' },
    );
    return () => animation.cancel();
  }, [match?.id, none]);

  const pick = (first: string) => {
    window.dispatchEvent(new CustomEvent('adya:demo', { detail: first }));
    window.dispatchEvent(new CustomEvent('adya:scroll', { detail: 'book' }));
  };

  return (
    <section className="doubt section" id="doubt" aria-labelledby="doubt-title">
      <div className="wrap doubt__grid">
        <div className="doubt__head" data-reveal>
          <p className="eyebrow">02 / The doubt desk</p>
          <h2 className="h2 doubt__title" id="doubt-title">
            Bring us your worst <em>doubt.</em>
          </h2>
          <p className="doubt__copy">
            Type it the way you would say it at the kitchen table. We will name the teacher who explains
            that exact thing best, so the free hour is with the right person.
          </p>
        </div>

        <div className="doubt__desk" data-reveal>
          <form
            className="doubt__form"
            onSubmit={(event) => {
              event.preventDefault();
              if (!ready) input.current?.focus();
            }}
          >
            <label className="sr-only" htmlFor="doubt-input">
              What are you stuck on?
            </label>
            <input
              ref={input}
              id="doubt-input"
              type="text"
              autoComplete="off"
              placeholder="&ldquo;I don&rsquo;t get electrostatics.&rdquo;"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button className="doubt__go" type="submit" aria-label="Find a teacher for this doubt">
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="doubt__chips">
            {chips.map((chip) => (
              <button
                key={chip}
                type="button"
                className="doubt__chip"
                onClick={() => {
                  setQuery(chip);
                  input.current?.focus();
                }}
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="doubt__result" ref={result} aria-live="polite">
            {match ? (
              <article className="match" key={match.id}>
                <span className="match__initials" aria-hidden="true">
                  {match.initials}
                </span>
                <div>
                  <p className="match__label">Best match / {match.subjects.join(' and ')}</p>
                  <h3 className="match__name">{match.name}</h3>
                  <p className="match__meta">
                    {match.degree}
                    {match.college ? `, ${match.college}` : ''}. {match.city}, {match.areas}.{' '}
                    {match.experience} teaching.
                  </p>
                  <p className="match__quote">&ldquo;{match.quote}&rdquo;</p>
                  <div className="match__actions">
                    <button type="button" className="btn btn--sm" onClick={() => pick(match.first)}>
                      Book a demo with {match.first}
                      <ArrowRight />
                    </button>
                    <Link className="link" href="/#tutors">
                      See all {tutors.length} teachers
                    </Link>
                  </div>
                </div>
                <span className="match__stamp">Matched</span>
              </article>
            ) : none ? (
              <div className="match__empty">
                <strong>Nothing exact yet.</strong> That is not a no. Send the doubt in the form and a
                coordinator will find the right person, usually within 12 hours.
                <div className="match__actions">
                  <a className="btn btn--sm" href="#book">
                    Send it to a human
                    <ArrowRight />
                  </a>
                </div>
              </div>
            ) : (
              <div className="match__empty">
                The match appears here as you type. No account, no fee, no sales call.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
