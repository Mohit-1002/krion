"use client";

import Link from "next/link";
import { MessageSquarePlus } from "lucide-react";

export function FloatingInquiry({ label = "Send Requirement" }: { label?: string }) {
  return (
    <Link
      href="/contact"
      className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-center gap-2 rounded-full bg-teal py-3.5 text-sm font-semibold text-white shadow-soft md:hidden"
    >
      <MessageSquarePlus className="h-5 w-5" /> {label}
    </Link>
  );
}
