"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import type { Audience } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ButtonLink } from "./ui";

/** Accessible tablist switching between the four audiences ShedEx serves. */
export function AudienceTabs({ items }: { items: Audience[] }) {
  const [active, setActive] = useState(items[0].id);
  const current = items.find((a) => a.id === active) ?? items[0];

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    setActive(items[next].id);
    document.getElementById(`tab-${items[next].id}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Who we serve" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {items.map((a, i) => (
          <button
            key={a.id}
            id={`tab-${a.id}`}
            role="tab"
            type="button"
            aria-selected={a.id === active}
            aria-controls={`panel-${a.id}`}
            tabIndex={a.id === active ? 0 : -1}
            onClick={() => setActive(a.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-all",
              a.id === active ? "border-white bg-white text-ink" : "border-white/20 text-white/70 hover:border-white/50 hover:text-white",
            )}
          >
            {a.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          id={`panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src={current.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" aria-hidden />
          </div>
          <div>
            <h3 className="font-display text-3xl leading-tight text-white sm:text-4xl">{current.title}</h3>
            <p className="mt-5 leading-relaxed text-white/70">{current.text}</p>
            <ul className="mt-8 grid gap-3">
              {current.benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-white">
                  <span className="grid size-6 place-items-center rounded-full bg-gold/15 text-gold">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <ButtonLink href={current.cta.href} variant="light" className="mt-10">
              {current.cta.label}
            </ButtonLink>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
