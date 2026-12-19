'use client';

/**
 * HeroV2 — the centerpiece of the landing page.
 *
 * Anatomy (back → front):
 *   1. Soft gold radial washes (top, sides) baked into the background
 *   2. Two large "watermark" jars cropped by the left/right edges,
 *      drifting with the mouse and slowly breathing their fill levels
 *   3. Centred content channel (minimal, owner 19 Dec 2026): headline,
 *      one short line, one button, one mono fact line, and two small glass
 *      chips riding on the side jars (desktop only)
 *
 * History
 *   v1 had two purple→blue stat pills connected by an SVG chain, plus a
 *   hover-pulse interaction. Those were removed in the "pure gold/black"
 *   pass — the hero now reads as a single calm composition framed by the
 *   ghosted jars. All pill/chain CSS was deleted from globals.css to
 *   match.
 *
 * Mobile (< 980px): the right watermark jar hides, the left jar centres
 * and shrinks to a single hero illustration.
 */

import { useEffect, useRef, useState } from 'react';
import { LandingJar } from './LandingJar';
import { Reveal } from './Reveal';

export function HeroV2() {
  const stageRef = useRef<HTMLElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Slow ambient fill on the watermark jars
  const [leftPct,  setLeftPct]  = useState(58);
  const [rightPct, setRightPct] = useState(80);

  // ── Mouse parallax — drives the watermark jars subtly ───────────
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const onMove = (e: MouseEvent) => {
      const r = stageRef.current?.getBoundingClientRect();
      if (!r) return;
      setMouse({
        x: (e.clientX - (r.left + r.width / 2)) / r.width,
        y: (e.clientY - (r.top + r.height / 2)) / r.height,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // ── Breathing fill — left + right jars sin-wave their pct ───────
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    let raf = 0;
    let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const s = (t - t0) / 1000;
      setLeftPct(68  + Math.sin(s * 0.32) * 18);
      setRightPct(72 + Math.sin(s * 0.32 + Math.PI) * 14);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const leftJarTx  = `translate3d(${mouse.x * -24}px, ${mouse.y * -18}px, 0)`;
  const rightJarTx = `translate3d(${mouse.x *  24}px, ${mouse.y *  18}px, 0)`;

  return (
    <section
      ref={stageRef as never}
      id="top"
      className="herov2 relative flex items-center"
      style={{
        paddingTop: 100,
        paddingBottom: 60,
        minHeight: 'max(640px, min(100vh, 880px))',
        overflow: 'clip',
      }}
    >
      {/* Backgrounds — top wash + side washes + centre darken */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% -8%, rgba(212,175,55,0.18), transparent 60%),' +
            'radial-gradient(ellipse 25% 60% at 0% 50%, rgba(212,175,55,0.18), transparent 65%),' +
            'radial-gradient(ellipse 25% 60% at 100% 50%, rgba(212,175,55,0.18), transparent 65%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 38% 80% at 50% 50%, rgba(5,5,5,0.50), transparent 70%)',
        }}
      />

      {/* LEFT watermark jar */}
      <div
        className="herov2-jar herov2-jar--left lj-float-left"
        style={{ transform: leftJarTx }}
      >
        <LandingJar
          pct={leftPct}
          size={620}
          coins={0}
          glow="mega"
          sparkles={false}
          withScale={false}
          dropping={false}
          idSeed="v2L"
        />
      </div>
      {/* RIGHT watermark jar */}
      <div
        className="herov2-jar herov2-jar--right lj-float-right"
        style={{ transform: rightJarTx }}
      >
        <LandingJar
          pct={rightPct}
          size={620}
          coins={0}
          glow="mega"
          sparkles={false}
          withScale={false}
          dropping={false}
          idSeed="v2R"
        />
      </div>

      {/* Glass chips riding on the side jars (desktop only) */}
      <div className="hero-side-chip hero-side-chip--left" style={{ transform: leftJarTx }} aria-hidden="true">
        <div className="hero3-chip-inner"><span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: 'var(--success, #10b981)', boxShadow: '0 0 10px #10b981' }} /><span className="text-fg-muted">Safe today</span><span className="font-mono font-semibold text-fg-strong">₹255</span></div>
      </div>
      <div className="hero-side-chip hero-side-chip--right" style={{ transform: rightJarTx }} aria-hidden="true">
        <div className="hero3-chip-inner" style={{ animationDelay: '1.4s' }}><span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: '#fcd34d', boxShadow: '0 0 10px #fcd34d' }} /><span className="text-fg-muted">Coin tonight</span><span className="font-mono font-semibold text-fg-strong">+₹135</span></div>
      </div>

      {/* Centre content channel */}
      <div className="container-prose relative z-[4] text-center">
        <Reveal delay={60}>
          <h1 className="hero-h1 font-display mx-auto">
            <span className="hero-h1-a">Everything you have.</span>
            <span className="hero-h1-b gold-text">Everything you&apos;ll save.</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-6 text-fg-muted" style={{ fontSize: 'clamp(16px, 1.5vw, 19px)', lineHeight: 1.45 }}>
            Your money in one place. Blyth does the maths.
          </p>
        </Reveal>
        <Reveal delay={320}>
          <div className="mt-9 flex flex-col items-center gap-3.5">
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
      </div>
    </section>
  );
}
