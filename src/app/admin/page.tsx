import type { Metadata } from "next";
import { FirebaseAdmin } from "@/components/admin/FirebaseAdmin";

export const metadata: Metadata = {
  title: "Admin — Krion International",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <FirebaseAdmin />;
}
