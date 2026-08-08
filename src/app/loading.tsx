export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#dbe5e8] border-t-teal" />
        <p className="text-sm font-medium text-[#7a8b98]">Loading…</p>
      </div>
    </div>
  );
}
