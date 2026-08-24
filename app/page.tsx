import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { LatestBand } from "@/components/sections/LatestBand";
import { Partners } from "@/components/sections/Partners";
import { Manifesto } from "@/components/sections/Manifesto";
import { RoomBand } from "@/components/sections/RoomBand";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { SparcTeaser } from "@/components/sections/SparcTeaser";
import { AuscepStrip } from "@/components/sections/AuscepStrip";
import { MemberSpotlights } from "@/components/sections/MemberSpotlights";
import { SystemsChange } from "@/components/sections/SystemsChange";
import { Insights } from "@/components/sections/Insights";
import { JoinCTA } from "@/components/sections/JoinCTA";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <LatestBand />
        <Partners />
        <Manifesto />
        <RoomBand />
        <WhatWeDo />
        <SparcTeaser />
        <AuscepStrip />
        <MemberSpotlights />
        <SystemsChange />
        <Insights eyebrow="Resources" heading="Everything we publish, in one place." compact />
        <JoinCTA />
      </main>
      <Footer />
    </>
  );
}
