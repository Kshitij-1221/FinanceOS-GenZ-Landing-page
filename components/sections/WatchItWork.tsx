'use client';

/**
 * WatchItWork — a 17-second recording of the real iOS app in one phone,
 * with three steps that light up in time with the video (owner decision
 * 19 Dec 2026: replaces the static screenshots and the old How it works).
 *
 * The clip (Espresso theme, ~25 s, smooth scrolls): Home (₹255 safe) → + → Type ₹120 Food →
 * Saved → Home ₹135 → month receipt → Activity → Wealth goals and banks. Recorded from the Release Simulator build with an
 * invented demo month; no real ledger.
 *
 * Reduce Motion: the video does not autoplay; the poster shows and a play
 * button starts it.
 */

import { useEffect, useRef, useState } from 'react';
import { Overline } from '../Overline';
import { Reveal } from '../Reveal';

const STEPS = [
  { from: 0, to: 7.0, title: 'Say it or type it', body: 'Tap +, say "Swiggy 320" or type it.' },
  { from: 7.0, to: 8.0, title: 'Check, then save', body: 'Nothing saves without your OK.' },
  { from: 8.0, to: 14.6, title: 'Blyth does the maths', body: "Safe to spend drops to ₹135, and the month's receipt shows where every rupee sits." },
  { from: 14.6, to: 99, title: 'Everything in one place', body: 'Activity, goals and bank accounts, already up to date.' },
] as const;

export function WatchItWork() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [t, setT] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const r = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    setReduced(r);
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setT(v.currentTime);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    if (r) return () => { v.removeEventListener('timeupdate', onTime); v.removeEventListener('play', onPlay); v.removeEventListener('pause', onPause); };
    // Play only while the phone is on screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
    };
  }, []);

  const active = STEPS.findIndex((s) => t >= s.from && t < s.to);

  return (
    <section id="how" className="relative overflow-hidden" style={{ padding: '90px 0 90px' }}>
      <span id="demo" className="absolute" style={{ top: 0 }} aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 50% 55% at 30% 50%, rgba(212,175,55,0.10), transparent 62%)' }}
      />
      <div className="container-prose watch-grid relative z-[1]">
        {/* Phone with the real recording */}
        <Reveal y={48}>
          <div className="flex justify-center">
            <div
              className="relative"
              style={{
                padding: 8,
                borderRadius: 46,
                background: 'linear-gradient(145deg, #1a1a1c 0%, #08090c 100%)',
                border: '1px solid rgba(255,255,255,0.10)',
                boxShadow: '0 36px 90px rgba(0,0,0,0.65), 0 0 60px rgba(212,175,55,0.22)',
              }}
            >
              <div className="relative overflow-hidden bg-bg-base" style={{ width: 280, height: 608, borderRadius: 38 }}>
                <video
                  ref={videoRef}
                  src="/video/blyth-demo-v4.mp4"
                  poster="/video/blyth-demo-v4.jpg"
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Recording of the Blyth app: adding ₹120 for food, Home shows ₹135 safe to spend and the month receipt, then Activity, goals and bank accounts"
                  className="h-full w-full"
                  style={{ objectFit: 'cover', objectPosition: 'top' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute"
                  style={{ top: 9, left: '50%', transform: 'translateX(-50%)', width: 96, height: 26, borderRadius: 14, background: '#050505' }}
                />
                {reduced && !playing && (
                  <button
                    type="button"
                    onClick={() => videoRef.current?.play()}
                    className="absolute inset-0 grid place-items-center"
                    style={{ background: 'rgba(0,0,0,0.35)' }}
                    aria-label="Play the app recording"
                  >
                    <span className="btn-gold inline-flex items-center gap-2" style={{ padding: '12px 20px', borderRadius: 14, fontWeight: 700, fontSize: 14 }}>
                      ▶ Play
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Steps */}
        <div>
          <Reveal>
            <Overline>Watch it work</Overline>
          </Reveal>
          <Reveal delay={80}>
            <h2
              className="font-display mt-4 font-extrabold text-fg-strong"
              style={{ fontSize: 'clamp(32px, 4.2vw, 50px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.02, maxWidth: 640, textWrap: 'balance' }}
            >
              Ten seconds a day.
              <br />
              <span className="gold-text">Blyth does the rest.</span>
            </h2>
          </Reveal>
          <ol className="mt-9 flex list-none flex-col gap-3 p-0">
            {STEPS.map((s, i) => {
              const on = i === active;
              return (
                <Reveal key={s.title} delay={160 + i * 90} y={14}>
                  <li
                    className="flex gap-4"
                    style={{
                      padding: '16px 18px',
                      borderRadius: 16,
                      background: on ? 'rgba(252,211,77,0.07)' : 'rgba(255,255,255,0.025)',
                      border: `1px solid ${on ? 'rgba(252,211,77,0.35)' : 'rgba(255,255,255,0.06)'}`,
                      transition: 'background 300ms ease, border-color 300ms ease',
                    }}
                  >
                    <span
                      className="font-mono grid shrink-0 place-items-center"
                      style={{
                        width: 30, height: 30, borderRadius: 10, fontSize: 13, fontWeight: 700,
                        color: on ? '#1a1202' : 'var(--gold-soft)',
                        background: on ? 'linear-gradient(180deg,#fcd34d,#d4af37)' : 'rgba(252,211,77,0.10)',
                        transition: 'background 300ms ease, color 300ms ease',
                      }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <div className="font-semibold text-fg-strong" style={{ fontSize: 16 }}>{s.title}</div>
                      <div className="mt-1 text-fg-muted" style={{ fontSize: 14, lineHeight: 1.5 }}>{s.body}</div>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
          <Reveal delay={480}>
            <p className="font-mono mt-5 text-fg-muted" style={{ fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              Real app · made-up demo month
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
