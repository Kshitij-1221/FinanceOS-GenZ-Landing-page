'use client';

/**
 * TryIt — a hands-on demo of Blyth's day (owner decision 19 Dec 2026,
 * replaces the Calculator). Tap spends, watch "safe to spend today" move,
 * then end the day: what's left under the safe amount drops into the jar
 * as a coin, like the app. Made-up numbers; nothing is stored or sent.
 */

import { useState } from 'react';
import { LandingJar } from '../LandingJar';
import { Overline } from '../Overline';
import { Reveal } from '../Reveal';

const SAFE_TODAY = 460;
const START_JAR = 27983;
const SPENDS = [
  { label: 'Chai', amount: 40, emoji: '☕' },
  { label: 'Uber', amount: 180, emoji: '🚕' },
  { label: 'Swiggy', amount: 320, emoji: '🍱' },
  { label: 'Movie', amount: 450, emoji: '🎬' },
] as const;

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export function TryIt() {
  const [items, setItems] = useState<{ label: string; amount: number; id: number }[]>([]);
  const [jar, setJar] = useState(START_JAR);
  const [coins, setCoins] = useState(3);
  const [ended, setEnded] = useState<null | { coin: number; over: number }>(null);
  const [dropping, setDropping] = useState(false);

  const spent = items.reduce((a, i) => a + i.amount, 0);
  const left = SAFE_TODAY - spent;

  const add = (s: (typeof SPENDS)[number]) => {
    if (ended) return;
    setItems((x) => [...x, { label: s.label, amount: s.amount, id: Date.now() + Math.random() }]);
  };
  const endDay = () => {
    const coin = Math.max(0, left);
    setEnded({ coin, over: Math.max(0, -left) });
    if (coin > 0) {
      setDropping(true);
      setCoins((c) => Math.min(10, c + 1));
      setJar((j) => j + coin);
      window.setTimeout(() => setDropping(false), 2400);
    }
  };
  const reset = () => { setItems([]); setEnded(null); setJar(START_JAR); setCoins(3); setDropping(false); };

  return (
    <section id="try" className="relative" style={{ padding: '80px 0 90px' }}>
      <div className="container-prose">
        <Reveal>
          <Overline>Try it</Overline>
        </Reveal>
        <Reveal delay={80}>
          <h2
            className="font-display mt-4 font-extrabold text-fg-strong"
            style={{ fontSize: 'clamp(34px, 5vw, 54px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.0, maxWidth: 720, textWrap: 'balance' }}
          >
            Spend a day
            <br />
            <span className="gold-text">with Blyth.</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-4 text-fg-muted" style={{ fontSize: 16, lineHeight: 1.55, maxWidth: 520 }}>
            Tap what you spent today, then end the day. Made-up numbers; the app does this with yours.
          </p>
        </Reveal>

        <Reveal delay={200} y={24}>
          <div className="try-grid glass-card mt-10 rounded-[24px]" style={{ padding: 'clamp(18px, 3vw, 32px)' }}>
            {/* Left: today */}
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-fg-muted">Safe to spend today</div>
              <div
                className="font-display mt-2 font-extrabold"
                aria-live="polite"
                style={{ fontSize: 'clamp(40px, 6vw, 56px)', letterSpacing: '-0.04em', lineHeight: 1, color: left < 0 ? '#fb7185' : 'var(--fg-strong)' }}
              >
                {left < 0 ? `${inr(-left)} over` : inr(left)}
              </div>
              <div className="mt-3 overflow-hidden" style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.06)' }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(100, (spent / SAFE_TODAY) * 100)}%`,
                    background: left < 0 ? '#f43f5e' : 'var(--success, #10b981)',
                    transition: 'width 400ms cubic-bezier(0.22,1,0.36,1), background 300ms ease',
                  }}
                />
              </div>
              <div className="mt-2 text-fg-muted" style={{ fontSize: 13 }}>
                {inr(spent)} spent of {inr(SAFE_TODAY)}
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {SPENDS.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => add(s)}
                    disabled={!!ended}
                    className="press inline-flex items-center gap-2 disabled:opacity-40"
                    style={{
                      padding: '10px 14px', borderRadius: 999, fontSize: 14, fontWeight: 600,
                      background: 'rgba(252,211,77,0.08)', border: '1px solid rgba(252,211,77,0.30)', color: 'var(--fg-strong)',
                    }}
                    aria-label={`Add ${s.label} ${inr(s.amount)}`}
                  >
                    <span aria-hidden="true">{s.emoji}</span> {s.label} <span className="font-mono text-gold-soft">{inr(s.amount)}</span>
                  </button>
                ))}
              </div>

              <ul className="mt-5 flex min-h-[44px] list-none flex-col gap-1.5 p-0">
                {items.slice(-4).map((i) => (
                  <li key={i.id} className="try-row flex items-center justify-between text-fg" style={{ fontSize: 14 }}>
                    <span>{i.label}</span>
                    <span className="font-mono">−{inr(i.amount)}</span>
                  </li>
                ))}
                {items.length === 0 && <li className="text-fg-muted" style={{ fontSize: 13 }}>Nothing yet today.</li>}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {!ended ? (
                  <button type="button" onClick={endDay} className="btn-gold press" style={{ padding: '12px 20px', borderRadius: 14, fontWeight: 700, fontSize: 14 }}>
                    End the day 🌙
                  </button>
                ) : (
                  <button type="button" onClick={reset} className="btn-ghost-gold press" style={{ padding: '11px 18px', borderRadius: 14, fontWeight: 600, fontSize: 14 }}>
                    Start a new day
                  </button>
                )}
                <span className="text-fg-muted" style={{ fontSize: 13 }} aria-live="polite">
                  {ended
                    ? ended.coin > 0
                      ? `${inr(ended.coin)} dropped into your jar as a coin.`
                      : `${inr(ended.over)} over today. No coin tonight, and tomorrow's safe amount gets a little smaller.`
                    : 'What you don’t spend becomes a coin tonight.'}
                </span>
              </div>
            </div>

            {/* Right: the jar */}
            <div className="flex flex-col items-center justify-center">
              <LandingJar pct={52 + Math.min(10, (jar - START_JAR) / 60)} size={190} coins={coins} glow="strong" dropping={dropping} sparkles={dropping} withScale idSeed="try" />
              <div className="mt-3 text-center">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-fg-muted">Left to save this month</div>
                <div className="font-display gold-text mt-1 font-extrabold" style={{ fontSize: 30, letterSpacing: '-0.03em' }} aria-live="polite">
                  {inr(jar)}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
