import { ArrowRight, Check, Linkedin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/content";

const bullets = [
  "Free to join.",
  "No clinical-society dues.",
  "Under a minute to apply.",
];

/**
 * `showLinkedIn` offers the low-commitment alternative to somebody who has just
 * decided not to join: follow now, join later. Pages that already carry the
 * full LinkedInFollow banner pass false, so the ask is not made twice.
 */
export function JoinCTA({ showLinkedIn = true }: { showLinkedIn?: boolean }) {
  return (
    <section
      id="join"
      className="relative isolate overflow-hidden py-24 md:py-32 text-white"
      style={{ backgroundImage: "linear-gradient(135deg, #1B3FB4 0%, #2B58E0 52%, #3D63E8 100%)" }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl animate-glow"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgb(43 88 224 / 0.6), transparent 60%), radial-gradient(circle at 70% 70%, rgb(242 146 156 / 0.5), transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white/60">
            Join the community
          </span>
          <h2 className="h-display mt-4 text-display-xl text-white balance">
            Find the clinicians who{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(120deg,#A8C7F9,#F2929C)" }}
            >
              think like you.
            </span>
          </h2>
          <div className="mt-10 flex justify-center">
            <ButtonLink
              href={site.joinPath}
              size="lg"
              className="bg-white text-brand-ink hover:bg-white/90 shadow-lift"
            >
              Join ASME
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <ul className="mx-auto mt-10 flex flex-col items-center gap-3 text-sm text-white/80 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
            {bullets.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-coral-soft" />
                {line}
              </li>
            ))}
          </ul>

          {showLinkedIn && (
            <p className="mt-8 text-sm text-white/70 pretty">
              Or just start by following us on{" "}
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              .
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
