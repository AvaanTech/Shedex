import { ClipboardList, Handshake, ListChecks, Warehouse } from "lucide-react";
import { processSteps } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionHeading } from "./ui";

const stepIcons = [ClipboardList, ListChecks, Handshake, Warehouse];
const steps = processSteps.map((step, i) => ({
  // Drops the full stop marketing put after each title; these are headings here.
  title: step.title.replace(/\.$/, ""),
  text: step.text,
  Icon: stepIcons[i],
  label: `Step ${i + 1}`,
}));

const heading = { eyebrow: "How it works", title: "From requirement to move-in, made simple." };

/** Homepage "How it works": icons joined by one line, left to right (top to bottom on phones). */
export function ProcessTimeline() {
  return (
    <>
      <SectionHeading {...heading} />
      <Reveal className="mt-14">
        <ol className="grid lg:grid-cols-4 lg:gap-8">
          {steps.map(({ title, text, Icon, label }, i) => {
            const isLast = i === steps.length - 1;
            return (
              <li key={title} className={cn("relative flex gap-5 lg:block lg:pb-0", !isLast && "pb-10")}>
                {!isLast && (
                  <span
                    className="absolute bottom-0 left-7 top-14 w-px bg-copper-light/50 lg:bottom-auto lg:left-14 lg:right-[-2rem] lg:top-7 lg:h-px lg:w-auto"
                    aria-hidden
                  />
                )}
                <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-ink text-gold">
                  <Icon className="size-6" aria-hidden />
                </span>
                <div className="lg:mt-7">
                  <p className="text-sm font-semibold text-copper">{label}</p>
                  <h3 className="mt-1.5 text-xl font-semibold leading-snug text-ink text-balance">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted text-pretty">{text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </>
  );
}
