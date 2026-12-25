'use client';

import { useEffect, useRef, useState } from 'react';
import {
  boardOptions,
  classOptions,
  site,
  subjectOptions,
  timingOptions,
} from '@/data/site';
import { ArrowRight, Check, ShieldCheck, WhatsApp } from './icons';

type FormState = {
  name: string;
  className: string;
  board: string;
  subjects: string[];
  city: string;
  locality: string;
  phone: string;
  female: boolean;
  timing: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const empty: FormState = {
  name: '',
  className: '',
  board: '',
  subjects: [],
  city: '',
  locality: '',
  phone: '',
  female: false,
  timing: '',
};

const phoneOk = (value: string) => /^[6-9]\d{9}$/.test(value.replace(/\s/g, ''));

export function QueryForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [tutor, setTutor] = useState('');
  const [sent, setSent] = useState<{ ref: string; href: string; summary: [string, string][] } | null>(null);
  const confirmRef = useRef<HTMLHeadingElement>(null);
  const stampRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onPick = (event: Event) => {
      const name = (event as CustomEvent<string>).detail;
      if (name) setTutor(name);
    };
    window.addEventListener('adya:demo', onPick);
    return () => window.removeEventListener('adya:demo', onPick);
  }, []);

  useEffect(() => {
    if (!sent) return;
    confirmRef.current?.focus();
    const stamp = stampRef.current;
    if (!stamp || typeof stamp.animate !== 'function') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = stamp.animate(
      [
        { transform: 'scale(1.9) rotate(-26deg)', opacity: 0 },
        { transform: 'scale(1) rotate(-7deg)', opacity: 1 },
      ],
      { duration: 550, easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.3)', fill: 'both' },
    );
    return () => animation.cancel();
  }, [sent]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const toggleSubject = (subject: string) => {
    setErrors((current) => ({ ...current, subjects: undefined }));
    setForm((current) => ({
      ...current,
      subjects: current.subjects.includes(subject)
        ? current.subjects.filter((item) => item !== subject)
        : [...current.subjects, subject],
    }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = 'Write the student name';
    if (!form.className) next.className = 'Choose a class';
    if (!form.board) next.board = 'Choose a board';
    if (!form.subjects.length) next.subjects = 'Pick at least one subject';
    if (!form.city) next.city = 'Choose a city';
    if (form.locality.trim().length < 2) next.locality = 'Add the locality or area';
    if (!phoneOk(form.phone)) next.phone = 'Enter a 10 digit mobile number';
    return next;
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    const first = (Object.keys(next) as (keyof FormState)[])[0];
    if (first) {
      const map: Record<string, string> = {
        name: '#f-name',
        className: '#f-class input',
        board: '#f-board input',
        subjects: '#f-subjects input',
        city: '#f-city',
        locality: '#f-locality',
        phone: '#f-phone',
      };
      document.querySelector<HTMLElement>(map[first])?.focus();
      return;
    }

    const ref = `ADY-2026-${String(400 + Math.floor(Math.random() * 190))}`;
    const summary: [string, string][] = [
      ['Student', `${form.name}, ${form.className}`],
      ['Board', form.board],
      ['Subjects', form.subjects.join(', ')],
      ['At home in', `${form.locality}, ${form.city}`],
      ['Phone', `+91 ${form.phone}`],
      [
        'Preference',
        `${form.female ? 'Female teacher' : 'No preference'}${form.timing ? `, ${form.timing.toLowerCase()} slots` : ''}`,
      ],
    ];
    if (tutor) summary.splice(1, 0, ['Requested teacher', tutor]);

    const text = [
      `Hi Adya Classes, I would like to book a free demo. Reference ${ref}.`,
      `Student: ${form.name}, ${form.className}`,
      `Board: ${form.board}`,
      `Subjects: ${form.subjects.join(', ')}`,
      `Locality: ${form.locality}, ${form.city}`,
      `Phone: +91 ${form.phone}`,
      form.female ? 'Preference: female teacher' : '',
      form.timing ? `Preferred timing: ${form.timing}` : '',
      tutor ? `Requested teacher: ${tutor}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSent({
      ref,
      href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      summary,
    });
  };

  return (
    <section className="book section" id="book" aria-labelledby="book-title">
      <div className="wrap book__grid">
        <div className="book__intro" data-reveal>
          <p className="eyebrow">08 / Free demo</p>
          <h2 className="h2 book__title" id="book-title">
            Start with a <em>free hour.</em>
          </h2>
          <p className="book__copy">
            Tell us the class, the subject and the locality. We reply on WhatsApp with a teacher and a
            time that fits your evening. Timing and teacher preference are optional.
          </p>

          <ul className="book__assure">
            <li>
              <Check />
              One full class at home or online. No card, no registration fee.
            </li>
            <li>
              <Check />
              A qualified teacher matched to the class and subject.
            </li>
            <li>
              <Check />
              Teacher replacement if the teaching style is not the right fit.
            </li>
          </ul>

          <p className="book__contact">
            Prefer to call or type on WhatsApp?
            <br />
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
              {site.phone}
            </a>
            <br />
            <a href={`tel:${site.phone2.replace(/\s/g, '')}`}>{site.phone2}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            {site.office}
            <br />
            {site.hours}
          </p>
        </div>

        <div className="book__sheet" data-reveal>
          <div className="sheet">
            <div className="sheet__head">
              <span>
                <strong>Form 01</strong> / Demo request
              </span>
              <span>No fee / no card</span>
            </div>

            {sent ? (
              <div className="confirm">
                <div className="confirm__top">
                  <div>
                    <span className="confirm__stamp" ref={stampRef}>
                      Received
                    </span>
                    <h3 className="confirm__title" ref={confirmRef} tabIndex={-1}>
                      Request noted. We&apos;ll call before tomorrow evening.
                    </h3>
                  </div>
                  <span className="confirm__ref">Ref {sent.ref}</span>
                </div>

                <dl className="confirm__list">
                  {sent.summary.map(([key, value]) => (
                    <div key={key}>
                      <dt>{key}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="confirm__privacy">
                  A coordinator will confirm the demo slot on WhatsApp. If you send the details below, the
                  same message reaches us instantly and you keep a copy on your phone.
                </p>

                <div className="confirm__actions">
                  <a className="btn" href={sent.href} target="_blank" rel="noopener noreferrer">
                    <WhatsApp size={16} />
                    Send these details on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="link"
                    onClick={() => {
                      setSent(null);
                      setForm(empty);
                      setTutor('');
                      setErrors({});
                    }}
                  >
                    Start another request
                  </button>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit} noValidate>
                <div className="form__group">
                  <p className="form__group-head">01 / Student details</p>
                  <div className="form__row">
                    <div className="field">
                      <label className="field__label" htmlFor="f-name">
                        Student name
                      </label>
                      <input
                        id="f-name"
                        className="input"
                        type="text"
                        autoComplete="name"
                        placeholder="Aarav Raj"
                        value={form.name}
                        onChange={(event) => set('name', event.target.value)}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'e-name' : undefined}
                      />
                      {errors.name && (
                        <p className="field__error" id="e-name" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="field">
                      <label className="field__label" htmlFor="f-phone">
                        Phone or WhatsApp
                      </label>
                      <div className="input--phone">
                        <span className="prefix">+91</span>
                        <input
                          id="f-phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          placeholder="98xxxxxxxx"
                          maxLength={10}
                          value={form.phone}
                          onChange={(event) => set('phone', event.target.value.replace(/\D/g, ''))}
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? 'e-phone' : undefined}
                        />
                      </div>
                      {errors.phone && (
                        <p className="field__error" id="e-phone" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <fieldset className="field" id="f-class">
                    <legend className="field__label">Class or grade</legend>
                    <div className="ticks">
                      {classOptions.map((option) => (
                        <label className="tick" key={option}>
                          <input
                            type="radio"
                            name="class"
                            value={option}
                            checked={form.className === option}
                            onChange={() => set('className', option)}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                    {errors.className && (
                      <p className="field__error" role="alert">
                        {errors.className}
                      </p>
                    )}
                  </fieldset>

                  <fieldset className="field" id="f-board">
                    <legend className="field__label">Board</legend>
                    <div className="ticks">
                      {boardOptions.map((option) => (
                        <label className="tick" key={option}>
                          <input
                            type="radio"
                            name="board"
                            value={option}
                            checked={form.board === option}
                            onChange={() => set('board', option)}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                    {errors.board && (
                      <p className="field__error" role="alert">
                        {errors.board}
                      </p>
                    )}
                  </fieldset>
                </div>

                <div className="form__group">
                  <p className="form__group-head">02 / Subject needed</p>
                  <fieldset className="field" id="f-subjects">
                    <legend className="field__label">
                      Subjects needed <span>Pick more than one if it applies</span>
                    </legend>
                    <div className="ticks">
                      {subjectOptions.map((option) => (
                        <label className="tick" key={option}>
                          <input
                            type="checkbox"
                            checked={form.subjects.includes(option)}
                            onChange={() => toggleSubject(option)}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                    {errors.subjects && (
                      <p className="field__error" role="alert">
                        {errors.subjects}
                      </p>
                    )}
                  </fieldset>
                </div>

                <div className="form__group">
                  <p className="form__group-head">03 / Location and schedule</p>
                  <div className="form__row">
                    <div className="field">
                      <label className="field__label" htmlFor="f-city">
                        City
                      </label>
                      <select
                        id="f-city"
                        className="input"
                        value={form.city}
                        onChange={(event) => set('city', event.target.value)}
                        aria-invalid={!!errors.city}
                        aria-describedby={errors.city ? 'e-city' : undefined}
                      >
                        <option value="">Select your city</option>
                        {site.cities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                      {errors.city && (
                        <p className="field__error" id="e-city" role="alert">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div className="field">
                      <label className="field__label" htmlFor="f-locality">
                        Locality
                      </label>
                      <input
                        id="f-locality"
                        className="input"
                        type="text"
                        placeholder="Sindri, Bank More, Hirapur"
                        value={form.locality}
                        onChange={(event) => set('locality', event.target.value)}
                        aria-invalid={!!errors.locality}
                        aria-describedby={errors.locality ? 'e-locality' : undefined}
                      />
                      {errors.locality && (
                        <p className="field__error" id="e-locality" role="alert">
                          {errors.locality}
                        </p>
                      )}
                    </div>
                  </div>

                  <fieldset className="field">
                    <legend className="field__label">
                      Preferred timing <span>Optional</span>
                    </legend>
                    <div className="ticks">
                      {timingOptions.map((option) => (
                        <label className="tick" key={option}>
                          <input
                            type="radio"
                            name="timing"
                            value={option}
                            checked={form.timing === option}
                            onChange={() => set('timing', form.timing === option ? '' : option)}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="field">
                    <legend className="field__label">
                      Other preferences <span>Optional</span>
                    </legend>
                    <div className="ticks">
                      <label className="tick">
                        <input
                          type="checkbox"
                          checked={form.female}
                          onChange={(event) => set('female', event.target.checked)}
                        />
                        <span>
                          <ShieldCheck size={12} /> Prefer a female teacher
                        </span>
                      </label>
                    </div>
                  </fieldset>
                </div>

                {tutor && (
                  <div className="tutor-chip">
                    <span>Demo requested with {tutor}</span>
                    <button type="button" onClick={() => setTutor('')}>
                      Remove
                    </button>
                  </div>
                )}

                <div className="form__foot">
                  <p className="form__privacy">
                    Fields marked Optional can be skipped. Free demo classes for all classes. No
                    registration fee, no card.
                  </p>
                  <button type="submit" className="btn form__submit">
                    Request my free demo class
                    <ArrowRight />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
