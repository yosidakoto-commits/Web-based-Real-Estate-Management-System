# 不動産売買管理システム

A production-ready Real Estate **Sales** Management System (売買物件管理) built with:

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** (custom design system)
- **Prisma ORM** with **Supabase** (PostgreSQL)
- **Lucide React** icons

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

Get your connection strings from:
**Supabase Dashboard → Settings → Database → Connection string**

- `DATABASE_URL` → use the **Transaction** pooler URL (port 6543)
- `DIRECT_URL` → use the **Session** pooler or direct URL (port 5432)

### 3. Push schema & seed

```bash
npm run db:generate   # Generate Prisma client
npm run db:push       # Push schema to Supabase
npm run db:seed       # Seed 3 sample properties
```

### 4. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to dashboard.

---

## 📋 Pages

| Route | Description |
|---|---|
| `/dashboard` | Admin property list with filters, quick actions |
| `/dashboard/properties/new` | New property registration form |
| `/dashboard/properties/[id]/edit` | Edit existing property |
| `/properties` | Public buyer-facing search & browse |
| `/properties/[id]` | Public property detail page |

## 🗄️ API Routes

| Method | Route | Description |
|---|---|---|
| GET | `/api/properties` | List with filters (`status`, `type`, `keyword`, `publicOnly`) |
| POST | `/api/properties` | Create new property |
| PUT | `/api/properties/[id]` | Update property |
| DELETE | `/api/properties/[id]` | Delete property |

## 🏗️ Deploy to Vercel

```bash
vercel deploy
```

Add the same environment variables (`DATABASE_URL`, `DIRECT_URL`) in your Vercel project settings.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/properties/       # REST API routes
│   ├── dashboard/            # Admin pages
│   │   ├── page.tsx          # Property list
│   │   └── properties/
│   │       ├── new/          # Create form
│   │       └── [id]/edit/    # Edit form
│   └── properties/           # Public buyer pages
│       ├── page.tsx          # Search list
│       └── [id]/page.tsx     # Detail view
├── components/
│   └── PropertyForm.tsx      # Shared create/edit form
└── lib/
    ├── prisma.ts             # Prisma client singleton
    └── constants.ts          # Types, labels, helpers
prisma/
├── schema.prisma             # Database schema
└── seed.ts                   # Sample data (3 properties)
```
