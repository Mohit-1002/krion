import { ShieldCheck, ClipboardCheck, MessageCircle, FileText, Boxes, Handshake } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

const items = [
  { icon: ShieldCheck, title: "Responsible Sourcing", body: "Working with established partners and qualified suppliers." },
  { icon: ClipboardCheck, title: "Quality-Focused Coordination", body: "Evaluating specifications, documentation and suitability." },
  { icon: MessageCircle, title: "Responsive Communication", body: "Transparent, timely updates through every stage." },
  { icon: FileText, title: "Documentation Support", body: "Coordinating applicable technical and quality documents." },
  { icon: Boxes, title: "Supply Coordination", body: "Packaging, dispatch and delivery support." },
  { icon: Handshake, title: "Long-Term Relationships", body: "Dependable partnerships guided by trust." },
];

export function WhyKrion() {
  return (
    <section className="bg-offwhite">
      <div className="container-page py-20 md:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">WHY KRION</p>
          <h2 className="section-title mt-3">Why Partner With Krion?</h2>
          <p className="mt-4 text-[#4a5a68]">
            A dependable connection between your requirements and the right sourcing solution — built on responsibility,
            quality focus and clear communication.
          </p>
        </div>
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {items.map((it) => (
            <RevealItem key={it.title}>
              <div className="h-full rounded-xl border border-[#dbe5e8] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal/10 text-teal">
                  <it.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy-deep">{it.title}</h3>
                <p className="mt-2 text-sm text-[#4a5a68]">{it.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
