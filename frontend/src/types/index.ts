import type { TempleImageRecord } from "@/data/templeImages";

export interface Coordinates {
  lat: number;
  lon: number;
}

export type OpeningStatus = "open" | "closed" | "unverified";
export type VerificationStatus = "verified" | "pending_verification" | "needs_confirmation";

export interface TempleItem {
  temple_id: string;
  id: string;
  official_name: string;
  display_name: string;
  name: string;
  telugu_name?: string | null;
  hindi_name?: string | null;
  aliases: string[];
  deity: string;
  village_or_town: string;
  district: string;
  state: string;
  country: string;
  location: string;
  distance_km?: number | null;
  image: string;
  image_url: string;
  image_record?: TempleImageRecord;
  is_open?: boolean | null;
  opening_status?: OpeningStatus;
  regular_timings?: string | null;
  timings: string;
  special_timings?: string | null;
  sevas?: string[];
  sevas_summary: string;
  categories: string[];
  coordinates?: Coordinates | null;
  managing_authority?: string | null;
  parent_temple_complex_id?: string | null;
  verification_status: VerificationStatus;
  verification_note?: string | null;
  official_source_url?: string | null;
  last_verified_at?: string | null;
  crowd_level?: string | null; // Low, Moderate, High, Peak
  crowd_wait_time?: string | null;
  free_stay_available?: boolean | null;
  hotel_start_price?: number | null;
  description: string;
}

export interface SevaItem {
  id: string;
  temple_id: string;
  temple_name: string;
  seva_name: string;
  timing: string;
  price_inr: number;
  description: string;
  availability_status: string;
  prasad_included: string;
}

export interface StayItem {
  id: string;
  temple_id: string;
  name: string;
  type: string;
  price_per_night: number;
  rating: number;
  distance_to_temple: string;
  amenities: string[];
  is_available: boolean;
  contact_phone: string;
}

export interface CabItem {
  id: string;
  operator_name: string;
  vehicle_type: string;
  capacity: string;
  rate_per_km: number;
  base_fare_hyderabad_to_temple: number;
  rating: number;
  phone: string;
  features: string[];
}

export interface CrowdUpdate {
  temple_id: string;
  temple_name: string;
  current_status: string;
  current_wait_minutes: number;
  compartments_full: number;
  best_time_to_visit: string;
  last_updated: string;
}


