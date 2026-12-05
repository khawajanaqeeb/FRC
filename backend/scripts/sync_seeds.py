from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(ROOT / "backend"))

from app.seed import PROJECTS_SEED, PROPERTIES_SEED


def sql_literal(val: object) -> str:
    if val is None:
        return "NULL"
    if isinstance(val, bool):
        return "TRUE" if val else "FALSE"
    if isinstance(val, (int, float)):
        return str(val)
    if isinstance(val, (list, dict)):
        escaped = json.dumps(val, ensure_ascii=False).replace("'", "''")
        return f"'{escaped}'::jsonb"
    escaped = str(val).replace("'", "''")
    return f"'{escaped}'"


def main() -> None:
    lines = [
        "-- ============================================================================",
        "-- Faizan Real Estate & Construction (FRC) — Exact 12 Projects Seed for Supabase",
        "-- Clears previous sample records and inserts the 12 active projects & listings.",
        "-- ============================================================================",
        "",
        "DELETE FROM public.properties;",
        "DELETE FROM public.projects;",
        "",
        "INSERT INTO public.properties (",
        "    slug, title, category, status, price_pkr, price_display,",
        "    area_size, area_unit, covered_sqft, bedrooms, bathrooms,",
        "    parking, city, location, summary, description,",
        "    features, amenities, payment_plan, image_url, gallery,",
        "    featured, year_built, approval_status",
        ") VALUES",
    ]
    prop_rows = []
    for p in PROPERTIES_SEED:
        cols = [
            p["slug"], p["title"], p["category"], p["status"], p["price_pkr"], p["price_display"],
            p["area_size"], p["area_unit"], p["covered_sqft"], p["bedrooms"], p["bathrooms"],
            p["parking"], p["city"], p["location"], p["summary"], p["description"],
            p["features"], p["amenities"], p["payment_plan"], p["image_url"], p["gallery"],
            p["featured"], p["year_built"], p["approval_status"],
        ]
        prop_rows.append("(" + ", ".join(sql_literal(c) for c in cols) + ")")
    lines.append(",\n".join(prop_rows) + ";")
    lines.append("")
    lines.append("INSERT INTO public.projects (")
    lines.append("    slug, title, division, status, progress_percent,")
    lines.append("    client_type, location, built_up_area, completion_quarter,")
    lines.append("    budget_tier, summary, highlights, image_url, brochure_url, pamphlets, videos")
    lines.append(") VALUES")
    proj_rows = []
    for j in PROJECTS_SEED:
        cols = [
            j["slug"], j["title"], j["division"], j["status"], j["progress_percent"],
            j["client_type"], j["location"], j["built_up_area"], j["completion_quarter"],
            j["budget_tier"], j["summary"], j["highlights"], j["image_url"],
            j.get("brochure_url"), j.get("pamphlets", []), j.get("videos", []),
        ]
        proj_rows.append("(" + ", ".join(sql_literal(c) for c in cols) + ")")
    lines.append(",\n".join(proj_rows) + ";")

    (ROOT / "supabase" / "seed.sql").write_text("\n".join(lines) + "\n", encoding="utf-8")

    props_ts = [{"id": idx, **p} for idx, p in enumerate(PROPERTIES_SEED, start=1)]
    projs_ts = [{"id": idx, **j} for idx, j in enumerate(PROJECTS_SEED, start=1)]

    fallback_path = ROOT / "frontend" / "src" / "data" / "fallback.ts"
    old_ts = fallback_path.read_text(encoding="utf-8")
    helper_tail = old_ts[old_ts.index("function formatPkr("):]

    new_ts = (
        'import type { ConstructionProject, EstimateRequest, EstimateResponse, Property } from "@/types/frc";\n\n'
        + "export const FALLBACK_PROPERTIES: Property[] = "
        + json.dumps(props_ts, indent=2, ensure_ascii=False)
        + ";\n\n"
        + "export const FALLBACK_PROJECTS: ConstructionProject[] = "
        + json.dumps(projs_ts, indent=2, ensure_ascii=False)
        + ";\n\n"
        + helper_tail
    )
    fallback_path.write_text(new_ts, encoding="utf-8")
    print(f"Synced {len(PROJECTS_SEED)} projects and {len(PROPERTIES_SEED)} properties to seed.sql and fallback.ts.")


if __name__ == "__main__":
    main()
