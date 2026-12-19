/**
 * Pricing — owner decision 9 Dec 2026 (one plan, 7-day free trial, read-only
 * with export after the trial), added to the page 19 Dec 2026. Prices show
 * as "at launch" until App Store prices exist. Never "free forever".
 */

import { Overline } from '../Overline';
import { Reveal } from '../Reveal';

const INCLUDED = [
  'Your jar: what you\'ll save this month',
  'Safe to spend today, and coins',
  'Say it, type it, or scan a UPI screenshot',
  'Budgets, bills, card bills and goals',
  'Wealth: bank accounts, SIPs, FDs, net worth',
  'Activity, month receipts and CSV export',
] as const;

export function Pricing() {
  return (
    <section id="pricing" className="relative" style={{ padding: '80px 0 80px' }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 45% 55% at 50% 55%, rgba(212,175,55,0.10), transparent 62%)' }}
      />
      <div className="container-prose relative z-[1] text-center" style={{ maxWidth: 760 }}>
        <Reveal>
          <Overline>Pricing</Overline>
        </Reveal>
        <Reveal delay={80}>
          <h2
            className="font-display mx-auto mt-4 font-extrabold text-fg-strong"
            style={{ fontSize: 'clamp(34px, 5vw, 54px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.0, textWrap: 'balance' }}
          >
            7 days free.
            <br />
            <span className="gold-text">Then one simple plan.</span>
          </h2>
        </Reveal>

        <Reveal delay={160} y={24}>
          <div className="glass-card mx-auto mt-10 rounded-[24px] text-left" style={{ padding: 'clamp(22px, 4vw, 36px)', maxWidth: 520, border: '1px solid rgba(252,211,77,0.28)' }}>
            <div className="flex items-baseline justify-between gap-3">
              <div className="font-display font-extrabold text-fg-strong" style={{ fontSize: 22, letterSpacing: '-0.02em' }}>
                Blyth <span className="text-fg-muted" style={{ fontWeight: 600 }}>· everything included</span>
              </div>
            </div>
            <div className="mt-2 text-gold-soft" style={{ fontSize: 14, fontWeight: 600 }}>
              Monthly or yearly · pricing at launch
            </div>
            <ul className="mt-6 flex list-none flex-col gap-2.5 p-0">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-fg" style={{ fontSize: 15 }}>
                  <span aria-hidden="true" className="text-gold-soft" style={{ fontWeight: 800 }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#cta"
              className="btn-gold btn-shimmer press mt-7 flex items-center justify-center gap-2"
              style={{ padding: '14px 22px', borderRadius: 14, fontWeight: 700, fontSize: 14.5, textDecoration: 'none', position: 'relative', overflow: 'hidden' }}
            >
              <span className="relative">Get early access</span>
              <span className="relative">→</span>
            </a>
            <p className="mt-4 text-fg-muted" style={{ fontSize: 13, lineHeight: 1.5 }}>
              After the trial, your records stay yours: you can still open them and export them, even without a plan.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
