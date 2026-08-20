import { Linkedin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { endorsements, people } from "@/lib/content";

/**
 * One credibility section, two tiers.
 *
 * Tier 1 is the endorsements: senior figures who said something specific about
 * ASME. Tier 2 is the remaining patrons and ambassadors, who lend their name
 * but have not given a quote. Anyone with a quote carries their standing as a
 * badge on their card, so nobody appears twice on the page.
 */
export function BackedBy() {
  const roster = people.filter(
    (p) => p.group === "Patron" && !endorsements.some((e) => sameHuman(e.name, p.name)),
  );

  return (
    <section id="endorsements" className="section relative bg-surface-subtle">
      <Container>
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Endorsements</span>
          <h2 className="h-display mt-3 text-display-lg balance">
            Backed by people who set the standard.
          </h2>
        </Reveal>

        {/* Tier 1: the people who said something */}
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {endorsements.map((e, i) => (
            <Reveal key={e.name} delay={i * 0.06}>
              <figure className="card h-full p-7">
                <blockquote className="text-base leading-relaxed text-fg pretty">
                  &ldquo;{e.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <p className="font-medium text-fg">
                    {e.inMemoriam ? `The late ${e.name}` : e.name}
                  </p>
                  <p className="mt-0.5 text-sm text-fg-subtle">{e.role}</p>
                  {e.badge && (
                    <span className="mt-3 inline-flex items-center rounded-full border border-border bg-brand-gradient-subtle px-2.5 py-1 text-xs font-medium text-brand-blue">
                      {e.badge}
                    </span>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Tier 2: the people who lend their name. Deliberately compact, so the
            quotes above keep the weight. */}
        {roster.length > 0 && (
          <Reveal delay={0.1}>
            <div className="mt-12 border-t border-border pt-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-fg-subtle">
                Patrons &amp; ambassadors
              </h3>
              <ul className="mt-5 flex flex-col gap-x-10 gap-y-3 sm:flex-row sm:flex-wrap">
                {roster.map((p) => (
                  <li key={p.name} className="flex items-baseline gap-2.5">
                    <span className="font-medium text-fg">{p.name}</span>
                    <span className="text-sm text-fg-subtle">{p.title}</span>
                    {p.linkedin && (
                      <a
                        href={p.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} on LinkedIn`}
                        className="text-fg-subtle transition-colors hover:text-brand-blue"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}

/** Endorsements and roster entries spell titles differently ("Professor Fiona
 *  Wood AM" vs "Prof. Fiona Wood AM"), so match on surname-bearing words only. */
function sameHuman(a: string, b: string) {
  const strip = (s: string) =>
    s
      .toLowerCase()
      .replace(/\b(dr|prof|professor|mr|ms|mrs|am|ao|oam)\b\.?/g, "")
      .replace(/[^a-z ]/g, "")
      .split(/\s+/)
      .filter(Boolean)
      .join(" ");
  return strip(a) === strip(b);
}
