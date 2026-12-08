export interface PaymentMilestone {
  stage: string;
  percentage: number;
  amount_display: string;
}

export interface Property {
  id: number;
  slug: string;
  title: string;
  category: string;
  status: string;
  price_pkr: number;
  price_display: string;
  area_size: number;
  area_unit: string;
  covered_sqft: number;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  city: string;
  location: string;
  summary: string;
  description: string;
  features: string[];
  amenities: string[];
  payment_plan: PaymentMilestone[];
  image_url: string;
  gallery: string[];
  featured: boolean;
  year_built: string;
  approval_status: string;
}

export interface ConstructionProject {
  id: number;
  slug: string;
  title: string;
  division: string;
  status: string;
  progress_percent: number;
  client_type: string;
  location: string;
  built_up_area: string;
  completion_quarter: string;
  budget_tier: string;
  summary: string;
  highlights: string[];
  image_url: string;
  brochure_url?: string | null;
  pamphlets?: string[];
  videos?: string[];
}

export type InventoryPurpose = "Sale" | "Rent";
export type InventoryPropertyType = "Flat" | "Shop" | "Plot" | "Villa" | "Farm House";
export type InventoryTransferType = "With Transfer" | "Without Transfer";

export interface InventoryItem {
  id: number;
  project: string;
  purpose: InventoryPurpose;
  property_type: InventoryPropertyType;
  floor: string;
  accommodation: string;
  size: string;
  bottom_price: string;
  sale_price: string;
  rent_amount: string;
  transfer_type: InventoryTransferType;
  development_amount: string;
  contact_person: string;
  created_at: string;
  updated_at?: string;
}

export interface InquiryPayload {
  full_name: string;
  email: string;
  phone: string;
  service_type:
    | "Jannat Tower 1 & 2 Booking"
    | "Property Sale / Purchase"
    | "Property Rent / Lease"
    | "Custom Home Construction"
    | "Commercial Development"
    | "Site Visit Request"
    | "Investment Advisory";
  property_slug?: string;
  preferred_date?: string;
  budget_range?: string;
  message: string;
}

export interface InquiryRecord extends InquiryPayload {
  id: number;
  status: string;
  created_at: string;
}

export interface EstimateRequest {
  area_sqft: number;
  package_tier:
    | "grey_structure"
    | "turnkey_standard"
    | "turnkey_luxury"
    | "commercial_shell";
  floors: "1" | "2" | "3" | "basement_plus_2";
  city:
    | "Karachi — NTR1 / Scheme 33"
    | "Karachi — DHA / Clifton"
    | "Karachi — Bahria / M-9";
  include_basement: boolean;
}

export interface CostLineItem {
  label: string;
  percentage: number;
  amount_pkr: number;
  amount_display: string;
}

export interface EstimateResponse {
  area_sqft: number;
  effective_covered_sqft: number;
  package_tier: string;
  package_label: string;
  rate_per_sqft_pkr: number;
  total_pkr: number;
  total_display: string;
  estimated_months: number;
  breakdown: CostLineItem[];
  notes: string[];
}
