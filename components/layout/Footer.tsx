import Link from "next/link";
import { Linkedin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/LogoMark";
import { nav, site } from "@/lib/content";

type FooterLink = { label: string; href: string; icon?: boolean };

/** The Explore column is generated from the same `nav` array the header renders,
 *  so the footer can never drift out of sync with the top navigation. Add a page
 *  to `nav` in lib/content.ts and it appears in both places. */
const cols: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Explore",
    links: nav.map((n) => ({ label: n.label, href: n.href })),
  },
  {
    heading: "Connect",
    links: [
      { label: "Email us", href: `mailto:${site.email}` },
      { label: "Follow us on LinkedIn", href: site.linkedin, icon: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative bg-brand-ink text-white">
      <Container className="max-w-5xl py-16 md:py-20">
        {/* Top: brand + nav */}
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <LogoMark className="brightness-0 invert" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80 pretty">
              The home for clinicians building and shaping the future of healthcare. Founded by clinicians, for clinicians.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.18em] text-white/60">
              {site.fullName}
            </p>
            <p className="mt-2 text-xs text-white/60">
              ACNC registered charity &middot; ABN 41 664 194 307
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-8">
            {cols.map((col) => (
              <div key={col.heading}>
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  {col.heading}
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((l) => {
                    const external = l.href.startsWith("http") || l.href.startsWith("mailto");
                    return (
                      <li key={l.label}>
                        {external ? (
                          <a
                            href={l.href}
                            {...(l.href.startsWith("http") && {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            })}
                            className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
                          >
                            {l.icon && (
                              <Linkedin className="h-4 w-4 shrink-0" />
                            )}
                            {l.label}
                          </a>
                        ) : (
                          <Link
                            href={l.href}
                            className="text-white/70 transition-colors hover:text-white"
                          >
                            {l.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Acknowledgement of Country */}
        <p className="mt-12 max-w-3xl text-xs leading-relaxed text-white/70">
          ASME acknowledges the Traditional Custodians of the lands on which we live and work, and pays respect to Elders past and present. We recognise their continuing connection to land, waters, and community.
        </p>

        {/* Bottom legal row */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
