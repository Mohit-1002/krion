// The admin panel is now a single Firebase-powered SPA at /admin.
// This layout is a passthrough; the pages below simply redirect there.
export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
