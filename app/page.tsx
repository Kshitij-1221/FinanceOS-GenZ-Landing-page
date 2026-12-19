/**
 * Landing page composer.
 * Section order: owner revamp 19 Dec 2026 (see LANDING-REFRESH-PLAN.md).
 */

import { Nav } from '@/components/Nav';
import { HeroV2 } from '@/components/HeroV2';
import { TrustBarV2 } from '@/components/TrustBarV2';
import { Problem } from '@/components/sections/Problem';
import { Solution } from '@/components/sections/Solution';
import { WatchItWork } from '@/components/sections/WatchItWork';
import { TryIt } from '@/components/sections/TryIt';
import { FeaturesGrid } from '@/components/sections/FeaturesGrid';
import { Compare } from '@/components/sections/Compare';
import { Privacy } from '@/components/sections/Privacy';
import { Pricing } from '@/components/sections/Pricing';
import { FAQ } from '@/components/sections/FAQ';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Footer } from '@/components/Footer';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <HeroV2 />
        <TrustBarV2 />
        <Problem />
        <Solution />
        <WatchItWork />
        <TryIt />
        <FeaturesGrid />
        <Compare />
        <Privacy />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
