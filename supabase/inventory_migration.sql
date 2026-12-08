-- ============================================================================
-- FRC Real Estate Inventory Register — Standalone Supabase Migration
-- Paste and run this once in Supabase Dashboard -> SQL Editor
-- ============================================================================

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

-- Safe upgrade if public.inventory already exists
ALTER TABLE public.inventory ADD COLUMN IF NOT EXISTS purpose TEXT NOT NULL DEFAULT 'Sale';
ALTER TABLE public.inventory ADD COLUMN IF NOT EXISTS rent_amount TEXT NOT NULL DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_inventory_project ON public.inventory (project);
CREATE INDEX IF NOT EXISTS idx_inventory_purpose ON public.inventory (purpose);
CREATE INDEX IF NOT EXISTS idx_inventory_type ON public.inventory (property_type);

-- Keep inventory private (only accessible via Admin API using service_role)
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO service_role;
GRANT ALL ON public.inventory TO service_role;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;
