'use client';

import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Motion() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = prefersReduced();

    let lenis: Lenis | null = null;
    let raf: ((time: number) => void) | null = null;

    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      raf = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const onScrollRequest = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { offset: -84, duration: 1.15 });
      else target.scrollIntoView({ block: 'start' });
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

    const ctx = gsap.context(() => {
      const bar = document.querySelector('.progress');
      if (bar) {
        gsap.to(bar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
        });
      }

      /* Hero intro */
      const hero = document.querySelector<HTMLElement>('.hero');
      if (hero) {
        const lines = hero.querySelectorAll('[data-intro-line] > span');
        const mark = hero.querySelector('[data-intro-mark]');
        const fades = hero.querySelectorAll('[data-intro-fade]');
        const media = hero.querySelector('.hero__media');
        const frame = hero.querySelector('.hero__frame');
        const stamp = hero.querySelector('.hero__stamp');
        const hlBar = hero.querySelector('.hero__hl-bar');
        const pen = hero.querySelector<SVGPathElement>('.hero__pen path');
        const img = hero.querySelector<HTMLImageElement>('.hero__frame img');

        if (!reduce) {
          if (lines.length) gsap.set(lines, { yPercent: 115 });
          if (mark) gsap.set(mark, { y: 26, autoAlpha: 0 });
          if (fades.length) gsap.set(fades, { y: 16, autoAlpha: 0 });
          if (media) gsap.set(media, { y: 34, autoAlpha: 0 });
          if (frame) gsap.set(frame, { rotate: 2.4 });
          if (stamp) gsap.set(stamp, { scale: 1.8, rotate: -26, autoAlpha: 0 });
          if (hlBar) gsap.set(hlBar, { scaleX: 0 });
          if (pen) {
            const length = pen.getTotalLength();
            gsap.set(pen, { strokeDasharray: length, strokeDashoffset: length });
          }

          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
          if (lines.length) tl.to(lines, { yPercent: 0, duration: 1, stagger: 0.08 }, 0.05);
          if (mark) tl.to(mark, { y: 0, autoAlpha: 1, duration: 0.8 }, 0.3);
          if (fades.length) tl.to(fades, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08 }, 0.35);
          if (media) tl.to(media, { y: 0, autoAlpha: 1, duration: 0.9 }, 0.4);
          if (frame) tl.to(frame, { rotate: 1.3, duration: 1.2, ease: 'power2.out' }, 0.4);
          if (hlBar) tl.to(hlBar, { scaleX: 1, duration: 0.65, ease: 'power2.inOut' }, 0.85);
          if (pen) tl.to(pen, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0.95);
          if (stamp) tl.to(stamp, { scale: 1, rotate: -11, autoAlpha: 1, duration: 0.5, ease: 'back.out(2)' }, 1.4);

          if (img) {
            gsap.fromTo(
              img,
              { yPercent: -3, scale: 1.06 },
              {
                yPercent: 3,
                scale: 1.06,
                ease: 'none',
                scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
              },
            );
          }
        }
      }

      /* Section reveals */
      if (!reduce) {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 30,
            autoAlpha: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
          if (!items.length) return;
          gsap.from(items, {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 88%', once: true },
          });
        });
      }

      /* Method rule draws across */
      const methodLine = document.querySelector('.method__line');
      if (methodLine && !reduce) {
        gsap.to(methodLine, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.method__list',
            start: 'top 82%',
            end: 'bottom 62%',
            scrub: true,
          },
        });
      }

      /* Counters */
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number.parseFloat(el.dataset.count ?? '0');
        const suffix = el.dataset.suffix ?? '';
        const decimals = Number.parseInt(el.dataset.decimals ?? '0', 10);
        if (Number.isNaN(end)) return;

        if (reduce) {
          el.textContent = `${end.toFixed(decimals)}${suffix}`;
          return;
        }

        const value = { v: 0 };
        gsap.to(value, {
          v: end,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = `${value.v.toFixed(decimals)}${suffix}`;
          },
        });
      });

      /* Ticker runs as a CSS marquee so it never depends on JS. */

      /* Rubber stamp at rest */
      const stamp = document.querySelector('.parents__stamp');
      if (stamp && !reduce) {
        gsap.set(stamp, { transformOrigin: '50% 50%' });
        gsap.to(stamp, { rotation: 360, duration: 70, repeat: -1, ease: 'none' });
      }

      /* Header steps aside going down, returns going up */
      const header = document.querySelector<HTMLElement>('.site-header');
      if (header && !reduce) {
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            if (document.body.classList.contains('menu-open')) return;
            if (self.scroll() > 420 && self.direction === 1) {
              gsap.to(header, { yPercent: -110, duration: 0.35, ease: 'power2.out', overwrite: true });
            } else if (self.direction === -1) {
              gsap.to(header, { yPercent: 0, duration: 0.35, ease: 'power2.out', overwrite: true });
            }
          },
        });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      ctx.revert();
      window.removeEventListener('adya:scroll', onScrollRequest);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('click', onClick, true);
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
