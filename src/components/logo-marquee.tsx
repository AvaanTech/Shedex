"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { marqueeItems } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Container } from "./ui";

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-5 pr-5">
      {marqueeItems.map((item, i) => (
        <li
          key={`${item.name}-${i}`}
          className={cn(
            "relative flex h-24 w-48 shrink-0 items-center justify-center overflow-hidden rounded-[1.5rem] border sm:h-28 sm:w-56",
            item.image
              ? "border-line bg-white shadow-[0_20px_50px_-35px_rgb(11_27_51/0.35)]"
              : "border-dashed border-copper/40 bg-white/70",
          )}
        >
          {item.image ? (
            <Image
              src={item.image}
              alt={hidden ? "" : item.name}
              fill
              sizes="224px"
              className="object-contain p-5"
            />
          ) : (
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {item.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Seamless continuous auto-scrolling strip with no arrows or manual scrolling. */
export function LogoMarquee() {
  if (marqueeItems.length === 0) return null;

  return (
    <section
      aria-label="Our Partners"
      className="overflow-hidden border-t border-line bg-sand/50 py-16 sm:py-24"
    >
      <Container className="mb-10 text-left sm:mb-12">
        <h2 className="font-display text-[clamp(2rem,1.3rem+2.6vw,3.4rem)] leading-[1.05] tracking-tight text-ink">
          Our Partners
        </h2>
        <span className="mt-5 block h-0.5 w-24 rounded-full bg-copper" aria-hidden />
      </Container>

      <Container>
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {marqueeItems.map((item, i) => (
            <li
              key={`${item.name}-${i}`}
              className={cn(
                "relative flex h-24 items-center justify-center overflow-hidden rounded-[1.5rem] border sm:h-28",
                item.image
                  ? "border-line bg-white shadow-[0_20px_50px_-35px_rgb(11_27_51/0.35)]"
                  : "border-dashed border-copper/40 bg-white/70",
              )}
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-contain p-5"
                />
              ) : (
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </Container>

      {/* Scrolling marquee (uncomment to re-enable):
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.div
          className="flex w-max select-none"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 60, ease: "linear", repeat: Infinity }}
        >
          <MarqueeTrack />
          <MarqueeTrack hidden />
        </motion.div>
      </div>
      */}
    </section>
  );
}
