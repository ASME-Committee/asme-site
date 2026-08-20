import Image from "next/image";
import logo from "@/public/asme-logo.png";
import { cn } from "@/lib/cn";

/**
 * The official ASME wordmark + petal mark, kept exactly as on asme.org.au.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src={logo}
      alt="Australian Society for Medical Entrepreneurship & Innovation"
      priority
      sizes="(max-width: 768px) 180px, 240px"
      className={cn("h-14 w-auto md:h-[72px]", className)}
    />
  );
}
