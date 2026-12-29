"use client";

import Image from "next/image";
import { motion } from "motion/react";
// Kept commented for the manual scroll-snap carousel below:
// import { useCallback, useEffect, useRef, useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { useReducedMotion } from "motion/react";
// import { cn } from "@/lib/utils";
// import { CountUp } from "./count-up";
import { cities, type City } from "@/lib/content";
import { Reveal } from "./reveal";

function CityTrack({
  items,
  homeNotes,
  hidden = false,
}: {
  items: City[];
  homeNotes: boolean;
  hidden?: boolean;
}) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-stretch gap-5 pr-5"
    >
      {items.map((c) => (
        <article
          key={`${c.name}-${hidden ? "dup" : "orig"}`}
          className="group relative aspect-[4/5] w-[17rem] shrink-0 overflow-hidden rounded-[1.75rem] bg-ink sm:aspect-[4/4.6] sm:w-[21rem] lg:w-[23rem]"
        >
          <Image
            src={c.image}
            alt={hidden ? "" : `${c.name} cityscape`}
            fill
            sizes="(min-width: 1024px) 368px, (min-width: 640px) 336px, 272px"
            className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent"
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white">
            {/*                <p className="font-display text-5xl tracking-tight">
              <CountUp value={c.warehouses} suffix="+" />
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">
              Warehouses
            </p>*/}
            <h3 className="mt-5 text-2xl font-semibold">{c.name}</h3>
            <p className="mt-1 text-sm text-white/70">
              {(homeNotes && c.homeNote) || c.note}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Seamless, continuous auto-looping carousel of key city cards (no arrows, steps, or edge fade). */
export function CityCarousel({
  limit,
  homeNotes = false,
  duration = 80,
}: {
  limit?: number;
  homeNotes?: boolean;
  /** Duration in seconds for one full seamless loop. */
  duration?: number;
}) {
  const list = limit ? cities.slice(0, limit) : cities;
  if (list.length === 0) return null;

  return (
    <Reveal>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Cities we serve"
        className="overflow-hidden rounded-[1.75rem]"
      >
        <motion.div
          className="flex w-max select-none"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration, ease: "linear", repeat: Infinity }}
        >
          <CityTrack items={list} homeNotes={homeNotes} />
          <CityTrack items={list} homeNotes={homeNotes} hidden />
        </motion.div>
      </div>
    </Reveal>
  );
}

/*
// Previous manual scroll-snap carousel with arrows and pagination steps:
export function CityCarouselWithControls({
  limit,
  homeNotes = false,
  autoScrollMs = 3500,
}: {
  limit?: number;
  homeNotes?: boolean;
  autoScrollMs?: number;
}) {
  const list = limit ? cities.slice(0, limit) : cities;
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [stopCount, setStopCount] = useState(list.length);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(list.length > 1);
  const [paused, setPaused] = useState(false);

  const getStep = useCallback(() => {
    const el = trackRef.current;
    if (!el || el.children.length < 2) return el?.clientWidth ?? 1;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement;
    return second.offsetLeft - first.offsetLeft;
  }, []);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const step = getStep();
    const count = step > 0 ? Math.max(1, Math.round(maxScroll / step) + 1) : 1;
    setStopCount(count);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
    setActive(
      step > 0 ? Math.min(count - 1, Math.round(el.scrollLeft / step)) : 0,
    );
  }, [getStep]);

  useEffect(() => {
    sync();
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sync]);

  const scrollToStop = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el) return;
      const clamped = Math.max(0, Math.min(stopCount - 1, index));
      el.scrollTo({ left: clamped * getStep(), behavior: "smooth" });
    },
    [getStep, stopCount],
  );

  useEffect(() => {
    if (reduce || paused || autoScrollMs <= 0 || stopCount <= 1) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      scrollToStop((active + 1) % stopCount);
    }, autoScrollMs);
    return () => window.clearInterval(timer);
  }, [active, autoScrollMs, paused, reduce, scrollToStop, stopCount]);

  return (
    <Reveal>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Cities we serve"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
        }}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div
          ref={trackRef}
          onScroll={sync}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {list.map((c) => (
            <article
              key={c.name}
              className="group relative aspect-[4/5] w-[85%] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-ink sm:aspect-[4/4.6] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <Image
                src={c.image}
                alt={`${c.name} cityscape`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <h3 className="mt-5 text-2xl font-semibold">{c.name}</h3>
                <p className="mt-1 text-sm text-white/70">
                  {(homeNotes && c.homeNote) || c.note}
                </p>
              </div>
            </article>
          ))}
        </div>

        {stopCount > 1 && (
          <div className="mt-6 flex items-center justify-between gap-4">
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label="Carousel pagination"
            >
              {Array.from({ length: stopCount }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => scrollToStop(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === active ? "true" : undefined}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === active
                      ? "w-8 bg-ink"
                      : "w-2 bg-ink/20 hover:bg-ink/40",
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToStop(active - 1)}
                disabled={!canPrev}
                aria-label="Previous city"
                className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-35"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => scrollToStop(active + 1)}
                disabled={!canNext}
                aria-label="Next city"
                className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-35"
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </div>
    </Reveal>
  );
}
*/
