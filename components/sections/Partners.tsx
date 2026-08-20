"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { partners } from "@/lib/content";
import { asset } from "@/lib/asset";

/**
 * Slim band that lives between the hero and the manifesto.
 * Just the partner marquee. Quotes live further down in Testimonials.
 */
export function Partners() {
  return (
    <section
      id="partners"
      className="section-tight relative bg-surface-subtle border-y border-border"
    >
      <Container>
        <Reveal className="text-center">
          <span className="eyebrow">Australia's healthcare innovation ecosystem</span>
          <p className="mt-3 text-sm text-fg-muted">
            The hospitals, universities, colleges, research institutes and industry working with us to make clinician-led innovation part of how healthcare runs.
          </p>
        </Reveal>
      </Container>

      <Reveal className="mt-10">
        <div className="relative overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee">
            {[...partners, ...partners].map((p, i) => (
              <a
                key={`${p.name}-${i}`}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={p.name}
                className="mx-10 flex h-28 w-56 shrink-0 items-center justify-center opacity-80 transition-opacity hover:opacity-100"
              >
                <Image
                  src={asset(p.logo)}
                  alt={p.name}
                  width={320}
                  height={112}
                  className="max-h-20 w-auto object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
