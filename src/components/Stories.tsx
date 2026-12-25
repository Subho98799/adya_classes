'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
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
  const [dragging, setDragging] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const direction = useRef(1);
  const busy = useRef(false);
  const dragStart = useRef<number | null>(null);
  const outAnim = useRef<Animation[] | null>(null);
  const inAnim = useRef<Animation[] | null>(null);

  const list = stories.filter((story) => tab === 'all' || story.kind === tab);
  const story = list[index] ?? list[0];

  /* Slide the new story in from the direction of travel. */
  useEffect(() => {
    outAnim.current?.forEach((animation) => animation.cancel());
    outAnim.current = null;

    const main = stage.current?.querySelector<HTMLElement>('.story-stage__main');
    const side = stage.current?.querySelector<HTMLElement>('.story-stage__side');
    if (!main) {
      busy.current = false;
      return;
    }
    if (reduceMotion() || typeof main.animate !== 'function') {
      busy.current = false;
      return;
    }

    const ease = 'cubic-bezier(0.165, 0.84, 0.44, 1)';
    const inMain = main.animate(
      [
        { transform: `translateX(${direction.current * 44}px)`, opacity: 0 },
        { transform: 'translateX(0)', opacity: 1 },
      ],
      { duration: 450, easing: ease, fill: 'both' },
    );
    const inSide = side?.animate(
      [
        { transform: `translateX(${direction.current * 20}px)`, opacity: 0 },
        { transform: 'translateX(0)', opacity: 1 },
      ],
      { duration: 400, delay: 60, easing: ease, fill: 'both' },
    );
    inAnim.current = inSide ? [inMain, inSide] : [inMain];

    const done = () => {
      busy.current = false;
    };
    inMain.addEventListener('finish', done, { once: true });

    return () => {
      inMain.removeEventListener('finish', done);
      inMain.cancel();
      inSide?.cancel();
      inAnim.current = null;
    };
  }, [index, tab]);

  useEffect(
    () => () => {
      outAnim.current?.forEach((animation) => animation.cancel());
      inAnim.current?.forEach((animation) => animation.cancel());
    },
    [],
  );

  const move = (step: number) => {
    if (busy.current || list.length < 2) return;
    direction.current = step;
    const main = stage.current?.querySelector<HTMLElement>('.story-stage__main');
    const side = stage.current?.querySelector<HTMLElement>('.story-stage__side');

    if (reduceMotion() || !main || typeof main.animate !== 'function') {
      setIndex((current) => (current + step + list.length) % list.length);
      return;
    }

    busy.current = true;
    const easing = 'cubic-bezier(0.55, 0.085, 0.68, 0.53)';
    const outMain = main.animate(
      [
        { transform: 'translateX(0)', opacity: 1 },
        { transform: `translateX(${-step * 30}px)`, opacity: 0 },
      ],
      { duration: 220, easing, fill: 'both' },
    );
    const outSide = side?.animate(
      [
        { transform: 'translateX(0)', opacity: 1 },
        { transform: `translateX(${-step * 30}px)`, opacity: 0 },
      ],
      { duration: 220, easing, fill: 'both' },
    );
    outAnim.current = outSide ? [outMain, outSide] : [outMain];
    outMain.addEventListener(
      'finish',
      () => {
        setIndex((current) => (current + step + list.length) % list.length);
      },
      { once: true },
    );
  };

  const pickTab = (next: (typeof tabs)[number]['id']) => {
    outAnim.current?.forEach((animation) => animation.cancel());
    outAnim.current = null;
    busy.current = false;
    direction.current = 1;
    setTab(next);
    setIndex(0);
  };

  const endDrag = () => {
    dragStart.current = null;
    setDragging(false);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' || list.length < 2) return;
    dragStart.current = event.clientX;
    setDragging(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const dx = event.clientX - dragStart.current;
    const threshold = Math.min(64, Math.max(36, event.currentTarget.clientWidth * 0.1));
    endDrag();
    if (Math.abs(dx) > threshold) move(dx < 0 ? 1 : -1);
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
            <p className="eyebrow">07 / Proof</p>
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
          data-dragging={dragging}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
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
            <strong data-count="12">12</strong>
            <span>classes, 1st to 12th</span>
          </div>
          <div data-reveal-item>
            <strong data-count="5">5</strong>
            <span>core subjects</span>
          </div>
          <div data-reveal-item>
            <strong data-count="100" data-suffix="%">
              100%
            </strong>
            <span>demo class free</span>
          </div>
        </div>
      </div>
    </section>
  );
}
