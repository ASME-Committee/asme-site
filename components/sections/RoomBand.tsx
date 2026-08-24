import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { asset } from "@/lib/asset";
import { roomBand } from "@/lib/content";

/**
 * The first photograph on the home page. Everything above it is type, partner
 * logos, and the SPARC wordmark, so this is where the page stops asserting and
 * starts showing.
 *
 * Aspect ratio widens with the viewport (4:3 -> 16:9 -> 21:9). The source is
 * 16:9, so the desktop crop trims top and bottom; object-position is nudged
 * below centre to favour the table and drop more of the projector screen.
 */
export function RoomBand() {
  return (
    <section aria-label="ASME in the room" className="relative pt-2 pb-6 md:pt-4 md:pb-10">
      <Container>
        <Reveal>
          <figure className="m-0">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-subtle">
              <Image
                src={asset(roomBand.src)}
                alt={roomBand.alt}
                width={2400}
                height={1350}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="aspect-[4/3] w-full object-cover object-[50%_62%] sm:aspect-[16/9] lg:aspect-[21/9]"
              />
            </div>
            <figcaption className="mt-4 text-sm text-fg-subtle">
              {roomBand.caption}
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
