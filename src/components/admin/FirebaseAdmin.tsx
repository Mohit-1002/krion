"use client";

import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { toast } from "sonner";
import { Loader2, Lock, LogOut, Plus, Pencil, Trash2, Star, Eye, EyeOff, X, Save, Package } from "lucide-react";
import { auth, db, PRODUCTS_COLLECTION } from "@/lib/firebase";
import { CATEGORIES, categoryName } from "@/lib/categories";

type Product = {
  id: string;
  name: string;
  category: string;
  casNumber: string;
  grade: string;
  application: string;
  packaging: string;
  featured: boolean;
  active: boolean;
  order: number;
};

const blank: Omit<Product, "id"> = {
  name: "",
  category: CATEGORIES[0]?.slug ?? "",
  casNumber: "",
  grade: "",
  application: "",
  packaging: "",
  featured: false,
  active: true,
  order: 0,
};

const input =
  "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal-light/30";

export function FirebaseAdmin() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900 text-slate-300">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return user ? <ProductManager user={user} /> : <LoginForm />;
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      toast.success("Welcome back");
    } catch {
      toast.error("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-teal text-white">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-white">Krion Admin</h1>
          <p className="mt-1 text-sm text-slate-400">Sign in to manage products</p>
        </div>
        <form onSubmit={submit} className="space-y-4 rounded-2xl bg-white p-6 shadow-xl">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-slate-700">Email</label>
            <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-slate-700">Password</label>
            <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-slate-500">Krion International · Guided by Trust</p>
      </div>
    </div>
  );
}

function ProductManager({ user }: { user: User }) {
  const [rows, setRows] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<(Omit<Product, "id"> & { id?: string }) | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, PRODUCTS_COLLECTION));
      const list: Product[] = snap.docs.map((d) => {
        const data = d.data() as Partial<Product>;
        return {
          id: d.id,
          name: data.name ?? "",
          category: data.category ?? "",
          casNumber: data.casNumber ?? "",
          grade: data.grade ?? "",
          application: data.application ?? "",
          packaging: data.packaging ?? "",
          featured: Boolean(data.featured),
          active: data.active !== false,
          order: Number(data.order ?? 0),
        };
      });
      list.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
      setRows(list);
    } catch {
      toast.error("Could not load products. Check your Firebase config and Firestore rules.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.name.trim()) return toast.error("Product name is required");
    setSaving(true);
    const payload = {
      name: editing.name.trim(),
      category: editing.category,
      casNumber: editing.casNumber.trim(),
      grade: editing.grade.trim(),
      application: editing.application.trim(),
      packaging: editing.packaging.trim(),
      featured: editing.featured,
      active: editing.active,
      order: Number(editing.order) || 0,
    };
    try {
      if (editing.id) {
        await updateDoc(doc(db, PRODUCTS_COLLECTION, editing.id), { ...payload, updatedAt: serverTimestamp() });
        toast.success("Product updated");
      } else {
        await addDoc(collection(db, PRODUCTS_COLLECTION), { ...payload, createdAt: serverTimestamp() });
        toast.success("Product added");
      }
      setEditing(null);
      load();
    } catch {
      toast.error("Save failed. Are you signed in with write access?");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (p: Product) => {
    if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    try {
      await deleteDoc(doc(db, PRODUCTS_COLLECTION, p.id));
      setRows((r) => r.filter((x) => x.id !== p.id));
      toast.success("Product deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  const toggle = async (p: Product, field: "active" | "featured") => {
    const value = !p[field];
    setRows((r) => r.map((x) => (x.id === p.id ? { ...x, [field]: value } : x)));
    try {
      await updateDoc(doc(db, PRODUCTS_COLLECTION, p.id), { [field]: value });
    } catch {
      toast.error("Update failed");
      load();
    }
  };

  const filtered = useMemo(
    () =>
      rows.filter(
        (r) =>
          r.name.toLowerCase().includes(q.toLowerCase()) ||
          r.casNumber.toLowerCase().includes(q.toLowerCase()) ||
          categoryName(r.category).toLowerCase().includes(q.toLowerCase())
      ),
    [rows, q]
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
        <div>
          <p className="text-lg font-extrabold text-slate-900">KRION <span className="text-teal">Admin</span></p>
          <p className="text-[11px] uppercase tracking-widest text-slate-400">Product Management</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-slate-500 sm:block">{user.email}</span>
          <a href="/" target="_blank" className="text-sm font-medium text-slate-500 hover:text-teal">View site</a>
          <button onClick={() => signOut(auth)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Products</h1>
            <p className="mt-1 text-sm text-slate-500">{rows.length} total</p>
          </div>
          <button onClick={() => setEditing({ ...blank, order: rows.length + 1 })} className="btn-primary">
            <Plus className="h-4 w-4" /> Add Product
          </button>
        </div>

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, CAS or category…"
          className="mt-5 w-full max-w-sm rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-teal focus:outline-none"
        />

        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-slate-400"><Loader2 className="h-6 w-6 animate-spin" /></div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <Package className="h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm text-slate-500">No products yet. Click “Add Product” to create one.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                    <th className="px-4 py-3 font-medium">Product</th>
                    <th className="px-4 py-3 font-medium">Category</th>
                    <th className="px-4 py-3 font-medium">CAS</th>
                    <th className="px-4 py-3 font-medium">Featured</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                      <td className="px-4 py-3 font-medium text-slate-900">{p.name}</td>
                      <td className="px-4 py-3 text-slate-600">{categoryName(p.category)}</td>
                      <td className="px-4 py-3 text-slate-600">{p.casNumber || "—"}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => toggle(p, "featured")} aria-label="Toggle featured">
                          <Star className={`h-5 w-5 ${p.featured ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} />
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggle(p, "active")}
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${p.active ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}
                        >
                          {p.active ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                          {p.active ? "Active" : "Hidden"}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button onClick={() => setEditing({ ...p })} className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-teal" aria-label="Edit"><Pencil className="h-4 w-4" /></button>
                          <button onClick={() => remove(p)} className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {editing && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setEditing(null)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">{editing.id ? "Edit Product" : "New Product"}</h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close"><X className="h-5 w-5 text-slate-400" /></button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Product Name *</label>
                <input required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className={input} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Category *</label>
                <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className={input}>
                  {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">CAS Number</label>
                  <input value={editing.casNumber} onChange={(e) => setEditing({ ...editing, casNumber: e.target.value })} className={input} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">Grade</label>
                  <input value={editing.grade} onChange={(e) => setEditing({ ...editing, grade: e.target.value })} className={input} />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Application</label>
                <input value={editing.application} onChange={(e) => setEditing({ ...editing, application: e.target.value })} className={input} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Packaging</label>
                <input value={editing.packaging} onChange={(e) => setEditing({ ...editing, packaging: e.target.value })} className={input} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">Display Order</label>
                  <input type="number" value={editing.order} onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })} className={input} />
                </div>
                <div className="flex items-end gap-4 pb-2">
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} className="h-4 w-4 accent-teal" /> Active</label>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} className="h-4 w-4 accent-teal" /> Featured</label>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                {saving ? "Saving…" : "Save Product"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
