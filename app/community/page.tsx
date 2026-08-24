import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Benefits } from "@/components/sections/Benefits";
import { StartupDirectory } from "@/components/sections/StartupDirectory";
import { JoinCTA } from "@/components/sections/JoinCTA";
import { site } from "@/lib/content";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join ASME for free. The benefits of membership, who it is for, the Innovator Directory of members and their ventures, and how membership supports CPD and AHPRA registration.",
};

export default function CommunityPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Community"
        title="Your people are already here."
        lead="Membership is free. The only thing to overcome is hesitation. Join the network, get into the next event, and meet the people building healthcare's next decade."
        cta={{ label: "Join ASME", href: site.joinPath }}
      />

      {/* Visual feature */}
      <section className="relative pt-12 md:pt-16">
        <Container>
          <Reveal className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-subtle">
              <Image
                src={asset("/photos/community-workshop.png")}
                alt="Clinicians at an ASME workshop session"
                width={1600}
                height={900}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div>
              <h2 className="h-display text-display-lg balance">A community, not a mailing list.</h2>
              <p className="mt-5 text-lg leading-relaxed text-fg-muted pretty">
                ASME is doctors, nurses, allied health, pharmacists, and students who want to build. You will find collaborators, mentors, and people who have done it before, and the room is warm.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <Benefits heading="Why join" />

      <StartupDirectory />

      <JoinCTA />
    </PageShell>
  );
}
