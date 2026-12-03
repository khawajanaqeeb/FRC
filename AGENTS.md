# AGENTS.md — Faizan Real Estate & Construction (FRC)

Comprehensive project reference for AI coding agents and human developers working in `F:\client-projects\FRC-marketing`.

---

## 1. Project Identity & Purpose

- **Company Name**: Faizan Real Estate & Construction (`FRC`)
- **Domain**: Verified real estate brokerage (residential villas, apartments, commercial plazas, prime plots) and PEC-aligned turnkey construction, architectural BIM design, and project management across **Islamabad**, **Rawalpindi**, and **Lahore**.
- **Brand Logo**: Official crest located at `frc-logo.jpeg` (root) and served in the web app from `frontend/public/images/frc-logo.jpeg`.
- **Visual Theme**: Navy & Brushed Champagne Gold **Glassmorphism** derived directly from `frc-logo.jpeg`:
  - Midnight Canvas: `#051324`
  - Royal Navy: `#09223d`, `#0c2b4a`, `#15406b`
  - Champagne Metallic Gold: `#e8cf94`, `#c8a566`, `#b09260`, `#8b6c39`
  - Warm Ivory / Cream Text: `#f7f4eb`, `#f2eee2`, `#b9c3cf` (muted)

---

## 2. Tech Stack

### Frontend (`frontend/`)
- **Framework**: Next.js `16.4.6` (App Router, `src/` directory, Turbopack in dev/build, Vercel deployment ready)
- **UI & Language**: React `19.3.0`, TypeScript `^5` (`strict: true`, path alias `@/*` -> `./src/*`)
- **Styling**: Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) + custom CSS glassmorphism tokens in `src/app/globals.css`
- **Database SDK**: `@supabase/supabase-js` (`src/lib/supabase.ts` + `/api/*` Vercel Route Handlers)
- **Icons**: `lucide-react`
- **Fonts**: `Plus Jakarta Sans` (`--font-jakarta`) and `Cormorant Garamond` (`--font-cormorant`) via `next/font/google`
- **Linting**: ESLint `^9` with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`

> **Next.js 16 Note**: `frontend/AGENTS.md` contains an auto-generated Next.js 16 notice (`<!-- BEGIN:nextjs-agent-rules -->`). Do not delete `frontend/AGENTS.md`; `next dev` re-creates it automatically.

### Backend & Database (`backend/` & `supabase/`)
- **Primary Cloud Database**: Supabase PostgreSQL (`supabase/schema.sql`, `supabase/seed.sql`) with Row Level Security (RLS)
- **Python Runtime**: Python `3.14.3` inside virtual environment `backend\.venv\`
- **Web Framework**: FastAPI `0.165.0` + Starlette `1.10.0` + Uvicorn `0.55.0`
- **Validation**: Pydantic `2.14.4` + `email-validator` `2.4.0`
- **Datastore**: Dual-mode — Supabase (`supabase` Python SDK when `SUPABASE_URL` & key are set in `backend/.env`) or local SQLite3 (`backend/frc.db`)
- **Imaging Utility**: Pillow `13.0.0`

---

## 3. Repository Structure

```text
F:\client-projects\FRC-marketing\
├── AGENTS.md                       # Master developer & AI agent guide (this file)
├── README.md                       # Quick-start overview
├── start-dev.ps1                   # Starts FastAPI (port 8000) & Next.js dev (port 3000)
├── frc-logo.jpeg                   # Original company logo source asset
│
├── supabase/
│   ├── schema.sql                  # Postgres DDL, indexes & RLS policies for Supabase
│   └── seed.sql                    # Idempotent seed data (8 properties, 6 projects)
│
├── backend/
│   ├── .venv/                      # Python 3.14 virtual environment (do not install globally)
│   ├── .env.example                # Optional Supabase & CORS env vars for FastAPI
│   ├── frc.db                      # Auto-created & seeded SQLite database (local fallback)
│   ├── requirements.txt            # Pinned pip dependencies (includes supabase SDK)
│   ├── scripts/
│   │   └── seed_supabase.py        # Python CLI to upsert seed data into Supabase
│   └── app/
│       ├── __init__.py
│       ├── database.py             # SQLite connection, DDL (init_db), idempotent seed (seed_db)
│       ├── supabase_store.py       # Supabase Python client loader (.env aware)
│       ├── main.py                 # FastAPI app (Supabase or SQLite dual-mode), REST routes
│       ├── models.py               # Pydantic request/response schemas
│       └── seed.py                 # PROPERTIES_SEED (8 listings) & PROJECTS_SEED (6 projects)
│
└── frontend/
    ├── AGENTS.md                   # Next.js 16 auto-generated framework notice
    ├── .env.example                # Supabase & optional FastAPI env template
    ├── vercel.json                 # Vercel Next.js deployment configuration
    ├── eslint.config.mjs           # Next core-web-vitals + TypeScript ESLint config
    ├── next.config.ts              # Sets images: { unoptimized: true } + CSS turbopack rule
    ├── package.json                # Next 16, React 19, Tailwind 4, @supabase/supabase-js, lucide-react
    ├── tsconfig.json               # Strict TS config with @/* -> ./src/*
    ├── public/images/
    │   ├── frc-logo.jpeg           # Served official logo
    │   ├── hero-villa.png          # Twilight luxury villa render
    │   ├── property-penthouse.png  # Luxury penthouse interior
    │   ├── property-commercial.png # Modern corporate glass tower
    │   ├── property-courtyard.png  # Designer courtyard residence
    │   ├── property-farmhouse.png  # Grand limestone farmhouse estate
    │   └── construction-site.png   # Active modern commercial construction site
    └── src/
        ├── types/frc.ts            # Shared TypeScript interfaces matching DB schemas
        ├── data/fallback.ts        # Offline mirror of seed data + computeLocalEstimate()
        ├── lib/
        │   ├── supabase.ts         # Supabase anon & server clients + row mappers
        │   └── api.ts              # Unified data client (FastAPI / Supabase / Vercel /api/* / fallback)
        ├── components/
        │   ├── BrandLogo.tsx       # Official FRC crest + typography badge
        │   ├── Navbar.tsx          # Fixed frosted glass header + mobile menu drawer
        │   ├── Footer.tsx          # Glass footer, headquarters info, newsletter form
        │   ├── SectionHeading.tsx  # Eyebrow pill + Cormorant display title + gold highlight
        │   ├── PropertyCard.tsx    # Glass property card with status badge & specs grid
        │   ├── PropertiesExplorer.tsx # Client search, city/status/category filter & sort UI
        │   ├── PaymentCalculator.tsx  # Interactive down-payment & monthly installment planner
        │   ├── ConstructionEstimator.tsx # Interactive BOQ estimator calling POST /api/estimate
        │   ├── ProjectsGallery.tsx # Filterable portfolio with engineering progress bars
        │   ├── InquiryForm.tsx     # Consultation/site-visit form posting to POST /api/inquiries
        │   └── FaqAccordion.tsx    # Expandable FAQ list on /contact
        └── app/
            ├── globals.css         # Theme variables, radial canvas, glassmorphism utilities
            ├── layout.tsx          # Root HTML shell, Google Fonts, SEO metadata, Navbar/Footer
            ├── not-found.tsx       # Branded 404 glass panel
            ├── page.tsx            # / — Home page (dynamic)
            ├── api/                # Vercel Next.js Route Handlers backed by Supabase
            │   ├── health/route.ts
            │   ├── properties/route.ts
            │   ├── properties/[slug]/route.ts
            │   ├── projects/route.ts
            │   ├── estimate/route.ts
            │   ├── inquiries/route.ts
            │   └── newsletter/route.ts
            ├── properties/
            │   ├── page.tsx        # /properties — Filterable listings (dynamic)
            │   └── [slug]/page.tsx # /properties/[slug] — Property dossier (dynamic)
            ├── construction/page.tsx # /construction — Turnkey services, workflow, estimator
            ├── projects/page.tsx   # /projects — Portfolio gallery (dynamic)
            ├── about/page.tsx      # /about — Company story, logo crest, timeline, leadership
            ├── contact/page.tsx    # /contact — Inquiry form, 3 regional offices, FAQs
            ├── privacy/page.tsx    # /privacy — Privacy policy
            └── terms/page.tsx      # /terms — Terms of service
```

---

## 4. Architecture & Data Flow

1. **Deployment Modes (`frontend/src/lib/api.ts`)**:
   - **Vercel + Supabase (Default Production Mode)**: When `NEXT_PUBLIC_API_URL` is unset, Next.js Server Components query Supabase directly via `getSupabaseAnonClient()`, and Browser Client Components call relative `/api/*` Next.js Route Handlers (`src/app/api/*`) backed by Supabase (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and optional `SUPABASE_SERVICE_ROLE_KEY`).
   - **External Python FastAPI Mode**: Set `NEXT_PUBLIC_API_URL` (e.g. `http://127.0.0.1:8000`) to route all API calls to the FastAPI server (`backend/app/main.py`). FastAPI itself reads from Supabase when `SUPABASE_URL` + key exist in `backend/.env`, or local SQLite `backend/frc.db` otherwise.
2. **Dynamic Rendering**: Server components that query live data (`/`, `/properties`, `/properties/[slug]`, `/projects`) export `export const dynamic = "force-dynamic"` with `cache: "no-store"` so database updates appear immediately.
3. **Graceful Offline Fallback**:
   - If neither Supabase nor FastAPI is configured/reachable, `src/lib/api.ts` and `/api/*` route handlers fall back to `FALLBACK_PROPERTIES`, `FALLBACK_PROJECTS`, and `computeLocalEstimate()` in `frontend/src/data/fallback.ts`.
   - **Important**: Whenever updating seeded properties, projects, or construction estimation rates/formulas, update `supabase/seed.sql`, `backend/app/seed.py` (or `backend/app/main.py`), and `frontend/src/data/fallback.ts` so all environments stay consistent.

---

## 5. Backend API & Database Reference

### SQLite Database (`backend/frc.db`)
Initialized on FastAPI startup via `lifespan` (`init_db()` + `seed_db()` in `backend/app/database.py`).

| Table | Purpose | Key Columns |
| :--- | :--- | :--- |
| `properties` | Real estate inventory (8 seeded) | `id`, `slug` (unique), `title`, `category`, `status`, `price_pkr`, `price_display`, `area_size`, `area_unit`, `covered_sqft`, `bedrooms`, `bathrooms`, `parking`, `city`, `location`, `summary`, `description`, `features_json`, `amenities_json`, `payment_plan_json`, `image_url`, `gallery_json`, `featured`, `year_built`, `approval_status` |
| `projects` | Construction portfolio (6 seeded) | `id`, `slug` (unique), `title`, `division`, `status`, `progress_percent`, `client_type`, `location`, `built_up_area`, `completion_quarter`, `budget_tier`, `summary`, `highlights_json`, `image_url` |
| `inquiries` | Client consultations & site visits | `id`, `full_name`, `email`, `phone`, `service_type`, `property_slug`, `preferred_date`, `budget_range`, `message`, `status` (default `'Received'`), `created_at` |
| `newsletter` | Investor brief email signups | `id`, `email` (unique), `created_at` |

### REST Endpoints (`backend/app/main.py`)
- `GET /api/health` -> `{"status": "ok", "company": "Faizan Real Estate & Construction"}`
- `GET /api/properties` -> Optional query params: `category`, `status`, `city`, `featured` (`bool`), `min_price`, `max_price`, `search`
- `GET /api/properties/{slug}` -> Single `PropertyOut` or `404`
- `GET /api/projects` -> Optional query params: `status`, `division`
- `POST /api/estimate` -> Body `EstimateRequest` (`area_sqft`, `package_tier`, `floors`, `city`, `include_basement`) -> Returns `EstimateResponse` with itemized PKR breakdown and timeline in months
- `POST /api/inquiries` -> Body `InquiryCreate` -> Persists to `inquiries`, returns `201` `InquiryOut`
- `GET /api/inquiries` -> Lists latest 50 `InquiryOut` records (descending)
- `POST /api/newsletter` -> Body `NewsletterCreate` (`email`) -> Returns `201` `{"status": "subscribed", "email": ...}`

---

## 6. Design System & CSS Utilities (`frontend/src/app/globals.css`)

- **Glass Surface Classes**:
  - `.glass-panel` — Heavy frosted navy container (`blur(22px)`, subtle gold border, inner top highlight)
  - `.glass-card` — Interactive card with hover lift (`-4px`) and gold border glow
  - `.glass-nav` — Fixed top navigation glass bar
  - `.glass-subtle` — Lightweight frosted chip/pill/stat box
  - `.glass-input` — Dark navy frosted form field with champagne-gold focus ring
- **Brand Accents**:
  - `.gold-text` — Brushed metallic gold gradient text clip
  - `.btn-gold` — Primary CTA button (`#ebd298` -> `#c8a566` -> `#a68142` with dark navy `#06182c` ink)
  - `.btn-glass` — Secondary translucent ivory-bordered button
  - `.architectural-grid` — Subtle `56px` gold blueprint grid overlay used in the Home hero

---

## 7. Running, Building & Testing

### Start Full Stack (Windows PowerShell)
```powershell
.\start-dev.ps1
```

### Start Services Separately
```powershell
# Terminal 1 — Python FastAPI (http://127.0.0.1:8000)
cd backend
.\.venv\Scripts\uvicorn.exe app.main:app --reload --port 8000

# Terminal 2 — Next.js Dev (http://localhost:3000)
cd frontend
npm run dev
```

### Lint & Production Build
```powershell
cd frontend
npm run lint
npm run build
```

### Python Dependency Management Rule
- **Always** install Python packages inside `backend\.venv\`:
  ```powershell
  backend\.venv\Scripts\pip.exe install <package>
  backend\.venv\Scripts\pip.exe freeze > backend\requirements.txt
  ```
- **Never** run global `pip install`.
- Note: `backend/frc.db` is created automatically on startup; if you edit `backend/app/seed.py` and want to re-seed from scratch, delete `backend/frc.db` (or clear `properties` / `projects` tables) before restarting FastAPI.
