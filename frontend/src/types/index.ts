export interface TempleItem {
  id: string;
  name: string;
  telugu_name?: string;
  hindi_name?: string;
  deity: string;
  location: string;
  distance_km: number;
  image_url: string;
  is_open: boolean;
  timings: string;
  sevas_summary: string;
  crowd_level: string; // Low, Moderate, High, Peak
  crowd_wait_time: string;
  free_stay_available: boolean;
  hotel_start_price: number;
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


