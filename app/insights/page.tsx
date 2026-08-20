import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { Insights } from "@/components/sections/Insights";
import { formatDate } from "@/components/sections/LatestBand";
import { announcementsByDate } from "@/lib/content";
import { JoinCTA } from "@/components/sections/JoinCTA";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { NewsletterSignup } from "@/components/layout/NewsletterSignup";
import { videos, webinars } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "The ASME content library: newsletters, Clinician+ webinars, clinician-innovator interviews, and videos. Everything ASME creates, in one place.",
};

export default function InsightsPage() {
  const featured = videos[0];

  return (
    <PageShell>
      <PageHeader
        eyebrow="Resources"
        title="Everything ASME creates, in one place."
        lead="Newsletters, Clinician+ webinars, clinician-innovator interviews and videos — one library that keeps working for you."
      />

      {/* Clinician+ webinars */}
      <section id="webinars" className="section relative">
        <Container>
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Clinician+ webinars</span>
            <h2 className="h-display mt-3 text-display-lg balance">The Clinician+ series.</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted pretty">
              Speakers, dates, and full recordings from our webinar series on turning a clinical idea
              into a venture.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {webinars.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.05}>
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover group flex h-full flex-col p-7"
                >
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-fg-subtle">
                    {w.date}
                  </span>
                  <h3 className="mt-3 font-display text-xl tracking-tight text-fg">{w.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted pretty">{w.blurb}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue">
                    Watch
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured video */}
      {featured && (
        <section id="videos" className="section relative bg-surface-subtle">
          <Container>
            <Reveal className="max-w-2xl">
              <span className="eyebrow">Videos</span>
              <h2 className="h-display mt-3 text-display-lg balance">Worth pressing play.</h2>
            </Reveal>
            <Reveal className="mt-12 grid max-w-4xl gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <VideoEmbed youtubeId={featured.youtubeId} start={featured.start} title={featured.title} />
              </div>
              <div>
                <h3 className="font-display text-2xl tracking-tight text-fg balance">
                  {featured.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-fg-muted pretty">
                  {featured.blurb}
                </p>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* News & Updates: the announcements archive. Short, dated items that link
          to the page where each fact permanently lives. */}
      <section id="news" className="section relative">
        <Container>
          <Reveal className="max-w-2xl">
            <span className="eyebrow">News & updates</span>
            <h2 className="h-display mt-3 text-display-lg balance">
              What is new at ASME.
            </h2>
          </Reveal>

          <ul className="mt-12 divide-y divide-border border-y border-border">
            {announcementsByDate.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.04}>
                <li>
                  <Link
                    href={a.href}
                    className="group flex flex-col gap-3 py-6 transition-colors sm:flex-row sm:items-baseline sm:gap-8"
                  >
                    <div className="flex shrink-0 items-center gap-3 sm:w-56">
                      <span className="chip">{a.kind}</span>
                      <time
                        dateTime={a.date}
                        className="text-xs uppercase tracking-[0.14em] text-fg-subtle"
                      >
                        {formatDate(a.date)}
                      </time>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl tracking-tight text-fg transition-colors group-hover:text-brand-blue">
                        {a.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-fg-muted pretty">
                        {a.blurb}
                      </p>
                    </div>
                    <ArrowUpRight className="hidden h-5 w-5 shrink-0 self-center text-fg-subtle transition-colors group-hover:text-brand-blue sm:block" />
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Recent articles */}
      <Insights />

      {/* Newsletters */}
      <section id="newsletters" className="section relative bg-surface-subtle">
        <Container>
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Newsletters</span>
            <h2 className="h-display mt-3 text-display-lg balance">Straight to your inbox.</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted pretty">
              Field notes, opportunities, and founder stories. A browsable archive of past issues is
              coming soon.
            </p>
          </Reveal>
          <Reveal className="mt-10 max-w-xl">
            <NewsletterSignup />
          </Reveal>
        </Container>
      </section>

      {/* Clinician-innovator interviews — coming soon */}
      <section id="interviews" className="section relative">
        <Container>
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="eyebrow">Clinician-innovator interviews</span>
              <span className="chip">Coming soon</span>
            </div>
            <h2 className="h-display mt-3 text-display-lg balance">Stories from clinicians who&rsquo;ve built.</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted pretty">
              Member and founder conversations on turning frontline insight into real ventures — the
              wins, the setbacks, and what they&rsquo;d do differently. Launching soon.
            </p>
          </Reveal>
        </Container>
      </section>

      <JoinCTA />
    </PageShell>
  );
}
