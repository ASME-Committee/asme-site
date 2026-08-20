import type { Metadata } from "next";
import { Mail, Linkedin } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { JoinCTA } from "@/components/sections/JoinCTA";
import { Events } from "@/components/sections/Events";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Events",
  description:
    "A curated calendar of clinician-innovation events across Australia: conferences, hackathons, pitch nights, workshops, and webinars that ASME hosts or rates. Browse what is coming up, and revisit what you missed.",
};

export default function EventsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Events"
        title="Where clinician innovation happens."
        lead="Conferences, pitch nights, roundtables, workshops, and webinars for clinicians building the future of healthcare. Browse what's coming up, and revisit what you missed."
        cta={{
          label: "Submit an event",
          href: `mailto:${site.email}?subject=${encodeURIComponent(
            "Event for the ASME calendar",
          )}`,
          variant: "coral",
        }}
      />

      {/* Upcoming + recent (reuses the homepage Events section) */}
      <Events />

      {/* Submit an event / follow for drops */}
      <section className="section relative">
        <Container>
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Keep the calendar sharp</span>
            <h2 className="h-display mt-3 text-display-lg balance">
              Know of an event worth sharing?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-fg-muted pretty">
              Conferences, hackathons, pitch nights, or webinars that matter for
              clinicians building in healthcare. Send it our way and we&rsquo;ll
              consider it for the calendar. New events go out on LinkedIn first.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink
                href={`mailto:${site.email}?subject=${encodeURIComponent(
                  "Event for the ASME calendar",
                )}`}
                variant="coral"
                size="md"
              >
                <Mail className="h-4 w-4" />
                Submit an event
              </ButtonLink>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-brand-blue"
              >
                <Linkedin className="h-4 w-4" />
                Follow for event drops
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      <JoinCTA />
    </PageShell>
  );
}
