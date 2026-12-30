import Image from "next/image";
import { images, metrics } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CountUp } from "./count-up";
import { Reveal } from "./reveal";
import { SectionHeading } from "./ui";

const heading = { eyebrow: "ShedEx in numbers", title: "Scale you can build on." };

type Metric = (typeof metrics)[number];

interface StatProps {
  metric: Metric;
  className?: string;
  valueClass: string;
  labelClass: string;
}

/** Number above its label; the label stays first in the markup for screen readers. */
function Stat({ metric, className, valueClass, labelClass }: StatProps) {
  return (
    <div className={cn("flex flex-col-reverse justify-end", className)}>
      <dt className={cn("mt-2", labelClass)}>{metric.label}</dt>
      <dd className={cn("font-display leading-none tracking-tight", valueClass)}>
        <CountUp value={metric.value} suffix={metric.suffix} />
      </dd>
    </div>
  );
}

const HEADLINE_COUNT = 3;

/** Homepage "ShedEx in numbers": one dark photo panel, three headline figures and a row of supporting ones. */
export function NumbersPanel() {
  return (
    <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-ink p-7 text-white sm:p-12 lg:p-16">
      <Image src={images.highway} alt="" fill sizes="(min-width: 1280px) 76rem, 100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-ink/[0.87]" aria-hidden />
      <SectionHeading {...heading} tone="light" />
      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-12">
        {metrics.map((m, i) => {
          const isHeadline = i < HEADLINE_COUNT;
          return (
            <Stat
              key={m.label}
              metric={m}
              className={isHeadline ? cn("sm:col-span-4", i === 0 && "col-span-2") : "border-t border-white/25 pt-6 sm:col-span-6 lg:col-span-3"}
              valueClass={isHeadline ? "text-5xl text-gold sm:text-6xl lg:text-7xl" : "text-3xl sm:text-4xl"}
              labelClass={isHeadline ? "text-base text-white/85 sm:text-lg" : "text-sm text-white/75 sm:text-base"}
            />
          );
        })}
      </dl>
    </Reveal>
  );
}
