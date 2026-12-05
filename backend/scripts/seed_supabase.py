from __future__ import annotations

import os
import sys
from pathlib import Path

from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(ROOT / "backend"))

# Load backend/.env first, then fallback to frontend/.env.local
load_dotenv(ROOT / "backend" / ".env")
load_dotenv(ROOT / "frontend" / ".env.local")

from app.seed import PROJECTS_SEED, PROPERTIES_SEED


def main() -> None:
    from urllib.parse import urlparse

    raw_url = (os.getenv("SUPABASE_URL") or os.getenv("NEXT_PUBLIC_SUPABASE_URL") or "").strip()
    parsed = urlparse(raw_url)
    url = f"{parsed.scheme}://{parsed.netloc}" if parsed.scheme and parsed.netloc else raw_url
    key = (
        os.getenv("SUPABASE_SERVICE_ROLE_KEY")
        or os.getenv("SUPABASE_KEY")
        or os.getenv("NEXT_PUBLIC_SUPABASE_ANON_KEY")
        or ""
    ).strip()

    if not url or not key:
        raise SystemExit(
            "Missing Supabase credentials in backend/.env or frontend/.env.local"
        )

    from supabase import create_client

    client = create_client(url, key)

    # Clear old rows (id > 0 matches all bigint identity rows)
    client.table("properties").delete().gt("id", 0).execute()
    client.table("projects").delete().gt("id", 0).execute()

    client.table("properties").insert(PROPERTIES_SEED).execute()
    print(f"Replaced Supabase properties with {len(PROPERTIES_SEED)} records.")

    try:
        client.table("projects").insert(PROJECTS_SEED).execute()
        print(f"Replaced Supabase projects with {len(PROJECTS_SEED)} records (with videos column).")
    except Exception as exc:
        msg = str(exc).lower()
        if "videos" in msg or "brochure_url" in msg or "pamphlets" in msg:
            stripped = []
            for p in PROJECTS_SEED:
                row = dict(p)
                if "videos" in msg:
                    row.pop("videos", None)
                if "brochure_url" in msg:
                    row.pop("brochure_url", None)
                if "pamphlets" in msg:
                    row.pop("pamphlets", None)
                stripped.append(row)
            client.table("projects").insert(stripped).execute()
            print(
                f"Replaced Supabase projects with {len(stripped)} records "
                "(Note: run ALTER TABLE in Supabase SQL Editor to add missing media columns)."
            )
        else:
            raise


if __name__ == "__main__":
    main()
