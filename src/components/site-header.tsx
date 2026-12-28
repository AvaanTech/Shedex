"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { company, nav } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const SCROLL_THRESHOLD = 24;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo",
        solid ? "bg-paper/85 shadow-[0_1px_0_rgb(11_27_51/0.08)] backdrop-blur-xl" : "bg-transparent",
      )}
    >
       <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
       <Logo tone={solid ? "dark" : "light"} />

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    solid ? "text-ink/75 hover:text-ink" : "text-white/80 hover:text-white",
                    isActive(item.href) && (solid ? "text-ink" : "text-white"),
                  )}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-copper" aria-hidden />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
         {/* <a
            href={company.phoneHref}
            className={cn(
              "hidden items-center gap-2 text-sm font-medium xl:inline-flex",
              solid ? "text-ink/70 hover:text-ink" : "text-white/75 hover:text-white",
            )}
          >
            <Phone className="size-4" aria-hidden />
            {company.phone}
          </a>*/}
          <Link
            href="/contact"
            className={cn(
              "group hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:inline-flex",
              solid ? "bg-ink text-white hover:bg-copper" : "bg-white text-ink hover:bg-gold",
            )}
          >
            Get in touch
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full lg:hidden",
              solid ? "text-ink hover:bg-ink/5" : "text-white hover:bg-white/10",
            )}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div> 

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-paper px-4 pb-10 pt-6 sm:px-6 lg:hidden"
          >
            <ul className="divide-y divide-line">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4 }}
                >
                  <Link href={item.href} className="flex items-center justify-between py-4 font-display text-2xl text-ink">
                    {item.label}
                    <ArrowUpRight className="size-5 text-copper" aria-hidden />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link href="/contact" className="rounded-full bg-ink px-6 py-4 text-center font-semibold text-white">
                Get in touch
              </Link>
              <a href={company.phoneHref} className="rounded-full border border-line px-6 py-4 text-center font-semibold text-ink">
                Call {company.phone}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
