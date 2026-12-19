# Landing refresh plan

## Revamp, owner decisions 19 December 2026 (replaces "keep the look, change content only" where they differ)

- Positioning from competitor research (Kharcha Bolo, Voxpense = voice expense trackers): Blyth is not "a faster tracker". Owner's purpose: less money maths and worry, replaces the spreadsheet, shows two things: what you already have (bank, SIPs, FDs, goals) and what you're on track to save this month.
- Hero headline (owner chose option A + "Blyth does the maths"): **"Everything you have. / Everything you'll save."** Sub: "Bank accounts, SIPs, bills and daily spends in one place. Blyth does the maths: one look shows what you own, and what you're on track to save this month. No spreadsheet."
- Demo: **both** a 17-second real-app recording in one phone ("Watch it work", 3 steps that light up with the video) AND a tap-to-try day demo ("Try it": spend chips, safe to spend today, End the day → coin into the jar). The five static screenshots, the Calculator and the old How it works are removed (static shots = too much to study; screenshots are not secret, App Store shows them anyway).
- New "Why Blyth" comparison: typical expense tracker vs Blyth, no competitor names, claims about trackers stay general ("often").
- Pricing section: yes ("7 days free. Then one simple plan.", pricing at launch). Jar moods section: not now.
- Facts fixed: no "Free to track" anywhere (trial decision 9 Dec), FAQ pricing/account/currency answers, privacy checklist adds app lock + hide amounts, budget visual uses pace colours (no amber).
- Do not show features before they ship (reminders, Siri, share-from-PhonePe stay off the page until released). No prices until App Store prices exist.
- Later 19 Dec, owner feedback round 2: hero is minimal (headline, one line "Your money in one place. Blyth does the maths.", one button, one mono fact line, one gold jar with floating chips, faint grid). Trust bar, Problem and Solution removed. Features become a bento grid; the big "Say it, type it, or scan it" tile animates Speak (waveform) → Scan (sweeping light over a UPI screenshot) → Type. Logo is the jar alone, no square (favicon/apple icon stay square). Landing jars get the app's silver lid. Demo video re-recorded in the Espresso theme with the jar above half (demo month salary ₹90,000), and ends with a glimpse of Activity and Wealth.
- Round 3 (owner, 19 Dec): keep the original hero with the two animated half jars on the sides (the single centre jar is dropped); minimal text stays; two glass chips ride on the side jars (desktop). Headline typography: Unbounded 500 white line + Unbounded 800 gold line, normal word spacing (the 900 / -0.05em version made words run together). Demo video v3: Saved step shortened to under a second, Home scrolls to the month receipt, Wealth scrolls to goals and bank accounts; four synced steps.
- Round 4 (owner, 19 Dec): the side half jars must be exactly the live site's original (LandingJar.tsx restored to the live version, hero height 720 again, no chips on the jars). Demo video v4: smooth scrolls (the earlier stutter came from the scripted drag moving in 0.2 s steps), ~25 s, preloads fully.
- The recording and the old screenshots come from the Simulator demo month (More → Developer → Load demo month), never a real ledger.

---

# Earlier plan (9 December 2026)


**Keep the live site's look.** The new app UI changes the *content* of getblyth.com, not its style.

## Keep exactly as it is today

- Floating top navbar and the new Blyth logo (`Nav.tsx`, `LogoMark.tsx`).
- Hero with the two half jars animating up and down (`HeroV2.tsx`, `LandingJar.tsx`).
- The shining "Get early access" button.
- Gold glows, Reveal animations, SmoothScroll, section bridges, and the overall luxury feel.
- "Made to be glanced at, not studied" phone showcase layout: two tilted phones with an animated one in the middle, plus the parallax.
- The "What's inside" features grid layout: visual tile on top, kicker, title, body.
- Problem, Solution, Calculator, Privacy, HowItWorks, FAQ, FinalCTA and Footer layouts.

## Change: content only

### 1. Phone showcase (`components/sections/PhoneShowcase.tsx`)

Replace the 3 screenshots with real captures from the new app, after UI-week prompts U1–U5:

| Position | Screen | Caption |
|---|---|---|
| Left (tilted) | Activity, with the calendar | "Every rupee, day by day" |
| Middle (featured, animated) | Home, with the talking jar | "Your month, in one jar" |
| Right (tilted) | Wealth | "Everything you've built" |

- Remove the "Blyth" label overlay that patches the old dashboard capture.
- Capture the screenshots from a **disposable demo profile** seeded like the mockups (Aarav, ₹60,000 salary). Never use the owner's real ledger.

### 2. Features grid (`components/sections/FeaturesGrid.tsx`)

Keep the card design. Draw new visual tiles in the same SVG style. The 6 cards:

1. **Safe to spend, every day**: "One number for today. Stay under it and the rest drops into your jar as a coin."
2. **Just say it**: "Type or say 'chai ₹50, cab ₹180'. Blyth turns it into entries. You check, then save." (Keep the existing visual.)
3. **Your usuals, one tap**: "Chai every morning? Rapido every evening? Blyth notices and turns them into one-tap tiles."
4. **Card bills, counted once**: "Swipe your card today and Blyth already sets the money aside for next month's bill."
5. **Budgets that warn you early**: "See 'ahead of pace' on day 9, not 'over budget' on day 28." (Replaces "Budgets that keep you honest".)
6. **Goals and net worth**: "Bank balances and investments add up to one number. Goals fill as you save." (Merges goals + SIPs.)

"Stays on your phone" drops out of the grid; the Privacy section already covers it.

### 3. How it works (`components/sections/HowItWorks.tsx`)

- Keep the 3 steps and the animated connector. **No play-button demo** (owner removed it, 9 December 2026).
- Step 2 copy: "Tap it, type it, say it, or tap one of your usuals. Check, then save."
- Step 3 copy: "Stay under today's safe amount and the rest drops in as a coin."

### 4. New section after Features: "A jar with feelings, not lectures"

- The 5 moods (happy, calm, worried, sleepy, proud), each with its one line.
- Content comes from the reference file; the styling uses the live site's cards, glows and Reveal.
- The face drawing must match the app's approved jar face (`design/ui-week/Jar.dc.html` in the app repo).

### 5. New section after Privacy: Pricing (owner decision, 9 December 2026)

- Heading: "7 days free. Then one simple plan."
- One card: "Blyth · everything included". Prices show as "Pricing at launch" until the App Store prices exist. Monthly or yearly.
- Everything is listed: the jar, budgets, bills and goals; safe to spend + coins; Your usuals; say it; Ask your jar; Activity, Wealth and CSV export.
- Note under the list: after the trial, records stay viewable and exportable.
- **No "free forever", no free tier, no "AI Plus".** The trust bar shows "7 days · Free trial" in place of "₹0 to track by hand". The hero bullet and meta description say "7 days free".

### 6. Copy updates

- **Privacy:** add the "Hide amounts with one tap" point. Do **not** claim "no SMS reading" until the app's legacy SMS screen is confirmed removed.
- **FAQ:**
  - "Can I use it outside India?" → "Yes. Pick your currency when you start. Amounts are shown in it; Blyth never converts them."
  - "Is it free?" → "Blyth is free for 7 days with everything unlocked. After that, one plan (monthly or yearly) keeps it going. If you don't subscribe, your records stay yours: you can still open the app, see them and export them."
- **Trust bar:** add "Any currency".

### Rules

- Never show a feature the app doesn't have yet. Screenshots must be real.
- Branch: `feature/supabase-waitlist`. Remote: `origin`.
- Vercel: preview deploy only. The owner promotes to production.
- Stage explicit paths only.

## Codex prompt: Landing L1 (send after U5 is approved)

```
Read LANDING-REFRESH-PLAN.md in Landing-Page-v1. Keep the live site's look exactly: nav, logo, hero jars, the shining CTA, glows, animations, and the showcase and features layouts. Make only the listed content changes:
- new showcase screenshots from a disposable demo profile, and remove the old label overlay
- 6 new feature cards with visual tiles in the same SVG style
- a new "jar with feelings" section and a new Pricing section ("Pricing at launch" until App Store prices exist)
- the copy updates
Use design/landing-new-sections.dc.html only for the content of the new sections, not their styling. Run lint and build. Make a Vercel preview deploy only; do not promote to production. Stage explicit paths only on feature/supabase-waitlist. Report the preview URL, the files changed and the before/after for each section.
```

## Production record · 19 December 2026
- Owner-authorized Vercel promotion of Ready preview HD5fWXKq23NypeYLfmP2fNv8x5CS from feature/supabase-waitlist, source `d272fe6c7f590165d430500ba1b0cff7fc76c438`.
- [Production dpl_6X9KFDuAEnuJCrPm7K3TeKCGWxaR](https://vercel.com/kshitij-gupta-vr-projects/finance-os-gen-z-landing-page/6X9KFDuAEnuJCrPm7K3TeKCGWxaR) created at 23:32:38 IST per Vercel, observed Ready and Current. getblyth.com redirects to www.getblyth.com.
- Live checks passed for the headline, both moving waves, v4 playback and all four highlights, Chai + Swiggy → End the day (₹100 coin, jar ₹28,083), Features, Why Blyth, Pricing, FAQ and absence of “Free to track”. No horizontal page overflow at 320, 375, 390 or 430 px. Home, privacy, terms and contact returned 200. No waitlist submission.
