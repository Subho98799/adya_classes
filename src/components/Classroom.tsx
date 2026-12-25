'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { site } from '@/data/site';
import { ArrowLeft, ArrowRight, Play } from './icons';

type Shot = {
  id: string;
  kind: 'photo' | 'video';
  src: string;
  poster?: string;
  alt: string;
  label: string;
  caption: string;
  width: number;
  height: number;
  fit?: 'top';
};

const shots: Shot[] = [
  {
    id: 'reel-student-ruchika',
    kind: 'video',
    src: '/gallery/reels/student-ruchika/index.m3u8',
    poster: '/gallery/reels/student-ruchika/poster.webp',
    alt: 'Ruchika, a Class 9 student at Dhanbad Public School, shares her experience with Adya Classes.',
    label: '01 / Student story',
    caption: 'Ruchika, Class 9, on scoring 89% and counting.',
    width: 360,
    height: 640,
  },
  {
    id: 'reel-student-experience',
    kind: 'video',
    src: '/gallery/reels/student-experience/index.m3u8',
    poster: '/gallery/reels/student-experience/poster.webp',
    alt: 'A student shares her experience with Adya Classes on camera.',
    label: '02 / Student story',
    caption: '“Not just words, real experiences” — a student shares her journey.',
    width: 360,
    height: 640,
  },
  {
    id: 'reel-parent-feedback',
    kind: 'video',
    src: '/gallery/reels/parent-feedback/index.m3u8',
    poster: '/gallery/reels/parent-feedback/poster.webp',
    alt: 'A parent shares her feedback about Adya Classes on camera.',
    label: '03 / Parent note',
    caption: 'A parent thanks the Adya Classes team for their support.',
    width: 360,
    height: 640,
  },
  {
    id: 'reel-teacher-anjana',
    kind: 'video',
    src: '/gallery/reels/teacher-anjana/index.m3u8',
    poster: '/gallery/reels/teacher-anjana/poster.webp',
    alt: "Anjana Ma'am, a teacher with Adya Classes, shares her experience on camera.",
    label: '04 / Teacher note',
    caption: "Anjana Ma'am on teaching with Adya Classes.",
    width: 360,
    height: 640,
  },
  {
    id: 'reel-student-script',
    kind: 'video',
    src: '/gallery/reels/student-script/index.m3u8',
    poster: '/gallery/reels/student-script/poster.webp',
    alt: 'A student reads her feedback script on camera for Adya Classes.',
    label: '05 / Behind the scenes',
    caption: 'When the student becomes the script reader.',
    width: 360,
    height: 640,
  },
  {
    id: 'photo-brand-poster',
    kind: 'photo',
    src: '/gallery/brand-poster.webp',
    alt: 'Adya Classes poster: finding the right tutor is three simple steps away.',
    label: '06 / On Instagram',
    caption: 'Finding the right tutor, in three simple steps.',
    width: 640,
    height: 640,
  },
  {
    id: 'photo-notes-quadrilaterals',
    kind: 'photo',
    src: '/gallery/notes-quadrilaterals.webp',
    alt: 'Handwritten Class 9 Maths notes on quadrilaterals with diagrams.',
    label: '07 / Maths notes',
    caption: 'Class 9 Maths: quadrilaterals, drawn by hand.',
    width: 550,
    height: 640,
    fit: 'top',
  },
  {
    id: 'photo-notes-work-energy',
    kind: 'photo',
    src: '/gallery/notes-work-energy.webp',
    alt: 'Handwritten Class 9 Science notes on work, energy and simple machines with a solved example.',
    label: '08 / Science notes',
    caption: 'Class 9 Science: work, energy and simple machines.',
    width: 480,
    height: 640,
    fit: 'top',
  },
  {
    id: 'photo-notes-light',
    kind: 'photo',
    src: '/gallery/notes-light.webp',
    alt: 'Cover of Adya Classes Class 10 Science notes on Light, Reflection and Refraction.',
    label: '09 / Board notes',
    caption: 'Class 10 Science: Light — Reflection and Refraction.',
    width: 480,
    height: 640,
    fit: 'top',
  },
];

function ReelPlayer({ shot, onClose }: { shot: Shot; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let disposed = false;
    let hls: { destroy: () => void } | null = null;

    const onPlaying = () => setLoading(false);
    const onWaiting = () => setLoading(true);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('waiting', onWaiting);

    // Pause as soon as the card scrolls mostly out of view (horizontally
    // in the rail or vertically off the page). Playback resumes with the
    // normal play control; HLS stops fetching while paused.
    let visibility: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      visibility = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.intersectionRatio < 0.35 && !video.paused) video.pause();
          }
        },
        { threshold: [0, 0.35, 0.6] },
      );
      visibility.observe(video);
    }

    const start = async () => {
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = shot.src;
        video.play().catch(() => {});
        return;
      }
      try {
        const { default: Hls } = await import('hls.js');
        if (disposed) return;
        if (!Hls.isSupported()) {
          video.src = shot.src;
          video.play().catch(() => {});
          return;
        }
        const instance = new Hls({
          // Keep only a few seconds buffered ahead so reels are fetched in
          // small HLS chunks as the visitor watches, never all at once.
          maxBufferLength: 8,
          maxMaxBufferLength: 12,
          backBufferLength: 6,
          maxBufferSize: 3 * 1000 * 1000,
        });
        hls = instance;
        instance.on(Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(() => {});
        });
        instance.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) setFailed(true);
        });
        instance.loadSource(shot.src);
        instance.attachMedia(video);
      } catch {
        if (!disposed) setFailed(true);
      }
    };
    start();

    return () => {
      disposed = true;
      visibility?.disconnect();
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('waiting', onWaiting);
      hls?.destroy();
      video.removeAttribute('src');
      video.load();
    };
  }, [shot.src]);

  return (
    <div className="classroom__player">
      <video
        ref={videoRef}
        className="classroom__video"
        controls
        playsInline
        preload="none"
        poster={shot.poster}
        width={shot.width}
        height={shot.height}
        aria-label={shot.alt}
      />
      {loading && !failed && <span className="classroom__status">Loading reel…</span>}
      {failed && (
        <span className="classroom__status classroom__status--error">
          Couldn&apos;t load.{' '}
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
            Watch on Instagram
          </a>
        </span>
      )}
      <button type="button" className="classroom__close" onClick={onClose} aria-label="Close video">
        Close
      </button>
    </div>
  );
}

export function Classroom() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>('.classroom__fig');
    const step = card ? card.offsetWidth + 24 : 320;
    rail.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section className="classroom section" id="classroom" aria-labelledby="classroom-title">
      <div className="wrap">
        <div className="classroom__head">
          <div data-reveal>
            <p className="eyebrow">04 / From Instagram</p>
            <h2 className="h2 classroom__title" id="classroom-title">
              Real notes, real <em>voices.</em>
            </h2>
          </div>
          <div className="classroom__side" data-reveal>
            <p className="classroom__intro">
              Photos, handwritten notes and face-cam feedback reels, straight from our Instagram. Scroll
              sideways and tap a reel to hear it from a student, a parent or a teacher.
            </p>
            <a
              className="btn btn--sm classroom__ig"
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow @{site.instagram}
              <ArrowRight />
            </a>
          </div>
        </div>

        <div data-reveal>
          <div
            className="classroom__rail"
            ref={railRef}
            tabIndex={0}
            role="group"
            aria-label="Instagram gallery, scroll sideways for more"
          >
            {shots.map((shot) => (
              <figure
                className={`classroom__fig classroom__fig--${shot.kind}${shot.fit ? ' classroom__fig--top' : ''}`}
                key={shot.id}
              >
                <div className="classroom__frame">
                  {shot.kind === 'video' ? (
                    activeId === shot.id ? (
                      <ReelPlayer shot={shot} onClose={() => setActiveId(null)} />
                    ) : (
                      <>
                        <Image
                          src={shot.poster ?? shot.src}
                          alt={shot.alt}
                          width={shot.width}
                          height={shot.height}
                          sizes="(max-width: 700px) 78vw, 330px"
                          quality={80}
                          className="classroom__img"
                        />
                        <button
                          type="button"
                          className="classroom__play"
                          onClick={() => setActiveId(shot.id)}
                          aria-label={`Play video: ${shot.alt}`}
                        >
                          <span className="classroom__play-icon" aria-hidden="true">
                            <Play size={20} />
                          </span>
                          <span className="classroom__play-label">Watch reel</span>
                        </button>
                      </>
                    )
                  ) : (
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes="(max-width: 700px) 78vw, 330px"
                      quality={80}
                      className="classroom__img"
                    />
                  )}
                </div>
                <figcaption>
                  <span className="mono">{shot.label}</span>
                  <span>{shot.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="classroom__footrow">
          <p className="classroom__note">
            Real posts from @{site.instagram}. Reels load and stream only after you tap one.
          </p>
          <div className="classroom__nav">
            <button type="button" onClick={() => scrollRail(-1)} aria-label="Scroll gallery left">
              <ArrowLeft />
            </button>
            <button type="button" onClick={() => scrollRail(1)} aria-label="Scroll gallery right">
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
