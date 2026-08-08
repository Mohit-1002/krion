"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { slugify } from "@/lib/utils";
import { SingleImageUploader, GalleryUploader } from "./ImageUploader";

export type ProductFormValues = {
  id?: string;
  categoryId: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  gallery: string[];
  casNumber: string;
  chemicalFormula: string;
  grade: string;
  application: string;
  industries: string;
  packaging: string;
  moq: string;
  availability: string;
  origin: string;
  specification: string;
  brochureUrl: string;
  featured: boolean;
  isActive: boolean;
  displayOrder: number;
  metaTitle: string;
  metaDescription: string;
};

const empty: ProductFormValues = {
  categoryId: "",
  name: "",
  slug: "",
  shortDescription: "",
  description: "",
  imageUrl: "",
  gallery: [],
  casNumber: "",
  chemicalFormula: "",
  grade: "",
  application: "",
  industries: "",
  packaging: "",
  moq: "",
  availability: "",
  origin: "",
  specification: "",
  brochureUrl: "",
  featured: false,
  isActive: true,
  displayOrder: 0,
  metaTitle: "",
  metaDescription: "",
};

type Cat = { id: string; name: string };

const input =
  "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal-light/30";
const label = "mb-1.5 block text-xs font-semibold text-slate-700";

function Field({ id, label: l, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={label}>{l}</label>
      {children}
    </div>
  );
}

export function ProductForm({ categories, initial }: { categories: Cat[]; initial?: Partial<ProductFormValues> }) {
  const router = useRouter();
  const isEdit = Boolean(initial?.id);
  const [v, setV] = useState<ProductFormValues>({ ...empty, ...initial });
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(isEdit);

  const set = <K extends keyof ProductFormValues>(k: K, val: ProductFormValues[K]) =>
    setV((prev) => ({ ...prev, [k]: val }));

  const onName = (name: string) => {
    set("name", name);
    if (!slugTouched) set("slug", slugify(name));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!v.categoryId) return toast.error("Please choose a category");
    setSaving(true);
    try {
      const res = await fetch(isEdit ? `/api/admin/products/${initial!.id}` : "/api/admin/products", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Could not save product");
        return;
      }
      toast.success(isEdit ? "Product updated" : "Product created");
      router.push("/admin/products");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">Basic Information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Product Name *">
                <input id="name" required value={v.name} onChange={(e) => onName(e.target.value)} className={input} />
              </Field>
              <Field id="slug" label="Slug *">
                <input id="slug" required value={v.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} className={input} />
              </Field>
              <Field id="categoryId" label="Category *">
                <select id="categoryId" required value={v.categoryId} onChange={(e) => set("categoryId", e.target.value)} className={input}>
                  <option value="">Select category…</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </Field>
              <Field id="casNumber" label="CAS Number">
                <input id="casNumber" value={v.casNumber} onChange={(e) => set("casNumber", e.target.value)} className={input} />
              </Field>
              <div className="sm:col-span-2">
                <Field id="shortDescription" label="Short Description">
                  <input id="shortDescription" value={v.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} className={input} />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field id="description" label="Full Description">
                  <textarea id="description" rows={5} value={v.description} onChange={(e) => set("description", e.target.value)} className={input} />
                </Field>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">Specifications</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="chemicalFormula" label="Chemical Formula"><input id="chemicalFormula" value={v.chemicalFormula} onChange={(e) => set("chemicalFormula", e.target.value)} className={input} /></Field>
              <Field id="grade" label="Grade"><input id="grade" value={v.grade} onChange={(e) => set("grade", e.target.value)} className={input} /></Field>
              <Field id="application" label="Application"><input id="application" value={v.application} onChange={(e) => set("application", e.target.value)} className={input} /></Field>
              <Field id="industries" label="Industries"><input id="industries" value={v.industries} onChange={(e) => set("industries", e.target.value)} className={input} /></Field>
              <Field id="packaging" label="Packaging"><input id="packaging" value={v.packaging} onChange={(e) => set("packaging", e.target.value)} className={input} /></Field>
              <Field id="moq" label="MOQ"><input id="moq" value={v.moq} onChange={(e) => set("moq", e.target.value)} className={input} /></Field>
              <Field id="availability" label="Availability"><input id="availability" value={v.availability} onChange={(e) => set("availability", e.target.value)} className={input} /></Field>
              <Field id="origin" label="Origin"><input id="origin" value={v.origin} onChange={(e) => set("origin", e.target.value)} className={input} /></Field>
              <div className="sm:col-span-2">
                <Field id="specification" label="Specification (detailed)"><textarea id="specification" rows={3} value={v.specification} onChange={(e) => set("specification", e.target.value)} className={input} /></Field>
              </div>
              <div className="sm:col-span-2">
                <Field id="brochureUrl" label="Brochure / Document URL"><input id="brochureUrl" value={v.brochureUrl} onChange={(e) => set("brochureUrl", e.target.value)} className={input} placeholder="https://…" /></Field>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">SEO</h2>
            <div className="space-y-4">
              <Field id="metaTitle" label="Meta Title"><input id="metaTitle" value={v.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} className={input} /></Field>
              <Field id="metaDescription" label="Meta Description"><textarea id="metaDescription" rows={2} value={v.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} className={input} /></Field>
            </div>
          </section>
        </div>

        {/* Side column */}
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">Status</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">Active (visible on site)</span>
                <input type="checkbox" checked={v.isActive} onChange={(e) => set("isActive", e.target.checked)} className="h-4 w-4 accent-teal" />
              </label>
              <label className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">Featured</span>
                <input type="checkbox" checked={v.featured} onChange={(e) => set("featured", e.target.checked)} className="h-4 w-4 accent-teal" />
              </label>
              <Field id="displayOrder" label="Display Order">
                <input id="displayOrder" type="number" value={v.displayOrder} onChange={(e) => set("displayOrder", Number(e.target.value))} className={input} />
              </Field>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">Main Image</h2>
            <SingleImageUploader value={v.imageUrl} onChange={(url) => set("imageUrl", url)} />
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">Gallery</h2>
            <GalleryUploader value={v.gallery} onChange={(urls) => set("gallery", urls)} />
          </section>
        </div>
      </div>

      <div className="sticky bottom-0 flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-100/80 py-4 backdrop-blur">
        <button type="button" onClick={() => router.push("/admin/products")} className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving…" : isEdit ? "Update Product" : "Publish Product"}
        </button>
      </div>
    </form>
  );
}
