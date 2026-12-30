import Image from "next/image";
import Link from "next/link";
import logoDark from "../../public/shedex-logo.webp";
import logoLight from "../../public/shedex-logo-light.webp";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** "light" = official reversed (white/beige) artwork for dark backgrounds; "dark" = navy/brown artwork for light ones. */
  tone?: "dark" | "light";
  className?: string;
}

/** Brand logo image rendered transparently with no background container. */
export function Logo({ tone = "dark", className }: LogoProps) {
  return (
    <Link href="/" aria-label="ShedEx home" className={cn("inline-flex shrink-0 items-center", className)}>
      <Image src={tone === "light" ? logoLight : logoDark} alt="ShedEx" className="h-14 w-auto sm:h-16" sizes="153px" />
    </Link>
  );
}
