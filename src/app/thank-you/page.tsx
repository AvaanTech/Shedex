import type { Metadata } from "next";
import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { images } from "@/lib/content";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false },
};

const nextSteps = [
  "A specialist reviews your requirement",
  "We call you within 24 hours",
  "You receive tailored options",
];

export default function ThankYouPage() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink py-32 text-white">
      <Image src={images.ship} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 to-ink" aria-hidden />
      <Container className="max-w-3xl text-center">
        <CircleCheck className="mx-auto size-16 text-gold" strokeWidth={1.5} aria-hidden />
        <h1 className="mt-8 font-display text-[clamp(2.5rem,1.6rem+3.6vw,4.5rem)] leading-[1.02] tracking-tight">
          Thank you for <span className="italic text-gold">reaching out.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
          Your enquiry has been submitted. Our team will review your request and get back to you within 24 hours — keep an eye on your inbox and phone.
        </p>
        <ol className="mx-auto mt-12 grid max-w-2xl gap-px overflow-hidden rounded-[1.5rem] bg-white/10 text-left sm:grid-cols-3">
          {nextSteps.map((s, i) => (
            <li key={s} className="bg-ink/80 p-6">
              <span className="font-display text-2xl text-gold">0{i + 1}</span>
              <p className="mt-2 text-sm text-white/80">{s}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="light">Return to homepage</ButtonLink>
          <ButtonLink href="/services" variant="outline-light">Explore services</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
