from __future__ import annotations

import json
import os
import sqlite3
from contextlib import asynccontextmanager
from typing import Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from .database import get_connection, init_db, seed_db
from .models import (
    CostLineItem,
    EstimateRequest,
    EstimateResponse,
    InquiryCreate,
    InquiryOut,
    NewsletterCreate,
    ProjectOut,
    PropertyOut,
)
from .supabase_store import get_supabase_client


@asynccontextmanager
async def lifespan(_: FastAPI):
    if get_supabase_client() is None:
        init_db()
        seed_db()
    yield


app = FastAPI(
    title="Faizan Real Estate & Construction API",
    description="Backend API for property listings, construction portfolio, cost estimation, and client consultations.",
    version="1.1.0",
    lifespan=lifespan,
)

_default_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
]
_extra_origins = [
    o.strip() for o in os.getenv("CORS_ORIGINS", "").split(",") if o.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(dict.fromkeys(_default_origins + _extra_origins)),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _format_pkr(amount: int) -> str:
    if amount >= 10_000_000:
        return f"PKR {amount / 10_000_000:.2f} Cr"
    if amount >= 100_000:
        return f"PKR {amount / 100_000:.2f} Lac"
    return f"PKR {amount:,}"


def _row_to_property(row: sqlite3.Row) -> PropertyOut:
    return PropertyOut(
        id=row["id"],
        slug=row["slug"],
        title=row["title"],
        category=row["category"],
        status=row["status"],
        price_pkr=row["price_pkr"],
        price_display=row["price_display"],
        area_size=row["area_size"],
        area_unit=row["area_unit"],
        covered_sqft=row["covered_sqft"],
        bedrooms=row["bedrooms"],
        bathrooms=row["bathrooms"],
        parking=row["parking"],
        city=row["city"],
        location=row["location"],
        summary=row["summary"],
        description=row["description"],
        features=json.loads(row["features_json"]),
        amenities=json.loads(row["amenities_json"]),
        payment_plan=json.loads(row["payment_plan_json"]),
        image_url=row["image_url"],
        gallery=json.loads(row["gallery_json"]),
        featured=bool(row["featured"]),
        year_built=row["year_built"],
        approval_status=row["approval_status"],
    )


def _sb_to_property(row: dict) -> PropertyOut:
    return PropertyOut(
        id=row["id"],
        slug=row["slug"],
        title=row["title"],
        category=row["category"],
        status=row["status"],
        price_pkr=row["price_pkr"],
        price_display=row["price_display"],
        area_size=row["area_size"],
        area_unit=row["area_unit"],
        covered_sqft=row["covered_sqft"],
        bedrooms=row["bedrooms"],
        bathrooms=row["bathrooms"],
        parking=row["parking"],
        city=row["city"],
        location=row["location"],
        summary=row["summary"],
        description=row["description"],
        features=row.get("features") or [],
        amenities=row.get("amenities") or [],
        payment_plan=row.get("payment_plan") or [],
        image_url=row["image_url"],
        gallery=row.get("gallery") or [],
        featured=bool(row.get("featured")),
        year_built=row["year_built"],
        approval_status=row["approval_status"],
    )


def _row_to_project(row: sqlite3.Row) -> ProjectOut:
    return ProjectOut(
        id=row["id"],
        slug=row["slug"],
        title=row["title"],
        division=row["division"],
        status=row["status"],
        progress_percent=row["progress_percent"],
        client_type=row["client_type"],
        location=row["location"],
        built_up_area=row["built_up_area"],
        completion_quarter=row["completion_quarter"],
        budget_tier=row["budget_tier"],
        summary=row["summary"],
        highlights=json.loads(row["highlights_json"]),
        image_url=row["image_url"],
        brochure_url=row["brochure_url"],
        pamphlets=json.loads(row["pamphlets_json"] or "[]"),
        videos=json.loads(row["videos_json"] or "[]"),
    )


def _sb_to_project(row: dict) -> ProjectOut:
    return ProjectOut(
        id=row["id"],
        slug=row["slug"],
        title=row["title"],
        division=row["division"],
        status=row["status"],
        progress_percent=row["progress_percent"],
        client_type=row["client_type"],
        location=row["location"],
        built_up_area=row["built_up_area"],
        completion_quarter=row["completion_quarter"],
        budget_tier=row["budget_tier"],
        summary=row["summary"],
        highlights=row.get("highlights") or [],
        image_url=row["image_url"],
        brochure_url=row.get("brochure_url"),
        pamphlets=row.get("pamphlets") or [],
        videos=row.get("videos") or [],
    )


@app.get("/api/health")
def health_check() -> dict[str, str]:
    sb = get_supabase_client()
    return {
        "status": "ok",
        "company": "Faizan Real Estate & Construction",
        "datastore": "supabase" if sb is not None else "sqlite",
    }


@app.get("/api/properties", response_model=list[PropertyOut])
def list_properties(
    category: Optional[str] = Query(default=None),
    status: Optional[str] = Query(default=None),
    city: Optional[str] = Query(default=None),
    featured: Optional[bool] = Query(default=None),
    min_price: Optional[int] = Query(default=None),
    max_price: Optional[int] = Query(default=None),
    search: Optional[str] = Query(default=None),
) -> list[PropertyOut]:
    sb = get_supabase_client()
    if sb is not None:
        query = sb.table("properties").select("*").order("featured", desc=True).order("id")
        if category and category != "All":
            query = query.eq("category", category)
        if status and status != "All":
            query = query.eq("status", status)
        if city and city != "All":
            query = query.eq("city", city)
        if featured is not None:
            query = query.eq("featured", featured)
        if min_price is not None:
            query = query.gte("price_pkr", min_price)
        if max_price is not None:
            query = query.lte("price_pkr", max_price)
        if search and search.strip():
            term = search.strip().replace(",", " ")
            query = query.or_(
                f"title.ilike.%{term}%,location.ilike.%{term}%,summary.ilike.%{term}%,city.ilike.%{term}%"
            )
        rows = query.execute().data or []
        return [_sb_to_property(r) for r in rows]

    clauses: list[str] = []
    params: list[object] = []

    if category and category != "All":
        clauses.append("category = ?")
        params.append(category)
    if status and status != "All":
        clauses.append("status = ?")
        params.append(status)
    if city and city != "All":
        clauses.append("city = ?")
        params.append(city)
    if featured is not None:
        clauses.append("featured = ?")
        params.append(1 if featured else 0)
    if min_price is not None:
        clauses.append("price_pkr >= ?")
        params.append(min_price)
    if max_price is not None:
        clauses.append("price_pkr <= ?")
        params.append(max_price)
    if search:
        term = f"%{search.strip()}%"
        clauses.append("(title LIKE ? OR location LIKE ? OR summary LIKE ? OR city LIKE ?)")
        params.extend([term, term, term, term])

    sql = "SELECT * FROM properties"
    if clauses:
        sql += " WHERE " + " AND ".join(clauses)
    sql += " ORDER BY featured DESC, id ASC"

    with get_connection() as conn:
        rows = conn.execute(sql, params).fetchall()
    return [_row_to_property(r) for r in rows]


@app.get("/api/properties/{slug}", response_model=PropertyOut)
def get_property(slug: str) -> PropertyOut:
    sb = get_supabase_client()
    if sb is not None:
        rows = sb.table("properties").select("*").eq("slug", slug).limit(1).execute().data or []
        if not rows:
            raise HTTPException(status_code=404, detail="Property not found")
        return _sb_to_property(rows[0])

    with get_connection() as conn:
        row = conn.execute("SELECT * FROM properties WHERE slug = ?", (slug,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Property not found")
    return _row_to_property(row)


@app.get("/api/projects", response_model=list[ProjectOut])
def list_projects(
    status: Optional[str] = Query(default=None),
    division: Optional[str] = Query(default=None),
) -> list[ProjectOut]:
    sb = get_supabase_client()
    if sb is not None:
        query = sb.table("projects").select("*").order("id")
        if status and status != "All":
            query = query.eq("status", status)
        if division and division != "All":
            query = query.eq("division", division)
        rows = query.execute().data or []
        return [_sb_to_project(r) for r in rows]

    clauses: list[str] = []
    params: list[object] = []

    if status and status != "All":
        clauses.append("status = ?")
        params.append(status)
    if division and division != "All":
        clauses.append("division = ?")
        params.append(division)

    sql = "SELECT * FROM projects"
    if clauses:
        sql += " WHERE " + " AND ".join(clauses)
    sql += " ORDER BY id ASC"

    with get_connection() as conn:
        rows = conn.execute(sql, params).fetchall()
    return [_row_to_project(r) for r in rows]


@app.post("/api/estimate", response_model=EstimateResponse)
def estimate_construction(payload: EstimateRequest) -> EstimateResponse:
    tier_config = {
        "grey_structure": {
            "label": "A+ Grey Structure Package",
            "rate": 3250,
            "base_months": 7,
            "splits": [
                ("Excavation, Termite Proofing & Foundation", 22),
                ("RCC Frame, Rebar (Grade 60) & Brickwork", 48),
                ("Roof Slab, Waterproofing & Plastering", 18),
                ("Conduiting, Plumbing Rough-in & Supervision", 12),
            ],
        },
        "turnkey_standard": {
            "label": "Signature Turnkey Finish",
            "rate": 6400,
            "base_months": 12,
            "splits": [
                ("Complete Grey Structure & MEP Rough-in", 48),
                ("Porcelain Flooring, Doors & Joinery", 24),
                ("Electrical Fixtures, HVAC & Sanitary", 18),
                ("Architectural Design & Site Management", 10),
            ],
        },
        "turnkey_luxury": {
            "label": "Bespoke Luxury / Designer Turnkey",
            "rate": 8900,
            "base_months": 15,
            "splits": [
                ("Seismic Grade-60 Structure & Double Glazing", 40),
                ("Imported Marble, Walnut Woodwork & Kitchens", 30),
                ("Smart KNX Automation, Solar & VRF HVAC", 20),
                ("Bespoke Architecture, 3D BIM & QA Audits", 10),
            ],
        },
        "commercial_shell": {
            "label": "Commercial Plaza Core & Shell",
            "rate": 5600,
            "base_months": 16,
            "splits": [
                ("Deep Foundation, Columns & Post-Tension Slabs", 52),
                ("Curtain Wall Glazing & Exterior Cladding", 24),
                ("Elevator Shafts, Fire Safety & MEP Backbone", 16),
                ("Structural Engineering & Authority Approvals", 8),
            ],
        },
    }

    city_factor = {
        "Karachi — NTR1 / Scheme 33": 1.00,
        "Karachi — DHA / Clifton": 1.08,
        "Karachi — Bahria / M-9": 1.02,
    }[payload.city]

    floor_months = {
        "1": 0,
        "2": 2,
        "3": 4,
        "basement_plus_2": 5,
    }[payload.floors]

    cfg = tier_config[payload.package_tier]
    effective_area = payload.area_sqft * (
        1.28 if payload.include_basement or payload.floors == "basement_plus_2" else 1.0
    )
    rate = round(cfg["rate"] * city_factor)
    total_pkr = round(effective_area * rate)

    breakdown = []
    for label, pct in cfg["splits"]:
        item_amount = round(total_pkr * (pct / 100.0))
        breakdown.append(
            CostLineItem(
                label=label,
                percentage=pct,
                amount_pkr=item_amount,
                amount_display=_format_pkr(item_amount),
            )
        )

    estimated_months = cfg["base_months"] + floor_months
    if payload.area_sqft > 6000:
        estimated_months += 2

    notes = [
        f"Calculated for {payload.city} material & labor index ({city_factor:.2f}x).",
        "Includes Grade-60 deformed steel, Lucky / Power OPC cement, and daily site engineer supervision.",
        "Final BOQ (Bill of Quantities) is locked after soil testing and SBCA-compliant working drawings.",
    ]

    return EstimateResponse(
        area_sqft=payload.area_sqft,
        effective_covered_sqft=round(effective_area, 1),
        package_tier=payload.package_tier,
        package_label=cfg["label"],
        rate_per_sqft_pkr=rate,
        total_pkr=total_pkr,
        total_display=_format_pkr(total_pkr),
        estimated_months=estimated_months,
        breakdown=breakdown,
        notes=notes,
    )


@app.post("/api/inquiries", response_model=InquiryOut, status_code=201)
def create_inquiry(payload: InquiryCreate) -> InquiryOut:
    record = {
        "full_name": payload.full_name.strip(),
        "email": str(payload.email).strip(),
        "phone": payload.phone.strip(),
        "service_type": payload.service_type,
        "property_slug": payload.property_slug,
        "preferred_date": payload.preferred_date,
        "budget_range": payload.budget_range,
        "message": payload.message.strip(),
    }

    sb = get_supabase_client()
    if sb is not None:
        inserted = sb.table("inquiries").insert(record).execute().data
        row = inserted[0]
        return InquiryOut(**row)

    with get_connection() as conn:
        cursor = conn.execute(
            """
            INSERT INTO inquiries (
                full_name, email, phone, service_type, property_slug,
                preferred_date, budget_range, message
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                record["full_name"],
                record["email"],
                record["phone"],
                record["service_type"],
                record["property_slug"],
                record["preferred_date"],
                record["budget_range"],
                record["message"],
            ),
        )
        inquiry_id = cursor.lastrowid
        conn.commit()
        row = conn.execute("SELECT * FROM inquiries WHERE id = ?", (inquiry_id,)).fetchone()

    return InquiryOut(
        id=row["id"],
        full_name=row["full_name"],
        email=row["email"],
        phone=row["phone"],
        service_type=row["service_type"],
        property_slug=row["property_slug"],
        preferred_date=row["preferred_date"],
        budget_range=row["budget_range"],
        message=row["message"],
        status=row["status"],
        created_at=row["created_at"],
    )


@app.get("/api/inquiries", response_model=list[InquiryOut])
def list_inquiries() -> list[InquiryOut]:
    sb = get_supabase_client()
    if sb is not None:
        rows = sb.table("inquiries").select("*").order("id", desc=True).limit(50).execute().data or []
        return [InquiryOut(**r) for r in rows]

    with get_connection() as conn:
        rows = conn.execute("SELECT * FROM inquiries ORDER BY id DESC LIMIT 50").fetchall()
    return [
        InquiryOut(
            id=row["id"],
            full_name=row["full_name"],
            email=row["email"],
            phone=row["phone"],
            service_type=row["service_type"],
            property_slug=row["property_slug"],
            preferred_date=row["preferred_date"],
            budget_range=row["budget_range"],
            message=row["message"],
            status=row["status"],
            created_at=row["created_at"],
        )
        for row in rows
    ]


@app.post("/api/newsletter", status_code=201)
def subscribe_newsletter(payload: NewsletterCreate) -> dict[str, str]:
    clean_email = str(payload.email).strip().lower()
    sb = get_supabase_client()
    if sb is not None:
        sb.table("newsletter").upsert({"email": clean_email}, on_conflict="email", ignore_duplicates=True).execute()
        return {"status": "subscribed", "email": clean_email}

    with get_connection() as conn:
        conn.execute(
            "INSERT OR IGNORE INTO newsletter (email) VALUES (?)",
            (clean_email,),
        )
        conn.commit()
    return {"status": "subscribed", "email": clean_email}
