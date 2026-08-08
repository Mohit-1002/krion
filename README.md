# Krion International — B2B Chemical & Ingredient Website (Firebase)

A premium B2B website for **Krion International** (Ahmedabad, Gujarat, India) — _Guided by Trust_ — with a lightweight **Firebase** backend for managing products.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Firebase (Firestore + Auth)** and **Nodemailer** (contact emails).

- Products are a simple **table/list** (Excel-style) grouped by category — no product images.
- Backend = **add / edit / delete products only**, via a single admin page at `/admin`.
- Categories and all site copy are fixed in code (edit `src/lib/categories.ts` and `src/lib/content.ts`).
- The contact form **emails** you the requirement (no database needed for inquiries).

> **Content integrity:** No certifications, facilities, client/country counts or statistics are invented. The Manufacturing page states Krion works with manufacturing partners and does **not** own facilities.

---

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Database | Firebase Firestore (single `products` collection) |
| Auth | Firebase Authentication (email/password) |
| Product reads | Firestore REST API (server-side, SEO-friendly) |
| Product writes | Firebase Web SDK (admin, client-side) |
| Email | Nodemailer (SMTP) |

---

## 1. Prerequisites

- **Node.js 18.18+** (Node 20 LTS recommended)
- A free **Firebase** project ([console.firebase.google.com](https://console.firebase.google.com))

---

## 2. Firebase setup (one time, ~5 minutes)

1. **Create a project** in the Firebase console.
2. **Add a Web app** (Project settings → *Your apps* → Web). Copy the config values — you'll paste them into `.env.local`.
3. **Enable Firestore**: Build → Firestore Database → *Create database* (Production mode is fine).
4. **Enable Email/Password auth**: Build → Authentication → *Get started* → Sign-in method → enable **Email/Password**.
5. **Create your admin user**: Authentication → Users → *Add user* → enter your email + a password. This is your admin login.
6. **Set Firestore security rules** (Firestore → Rules) so the public can read products but only signed-in admins can write:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /products/{id} {
         allow read: if true;               // public catalog
         allow write: if request.auth != null;  // only signed-in admin
       }
     }
   }
   ```

That's the entire backend. There is nothing else to configure.

---

## 3. Install & configure

```bash
npm install
cp .env.example .env.local     # then fill in the Firebase + email values
```

Fill `.env.local` with your Firebase web config (`NEXT_PUBLIC_FIREBASE_*`) and, for the contact form, your SMTP details. All Firebase `NEXT_PUBLIC_*` values are safe to expose (that's how Firebase web apps work). SMTP credentials stay server-side.

---

## 4. Run

```bash
npm run dev        # http://localhost:3000
```

- Public site: `http://localhost:3000`
- Admin: `http://localhost:3000/admin` → sign in with the Firebase user you created

---

## 5. Managing products (the whole backend)

Go to `/admin`, sign in, then:

- **Add Product** → enter Product Name, choose a Category, optionally CAS Number / Grade / Application / Packaging, set Active/Featured and a display order → **Save**. It appears instantly under that category at `/products/<category>`.
- **Edit** → pencil icon → change any field → Save.
- **Delete** → trash icon.
- **Show/Hide** → click the status pill (hidden products don't show on the site).
- **Featured** → star icon.

Products render as a clean **table** on each category page (Product Name · CAS · Grade · Application · Enquire). No images — exactly the Excel/list style you wanted.

**Bulk import from Excel (optional):** in the Firebase console → Firestore, you can import documents into the `products` collection, or use a small script with the Firebase Admin SDK. Each product document uses these fields: `name` (string), `category` (category **slug**, e.g. `pharmaceutical-excipients`), `casNumber`, `grade`, `application`, `packaging` (strings), `featured`, `active` (booleans), `order` (number).

Category slugs are listed in `src/lib/categories.ts`.

---

## 6. Contact form email

The `/contact` form posts to `POST /api/inquiries`, which emails the requirement to `CONTACT_EMAIL` and sends the customer an acknowledgement. Configure SMTP in `.env.local`:

```
EMAIL_SERVER_HOST=smtp.example.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=...
EMAIL_SERVER_PASSWORD=...
EMAIL_FROM="Krion International <no-reply@krioninternational.com>"
CONTACT_EMAIL=info@krioninternational.com
```

Any SMTP provider works (Gmail App Password, Zoho, Amazon SES, Resend SMTP…). If email isn't configured, the form shows a friendly "email us directly" message.

---

## 7. Editing categories & site copy

- **Categories** (the fixed 8): `src/lib/categories.ts` — name, slug, short description, intro paragraph.
- **Homepage / hero / about / stats / footer / contact details**: `src/lib/content.ts`.
- **WhatsApp number**: `src/components/site/WhatsAppButton.tsx` (and `CONTACT.whatsapp` in `content.ts`).
- **Hero/section images**: `src/lib/images.ts`.

---

## 8. Deploy on Vercel

1. Push to a Git repo and import into [Vercel](https://vercel.com).
2. Add all `.env.local` variables in **Project → Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to your production URL).
3. Deploy. No database migrations, no seed — Firestore is already live.

---

## 9. Production build

```bash
npm run build
npm start
```

---

## 10. Project structure

```
src/
  lib/
    firebase.ts       # Firebase web SDK init (admin only)
    products.ts       # server-side Firestore REST reads (public pages)
    categories.ts     # fixed category list
    content.ts        # static site copy
    mail.ts           # nodemailer (contact email)
  components/
    site/             # header, footer, hero, category cards, world map, WhatsApp button
    home/             # hero, trust strip, why-krion, stats
    admin/FirebaseAdmin.tsx   # the entire admin (login + product CRUD)
  app/
    (site)/           # public pages
    admin/            # /admin single-page product manager
    api/inquiries/    # contact email endpoint
    sitemap.ts, robots.ts, not-found.tsx, error.tsx
```

> The `prisma/` folder, `prisma.config.ts`, the old `src/app/admin/(panel)/…` pages, and several `src/app/api/admin/…` routes are **leftover no-op stubs** from the previous Prisma version. They don't affect anything and can be deleted at your convenience.

---

© 2026 Krion International. All Rights Reserved.
