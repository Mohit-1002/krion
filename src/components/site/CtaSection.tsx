import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export function CtaSection({
  heading,
  body,
  primaryLabel = "Send Your Requirement",
  secondaryLabel = "Contact Our Team",
}: {
  heading: string;
  body: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-deep">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal/20 blur-3xl animate-gradient-glow" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-teal-light/10 blur-3xl" />
      <div className="container-page relative py-14 text-center md:py-20">
        <Reveal>
          <p className="eyebrow text-teal-light">GET IN TOUCH</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold text-white sm:text-4xl">{heading}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[#c9d8df]">{body}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              {primaryLabel} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-ghost-light">{secondaryLabel}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
