"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { Faq } from "@/lib/content";

export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <Accordion.Root type="single" collapsible className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <Accordion.Item key={f.q} value={f.q}>
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-start justify-between gap-6 py-6 text-left">
              <span className="font-display text-lg leading-snug text-ink transition-colors group-hover:text-copper sm:text-xl">
                {f.q}
              </span>
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:border-copper group-data-[state=open]:bg-copper group-data-[state=open]:text-white">
                <Plus className="size-4" aria-hidden />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[collapse_200ms_ease-out] data-[state=open]:animate-[expand_300ms_cubic-bezier(0.16,1,0.3,1)]">
            <p className="max-w-3xl pb-6 pr-14 leading-relaxed text-muted">{f.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
