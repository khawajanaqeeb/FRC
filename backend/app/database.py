from __future__ import annotations

import json
import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent.parent / "frc.db"


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_connection() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS properties (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT UNIQUE NOT NULL,
                title TEXT NOT NULL,
                category TEXT NOT NULL,
                status TEXT NOT NULL,
                price_pkr INTEGER NOT NULL,
                price_display TEXT NOT NULL,
                area_size REAL NOT NULL,
                area_unit TEXT NOT NULL,
                covered_sqft INTEGER NOT NULL,
                bedrooms INTEGER NOT NULL,
                bathrooms INTEGER NOT NULL,
                parking INTEGER NOT NULL,
                city TEXT NOT NULL,
                location TEXT NOT NULL,
                summary TEXT NOT NULL,
                description TEXT NOT NULL,
                features_json TEXT NOT NULL,
                amenities_json TEXT NOT NULL,
                payment_plan_json TEXT NOT NULL,
                image_url TEXT NOT NULL,
                gallery_json TEXT NOT NULL,
                featured INTEGER NOT NULL DEFAULT 0,
                year_built TEXT NOT NULL,
                approval_status TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS projects (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT UNIQUE NOT NULL,
                title TEXT NOT NULL,
                division TEXT NOT NULL,
                status TEXT NOT NULL,
                progress_percent INTEGER NOT NULL,
                client_type TEXT NOT NULL,
                location TEXT NOT NULL,
                built_up_area TEXT NOT NULL,
                completion_quarter TEXT NOT NULL,
                budget_tier TEXT NOT NULL,
                summary TEXT NOT NULL,
                highlights_json TEXT NOT NULL,
                image_url TEXT NOT NULL,
                brochure_url TEXT,
                pamphlets_json TEXT NOT NULL DEFAULT '[]',
                videos_json TEXT NOT NULL DEFAULT '[]'
            )
            """
        )
        # Safe migration for existing local frc.db
        existing_cols = {
            row["name"]
            for row in conn.execute("PRAGMA table_info(projects)").fetchall()
        }
        if "brochure_url" not in existing_cols:
            conn.execute("ALTER TABLE projects ADD COLUMN brochure_url TEXT")
        if "pamphlets_json" not in existing_cols:
            conn.execute("ALTER TABLE projects ADD COLUMN pamphlets_json TEXT NOT NULL DEFAULT '[]'")
        if "videos_json" not in existing_cols:
            conn.execute("ALTER TABLE projects ADD COLUMN videos_json TEXT NOT NULL DEFAULT '[]'")
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS inquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                service_type TEXT NOT NULL,
                property_slug TEXT,
                preferred_date TEXT,
                budget_range TEXT,
                message TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'Received',
                created_at TEXT NOT NULL DEFAULT (datetime('now'))
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS newsletter (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                created_at TEXT NOT NULL DEFAULT (datetime('now'))
            )
            """
        )
        conn.commit()


def seed_db() -> None:
    from .seed import PROPERTIES_SEED, PROJECTS_SEED

    with get_connection() as conn:
        prop_count = conn.execute("SELECT COUNT(*) FROM properties").fetchone()[0]
        if prop_count == 0:
            for item in PROPERTIES_SEED:
                conn.execute(
                    """
                    INSERT INTO properties (
                        slug, title, category, status, price_pkr, price_display,
                        area_size, area_unit, covered_sqft, bedrooms, bathrooms,
                        parking, city, location, summary, description,
                        features_json, amenities_json, payment_plan_json,
                        image_url, gallery_json, featured, year_built, approval_status
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        item["slug"],
                        item["title"],
                        item["category"],
                        item["status"],
                        item["price_pkr"],
                        item["price_display"],
                        item["area_size"],
                        item["area_unit"],
                        item["covered_sqft"],
                        item["bedrooms"],
                        item["bathrooms"],
                        item["parking"],
                        item["city"],
                        item["location"],
                        item["summary"],
                        item["description"],
                        json.dumps(item["features"]),
                        json.dumps(item["amenities"]),
                        json.dumps(item["payment_plan"]),
                        item["image_url"],
                        json.dumps(item["gallery"]),
                        1 if item["featured"] else 0,
                        item["year_built"],
                        item["approval_status"],
                    ),
                )

        proj_count = conn.execute("SELECT COUNT(*) FROM projects").fetchone()[0]
        if proj_count == 0:
            for proj in PROJECTS_SEED:
                conn.execute(
                    """
                    INSERT INTO projects (
                        slug, title, division, status, progress_percent,
                        client_type, location, built_up_area, completion_quarter,
                        budget_tier, summary, highlights_json, image_url,
                        brochure_url, pamphlets_json, videos_json
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        proj["slug"],
                        proj["title"],
                        proj["division"],
                        proj["status"],
                        proj["progress_percent"],
                        proj["client_type"],
                        proj["location"],
                        proj["built_up_area"],
                        proj["completion_quarter"],
                        proj["budget_tier"],
                        proj["summary"],
                        json.dumps(proj["highlights"]),
                        proj["image_url"],
                        proj.get("brochure_url"),
                        json.dumps(proj.get("pamphlets", [])),
                        json.dumps(proj.get("videos", [])),
                    ),
                )
        conn.commit()
