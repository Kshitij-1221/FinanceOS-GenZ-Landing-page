'use client';

/**
 * FeaturesGrid — six cards, each with its own micro-demo visual.
 *
 * Ported from landing-v2/sections-mid.jsx > FeaturesGrid +
 * FeatureCard + the six FeatureXxx visuals.
 *
 * Layout:
 *   - 3-col grid (desktop), 2-col (≤ 980px), 1-col (≤ 640px)
 *     — handled in globals.css under `.features-grid`
 *   - Each card: 132px tall visual tile on top, kicker, title, body
 *   - Card hover: lifts -4px, picks up a gold-tinted border + glow
 *     (defined as `.feat-card:hover` in globals.css)
 *
 * Animations (Reanimated-free — pure CSS keyframes + a tiny RAF
 * for the breathing jar):
 *   - `feat-bar-loop` continuous scaleX pulse on the budget bars
 *   - `jar-pulse-halo` slow opacity+scale loop on the auto-fill card
 *   - LandingJar internals already animate (wave + coin float + ticks)
 *
 * Palette notes (vs source):
 *   - The original Transport bar used `#a78bfa` (purple) and the
 *     AI insight card used `#a78bfa / #c4b5fd` for accents. Per the
 *     "purple lives only in the Hero" rule, both are converted to
 *     gold tokens here. Transport → success green so the trio reads
 *     gold (caution) / green (safe) / red (over) — semantically apt.
 */

import { useEffect, useState } from 'react';
import { LandingJar } from '../LandingJar';
import { Overline } from '../Overline';
import { Reveal } from '../Reveal';

type Item = {
  title: string;
  kicker: string;
  body: string;
  visual: React.ReactNode;
  /** Bento: the big tile spans two columns with a taller visual. */
  big?: boolean;
};

const FEATURES: Item[] = [
  {
    title: "Say it, type it, or scan it",
    kicker: "Add in seconds",
    body: "Speak, tap a usual, or drop in a UPI screenshot. You check, then save.",
    visual: <FeatureAddModes />,
    big: true,
  },
  {
    title: "Safe to spend, every day",
    kicker: "Today",
    body: "One number for today. What's left becomes a coin.",
    visual: <FeatureJarPulse />,
  },
  {
    title: "Budgets that warn early",
    kicker: "Budgets",
    body: "\"Ahead of pace\" on day 9, not \"over\" on day 28.",
    visual: <FeatureEnvelopes />,
  },
  {
    title: "Card bills, counted once",
    kicker: "Credit cards",
    body: "Swipe today, already set aside for next month's bill.",
    visual: <FeatureCardBill />,
  },
  {
    title: "Net worth and goals",
    kicker: "Wealth",
    body: "Bank, SIPs, FDs and gold in one number. Goals fill as you save.",
    visual: <FeaturePortfolio />,
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="relative" style={{ padding: '20px 0 80px' }}>
      <div className="container-prose">
        <Reveal>
          <Overline>What's inside</Overline>
        </Reveal>
        <Reveal delay={100}>
          <h2
            className="font-display feat-h mt-4 font-extrabold text-fg-strong"
            style={{
              fontSize: 'clamp(34px, 5.5vw, 56px)',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 1.0,
              maxWidth: 760,
              textWrap: 'balance',
            }}
          >
            Everything your month needs.
            <br />
            <span className="gold-text">Nothing it doesn't.</span>
          </h2>
        </Reveal>

        <div className="features-grid mt-14">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 80} y={20} className={f.big ? 'feat-span2' : undefined}>
              <FeatureCard {...f} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FeatureCard ──────────────────────────────────────────────────────
function FeatureCard({ title, kicker, body, visual, big }: Item) {
  return (
    <article
      className="feat-card glass-card relative flex h-full flex-col overflow-hidden p-5"
      style={{ minHeight: 300 }}
    >
      {/* Visual tile */}
      <div
        className="feat-visual relative mb-4 flex items-center justify-center overflow-hidden"
        style={{
          height: big ? 190 : 132,
          borderRadius: 14,
          background:
            'linear-gradient(180deg, rgba(252,211,77,0.04), rgba(212,175,55,0))',
          border: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        {visual}
      </div>

      <div
        className="text-gold"
        style={{
          fontSize: 10.5,
          fontWeight: 700,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}
      >
        {kicker}
      </div>
      <h3
        className="font-display mt-1.5 font-extrabold text-fg-strong"
        style={{ fontSize: 22, letterSpacing: '-0.02em' }}
      >
        {title}
      </h3>
      <p
        className="mt-2 text-fg-muted"
        style={{ fontSize: 13.5, lineHeight: 1.55, textWrap: 'pretty' }}
      >
        {body}
      </p>
    </article>
  );
}

// ── FeatureAddModes — Speak / Scan / Type, cycling (owner 19 Dec 2026) ─
const MODES = ['Speak', 'Scan', 'Type'] as const;
function FeatureAddModes() {
  const [m, setM] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setM((x) => (x + 1) % MODES.length), 3400);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="addm relative flex h-full w-full items-center gap-5 px-5">
      {/* Mode switch */}
      <div className="addm-tabs absolute left-1/2 top-3 flex -translate-x-1/2 gap-1 rounded-full p-1" role="presentation">
        {MODES.map((name, i) => (
          <span key={name} className={`addm-tab ${i === m ? 'addm-tab--on' : ''}`}>{name}</span>
        ))}
      </div>

      {/* Stage */}
      <div className="relative mt-6 h-[118px] flex-1">
        {/* Speak: live waveform + words */}
        <div className={`addm-pane ${m === 0 ? 'addm-pane--on' : ''}`} aria-hidden={m !== 0}>
          <div className="flex h-[52px] items-center justify-center gap-[3px]">
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} className="addm-bar" style={{ animationDelay: `${(i % 9) * 0.09}s`, height: `${18 + ((i * 37) % 30)}px` }} />
            ))}
          </div>
          <div className="addm-words mt-3 text-center text-fg" style={{ fontSize: 15 }}>
            &ldquo;Swiggy <b className="text-gold-soft">320</b> on card&rdquo;
          </div>
        </div>

        {/* Scan: UPI screenshot with a sweeping light */}
        <div className={`addm-pane ${m === 1 ? 'addm-pane--on' : ''}`} aria-hidden={m !== 1}>
          <div className="addm-shot relative mx-auto overflow-hidden">
            <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-fg-muted">Payment successful</div>
            <div className="font-display mt-1 text-fg-strong" style={{ fontSize: 22, fontWeight: 800 }}>₹320</div>
            <div className="mt-0.5 text-fg-muted" style={{ fontSize: 11 }}>Paid to Swiggy · 19 Dec, 9:12 PM</div>
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/10" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/10" />
            <span className="addm-scanline" aria-hidden="true" />
          </div>
        </div>

        {/* Type: amount rolling in */}
        <div className={`addm-pane ${m === 2 ? 'addm-pane--on' : ''}`} aria-hidden={m !== 2}>
          <div className="flex h-full flex-col items-center justify-center">
            <div className="font-display text-fg-strong" style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.03em' }}>
              ₹<span className="addm-digit" style={{ animationDelay: '0.1s' }}>3</span><span className="addm-digit" style={{ animationDelay: '0.45s' }}>2</span><span className="addm-digit" style={{ animationDelay: '0.8s' }}>0</span>
            </div>
            <div className="mt-2 flex gap-1.5">
              {['Food', 'Transport', 'Shopping'].map((c, i) => (
                <span key={c} className={`addm-cat ${i === 0 ? 'addm-cat--on' : ''}`}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Result: the draft you review */}
      <div className="addm-draft hidden shrink-0 sm:block" key={m}>
        <div className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-gold-soft">Ready to review</div>
        <div className="mt-2 flex items-center justify-between gap-4 text-fg-strong" style={{ fontSize: 14, fontWeight: 600 }}>
          <span>Swiggy</span><span className="font-mono">₹320</span>
        </div>
        <div className="mt-1 text-fg-muted" style={{ fontSize: 11.5 }}>Food · {m === 0 ? 'Card' : 'UPI'} · Today</div>
        <div className="addm-save mt-3 rounded-lg text-center" style={{ fontSize: 12, fontWeight: 700, padding: '7px 0' }}>Save ✓</div>
      </div>
    </div>
  );
}

// ── FeatureJarPulse — slow breathing fill with halo pulse ────────────
function FeatureJarPulse() {
  const [pct, setPct] = useState(66);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setPct(68);
      return;
    }
    let raf = 0;
    let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const k = (Math.sin((t - t0) / 1400) + 1) / 2; // 0..1
      setPct(60 + k * 12); // 60..72%
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative" style={{ transform: 'translateY(8px)' }}>
      {/* Pulsing halo behind the jar */}
      <div
        aria-hidden="true"
        className="jar-pulse-halo pointer-events-none absolute"
        style={{
          inset: -10,
          background:
            'radial-gradient(circle, rgba(252,211,77,0.28), transparent 65%)',
          filter: 'blur(2px)',
        }}
      />
      <LandingJar
        pct={pct}
        size={140}
        coins={4}
        glow="soft"
        sparkles={false}
        withScale={false}
        idSeed="ft-j"
      />
    </div>
  );
}

// ── FeatureEnvelopes — 3 looping budget bars ─────────────────────────
function FeatureEnvelopes() {
  const rows = [
    // Pace colours as in the app: green on pace, light red ahead of pace, red over.
    { name: 'Food',      pct: 58, color: 'var(--success, #10b981)' },
    { name: 'Transport', pct: 41, color: 'var(--success, #10b981)' },
    { name: 'Fun',       pct: 81, color: '#fb7185' },
  ];
  return (
    <div className="flex w-[85%] flex-col gap-2.5">
      {rows.map((r, i) => (
        <div key={r.name}>
          <div
            className="mb-1 flex items-center justify-between font-semibold text-fg-muted"
            style={{
              fontSize: 9.5,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}
          >
            <span>{r.name}</span>
            <span
              className="font-mono"
              style={{ color: r.pct > 75 ? '#fb7185' : 'var(--fg, #e4e4e7)' }}
            >
              {r.pct}%
            </span>
          </div>
          <div
            className="overflow-hidden"
            style={{
              height: 5,
              borderRadius: 999,
              background: 'rgba(255,255,255,0.06)',
            }}
          >
            <div
              className="feat-bar-loop h-full rounded-full"
              style={{
                width: `${r.pct}%`,
                background: r.color,
                boxShadow: `0 0 12px ${r.color}80`,
                animationDelay: `${i * 0.4}s`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── FeaturePortfolio — mini area chart ───────────────────────────────
function FeaturePortfolio() {
  const pts = [38, 44, 41, 56, 52, 64, 72, 78, 84];
  const w = 200, h = 80, pad = 4;
  const max = Math.max(...pts);
  const min = Math.min(...pts);
  const xs = pts.map((_, i) => pad + (i / (pts.length - 1)) * (w - pad * 2));
  const ys = pts.map((v) => pad + (h - pad * 2) - ((v - min) / (max - min)) * (h - pad * 2));
  const linePts = xs.map((x, i) => `${x},${ys[i]}`).join(' ');
  const areaPts = `${xs[0]},${h - pad} ${linePts} ${xs[xs.length - 1]},${h - pad}`;

  return (
    <div className="w-[85%]">
      <div
        className="mb-1.5 flex items-end justify-between font-bold text-fg-muted"
        style={{
          fontSize: 10,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
        }}
      >
        <span>This month's SIP</span>
        <span
          className="font-mono"
          style={{
            color: 'var(--success, #10b981)',
            letterSpacing: 0,
            textTransform: 'none',
          }}
        >
          ₹5,000
        </span>
      </div>
      <svg width="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="ft-port-area" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fcd34d" stopOpacity={0.45} />
            <stop offset="100%" stopColor="#fcd34d" stopOpacity={0} />
          </linearGradient>
        </defs>
        <polygon points={areaPts} fill="url(#ft-port-area)" />
        <polyline
          points={linePts}
          fill="none"
          stroke="#fcd34d"
          strokeWidth={1.8}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx={xs[xs.length - 1]} cy={ys[ys.length - 1]} r={3.5} fill="#fcd34d" />
      </svg>
    </div>
  );
}

// ── FeatureCardBill — card swipe set aside for next month's bill ─────
function FeatureCardBill() {
  return (
    <div className="flex w-[86%] items-center gap-3">
      <div
        aria-hidden="true"
        className="relative shrink-0"
        style={{
          width: 92,
          height: 58,
          borderRadius: 10,
          background: 'linear-gradient(135deg, #3b4fd8 0%, #26318f 100%)',
          boxShadow: '0 10px 24px rgba(38,49,143,0.45)',
        }}
      >
        <div style={{ position: 'absolute', left: 10, top: 12, width: 16, height: 12, borderRadius: 3, background: 'linear-gradient(135deg,#fde68a,#b8860b)' }} />
        <div className="font-mono" style={{ position: 'absolute', left: 10, bottom: 8, fontSize: 8, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.12em' }}>•••• 4021</div>
      </div>
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 text-fg" style={{ fontSize: 11.5 }}>
          <span>Amazon</span>
          <span className="font-mono">₹1,299</span>
        </div>
        <div className="overflow-hidden" style={{ height: 5, borderRadius: 999, background: 'rgba(255,255,255,0.06)' }}>
          <div className="feat-bar-loop h-full rounded-full" style={{ width: '64%', background: '#fcd34d', boxShadow: '0 0 12px #fcd34d80' }} />
        </div>
        <div className="text-fg-muted" style={{ fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 700 }}>
          Set aside for Jan bill
        </div>
      </div>
    </div>
  );
}
