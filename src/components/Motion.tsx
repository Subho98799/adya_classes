'use client';

import { useLayoutEffect } from 'react';

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Motion() {
  useLayoutEffect(() => {
    // Add the "js" class only after React runs, so content stays visible if
    // scripts fail to load.
    document.documentElement.classList.add('js');
    const reduce = prefersReduced();

    /* Anchor scrolling: native smooth scroll, close the mobile menu via adya:scroll. */
    const onScrollRequest = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      });
      history.replaceState(null, '', `#${id}`);
    };

    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="/#"], a[href^="#"]',
      );
      if (!link) return;
      if (link.target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const id = (link.getAttribute('href') ?? '').split('#')[1];
      if (!id || id === 'main' || !document.getElementById(id)) return;
      event.preventDefault();
      event.stopPropagation();
      window.dispatchEvent(new CustomEvent('adya:scroll', { detail: id }));
    };

    window.addEventListener('adya:scroll', onScrollRequest);
    document.addEventListener('click', onClick, true);

    if (reduce) {
      return () => {
        document.documentElement.classList.remove('js');
        window.removeEventListener('adya:scroll', onScrollRequest);
        document.removeEventListener('click', onClick, true);
      };
    }

    /* Scroll reveals via IntersectionObserver + CSS transitions (no animation library). */
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal-group]'));
    groups.forEach((group) => {
      group
        .querySelectorAll<HTMLElement>('[data-reveal-item]')
        .forEach((item, index) => item.style.setProperty('--i', String(index)));
    });

    let revealObserver: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-revealed');
            revealObserver?.unobserve(entry.target);
          }
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0 },
      );
      [...revealTargets, ...groups].forEach((el) => revealObserver?.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add('is-revealed'));
      groups.forEach((group) => group.classList.add('is-revealed'));
    }

    /* Counters run once when they scroll into view. */
    const counterCleanup: (() => void)[] = [];
    const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
    const runCounter = (el: HTMLElement) => {
      const end = Number.parseFloat(el.dataset.count ?? '0');
      const suffix = el.dataset.suffix ?? '';
      const decimals = Number.parseInt(el.dataset.decimals ?? '0', 10);
      if (Number.isNaN(end)) return;
      const start = performance.now();
      const duration = 1500;
      let raf = 0;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - t) * (1 - t);
        el.textContent = `${(end * eased).toFixed(decimals)}${suffix}`;
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      counterCleanup.push(() => cancelAnimationFrame(raf));
    };

    let counterObserver: IntersectionObserver | null = null;
    if (counters.length) {
      if ('IntersectionObserver' in window) {
        counterObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              runCounter(entry.target as HTMLElement);
              counterObserver?.unobserve(entry.target);
            }
          },
          { rootMargin: '0px 0px -8% 0px', threshold: 0 },
        );
        counters.forEach((el) => counterObserver?.observe(el));
      } else {
        counters.forEach(runCounter);
      }
    }

    /* Progress bar, method rule and auto-hiding header on a single passive scroll loop. */
    const bar = document.querySelector<HTMLElement>('.progress');
    const header = document.querySelector<HTMLElement>('.site-header');
    const methodLine = document.querySelector<HTMLElement>('.method__line');
    const methodList = document.querySelector<HTMLElement>('.method__list');
    let lastY = window.scrollY;
    let ticking = false;
    let raf = 0;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      if (bar) {
        const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        bar.style.transform = `scaleX(${progress})`;
      }

      if (header && !document.body.classList.contains('menu-open')) {
        if (y <= 420) header.classList.remove('is-hidden');
        else if (y > lastY) header.classList.add('is-hidden');
        else if (y < lastY) header.classList.remove('is-hidden');
      }

      if (methodLine && methodList) {
        const vh = window.innerHeight;
        const rect = methodList.getBoundingClientRect();
        const progress = Math.min(
          1,
          Math.max(0, (vh * 0.82 - rect.top) / (rect.height + vh * 0.2)),
        );
        methodLine.style.transform = `scaleX(${progress})`;
      }

      lastY = y;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      document.documentElement.classList.remove('js');
      window.removeEventListener('adya:scroll', onScrollRequest);
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
      revealObserver?.disconnect();
      counterObserver?.disconnect();
      counterCleanup.forEach((cancel) => cancel());
      header?.classList.remove('is-hidden');
      bar?.style.removeProperty('transform');
      methodLine?.style.removeProperty('transform');
    };
  }, []);

  return null;
}
