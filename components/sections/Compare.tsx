/**
 * Compare — "Typical expense trackers vs Blyth" (owner decision 19 Dec 2026).
 * No competitor is named. Claims about "typical" trackers stay general
 * ("often") because apps differ.
 */

import { Overline } from '../Overline';
import { Reveal } from '../Reveal';

const ROWS = [
  { topic: 'What it tells you', them: 'Where your money went', us: "What you'll save this month, and what's safe to spend today" },
  { topic: 'Your whole picture', them: 'Spending only', us: 'Spending, bills, SIPs, FDs, bank accounts and goals' },
  { topic: 'The maths', them: 'You still do it, or a spreadsheet does', us: 'Blyth does it' },
  { topic: 'Budgets', them: '"Over budget" once it\'s too late', us: '"Ahead of pace" while you can still fix it' },
  { topic: 'Credit cards', them: 'Often counted twice: the swipe and the bill', us: 'Counted once' },
  { topic: 'To get started', them: 'Often bank login or SMS access', us: 'Neither. About a minute' },
] as const;

export function Compare() {
  return (
    <section id="why" className="relative" style={{ padding: '80px 0 80px' }}>
      <div className="container-prose" style={{ maxWidth: 980 }}>
        <Reveal>
          <Overline>Why Blyth</Overline>
        </Reveal>
        <Reveal delay={80}>
          <h2
            className="font-display mt-4 font-extrabold text-fg-strong"
            style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.02, maxWidth: 760, textWrap: 'balance' }}
          >
            Trackers tell you where it went.
            <br />
            <span className="gold-text">Blyth tells you what&apos;s left.</span>
          </h2>
        </Reveal>

        <Reveal delay={160} y={24}>
          <div className="glass-card mt-10 overflow-hidden rounded-[22px]" role="table" aria-label="Typical expense trackers compared with Blyth">
            <div role="row" className="compare-row compare-head">
              <span role="columnheader"><span className="sr-only">Topic</span></span>
              <span role="columnheader" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-fg-muted">Typical expense tracker</span>
              <span role="columnheader" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Blyth</span>
            </div>
            {ROWS.map((r) => (
              <div role="row" key={r.topic} className="compare-row">
                <span role="rowheader" className="compare-topic font-semibold text-fg-strong">{r.topic}</span>
                <span role="cell" className="text-fg-muted">{r.them}</span>
                <span role="cell" className="compare-us text-fg-strong">
                  <span aria-hidden="true" className="compare-tick">✓</span>
                  {r.us}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
