import Image from "next/image";
import Link from "next/link";
import shedexLogo from "../../public/shedex-logo.webp";
import { cn } from "@/lib/utils";

/** Brand logo image rendered transparently with no background container. */
export function Logo({ className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="ShedEx home" className={cn("inline-flex shrink-0 items-center", className)}>
      <Image src={shedexLogo} alt="ShedEx" className="h-9 w-auto sm:h-10" sizes="120px" />
    </Link>
  );
}
