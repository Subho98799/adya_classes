'use client';

import { useState } from 'react';
import { tutorCities, tutorSubjects, tutors } from '@/data/site';
import { ArrowRight } from './icons';

export function Tutors() {
  const [city, setCity] = useState('All');
  const [subject, setSubject] = useState('All');
  const [open, setOpen] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const INITIAL_COUNT = 4;

  const list = tutors.filter(
    (tutor) =>
      (city === 'All' || tutor.city === city) &&
      (subject === 'All' || tutor.subjects.includes(subject)),
  );

  const pick = (first: string) => {
    window.dispatchEvent(new CustomEvent('adya:demo', { detail: first }));
    window.dispatchEvent(new CustomEvent('adya:scroll', { detail: 'book' }));
  };

  return (
    <section className="section" id="tutors" aria-labelledby="tutors-title">
      <div className="wrap">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">05 / The teachers</p>
            <h2 className="h2" id="tutors-title">
              The people who <em>explain it.</em>
            </h2>
          </div>
          <p className="section-head__aside" data-reveal>
            Experienced, qualified teachers for Classes 1st to 12th and all subjects. Every teacher is
            subject-tested, interviewed and observed teaching a live class first. Open a row to read more.
          </p>
        </div>

        <div className="filters" data-reveal>
          <div className="filter-group" role="group" aria-label="Filter by city">
            <span className="filter-group__label">City</span>
            {tutorCities.map((option) => (
              <button
                key={option}
                type="button"
                className="filter-btn"
                aria-pressed={city === option}
                onClick={() => {
                  setCity(option);
                  setOpen(null);
                  setShowAll(false);
                }}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="filter-group" role="group" aria-label="Filter by subject">
            <span className="filter-group__label">Subject</span>
            {tutorSubjects.map((option) => (
              <button
                key={option}
                type="button"
                className="filter-btn"
                aria-pressed={subject === option}
                onClick={() => {
                  setSubject(option);
                  setOpen(null);
                  setShowAll(false);
                }}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="filter-count" aria-live="polite">
            {list.length} of {tutors.length} teachers
          </p>
        </div>

        <div className="tutor-index" id="tutor-list" data-reveal data-expanded={showAll}>
          <div className="tutor-index__head" aria-hidden="true">
            <span>No.</span>
            <span>Teacher</span>
            <span>Teaches</span>
            <span>City</span>
            <span>Years</span>
            <span />
          </div>

          {list.map((tutor, index) => {
            const isOpen = open === tutor.id;
            return (
              <article
                className={`tutor-row${index >= INITIAL_COUNT ? ' tutor-row--extra' : ''}`}
                key={tutor.id}
                data-open={isOpen}
              >
                <button
                  type="button"
                  className="tutor-row__summary"
                  aria-expanded={isOpen}
                  aria-controls={`tutor-panel-${tutor.id}`}
                  onClick={() => setOpen(isOpen ? null : tutor.id)}
                >
                  <span className="tutor-row__n">{String(index + 1).padStart(2, '0')}</span>
                  <span className="tutor-row__name">
                    {tutor.name}
                    <em>{tutor.degree}</em>
                  </span>
                  <span className="tutor-row__subj">{tutor.subjects.join(' / ')}</span>
                  <span className="tutor-row__city">{tutor.city}</span>
                  <span className="tutor-row__exp">{tutor.experience}</span>
                  <span className="tutor-row__icon" aria-hidden="true" />
                </button>

                <div
                  className="tutor-row__panel"
                  id={`tutor-panel-${tutor.id}`}
                  data-open={isOpen}
                  inert={!isOpen}
                >
                  <div>
                    <div className="tutor-row__inner">
                      <p className="tutor-row__quote">&ldquo;{tutor.quote}&rdquo;</p>
                      <dl className="tutor-row__meta">
                        <div>
                          <dt>Boards</dt>
                          <dd>{tutor.boards.join(' / ')}</dd>
                        </div>
                        <div>
                          <dt>Classes</dt>
                          <dd>{tutor.classes}</dd>
                        </div>
                        <div>
                          <dt>Area</dt>
                          <dd>{tutor.areas}</dd>
                        </div>
                      </dl>
                      <button
                        type="button"
                        className="btn btn--sm tutor-row__demo"
                        onClick={() => pick(tutor.first)}
                      >
                        Request demo with {tutor.first}
                        <ArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {list.length > INITIAL_COUNT && (
          <div className="tutor-more">
            <button
              type="button"
              className="btn btn--sm tutor-more__btn"
              aria-expanded={showAll}
              aria-controls="tutor-list"
              onClick={() => {
                setShowAll((value) => !value);
                if (showAll) setOpen(null);
              }}
            >
              {showAll ? 'Show fewer teachers' : `View all ${list.length} teachers`}
            </button>
          </div>
        )}

        {list.length === 0 && (
          <div className="empty">
            No teacher matches that combination yet. We are still onboarding in{' '}
            {city === 'All' ? 'this city' : city}
            {subject === 'All' ? '' : ` for ${subject}`}.{' '}
            <button
              type="button"
              onClick={() => {
                setCity('All');
                setSubject('All');
              }}
            >
              Clear the filters
            </button>{' '}
            or ask us for the nearest match.
          </div>
        )}
      </div>
    </section>
  );
}
