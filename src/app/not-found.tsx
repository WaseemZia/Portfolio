import { ButtonLink } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[85dvh] flex-col items-start justify-center pt-24">
      <p className="label">404 / Page not found</p>
      <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-[-0.03em] text-fg sm:text-8xl">
        Lost in
        <br />
        <span className="text-ice-gradient">the stack.</span>
      </h1>
      <ButtonLink href="/" className="mt-12">
        Back home
      </ButtonLink>
    </section>
  );
}
