"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { STATUS_OPTIONS, STATUS_LABEL } from "./StatusBadge";

export function InquiryStatusControl({ id, current }: { id: string; current: string }) {
  const router = useRouter();
  const [status, setStatus] = useState(current);
  const [saving, setSaving] = useState<string | null>(null);

  const update = async (next: string) => {
    setSaving(next);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) { toast.error("Update failed"); return; }
      setStatus(next);
      toast.success(`Marked as ${STATUS_LABEL(next)}`);
      router.refresh();
    } finally {
      setSaving(null);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {STATUS_OPTIONS.map((s) => (
        <button
          key={s}
          onClick={() => update(s)}
          disabled={saving !== null || status === s}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
            status === s ? "bg-teal text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
          }`}
        >
          {saving === s ? "Saving…" : `Mark as ${STATUS_LABEL(s)}`}
        </button>
      ))}
    </div>
  );
}
