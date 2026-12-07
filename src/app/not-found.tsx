import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] items-center overflow-hidden bg-ink pt-24 text-white">
      <div className="blueprint absolute inset-0" aria-hidden />
      <Container className="relative">
        <p className="font-display text-[clamp(6rem,4rem+10vw,14rem)] leading-none text-white/10">404</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">This aisle is empty.</h1>
        <p className="mt-4 max-w-md text-white/70">The page you’re looking for has moved or doesn’t exist.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="light">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="outline-light">Contact us</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
