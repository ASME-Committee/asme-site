import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { JoinCTA } from "@/components/sections/JoinCTA";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { partnerGroups, site, type PartnerOrg } from "@/lib/content";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "The organisations behind ASME: our Principal Industry Partner DBG Health, Supporting Industry Partners, Institutional Partners, and Ecosystem Collaborators — and how your organisation can partner with us.",
};

const partnerMailto = `mailto:${site.email}?subject=${encodeURIComponent("Partnering with ASME")}`;

/** A single partner: its logo, or a clean wordmark when no logo exists. Sits on
 *  the page background — no card. Each logo gets an equal-size cell and is
 *  capped in BOTH height and width, so logos of different aspect ratios read at
 *  a balanced visual weight.
 *
 *  Three variants set the visual hierarchy. "principal" and "industry" are the
 *  paying tiers: larger footprints, full strength. "wall" (institutional and
 *  ecosystem) stays deliberately restrained and dims until hover. */
function OrgLogo({ org, variant = "wall" }: { org: PartnerOrg; variant?: "principal" | "industry" | "wall" }) {
  const cell =
    variant === "principal" ? "h-28 w-80" : variant === "industry" ? "h-24 w-64" : "h-20 w-52";
  // Principal fixes a tall height so a small vector logo scales UP to read big;
  // industry and wall cap both dimensions for balanced footprints, with the
  // wall a full tier smaller.
  const logoClass =
    variant === "principal"
      ? "h-[72px] w-auto max-w-[300px] md:h-[88px] object-contain"
      : variant === "industry"
        ? `h-auto w-auto object-contain ${org.logoClass ?? "max-h-[64px] max-w-[190px]"}`
        : `h-auto w-auto object-contain ${org.logoClass ?? "max-h-[50px] max-w-[165px]"}`;
  const textSize = variant === "wall" ? "text-base" : "text-xl";

  const inner = org.logo ? (
    <Image
      src={asset(org.logo)}
      alt={org.name}
      width={320}
      height={120}
      className={logoClass}
    />
  ) : (
    <span className={`font-display ${textSize} tracking-tight text-fg-muted text-center balance`}>
      {org.name}
    </span>
  );

  // Paying tiers read at full strength; the wall dims slightly until hover.
  const emphasis =
    variant === "wall" ? "opacity-85 transition-opacity hover:opacity-100" : "opacity-100";
  const classes = `flex ${cell} items-center justify-center ${emphasis}`;

  if (!org.href) return <div className={classes}>{inner}</div>;
  return (
    <a
      href={org.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={org.name}
      className={classes}
    >
      {inner}
    </a>
  );
}

export default function PartnersPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Partners"
        title="Working together to transform healthcare."
        lead="ASME brings together industry, institutions, and ecosystem organisations with a shared commitment to improving healthcare through innovation, entrepreneurship, and enterprise. Here is who we partner with — and how your organisation can join them."
        cta={{ label: "Partner with ASME", href: partnerMailto, variant: "coral" }}
      />

      {/* Tiered partner groups */}
      <section className="section relative">
        <Container className="space-y-16 md:space-y-20">
          {partnerGroups.map((group, gi) => (
            <Reveal key={group.tier} delay={gi === 0 ? 0 : 0.05}>
              <div className="grid gap-6 border-t border-border pt-10 lg:grid-cols-12 lg:gap-12">
                {/* Tier label + description */}
                <div className="lg:col-span-4">
                  <span className="eyebrow">{group.tagline}</span>
                  <h2 className="h-display mt-3 text-2xl md:text-3xl">{group.tier}</h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-fg-muted pretty">
                    {group.description}
                  </p>
                </div>

                {/* Sub-tiers as a clean logo wall */}
                <div className="lg:col-span-8 space-y-10">
                  {group.subtiers.map((st, si) => {
                    const isIndustry = group.tier === "Industry Partners";
                    return (
                      <div key={st.label ?? si}>
                        {st.label && (
                          <span className="mb-5 block text-xs font-medium uppercase tracking-[0.18em] text-fg-subtle">
                            {st.label}
                          </span>
                        )}
                        <div className="flex flex-wrap items-center gap-x-12 gap-y-7">
                          {st.orgs.map((org) => (
                            <OrgLogo
                              key={org.name}
                              org={org}
                              variant={st.featured ? "principal" : isIndustry ? "industry" : "wall"}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* Inquiry CTA — left-aligned band */}
      <section className="section relative">
        <Container>
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface-subtle p-8 md:flex md:items-center md:justify-between md:gap-10 md:p-12">
              <div className="max-w-xl">
                <span className="eyebrow">Get involved</span>
                <h2 className="h-display mt-3 text-2xl md:text-3xl">Partner with ASME.</h2>
                <p className="mt-3 text-base leading-relaxed text-fg-muted pretty">
                  Whether through financial support, program participation, or collaboration, there is
                  a way for your organisation to help shape the future of clinician innovation in
                  Australia. We would love to hear from you.
                </p>
              </div>
              <div className="mt-6 shrink-0 md:mt-0 md:text-right">
                <ButtonLink href={partnerMailto} variant="coral" size="lg">
                  Partner with ASME
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
      <JoinCTA />
    </PageShell>
  );
}
