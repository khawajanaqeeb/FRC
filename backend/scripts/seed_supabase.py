from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.seed import PROJECTS_SEED, PROPERTIES_SEED
from app.supabase_store import get_supabase_client


def main() -> None:
    client = get_supabase_client()
    if client is None:
        raise SystemExit(
            "Missing SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_KEY) in backend/.env"
        )

    client.table("properties").upsert(PROPERTIES_SEED, on_conflict="slug").execute()
    print(f"Upserted {len(PROPERTIES_SEED)} properties to Supabase.")

    client.table("projects").upsert(PROJECTS_SEED, on_conflict="slug").execute()
    print(f"Upserted {len(PROJECTS_SEED)} projects to Supabase.")


if __name__ == "__main__":
    main()
