const MAP: Record<string, { label: string; cls: string }> = {
  NEW: { label: "New", cls: "bg-blue-100 text-blue-700" },
  CONTACTED: { label: "Contacted", cls: "bg-purple-100 text-purple-700" },
  IN_PROGRESS: { label: "In Progress", cls: "bg-amber-100 text-amber-700" },
  QUOTED: { label: "Quoted", cls: "bg-cyan-100 text-cyan-700" },
  CLOSED: { label: "Closed", cls: "bg-slate-200 text-slate-600" },
};

export function StatusBadge({ status }: { status: string }) {
  const s = MAP[status] || MAP.NEW;
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${s.cls}`}>{s.label}</span>;
}

export const STATUS_OPTIONS = Object.keys(MAP);
export const STATUS_LABEL = (k: string) => MAP[k]?.label ?? k;
