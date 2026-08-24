import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { whatWeDo } from "@/lib/content";
import { ArrowUpRight, Compass, Network, Sparkles, Route } from "lucide-react";
import type { ReactNode } from "react";

const iconMap: Record<string, ReactNode> = {
  network: <Network className="h-5 w-5" />,
  compass: <Compass className="h-5 w-5" />,
  spark: <Sparkles className="h-5 w-5" />,
  path: <Route className="h-5 w-5" />,
};

export function WhatWeDo() {
  return (
    <section id="what" className="section relative">
      <Container>
        <Reveal className="max-w-2xl">
          <span className="eyebrow">What we do</span>
          <h2 className="h-display mt-3 text-display-lg">
            Four ways<br />
            ASME helps.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {whatWeDo.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <SpotlightCard>
                <Link
                  href={item.href}
                  className="card card-hover group flex h-full flex-col p-7"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-brand-gradient-subtle text-brand-blue transition-transform duration-300 group-hover/spot:scale-110 group-hover/spot:rotate-3">
                      {iconMap[item.glyph]}
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-subtle transition-colors group-hover:text-brand-blue" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted pretty">
                    {item.blurb}
                  </p>
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
