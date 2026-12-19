'use client';

/**
 * Hero — minimal revamp (owner, 19 Dec 2026: "too many words; minimal yet
 * futuristic"). Back → front:
 *   1. Faint grid fading out from the centre + a gold glow under the jar
 *   2. Headline (two lines), one short line, one button, one mono fact line
 *   3. One gold jar (above half full, a coin dropping now and then) with a
 *      few glass chips floating around it; mouse parallax on desktop
 * Reduce Motion: no parallax, no breathing, chips stay still.
 */

import { useEffect, useRef, useState } from 'react';
import { LandingJar } from './LandingJar';
import { Reveal } from './Reveal';

const CHIPS = [
  { text: 'Safe today', value: '₹255', dot: 'var(--success, #10b981)', pos: { left: '-4%', top: '18%' }, depth: 22, delay: 0, wide: true },
  { text: 'Coin tonight', value: '+₹135', dot: '#fcd34d', pos: { right: '-6%', top: '30%' }, depth: -26, delay: 1.2, wide: true },
  { text: 'Swiggy · Food', value: '₹320', dot: '#f59e0b', pos: { left: '2%', bottom: '14%' }, depth: -16, delay: 2.1, wide: false },
  { text: 'Net worth', value: '₹2.8L', dot: '#38bdf8', pos: { right: '0%', bottom: '8%' }, depth: 18, delay: 0.6, wide: false },
] as const;

export function HeroV2() {
  const stageRef = useRef<HTMLElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [pct, setPct] = useState(64);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: MouseEvent) => {
      const r = stageRef.current?.getBoundingClientRect();
      if (!r) return;
      setMouse({ x: (e.clientX - (r.left + r.width / 2)) / r.width, y: (e.clientY - (r.top + r.height / 2)) / r.height });
    };
    let raf = 0;
    let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      setPct(64 + Math.sin(((t - t0) / 1000) * 0.35) * 5);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section
      ref={stageRef as never}
      id="top"
      className="hero3 relative flex items-center"
      style={{ paddingTop: 120, paddingBottom: 40, minHeight: 860, overflow: 'clip' }}
    >
      <div aria-hidden="true" className="hero3-grid pointer-events-none absolute inset-0 z-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: 'radial-gradient(ellipse 40% 34% at 50% 74%, rgba(212,175,55,0.22), transparent 70%), radial-gradient(ellipse 60% 40% at 50% -10%, rgba(212,175,55,0.12), transparent 65%)' }}
      />

      <div className="container-prose relative z-[2] flex flex-col items-center text-center">
        <Reveal delay={60}>
          <h1
            className="font-display mx-auto"
            style={{ fontSize: 'clamp(34px, 6.4vw, 82px)', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 0.98, color: 'var(--fg-strong)', maxWidth: 1160, textWrap: 'balance' }}
          >
            Everything you have.
            <br />
            <span className="gold-text">Everything you&apos;ll save.</span>
          </h1>
        </Reveal>
        <Reveal delay={180}>
          <p className="mx-auto mt-5 text-fg-muted" style={{ fontSize: 'clamp(16px, 1.5vw, 19px)', lineHeight: 1.45 }}>
            Your money in one place. Blyth does the maths.
          </p>
        </Reveal>
        <Reveal delay={280}>
          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href="#cta"
              className="btn-gold btn-shimmer press inline-flex items-center gap-2"
              style={{ padding: '15px 28px', fontSize: 15, fontWeight: 700, borderRadius: 999, textDecoration: 'none', position: 'relative', overflow: 'hidden' }}
            >
              <span className="relative">Get early access</span>
              <span className="relative">→</span>
            </a>
            <span className="font-mono text-fg-muted" style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              7 days free · No bank login · iPhone
            </span>
          </div>
        </Reveal>

        {/* Jar + floating chips */}
        <Reveal delay={380} y={40}>
          <div className="hero3-stage relative mt-10" style={{ width: 'min(560px, 92vw)', height: 330 }}>
            <div
              className="hero3-jarwrap absolute left-1/2 top-0"
              style={{ transform: `translate3d(calc(-50% + ${mouse.x * 10}px), ${mouse.y * 8}px, 0)` }}
            >
              <LandingJar pct={pct} size={270} coins={5} glow="mega" sparkles dropping withScale={false} idSeed="hero3" />
            </div>
            {CHIPS.map((c) => (
              <div
                key={c.text}
                className={`hero3-chip absolute ${c.wide ? '' : 'hero3-chip--desk'}`}
                style={{ ...c.pos, transform: `translate3d(${mouse.x * c.depth}px, ${mouse.y * c.depth}px, 0)` }}
              >
                <div className="hero3-chip-inner" style={{ animationDelay: `${c.delay}s` }}>
                  <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: c.dot, boxShadow: `0 0 10px ${c.dot}` }} />
                  <span className="text-fg-muted">{c.text}</span>
                  <span className="font-mono font-semibold text-fg-strong">{c.value}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
