# Faizan Real Estate & Construction (FRC)

Full-stack web platform for **Faizan Real Estate & Construction**, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Supabase (PostgreSQL)**, and **Python (FastAPI)** featuring an architectural Navy & Brushed Champagne Gold glassmorphic UI aligned with `frc-logo.jpeg`.

- **GitHub Repository**: https://github.com/khawajanaqeeb/FRC
- **Developer & AI Agent Reference**: See [AGENTS.md](./AGENTS.md) for the complete architecture, database schema, REST API contract, design tokens, and development conventions.

## Structure
- `supabase/` — PostgreSQL schema with Row Level Security ([schema.sql](./supabase/schema.sql)) and initial catalog seed ([seed.sql](./supabase/seed.sql))
- `frontend/` — Next.js 16 + TypeScript + Tailwind CSS v4 app (Vercel-ready, includes `/api/*` Route Handlers backed by Supabase)
  - `/` — Hero, quick asset finder, metrics, featured properties, 4 divisions, live cost estimator, active landmarks, testimonials
  - `/properties` — Filterable & sortable property catalog
  - `/properties/[slug]` — Property gallery, specifications, milestone payment plan, installment planner, and viewing booking form
  - `/construction` — Turnkey construction divisions, 6-stage quality workflow, material standards, and live BOQ estimator
  - `/projects` — Portfolio of completed and ongoing developments with progress tracking
  - `/about` — Heritage, official FRC crest, leadership, timeline, and accreditations
  - `/contact` — Consultation & site-visit booking persisted to Supabase/SQLite, office locations, and FAQ accordion
  - `/privacy` & `/terms` — Legal pages
- `backend/` — Optional Python FastAPI REST API (`app/main.py`) supporting Supabase (`backend/.env`) or local SQLite (`frc.db`), plus `scripts/seed_supabase.py`.

## Supabase + Vercel Deployment Guide

1. **Create Tables & Seed Supabase**:
   - Open your Supabase project -> **SQL Editor**.
   - Run [supabase/schema.sql](./supabase/schema.sql) to create `properties`, `projects`, `inquiries`, `newsletter`, indexes, and RLS policies.
   - Run [supabase/seed.sql](./supabase/seed.sql) to populate the initial 8 properties and 6 construction projects.
   *(Alternatively, configure `backend/.env` and run `backend\.venv\Scripts\python.exe backend\scripts\seed_supabase.py`.)*

2. **Deploy Frontend to Vercel**:
   - Import `khawajanaqeeb/FRC` in Vercel and set **Root Directory** to `frontend`.
   - Add the environment variables from `frontend/.env.example` (found in Supabase **Project Settings -> Data API / API Keys**):
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY` *(server-only secret; never expose with `NEXT_PUBLIC_`)*
   - Deploy, then verify `https://<your-app>.vercel.app/api/health` returns `"backend": "supabase"`.

## Running Locally

### Option 1: Next.js + Supabase (Recommended)
Copy `frontend/.env.example` to `frontend/.env.local`, fill in your Supabase keys, and run:
```powershell
cd frontend
npm run dev
```

### Option 2: Full Local Stack with Python FastAPI
Set `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000` in `frontend/.env.local` and run:
```powershell
.\start-dev.ps1
```
