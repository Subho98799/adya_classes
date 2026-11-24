'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import gsap from 'gsap';
import { stories } from '@/data/site';
import { ArrowLeft, ArrowRight } from './icons';

const tabs = [
  { id: 'all', label: 'All stories' },
  { id: 'student', label: 'Students' },
  { id: 'parent', label: 'Parents' },
] as const;

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Stories() {
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('all');
  const [index, setIndex] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const direction = useRef(1);
  const busy = useRef(false);
  const dragStart = useRef<number | null>(null);
  const outTween = useRef<ReturnType<typeof gsap.to> | null>(null);

  const list = stories.filter((story) => tab === 'all' || story.kind === tab);
  const story = list[index] ?? list[0];

  /* Slide the new story in from the direction of travel. */
  useEffect(() => {
    const main = stage.current?.querySelector<HTMLElement>('.story-stage__main');
    const side = stage.current?.querySelector<HTMLElement>('.story-stage__side');
    if (!main) return;

    if (reduceMotion()) {
      busy.current = false;
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        busy.current = false;
      },
    });
    tl.fromTo(
      main,
      { x: direction.current * 44, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 0.45 },
    );
    if (side) {
      tl.fromTo(
        side,
        { x: direction.current * 20, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: 0.4 },
        0.06,
      );
    }

    return () => {
      tl.kill();
    };
  }, [index, tab]);

  const move = (step: number) => {
    if (busy.current || list.length < 2) return;
    direction.current = step;
    const main = stage.current?.querySelector<HTMLElement>('.story-stage__main');
    const side = stage.current?.querySelector<HTMLElement>('.story-stage__side');

    if (reduceMotion() || !main) {
      setIndex((current) => (current + step + list.length) % list.length);
      return;
    }

    busy.current = true;
    outTween.current = gsap.to([main, side].filter(Boolean), {
      x: -step * 30,
      autoAlpha: 0,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        setIndex((current) => (current + step + list.length) % list.length);
      },
    });
  };

  const pickTab = (next: (typeof tabs)[number]['id']) => {
    outTween.current?.kill();
    busy.current = false;
    direction.current = 1;
    setTab(next);
    setIndex(0);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') return;
    dragStart.current = event.clientX;
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const dx = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(dx) > 44) move(dx < 0 ? 1 : -1);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  };

  return (
    <section
      className="section"
      id="stories"
      aria-labelledby="stories-title"
      onKeyDown={onKeyDown}
    >
      <div className="wrap">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">06 / Proof</p>
            <h2 className="h2" id="stories-title">
              The relief has <em>names.</em>
            </h2>
          </div>
          <div className="stories__filter" data-reveal>
            <div className="tabs" role="group" aria-label="Filter stories">
              {tabs.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="tab"
                  aria-pressed={tab === option.id}
                  onClick={() => pickTab(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="stories-live" aria-live="polite">
              {list.length} {list.length === 1 ? 'story' : 'stories'} shown
            </p>
          </div>
        </div>

        <div
          className="story-stage"
          ref={stage}
          data-reveal
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label="Student and parent stories"
          aria-keyshortcuts="ArrowLeft ArrowRight"
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            dragStart.current = null;
          }}
        >
          <p className="sr-only">Use the left and right arrow keys to move between stories.</p>
          <div className="story-stage__main" aria-live="polite">
            <p className="story-stage__kind">
              {story.kind === 'parent' ? 'Parent note' : 'Student story'}
            </p>
            <blockquote className="story-stage__quote">&ldquo;{story.quote}&rdquo;</blockquote>
            <p className="story-stage__by">
              <strong>{story.name}</strong>
              <span>{story.meta}</span>
            </p>
          </div>

          <aside className="story-stage__side">
            <div className="story-stage__metric">
              <span>{story.metric ? 'Result' : 'Note'}</span>
              <strong>{story.metric ?? (story.kind === 'parent' ? 'Parent note' : 'Student note')}</strong>
            </div>
            <div className="story-controls">
              <button type="button" aria-label="Previous story" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <button type="button" aria-label="Next story" onClick={() => move(1)}>
                <ArrowRight />
              </button>
              <span className="mono">
                {String(index + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
              </span>
            </div>
          </aside>
        </div>

        <div className="stats" data-reveal-group>
          <div data-reveal-item>
            <strong data-count="420" data-suffix="+">
              420+
            </strong>
            <span>families taught</span>
          </div>
          <div data-reveal-item>
            <strong data-count="4.9" data-decimals="1">
              4.9
            </strong>
            <span>average rating</span>
          </div>
          <div data-reveal-item>
            <strong data-count="7">7</strong>
            <span>cities covered</span>
          </div>
        </div>
      </div>
    </section>
  );
}
