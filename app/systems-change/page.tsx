import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Check, FileText, ArrowUpRight } from "lucide-react";
import { asset } from "@/lib/asset";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { JoinCTA } from "@/components/sections/JoinCTA";
import { advocacyPillars, jointStatement, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Driving Change",
  description:
    "ASME works to make innovation, entrepreneurship and enterprise a recognised part of medicine, built in at every stage: from medical school, through hospital training, to the colleges. Backed by a Joint Statement signed by leading Australian medical school deans.",
};

export default function SystemsChangePage() {
  // Resolve each signatory's logo to a real path only if the file exists;
  // otherwise the institution name renders as text. Lets logos land over time.
  const signatoryLogo = (logo?: string) =>
    logo && existsSync(join(process.cwd(), "public", logo)) ? logo : null;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Driving Change"
        title="Changing the system from within."
        lead="We enable Australia's clinician-innovation ecosystem in two ways: by inspiring clinicians to build, and by changing the system so they can. This is the second: the structural work to make innovation and entrepreneurship a recognised part of medicine."
        cta={{ label: "Join ASME", href: site.joinPath }}
        secondaryCta={{
          label: "Read the joint statement",
          href: asset(jointStatement.statementHref),
          external: true,
          variant: "secondary",
        }}
      />

      {/* Three-tier pipeline */}
      <section className="section relative">
        <Container>
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Built in at every stage</span>
            <h2 className="h-display mt-3 text-display-lg balance">
              The medical pipeline, end to end.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-fg-muted pretty">
              The deepest change isn&rsquo;t one clinician at a time. It&rsquo;s making innovation
              and entrepreneurship a recognised part of medicine itself, built in at every stage:
              from medical school, through hospital training, to the colleges.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {advocacyPillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <article className="card flex h-full flex-col p-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">
                    {p.stage}
                  </span>
                  <h3 className="mt-3 font-display text-xl tracking-tight text-fg">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted pretty">{p.body}</p>
                  {p.proof && (
                    <p className="mt-auto flex items-start gap-2 pt-6 text-sm font-medium text-fg">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                      {p.proof}
                    </p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Joint Statement */}
      <section className="section relative bg-surface-subtle">
        <Container>
          <Reveal>
            <div className="rounded-3xl border border-border bg-brand-gradient-subtle p-8 md:p-12">
              <span className="eyebrow">{jointStatement.eyebrow}</span>
              <h3 className="h-display mt-3 max-w-2xl text-2xl balance md:text-3xl">
                {jointStatement.title}
              </h3>
              <p className="mt-4 max-w-2xl leading-relaxed text-fg-muted pretty">
                {jointStatement.intro}
              </p>

              <ul className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
                {jointStatement.commitments.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-fg">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    {c}
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-border pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-fg-subtle">
                  Signed by
                </p>
                <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                  {jointStatement.signatories.map((s) => {
                    const logo = signatoryLogo(s.logo);
                    return (
                      <li key={s.institution} className="flex flex-col">
                        <div className="flex h-11 items-center">
                          {logo ? (
                            <Image
                              src={asset(logo)}
                              alt={s.institution}
                              width={200}
                              height={64}
                              className="h-auto w-auto max-h-[38px] max-w-[150px] object-contain object-left"
                            />
                          ) : (
                            <p className="font-display text-base leading-tight tracking-tight text-fg">
                              {s.institution}
                            </p>
                          )}
                        </div>
                        <p className="mt-2.5 text-xs leading-snug text-fg-subtle">
                          {s.dean} &middot; {s.role}
                        </p>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-6 text-sm text-fg-subtle">{jointStatement.footnote}</p>

                <a
                  href={asset(jointStatement.statementHref)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-blue transition-colors hover:text-brand-blue-deep"
                >
                  <FileText className="h-4 w-4" />
                  Read the full statement
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <JoinCTA />
    </PageShell>
  );
}
