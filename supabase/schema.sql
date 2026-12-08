-- ============================================================================
-- Faizan Real Estate & Construction (FRC) — Supabase PostgreSQL Schema & RLS
-- Run this in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Properties Table
CREATE TABLE IF NOT EXISTS public.properties (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    status TEXT NOT NULL,
    price_pkr BIGINT NOT NULL,
    price_display TEXT NOT NULL,
    area_size DOUBLE PRECISION NOT NULL,
    area_unit TEXT NOT NULL,
    covered_sqft INTEGER NOT NULL,
    bedrooms INTEGER NOT NULL DEFAULT 0,
    bathrooms INTEGER NOT NULL DEFAULT 0,
    parking INTEGER NOT NULL DEFAULT 0,
    city TEXT NOT NULL,
    location TEXT NOT NULL,
    summary TEXT NOT NULL,
    description TEXT NOT NULL,
    features JSONB NOT NULL DEFAULT '[]'::jsonb,
    amenities JSONB NOT NULL DEFAULT '[]'::jsonb,
    payment_plan JSONB NOT NULL DEFAULT '[]'::jsonb,
    image_url TEXT NOT NULL,
    gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    year_built TEXT NOT NULL,
    approval_status TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Construction Projects Portfolio Table
CREATE TABLE IF NOT EXISTS public.projects (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    division TEXT NOT NULL,
    status TEXT NOT NULL,
    progress_percent INTEGER NOT NULL CHECK (progress_percent >= 0 AND progress_percent <= 100),
    client_type TEXT NOT NULL,
    location TEXT NOT NULL,
    built_up_area TEXT NOT NULL,
    completion_quarter TEXT NOT NULL,
    budget_tier TEXT NOT NULL,
    summary TEXT NOT NULL,
    highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
    image_url TEXT NOT NULL,
    brochure_url TEXT,
    pamphlets JSONB NOT NULL DEFAULT '[]'::jsonb,
    videos JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Safe upgrade for existing databases
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS brochure_url TEXT;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS pamphlets JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS videos JSONB NOT NULL DEFAULT '[]'::jsonb;

-- 3. Client Consultations & Site Visit Inquiries
CREATE TABLE IF NOT EXISTS public.inquiries (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    service_type TEXT NOT NULL,
    property_slug TEXT,
    preferred_date TEXT,
    budget_range TEXT,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Received',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Investor Briefing Newsletter Subscribers
CREATE TABLE IF NOT EXISTS public.newsletter (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Internal Real Estate Inventory Register (Admin Dashboard Only)
CREATE TABLE IF NOT EXISTS public.inventory (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    project TEXT NOT NULL,
    purpose TEXT NOT NULL DEFAULT 'Sale' CHECK (purpose IN ('Sale', 'Rent')),
    property_type TEXT NOT NULL CHECK (property_type IN ('Flat', 'Shop', 'Plot', 'Villa', 'Farm House')),
    floor TEXT NOT NULL DEFAULT '',
    accommodation TEXT NOT NULL DEFAULT '',
    size TEXT NOT NULL DEFAULT '',
    bottom_price TEXT NOT NULL DEFAULT '',
    sale_price TEXT NOT NULL DEFAULT '',
    rent_amount TEXT NOT NULL DEFAULT '',
    transfer_type TEXT NOT NULL CHECK (transfer_type IN ('With Transfer', 'Without Transfer')),
    development_amount TEXT NOT NULL DEFAULT '',
    contact_person TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.inventory ADD COLUMN IF NOT EXISTS purpose TEXT NOT NULL DEFAULT 'Sale';
ALTER TABLE public.inventory ADD COLUMN IF NOT EXISTS rent_amount TEXT NOT NULL DEFAULT '';

-- Helpful Indexes
CREATE INDEX IF NOT EXISTS idx_properties_city ON public.properties (city);
CREATE INDEX IF NOT EXISTS idx_properties_category ON public.properties (category);
CREATE INDEX IF NOT EXISTS idx_properties_featured ON public.properties (featured DESC, id ASC);
CREATE INDEX IF NOT EXISTS idx_projects_status ON public.projects (status);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON public.inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inventory_project ON public.inventory (project);
CREATE INDEX IF NOT EXISTS idx_inventory_type ON public.inventory (property_type);

-- ============================================================================
-- Row Level Security (RLS) Policies
-- ============================================================================
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;

-- Ensure API roles have table & sequence privileges
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT ON public.properties, public.projects TO anon, authenticated;
GRANT INSERT ON public.inquiries, public.newsletter TO anon, authenticated;
GRANT ALL ON public.properties, public.projects, public.inquiries, public.newsletter, public.inventory TO service_role;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

-- Public catalog read access for properties & projects
DROP POLICY IF EXISTS "Public can read properties" ON public.properties;
CREATE POLICY "Public can read properties"
    ON public.properties FOR SELECT
    TO anon, authenticated
    USING (true);

DROP POLICY IF EXISTS "Public can read projects" ON public.projects;
CREATE POLICY "Public can read projects"
    ON public.projects FOR SELECT
    TO anon, authenticated
    USING (true);

-- Public write-only submission for inquiries & newsletter (reads require service_role)
DROP POLICY IF EXISTS "Public can submit inquiries" ON public.inquiries;
CREATE POLICY "Public can submit inquiries"
    ON public.inquiries FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

DROP POLICY IF EXISTS "Public can subscribe newsletter" ON public.newsletter;
CREATE POLICY "Public can subscribe newsletter"
    ON public.newsletter FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);
