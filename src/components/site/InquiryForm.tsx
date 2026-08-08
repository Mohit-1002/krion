"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";

type Props = {
  presetProduct?: string;
  presetCas?: string;
  compact?: boolean;
};

const initial = {
  name: "",
  companyName: "",
  email: "",
  phone: "",
  productName: "",
  casNumber: "",
  quantity: "",
  specification: "",
  application: "",
  destinationCountry: "",
  message: "",
  website: "", // honeypot
};

export function InquiryForm({ presetProduct = "", presetCas = "", compact = false }: Props) {
  const [form, setForm] = useState({ ...initial, productName: presetProduct, casNumber: presetCas });
  const [loading, setLoading] = useState(false);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Something went wrong. Please try again or email us directly.");
        return;
      }
      toast.success("Thank you. Your requirement has been submitted successfully. Our team will get back to you shortly.");
      setForm({ ...initial, productName: presetProduct, casNumber: presetCas });
    } catch {
      toast.error("Something went wrong. Please try again or email us directly.");
    } finally {
      setLoading(false);
    }
  };

  const field =
    "w-full rounded-lg border border-[#ccd9de] bg-white px-4 py-3 text-sm text-navy-deep placeholder:text-[#8ba3af] focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal-light/40";

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-navy-deep">Full Name *</label>
          <input id="name" required value={form.name} onChange={update("name")} placeholder="Your full name" className={field} />
        </div>
        <div>
          <label htmlFor="companyName" className="mb-1.5 block text-xs font-semibold text-navy-deep">Company Name</label>
          <input id="companyName" value={form.companyName} onChange={update("companyName")} placeholder="Company" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-navy-deep">Email Address *</label>
          <input id="email" type="email" required value={form.email} onChange={update("email")} placeholder="you@company.com" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-navy-deep">Phone Number</label>
          <input id="phone" value={form.phone} onChange={update("phone")} placeholder="+91 ..." className={field} />
        </div>
        <div>
          <label htmlFor="productName" className="mb-1.5 block text-xs font-semibold text-navy-deep">Product Name</label>
          <input id="productName" value={form.productName} onChange={update("productName")} placeholder="Product / material" className={field} />
        </div>
        <div>
          <label htmlFor="casNumber" className="mb-1.5 block text-xs font-semibold text-navy-deep">CAS Number</label>
          <input id="casNumber" value={form.casNumber} onChange={update("casNumber")} placeholder="e.g. 103-90-2" className={field} />
        </div>
        <div>
          <label htmlFor="quantity" className="mb-1.5 block text-xs font-semibold text-navy-deep">Required Quantity</label>
          <input id="quantity" value={form.quantity} onChange={update("quantity")} placeholder="e.g. 500 kg" className={field} />
        </div>
        <div>
          <label htmlFor="destinationCountry" className="mb-1.5 block text-xs font-semibold text-navy-deep">Destination Country</label>
          <input id="destinationCountry" value={form.destinationCountry} onChange={update("destinationCountry")} placeholder="Country" className={field} />
        </div>
        {!compact && (
          <div className="sm:col-span-2">
            <label htmlFor="application" className="mb-1.5 block text-xs font-semibold text-navy-deep">Application</label>
            <input id="application" value={form.application} onChange={update("application")} placeholder="Intended use / application" className={field} />
          </div>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-navy-deep">
          Specification & Message
        </label>
        <textarea
          id="message"
          value={form.message}
          onChange={update("message")}
          rows={4}
          placeholder="Specification, grade, documentation needs and any other details"
          className={field}
        />
      </div>

      {/* Honeypot (hidden from users) */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={form.website}
        onChange={update("website")}
        className="hidden"
        aria-hidden
      />

      <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {loading ? "Submitting..." : "Submit Your Requirement"}
      </button>
    </form>
  );
}
