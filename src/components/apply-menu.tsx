"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Mail } from "lucide-react";
import { getApplyLinks, type Job } from "@/lib/careers";
import { cn } from "@/lib/utils";

const variants = {
  copper: "bg-copper text-white hover:bg-[#744a22]",
  outline: "border border-copper text-copper hover:bg-copper hover:text-white",
  light: "bg-white text-ink hover:bg-gold",
} as const;

interface ApplyMenuProps {
  job: Job;
  variant?: keyof typeof variants;
  /** Edge of the button the menu lines up with. */
  align?: "left" | "right";
  className?: string;
}

/** "Apply Now" button that lets the candidate pick a mail app; each opens a pre-filled application email. */
export function ApplyMenu({ job, variant = "copper", align = "right", className }: ApplyMenuProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={cn("relative", className)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        // Close only this menu, not the job popup around it.
        e.stopPropagation();
        setOpen(false);
        buttonRef.current?.focus();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors",
          variants[variant],
        )}
      >
        <Mail className="size-4" aria-hidden />
        <span>
          Apply Now<span className="sr-only">: {job.title}</span>
        </span>
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden />
      </button>

      <ul
        id={listId}
        hidden={!open}
        aria-label="Apply using"
        className={cn(
          "absolute bottom-full z-20 mb-2 w-56 rounded-2xl border border-line bg-white p-1.5 text-left shadow-[0_20px_50px_-15px_rgb(11_27_51/0.4)]",
          align === "left" ? "left-0" : "right-0",
        )}
      >
        {getApplyLinks(job).map(({ label, href }) => {
          const isWeb = href.startsWith("https:");
          return (
            <li key={label}>
              <a
                href={href}
                target={isWeb ? "_blank" : undefined}
                rel={isWeb ? "noopener noreferrer" : undefined}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-ink transition-colors hover:bg-sand/70 hover:text-copper"
              >
                <Mail className="size-4 shrink-0 text-copper" aria-hidden />
                {label}
                {isWeb && <span className="sr-only">(opens in a new tab)</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
