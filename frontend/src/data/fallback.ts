import type { ConstructionProject, EstimateRequest, EstimateResponse, Property } from "@/types/frc";

export const FALLBACK_PROPERTIES: Property[] = [
  {
    "id": 1,
    "slug": "mega-mall-residency-3",
    "title": "Mega Mall & Residency 3 — Apartments",
    "category": "Apartment",
    "status": "Booking Open",
    "price_pkr": 3000000,
    "price_display": "From Rs. 30.00 Lac",
    "area_size": 750,
    "area_unit": "Sq Ft",
    "covered_sqft": 750,
    "bedrooms": 2,
    "bathrooms": 2,
    "parking": 1,
    "city": "Karachi",
    "location": "Mega Mall & Residency 3, Karachi",
    "summary": "1 Bed Lounge Rs. 30,00,000 | 2 Bed Lounge Rs. 38,00,000 | 2 Bed DD Rs. 52,00,000 — modern residential apartments in Karachi.",
    "description": "Mega Mall & Residency 3 offers affordable luxury apartments in three well-planned layouts: 1 Bed Lounge at Rs. 30,00,000, 2 Bed Lounge at Rs. 38,00,000, and 2 Bed DD at Rs. 52,00,000 with easy installment options.",
    "features": [
      "1 Bed Lounge — Rs. 30,00,000",
      "2 Bed Lounge — Rs. 38,00,000",
      "2 Bed DD — Rs. 52,00,000",
      "High-speed lifts & standby power backup"
    ],
    "amenities": [
      "24/7 Security",
      "Elevators",
      "Standby Generator",
      "Covered Parking"
    ],
    "payment_plan": [
      {
        "stage": "1 Bed Lounge Total Price",
        "percentage": 100,
        "amount_display": "Rs. 30,00,000"
      },
      {
        "stage": "2 Bed Lounge Total Price",
        "percentage": 100,
        "amount_display": "Rs. 38,00,000"
      },
      {
        "stage": "2 Bed DD Total Price",
        "percentage": 100,
        "amount_display": "Rs. 52,00,000"
      }
    ],
    "image_url": "/images/property-penthouse.png",
    "gallery": [
      "/images/property-penthouse.png",
      "/images/property-commercial.png"
    ],
    "featured": true,
    "year_built": "Ongoing",
    "approval_status": "Booking Open — Karachi"
  },
  {
    "id": 2,
    "slug": "north-town-mall",
    "title": "North Town Mall — Commercial Shops",
    "category": "Commercial Shop",
    "status": "Booking Open",
    "price_pkr": 2500000,
    "price_display": "Call for Rates",
    "area_size": 100,
    "area_unit": "Sq Ft",
    "covered_sqft": 100,
    "bedrooms": 0,
    "bathrooms": 1,
    "parking": 4,
    "city": "Karachi",
    "location": "North Town Mall, Karachi",
    "summary": "Commercial shops on Lower Ground, Upper Ground, 1st Floor & 2nd Floor in 50, 60, 70, 80, and 100 Sq Ft sizes.",
    "description": "North Town Mall offers high-visibility retail shops across Lower Ground, Upper Ground, 1st Floor, and 2nd Floor with flexible sizes of 50, 60, 70, 80, and 100 Sq Ft ideal for retail brands and investors.",
    "features": [
      "Lower Ground & Upper Ground Floor shops",
      "1st Floor & 2nd Floor commercial spaces",
      "Sizes: 50, 60, 70, 80 & 100 Sq Ft",
      "Prime commercial footfall in North Town"
    ],
    "amenities": [
      "24/7 CCTV",
      "Backup Power",
      "Customer Parking",
      "Escalators & Lifts"
    ],
    "payment_plan": [
      {
        "stage": "Booking & Allocation",
        "percentage": 25,
        "amount_display": "25% Down Payment"
      },
      {
        "stage": "Monthly Installments",
        "percentage": 55,
        "amount_display": "Easy Plan"
      },
      {
        "stage": "On Possession",
        "percentage": 20,
        "amount_display": "20% Handover"
      }
    ],
    "image_url": "/images/property-commercial.png",
    "gallery": [
      "/images/property-commercial.png",
      "/images/construction-site.png"
    ],
    "featured": true,
    "year_built": "Ongoing",
    "approval_status": "Booking Open — Karachi"
  },
  {
    "id": 3,
    "slug": "titanium-block",
    "title": "Titanium Block — 80 & 120 Sq Yds Plots",
    "category": "Plot",
    "status": "Booking Open",
    "price_pkr": 4495000,
    "price_display": "From Rs. 44.95 Lac",
    "area_size": 80,
    "area_unit": "Sq Yds",
    "covered_sqft": 720,
    "bedrooms": 0,
    "bathrooms": 0,
    "parking": 0,
    "city": "Karachi",
    "location": "Titanium Block, Karachi",
    "summary": "80 Sq Yds Plot Rs. 44,95,000 | 120 Sq Yds Plot Rs. 57,95,000 — prime residential plots in Titanium Block, Karachi.",
    "description": "Invest in Titanium Block with transparent pricing: 80 Sq Yds residential plots at Rs. 44,95,000 and 120 Sq Yds residential plots at Rs. 57,95,000 in a planned Karachi community.",
    "features": [
      "80 Sq Yds Plot — Rs. 44,95,000",
      "120 Sq Yds Plot — Rs. 57,95,000",
      "Planned roads & gated residential layout"
    ],
    "amenities": [
      "Gated Block",
      "Clear Documentation",
      "Parks & Masjid",
      "24/7 Security"
    ],
    "payment_plan": [
      {
        "stage": "80 Sq Yds Plot Price",
        "percentage": 100,
        "amount_display": "Rs. 44,95,000"
      },
      {
        "stage": "120 Sq Yds Plot Price",
        "percentage": 100,
        "amount_display": "Rs. 57,95,000"
      }
    ],
    "image_url": "/images/property-courtyard.png",
    "gallery": [
      "/images/property-courtyard.png",
      "/images/hero-villa.png"
    ],
    "featured": true,
    "year_built": "Land Asset",
    "approval_status": "Verified Residential Plots"
  },
  {
    "id": 4,
    "slug": "mega-bazar",
    "title": "Mega Bazar — Shops & Apartments",
    "category": "Commercial Shop",
    "status": "Booking Open",
    "price_pkr": 2800000,
    "price_display": "Call for Rates",
    "area_size": 100,
    "area_unit": "Sq Ft",
    "covered_sqft": 100,
    "bedrooms": 2,
    "bathrooms": 2,
    "parking": 2,
    "city": "Karachi",
    "location": "Mega Bazar, Karachi",
    "summary": "50, 70, 80 & 100 Sq Ft shops on Ground, 1st, 2nd & 3rd floor, plus residential apartments from 3rd to 8th floor.",
    "description": "Mega Bazar combines four full floors of commercial retail shops (Ground, 1st, 2nd & 3rd floor in 50, 70, 80, and 100 Sq Ft sizes) with residential apartments spanning the 3rd to 8th floors.",
    "features": [
      "Ground, 1st, 2nd & 3rd Floor Shops",
      "Shop sizes: 50, 70, 80 & 100 Sq Ft",
      "3rd to 8th Floor Residential Apartments"
    ],
    "amenities": [
      "Commercial Arcade",
      "Residential Lifts",
      "24/7 Security",
      "Backup Power"
    ],
    "payment_plan": [
      {
        "stage": "Booking Deposit",
        "percentage": 20,
        "amount_display": "20% Booking"
      },
      {
        "stage": "Installment Plan",
        "percentage": 60,
        "amount_display": "Flexible Installments"
      },
      {
        "stage": "Possession",
        "percentage": 20,
        "amount_display": "20% On Handover"
      }
    ],
    "image_url": "/images/property-commercial.png",
    "gallery": [
      "/images/property-commercial.png",
      "/images/property-penthouse.png"
    ],
    "featured": true,
    "year_built": "Ongoing",
    "approval_status": "Booking Open — Karachi"
  },
  {
    "id": 5,
    "slug": "bilal-bachat-bazar-1-2-3",
    "title": "Bilal Bachat Bazar 1, 2 & 3 — Shops & Apartments",
    "category": "Commercial Shop",
    "status": "Booking Open",
    "price_pkr": 2200000,
    "price_display": "Call for Rates",
    "area_size": 80,
    "area_unit": "Sq Ft",
    "covered_sqft": 80,
    "bedrooms": 2,
    "bathrooms": 2,
    "parking": 2,
    "city": "Karachi",
    "location": "Bilal Bachat Bazar 1, 2 & 3, Karachi",
    "summary": "Commercial shops and residential apartments across Bilal Bachat Bazar 1, Bilal Bachat Bazar 2, and Bilal Bachat Bazar 3.",
    "description": "Choose from commercial retail shops and family apartments across Bilal Bachat Bazar 1, Bilal Bachat Bazar 2, and Bilal Bachat Bazar 3 — trusted high-footfall retail hubs in Karachi.",
    "features": [
      "Bilal Bachat Bazar 1 — Shops & Apartments",
      "Bilal Bachat Bazar 2 — Shops & Apartments",
      "Bilal Bachat Bazar 3 — Shops & Apartments"
    ],
    "amenities": [
      "High Footfall Market",
      "24/7 Security",
      "Backup Power",
      "Family Apartments"
    ],
    "payment_plan": [
      {
        "stage": "Booking & Confirmation",
        "percentage": 25,
        "amount_display": "25% Booking"
      },
      {
        "stage": "Easy Installments",
        "percentage": 55,
        "amount_display": "Monthly Plan"
      },
      {
        "stage": "On Handover",
        "percentage": 20,
        "amount_display": "20% Possession"
      }
    ],
    "image_url": "/images/construction-site.png",
    "gallery": [
      "/images/construction-site.png",
      "/images/property-commercial.png"
    ],
    "featured": false,
    "year_built": "Ongoing",
    "approval_status": "Booking Open — Karachi"
  },
  {
    "id": 6,
    "slug": "bab-e-aman-residency",
    "title": "Bab-e-Aman Residency — 80 & 120 Sq Yds Plots",
    "category": "Plot",
    "status": "Booking Open",
    "price_pkr": 3500000,
    "price_display": "Call for Rates",
    "area_size": 120,
    "area_unit": "Sq Yds",
    "covered_sqft": 1080,
    "bedrooms": 0,
    "bathrooms": 0,
    "parking": 0,
    "city": "Karachi",
    "location": "Bab-e-Aman Residency, Karachi",
    "summary": "80 Sq Yds and 120 Sq Yds residential plots in Bab-e-Aman Residency, Karachi.",
    "description": "Bab-e-Aman Residency offers peaceful 80 Sq Yds and 120 Sq Yds residential plots designed for comfortable family living and secure investment in Karachi.",
    "features": [
      "80 Sq Yds residential plots",
      "120 Sq Yds residential plots",
      "Planned streets & gated security"
    ],
    "amenities": [
      "Gated Community",
      "Parks & Masjid",
      "24/7 Security",
      "Clear File"
    ],
    "payment_plan": [
      {
        "stage": "Booking Deposit",
        "percentage": 20,
        "amount_display": "20% Booking"
      },
      {
        "stage": "Installment Schedule",
        "percentage": 60,
        "amount_display": "Easy Installments"
      },
      {
        "stage": "Possession",
        "percentage": 20,
        "amount_display": "20% Possession"
      }
    ],
    "image_url": "/images/property-courtyard.png",
    "gallery": [
      "/images/property-courtyard.png",
      "/images/hero-villa.png"
    ],
    "featured": false,
    "year_built": "Land Asset",
    "approval_status": "Booking Open — Karachi"
  },
  {
    "id": 7,
    "slug": "star-mall-and-residency",
    "title": "Star Mall & Residency — Apartments & Shops",
    "category": "Apartment",
    "status": "Booking Open",
    "price_pkr": 3600000,
    "price_display": "Call for Rates",
    "area_size": 750,
    "area_unit": "Sq Ft",
    "covered_sqft": 750,
    "bedrooms": 2,
    "bathrooms": 2,
    "parking": 1,
    "city": "Karachi",
    "location": "Star Mall & Residency, Karachi",
    "summary": "2 Bed Lounge (560 Sq Ft) & 2 Bed DD (750 Sq Ft) residential apartments plus commercial shops.",
    "description": "Star Mall & Residency delivers smartly planned 2 Bed Lounge (560 Sq Ft) and 2 Bed DD (750 Sq Ft) apartments above a vibrant commercial shopping floor in Karachi.",
    "features": [
      "2 Bed Lounge — 560 Sq Ft",
      "2 Bed DD — 750 Sq Ft",
      "Ground floor commercial shops"
    ],
    "amenities": [
      "Elevators",
      "24/7 Security",
      "Standby Power",
      "Commercial Mall Below"
    ],
    "payment_plan": [
      {
        "stage": "Booking",
        "percentage": 20,
        "amount_display": "20% Booking"
      },
      {
        "stage": "Monthly Installments",
        "percentage": 60,
        "amount_display": "Flexible Plan"
      },
      {
        "stage": "Handover",
        "percentage": 20,
        "amount_display": "20% Possession"
      }
    ],
    "image_url": "/images/hero-villa.png",
    "gallery": [
      "/images/hero-villa.png",
      "/images/property-penthouse.png"
    ],
    "featured": true,
    "year_built": "Ongoing",
    "approval_status": "Booking Open — Karachi"
  },
  {
    "id": 8,
    "slug": "dubai-mall",
    "title": "Dubai Mall — Shops & Luxury Apartments",
    "category": "Apartment",
    "status": "Booking Open",
    "price_pkr": 6500000,
    "price_display": "Call for Rates",
    "area_size": 1100,
    "area_unit": "Sq Ft",
    "covered_sqft": 1100,
    "bedrooms": 3,
    "bathrooms": 3,
    "parking": 1,
    "city": "Karachi",
    "location": "Dubai Mall, Karachi",
    "summary": "Commercial mall shops and luxury residential apartments with upscale architectural finishes in Karachi.",
    "description": "Dubai Mall brings modern retail shopping and luxury apartment living together under one roof, featuring premium finishes, lifts, and dedicated parking.",
    "features": [
      "Luxury residential apartments",
      "High-visibility commercial mall shops",
      "Modern reception, lifts & standby generators"
    ],
    "amenities": [
      "Luxury Lobby",
      "24/7 CCTV Security",
      "High-Speed Lifts",
      "Covered Parking"
    ],
    "payment_plan": [
      {
        "stage": "Booking Deposit",
        "percentage": 25,
        "amount_display": "25% Booking"
      },
      {
        "stage": "Construction Milestones",
        "percentage": 55,
        "amount_display": "Easy Installments"
      },
      {
        "stage": "Possession",
        "percentage": 20,
        "amount_display": "20% Handover"
      }
    ],
    "image_url": "/images/property-penthouse.png",
    "gallery": [
      "/images/property-penthouse.png",
      "/images/property-commercial.png"
    ],
    "featured": false,
    "year_built": "Ongoing",
    "approval_status": "Booking Open — Karachi"
  },
  {
    "id": 9,
    "slug": "chase-mall",
    "title": "Chase Mall — Shops & Rooftop Food Court",
    "category": "Commercial Shop",
    "status": "Booking Open",
    "price_pkr": 3200000,
    "price_display": "Call for Rates",
    "area_size": 120,
    "area_unit": "Sq Ft",
    "covered_sqft": 120,
    "bedrooms": 0,
    "bathrooms": 1,
    "parking": 6,
    "city": "Karachi",
    "location": "Chase Mall, Karachi",
    "summary": "Ground Floor, 1st Floor & 2nd Floor retail shops topped with a dedicated Food Court.",
    "description": "Chase Mall is a dedicated commercial and family entertainment hub featuring retail shops across Ground, 1st, and 2nd floors and a full Food Court at the top.",
    "features": [
      "Ground Floor, 1st Floor & 2nd Floor shops",
      "Top-floor Food Court",
      "Wide shopping corridors & family dining zone"
    ],
    "amenities": [
      "Top-Floor Food Court",
      "24/7 Security",
      "Backup Power",
      "Visitor Parking"
    ],
    "payment_plan": [
      {
        "stage": "Booking",
        "percentage": 25,
        "amount_display": "25% Booking"
      },
      {
        "stage": "Installments",
        "percentage": 55,
        "amount_display": "Monthly Plan"
      },
      {
        "stage": "Handover",
        "percentage": 20,
        "amount_display": "20% Possession"
      }
    ],
    "image_url": "/images/property-commercial.png",
    "gallery": [
      "/images/property-commercial.png",
      "/images/construction-site.png"
    ],
    "featured": false,
    "year_built": "Ongoing",
    "approval_status": "Booking Open — Karachi"
  },
  {
    "id": 10,
    "slug": "bolan-hills",
    "title": "Bolan Hills — 80 & 120 Sq Yds Plots",
    "category": "Plot",
    "status": "Booking Open",
    "price_pkr": 3200000,
    "price_display": "Call for Rates",
    "area_size": 120,
    "area_unit": "Sq Yds",
    "covered_sqft": 1080,
    "bedrooms": 0,
    "bathrooms": 0,
    "parking": 0,
    "city": "Karachi",
    "location": "Bolan Hills, Karachi",
    "summary": "80 Sq Yds and 120 Sq Yds residential plots in Bolan Hills, Karachi.",
    "description": "Bolan Hills offers 80 Sq Yds and 120 Sq Yds residential plots in a developing Karachi residential enclave with clear transfer procedures.",
    "features": [
      "80 Sq Yds residential plots",
      "120 Sq Yds residential plots",
      "Scenic surroundings & planned layout"
    ],
    "amenities": [
      "Gated Security",
      "Planned Roads",
      "Clear Documentation",
      "Investment Growth"
    ],
    "payment_plan": [
      {
        "stage": "Booking Deposit",
        "percentage": 20,
        "amount_display": "20% Booking"
      },
      {
        "stage": "Installments",
        "percentage": 60,
        "amount_display": "Easy Plan"
      },
      {
        "stage": "Possession",
        "percentage": 20,
        "amount_display": "20% Handover"
      }
    ],
    "image_url": "/images/property-farmhouse.png",
    "gallery": [
      "/images/property-farmhouse.png",
      "/images/property-courtyard.png"
    ],
    "featured": false,
    "year_built": "Land Asset",
    "approval_status": "Booking Open — Karachi"
  },
  {
    "id": 11,
    "slug": "city-center-ntr-phase-3",
    "title": "City Center (NTR Phase 3) — Shops & Apartments",
    "category": "Apartment",
    "status": "Booking Open",
    "price_pkr": 4200000,
    "price_display": "Call for Rates",
    "area_size": 1200,
    "area_unit": "Sq Ft",
    "covered_sqft": 1200,
    "bedrooms": 3,
    "bathrooms": 3,
    "parking": 1,
    "city": "Karachi",
    "location": "NTR Phase 3, Karachi",
    "summary": "Ground & 1st Floor shops (42, 60, 72 Sq Ft) + 2nd, 3rd & 4th Floor apartments (480, 745, 952 & 1,200 Sq Ft — 2, 3, 4 & 5 rooms).",
    "description": "City Center in NTR Phase 3 offers Ground & 1st Floor commercial shops (42, 60, and 72 Sq Ft) along with spacious 2nd, 3rd & 4th Floor apartments in 480, 745, 952, and 1,200 Sq Ft sizes (2, 3, 4 & 5 rooms).",
    "features": [
      "Ground & 1st Floor Shops: 42, 60 & 72 Sq Ft",
      "2nd, 3rd & 4th Floor Apartments: 480, 745, 952 & 1,200 Sq Ft",
      "2-Room, 3-Room, 4-Room & 5-Room layouts",
      "Prime location in NTR Phase 3, Karachi"
    ],
    "amenities": [
      "NTR Phase 3",
      "Commercial Shops Below",
      "24/7 Security",
      "Backup Power"
    ],
    "payment_plan": [
      {
        "stage": "Booking & Confirmation",
        "percentage": 20,
        "amount_display": "20% Booking"
      },
      {
        "stage": "Monthly Installments",
        "percentage": 60,
        "amount_display": "Flexible Plan"
      },
      {
        "stage": "On Possession",
        "percentage": 20,
        "amount_display": "20% Handover"
      }
    ],
    "image_url": "/images/construction-site.png",
    "gallery": [
      "/images/construction-site.png",
      "/images/property-penthouse.png"
    ],
    "featured": true,
    "year_built": "Ongoing",
    "approval_status": "Booking Open — NTR Phase 3"
  },
  {
    "id": 12,
    "slug": "mega-mall-and-residency",
    "title": "Mega Mall & Residency — Shops & Apartments",
    "category": "Apartment",
    "status": "Booking Open",
    "price_pkr": 3200000,
    "price_display": "Call for Rates",
    "area_size": 850,
    "area_unit": "Sq Ft",
    "covered_sqft": 850,
    "bedrooms": 2,
    "bathrooms": 2,
    "parking": 1,
    "city": "Karachi",
    "location": "Mega Mall & Residency, Karachi",
    "summary": "Commercial shops and 1 Bed, 2 Bed Lounge & 2 Bed DD residential apartments in Mega Mall & Residency, Karachi.",
    "description": "Mega Mall & Residency offers convenient shopping right below modern 1 Bed, 2 Bed Lounge, and 2 Bed DD apartments with full utilities and security in Karachi.",
    "features": [
      "Commercial Mall Shops",
      "1 Bed, 2 Bed Lounge & 2 Bed DD Apartments",
      "Standby power, lifts & 24/7 security"
    ],
    "amenities": [
      "Shopping Mall",
      "Elevators",
      "24/7 Security",
      "Standby Generator"
    ],
    "payment_plan": [
      {
        "stage": "Booking Deposit",
        "percentage": 20,
        "amount_display": "20% Booking"
      },
      {
        "stage": "Installments",
        "percentage": 60,
        "amount_display": "Easy Plan"
      },
      {
        "stage": "Handover",
        "percentage": 20,
        "amount_display": "20% Possession"
      }
    ],
    "image_url": "/images/hero-villa.png",
    "gallery": [
      "/images/hero-villa.png",
      "/images/property-commercial.png"
    ],
    "featured": false,
    "year_built": "Ongoing",
    "approval_status": "Booking Open — Karachi"
  }
];

export const FALLBACK_PROJECTS: ConstructionProject[] = [
  {
    "id": 1,
    "slug": "mega-mall-residency-3",
    "title": "Mega Mall & Residency 3",
    "division": "Apartments & Commercial Mall",
    "status": "Ongoing",
    "progress_percent": 65,
    "client_type": "FRC Featured Project",
    "location": "Karachi",
    "built_up_area": "1 Bed, 2 Bed Lounge & 2 Bed DD",
    "completion_quarter": "Booking Open",
    "budget_tier": "From Rs. 30 Lac",
    "summary": "Modern residential apartments & commercial mall offering 1 Bed Lounge (Rs. 30,00,000), 2 Bed Lounge (Rs. 38,00,000), and 2 Bed DD (Rs. 52,00,000) in Karachi.",
    "highlights": [
      "1 Bed Lounge Apartment — Rs. 30,00,000",
      "2 Bed Lounge Apartment — Rs. 38,00,000",
      "2 Bed Drawing/Dining (DD) Apartment — Rs. 52,00,000"
    ],
    "image_url": "/images/property-penthouse.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 2,
    "slug": "north-town-mall",
    "title": "North Town Mall",
    "division": "Commercial Shops & Mall",
    "status": "Ongoing",
    "progress_percent": 70,
    "client_type": "FRC Commercial Project",
    "location": "North Town, Karachi",
    "built_up_area": "50, 60, 70, 80 & 100 Sq Ft Shops",
    "completion_quarter": "Booking Open",
    "budget_tier": "Commercial Shops",
    "summary": "Prime shopping destination featuring commercial shops on Lower Ground, Upper Ground, 1st Floor, and 2nd Floor in flexible sizes of 50, 60, 70, 80, and 100 Sq Ft.",
    "highlights": [
      "Shops available on Lower Ground & Upper Ground floors",
      "1st Floor & 2nd Floor prime retail spaces",
      "Flexible shop sizes: 50, 60, 70, 80 & 100 Sq Ft"
    ],
    "image_url": "/images/property-commercial.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 3,
    "slug": "titanium-block",
    "title": "Titanium Block",
    "division": "Residential Plots",
    "status": "Ongoing",
    "progress_percent": 75,
    "client_type": "FRC Residential Plots",
    "location": "Karachi",
    "built_up_area": "80 & 120 Sq Yds Plots",
    "completion_quarter": "Booking Open",
    "budget_tier": "From Rs. 44.95 Lac",
    "summary": "Prime residential plots in Titanium Block offering 80 Sq Yds plots at Rs. 44,95,000 and 120 Sq Yds plots at Rs. 57,95,000 with planned infrastructure.",
    "highlights": [
      "80 Sq Yds Residential Plot — Rs. 44,95,000",
      "120 Sq Yds Residential Plot — Rs. 57,95,000",
      "Gated residential block with clear documentation"
    ],
    "image_url": "/images/property-courtyard.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 4,
    "slug": "mega-bazar",
    "title": "Mega Bazar",
    "division": "Commercial Shops & Apartments",
    "status": "Ongoing",
    "progress_percent": 68,
    "client_type": "FRC Mixed-Use Project",
    "location": "Karachi",
    "built_up_area": "50–100 Sq Ft Shops + 3rd–8th Flr Flats",
    "completion_quarter": "Booking Open",
    "budget_tier": "Shops & Apartments",
    "summary": "Vibrant commercial & residential complex featuring 50, 70, 80, and 100 Sq Ft shops across Ground, 1st, 2nd & 3rd floors, topped by modern apartments from 3rd to 8th floor.",
    "highlights": [
      "Ground, 1st, 2nd & 3rd Floor Commercial Shops",
      "Shop sizes: 50, 70, 80 & 100 Sq Ft",
      "Residential Apartments from 3rd to 8th Floor"
    ],
    "image_url": "/images/property-commercial.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 5,
    "slug": "bilal-bachat-bazar-1-2-3",
    "title": "Bilal Bachat Bazar 1, 2 & 3",
    "division": "Commercial Shops & Apartments",
    "status": "Ongoing",
    "progress_percent": 72,
    "client_type": "FRC Commercial & Residential",
    "location": "Karachi",
    "built_up_area": "Shops & Apartments (Phases 1, 2 & 3)",
    "completion_quarter": "Booking Open",
    "budget_tier": "High-Footfall Retail",
    "summary": "Three bustling commercial & residential projects — Bilal Bachat Bazar 1, Bilal Bachat Bazar 2, and Bilal Bachat Bazar 3 — offering high-footfall retail shops and family apartments.",
    "highlights": [
      "Bilal Bachat Bazar 1 — Commercial Shops & Apartments",
      "Bilal Bachat Bazar 2 — Commercial Shops & Apartments",
      "Bilal Bachat Bazar 3 — Commercial Shops & Apartments"
    ],
    "image_url": "/images/construction-site.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 6,
    "slug": "bab-e-aman-residency",
    "title": "Bab-e-Aman Residency",
    "division": "Residential Plots",
    "status": "Ongoing",
    "progress_percent": 60,
    "client_type": "FRC Residential Community",
    "location": "Karachi",
    "built_up_area": "80 & 120 Sq Yds Plots",
    "completion_quarter": "Booking Open",
    "budget_tier": "80 & 120 Sq Yds",
    "summary": "Peaceful, family-oriented residential society offering well-planned 80 Sq Yds and 120 Sq Yds residential plots in Karachi.",
    "highlights": [
      "80 Sq Yds residential plots on easy booking",
      "120 Sq Yds family plots with wide streets",
      "Gated residential planning with essential utilities"
    ],
    "image_url": "/images/property-courtyard.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 7,
    "slug": "star-mall-and-residency",
    "title": "Star Mall & Residency",
    "division": "Apartments & Commercial Shops",
    "status": "Ongoing",
    "progress_percent": 64,
    "client_type": "FRC Mixed-Use Project",
    "location": "Karachi",
    "built_up_area": "560 & 750 Sq Ft Apartments + Shops",
    "completion_quarter": "Booking Open",
    "budget_tier": "Apartments & Shops",
    "summary": "Contemporary mixed-use tower offering 2 Bed Lounge (560 Sq Ft) and 2 Bed DD (750 Sq Ft) apartments alongside prime ground-level commercial shops.",
    "highlights": [
      "2 Bed Lounge Apartments — 560 Sq Ft",
      "2 Bed Drawing/Dining (DD) Apartments — 750 Sq Ft",
      "Commercial retail shops on lower floors"
    ],
    "image_url": "/images/hero-villa.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 8,
    "slug": "dubai-mall",
    "title": "Dubai Mall",
    "division": "Luxury Apartments & Commercial",
    "status": "Ongoing",
    "progress_percent": 66,
    "client_type": "FRC Luxury Development",
    "location": "Karachi",
    "built_up_area": "Commercial Shops & Luxury Apartments",
    "completion_quarter": "Booking Open",
    "budget_tier": "Luxury Mixed-Use",
    "summary": "Upscale shopping mall and luxury residential apartments designed with contemporary glass architecture, spacious corridors, and premium finishes in Karachi.",
    "highlights": [
      "Prime commercial mall retail shops",
      "Spacious luxury apartments with modern interiors",
      "High-speed elevators, backup power & 24/7 security"
    ],
    "image_url": "/images/property-penthouse.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 9,
    "slug": "chase-mall",
    "title": "Chase Mall",
    "division": "Commercial Mall & Food Court",
    "status": "Ongoing",
    "progress_percent": 70,
    "client_type": "FRC Commercial Landmark",
    "location": "Karachi",
    "built_up_area": "Ground, 1st & 2nd Flr Shops + Food Court",
    "completion_quarter": "Booking Open",
    "budget_tier": "Retail & Food Court",
    "summary": "Dedicated family shopping & dining destination featuring Ground Floor, 1st Floor, and 2nd Floor commercial shops topped with a vibrant Food Court.",
    "highlights": [
      "Ground Floor, 1st Floor & 2nd Floor retail shops",
      "Dedicated Food Court on the top floor",
      "High visitor footfall & family-friendly layout"
    ],
    "image_url": "/images/property-commercial.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 10,
    "slug": "bolan-hills",
    "title": "Bolan Hills",
    "division": "Residential Plots",
    "status": "Ongoing",
    "progress_percent": 58,
    "client_type": "FRC Residential Plots",
    "location": "Karachi",
    "built_up_area": "80 & 120 Sq Yds Plots",
    "completion_quarter": "Booking Open",
    "budget_tier": "80 & 120 Sq Yds",
    "summary": "Scenic residential housing community offering 80 Sq Yds and 120 Sq Yds plots designed for modern Karachi families and long-term capital growth.",
    "highlights": [
      "80 Sq Yds & 120 Sq Yds residential plots",
      "Elevated scenic surroundings & planned roads",
      "Transparent booking & transfer process"
    ],
    "image_url": "/images/property-farmhouse.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 11,
    "slug": "city-center-ntr-phase-3",
    "title": "City Center — NTR Phase 3",
    "division": "Apartments & Commercial Shops",
    "status": "Ongoing",
    "progress_percent": 65,
    "client_type": "FRC NTR Phase 3 Flagship",
    "location": "NTR Phase 3, Karachi",
    "built_up_area": "42–72 Sq Ft Shops | 480–1,200 Sq Ft Flats",
    "completion_quarter": "Booking Open",
    "budget_tier": "2, 3, 4 & 5 Room Flats",
    "summary": "Landmark mixed-use project in NTR Phase 3 with Ground & 1st Floor shops (42, 60, 72 Sq Ft) and 2nd, 3rd & 4th Floor apartments (480, 745, 952, 1,200 Sq Ft — 2 to 5 rooms).",
    "highlights": [
      "Ground & 1st Floor Commercial Shops: 42, 60 & 72 Sq Ft",
      "2nd, 3rd & 4th Floor Apartments: 480, 745, 952 & 1,200 Sq Ft",
      "Spacious 2-Room, 3-Room, 4-Room & 5-Room family layouts"
    ],
    "image_url": "/images/construction-site.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  },
  {
    "id": 12,
    "slug": "mega-mall-and-residency",
    "title": "Mega Mall & Residency",
    "division": "Apartments & Commercial Shops",
    "status": "Ongoing",
    "progress_percent": 80,
    "client_type": "FRC Signature Project",
    "location": "Karachi",
    "built_up_area": "Shops + 1 Bed, 2 Bed Lounge & 2 Bed DD",
    "completion_quarter": "Booking Open",
    "budget_tier": "Shops & Apartments",
    "summary": "Integrated shopping mall and residential tower offering prime commercial shops alongside 1 Bed, 2 Bed Lounge, and 2 Bed DD apartments in Karachi.",
    "highlights": [
      "Prime commercial mall shops on lower floors",
      "1 Bed, 2 Bed Lounge & 2 Bed DD apartment options",
      "Modern amenities, lifts & standby power backup"
    ],
    "image_url": "/images/hero-villa.png",
    "brochure_url": null,
    "pamphlets": [],
    "videos": []
  }
];

function formatPkr(amount: number): string {
  if (amount >= 10_000_000) return `PKR ${(amount / 10_000_000).toFixed(2)} Cr`;
  if (amount >= 100_000) return `PKR ${(amount / 100_000).toFixed(2)} Lac`;
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function computeLocalEstimate(payload: EstimateRequest): EstimateResponse {
  const tierConfig = {
    grey_structure: {
      label: "A+ Grey Structure Package",
      rate: 3250,
      baseMonths: 7,
      splits: [
        ["Excavation, Termite Proofing & Foundation", 22],
        ["RCC Frame, Rebar (Grade 60) & Block Masonry", 48],
        ["Roof Slab, Waterproofing & Plastering", 18],
        ["Conduiting, Plumbing Rough-in & Supervision", 12],
      ] as const,
    },
    turnkey_standard: {
      label: "Signature Turnkey Finish",
      rate: 6400,
      baseMonths: 12,
      splits: [
        ["Complete Grey Structure & MEP Rough-in", 48],
        ["Porcelain Flooring, Doors & Joinery", 24],
        ["Electrical Fixtures, HVAC & Sanitary", 18],
        ["Architectural Design & Site Management", 10],
      ] as const,
    },
    turnkey_luxury: {
      label: "Bespoke Luxury / Bungalow Turnkey",
      rate: 8900,
      baseMonths: 15,
      splits: [
        ["Seismic Grade-60 Structure & Double Glazing", 40],
        ["Imported Marble, Woodwork & Kitchens", 30],
        ["Smart Automation, Solar & VRF HVAC", 20],
        ["Bespoke Architecture, 3D BIM & QA Audits", 10],
      ] as const,
    },
    commercial_shell: {
      label: "Commercial Plaza / Tower Core & Shell",
      rate: 5600,
      baseMonths: 16,
      splits: [
        ["Deep Foundation, Columns & Post-Tension Slabs", 52],
        ["Curtain Wall Glazing & Exterior Cladding", 24],
        ["Elevator Shafts, Fire Safety & MEP Backbone", 16],
        ["Structural Engineering & SBCA Approvals", 8],
      ] as const,
    },
  };

  const zoneFactor = {
    "Karachi — NTR1 / Scheme 33": 1.0,
    "Karachi — DHA / Clifton": 1.08,
    "Karachi — Bahria / M-9": 1.02,
  }[payload.city];
  const floorMonths = { "1": 0, "2": 2, "3": 4, basement_plus_2: 5 }[payload.floors];
  const cfg = tierConfig[payload.package_tier];
  const effectiveArea =
    payload.area_sqft * (payload.include_basement || payload.floors === "basement_plus_2" ? 1.28 : 1.0);
  const rate = Math.round(cfg.rate * zoneFactor);
  const totalPkr = Math.round(effectiveArea * rate);

  return {
    area_sqft: payload.area_sqft,
    effective_covered_sqft: Math.round(effectiveArea * 10) / 10,
    package_tier: payload.package_tier,
    package_label: cfg.label,
    rate_per_sqft_pkr: rate,
    total_pkr: totalPkr,
    total_display: formatPkr(totalPkr),
    estimated_months: cfg.baseMonths + floorMonths + (payload.area_sqft > 6000 ? 2 : 0),
    breakdown: cfg.splits.map(([label, pct]) => {
      const amt = Math.round(totalPkr * (pct / 100));
      return {
        label,
        percentage: pct,
        amount_pkr: amt,
        amount_display: formatPkr(amt),
      };
    }),
    notes: [
      `Calculated for ${payload.city} material & labor index (${zoneFactor.toFixed(2)}x).`,
      "Includes Grade-60 deformed steel, Lucky / Power OPC cement, and daily site engineer supervision.",
      "Final BOQ (Bill of Quantities) is locked after soil testing and SBCA-compliant working drawings.",
    ],
  };
}
