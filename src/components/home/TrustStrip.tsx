import { ShieldCheck, ClipboardCheck, FileText, Truck, Globe2 } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

const items = [
  { icon: ShieldCheck, label: "Responsible Sourcing" },
  { icon: ClipboardCheck, label: "Quality-Focused Coordination" },
  { icon: FileText, label: "Technical Documentation" },
  { icon: Truck, label: "Reliable Supply Support" },
  { icon: Globe2, label: "Global Market Support" },
];

export function TrustStrip() {
  return (
    <section className="border-b border-[#e6eef0] bg-white">
      <div className="container-page py-8">
        <RevealGroup className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5" stagger={0.08}>
          {items.map((it) => (
            <RevealItem key={it.label} className="flex flex-col items-center gap-2 text-center">
              <it.icon className="h-7 w-7 text-teal" strokeWidth={1.6} />
              <span className="text-xs font-semibold text-navy-deep sm:text-sm">{it.label}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
