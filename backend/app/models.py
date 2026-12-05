from __future__ import annotations

from typing import Literal, Optional
from pydantic import BaseModel, EmailStr, Field


class PaymentMilestone(BaseModel):
    stage: str
    percentage: int
    amount_display: str


class PropertyOut(BaseModel):
    id: int
    slug: str
    title: str
    category: str
    status: str
    price_pkr: int
    price_display: str
    area_size: float
    area_unit: str
    covered_sqft: int
    bedrooms: int
    bathrooms: int
    parking: int
    city: str
    location: str
    summary: str
    description: str
    features: list[str]
    amenities: list[str]
    payment_plan: list[PaymentMilestone]
    image_url: str
    gallery: list[str]
    featured: bool
    year_built: str
    approval_status: str


class ProjectOut(BaseModel):
    id: int
    slug: str
    title: str
    division: str
    status: str
    progress_percent: int
    client_type: str
    location: str
    built_up_area: str
    completion_quarter: str
    budget_tier: str
    summary: str
    highlights: list[str]
    image_url: str
    brochure_url: Optional[str] = None
    pamphlets: list[str] = Field(default_factory=list)
    videos: list[str] = Field(default_factory=list)


class InquiryCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(..., min_length=7, max_length=32)
    service_type: Literal[
        "Jannat Tower 1 & 2 Booking",
        "Property Sale / Purchase",
        "Property Rent / Lease",
        "Custom Home Construction",
        "Commercial Development",
        "Site Visit Request",
        "Investment Advisory",
    ]
    property_slug: Optional[str] = Field(default=None, max_length=120)
    preferred_date: Optional[str] = Field(default=None, max_length=40)
    budget_range: Optional[str] = Field(default=None, max_length=80)
    message: str = Field(..., min_length=10, max_length=2000)


class InquiryOut(BaseModel):
    id: int
    full_name: str
    email: str
    phone: str
    service_type: str
    property_slug: Optional[str]
    preferred_date: Optional[str]
    budget_range: Optional[str]
    message: str
    status: str
    created_at: str


class EstimateRequest(BaseModel):
    area_sqft: float = Field(..., gt=200, le=200000)
    package_tier: Literal[
        "grey_structure",
        "turnkey_standard",
        "turnkey_luxury",
        "commercial_shell",
    ]
    floors: Literal["1", "2", "3", "basement_plus_2"] = "2"
    city: Literal[
        "Karachi — NTR1 / Scheme 33",
        "Karachi — DHA / Clifton",
        "Karachi — Bahria / M-9",
    ] = "Karachi — NTR1 / Scheme 33"
    include_basement: bool = False


class CostLineItem(BaseModel):
    label: str
    percentage: int
    amount_pkr: int
    amount_display: str


class EstimateResponse(BaseModel):
    area_sqft: float
    effective_covered_sqft: float
    package_tier: str
    package_label: str
    rate_per_sqft_pkr: int
    total_pkr: int
    total_display: str
    estimated_months: int
    breakdown: list[CostLineItem]
    notes: list[str]


class NewsletterCreate(BaseModel):
    email: EmailStr
