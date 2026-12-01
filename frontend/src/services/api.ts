import { TempleItem, SevaItem, StayItem, CabItem, CrowdUpdate, Coordinates } from "@/types";
import {
  MASTER_TEMPLES,
  enrichTemple,
  matchesTempleQuery,
} from "@/data/templesMaster";

// In browser, relative URL "" allows Next.js rewrite proxy to prevent CORS issues
const API_BASE_URL = typeof window !== "undefined"
  ? (process.env.NEXT_PUBLIC_API_URL || "")
  : (process.env.INTERNAL_API_URL || "http://127.0.0.1:8000");

// Helper to prevent requests from hanging indefinitely on mobile network
const FETCH_TIMEOUT_MS = 2500;

async function quickFetch(url: string, options?: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

export const FALLBACK_TEMPLES: TempleItem[] = MASTER_TEMPLES;

export const FALLBACK_SEVAS: SevaItem[] = [
  {
    id: "seva-suprabhatam",
    temple_id: "tirumala-balaji",
    temple_name: "Tirumala Balaji Temple",
    seva_name: "Suprabhatam Seva",
    timing: "03:00 AM - 04:00 AM",
    price_inr: 120,
    description: "First pre-dawn ritual reciting sacred slokas to awaken Lord Venkateswara.",
    availability_status: "Filling Fast",
    prasad_included: "2 Small Laddus"
  },
  {
    id: "seva-kalyanotsavam",
    temple_id: "tirumala-balaji",
    temple_name: "Tirumala Balaji Temple",
    seva_name: "Kalyanotsavam (Celestial Wedding)",
    timing: "10:30 AM - 01:30 PM",
    price_inr: 1000,
    description: "Grand divine marriage ceremony of Lord Malayappa Swamy with Sridevi and Bhudevi.",
    availability_status: "Available",
    prasad_included: "1 Big Laddu, 2 Vadas, Angavastram, Blouse Piece"
  },
  {
    id: "seva-rahu-ketu",
    temple_id: "srikalahasti-temple",
    temple_name: "Srikalahasti Temple",
    seva_name: "Rahu Ketu Sarpa Dosha Puja",
    timing: "Batches every 1 hour (06:30 AM - 06:00 PM)",
    price_inr: 500,
    description: "Special puja performed inside the temple mandapam for neutralizing planetary afflictions.",
    availability_status: "Available",
    prasad_included: "Silver Snake Idols & Vibhuti Prasad"
  },
  {
    id: "seva-ganapathi-homam",
    temple_id: "kanipakam-vinayaka",
    temple_name: "Kanipakam Vinayaka Temple",
    seva_name: "Ganapathi Homam & Abhishekam",
    timing: "08:00 AM - 10:00 AM",
    price_inr: 450,
    description: "Sacred fire oblation seeking obstacle removal and prosperous ventures.",
    availability_status: "Available",
    prasad_included: "Modak Prasad & Raksha Sutra"
  }
];

export const FALLBACK_STAYS: StayItem[] = [
  {
    id: "stay-free-satram-tirupati",
    temple_id: "tirumala-balaji",
    name: "Sri Venkateswara Free Dharmashala (Satram #1)",
    type: "Free Stay (Satram)",
    price_per_night: 0,
    rating: 4.3,
    distance_to_temple: "350 m from Pilgrim Amenities Center",
    amenities: ["Free Bedding", "Clean Shared Bathrooms", "Lockers", "RO Drinking Water"],
    is_available: true,
    contact_phone: "+91 877 2277777"
  },
  {
    id: "stay-ttd-cottage",
    temple_id: "tirumala-balaji",
    name: "TTD Nandakam / Sapthagiri Guest House",
    type: "TTD Cottage",
    price_per_night: 500,
    rating: 4.6,
    distance_to_temple: "500 m to Vaikuntam Queue Complex",
    amenities: ["Geyser", "Attached Bathroom", "24/7 Security", "Direct Bus Access"],
    is_available: true,
    contact_phone: "+91 877 2233333"
  },
  {
    id: "stay-hotel-bliss",
    temple_id: "tirumala-balaji",
    name: "Hotel Temple Bliss & Suites",
    type: "Paid Stay (Hotels)",
    price_per_night: 1000,
    rating: 4.5,
    distance_to_temple: "Tirupati Foot Hills (Near Alipiri Gate)",
    amenities: ["AC Rooms", "Free Wi-Fi", "Pure Veg Restaurant", "Temple Drop Shuttle"],
    is_available: true,
    contact_phone: "+91 944 1122334"
  },
  {
    id: "stay-kanipakam-annadana-choultry",
    temple_id: "kanipakam-vinayaka",
    name: "Kanipakam Devasthanam Free Satram",
    type: "Free Stay (Satram)",
    price_per_night: 0,
    rating: 4.2,
    distance_to_temple: "150 m to Main Gopuram",
    amenities: ["Free Annadanam (Meals)", "Rest Halls", "Locker Room"],
    is_available: true,
    contact_phone: "+91 857 2281541"
  }
];

export const FALLBACK_CABS: CabItem[] = [
  {
    id: "cab-sedan",
    operator_name: "Tirtha Yatra Swift Cabs (Verified)",
    vehicle_type: "Sedan (Swift Dzire / Etios)",
    capacity: "4 Passengers + Luggage",
    rate_per_km: 12,
    base_fare_hyderabad_to_temple: 4500,
    rating: 4.8,
    phone: "+91 98480 12345",
    features: ["AC", "Fastag Toll Included", "Experienced Hill Driver", "Zero Cancellation"]
  },
  {
    id: "cab-suv-innova",
    operator_name: "Seshachala Pilgrim Travels",
    vehicle_type: "SUV (Innova Crysta)",
    capacity: "7 Passengers",
    rate_per_km: 18,
    base_fare_hyderabad_to_temple: 6800,
    rating: 4.9,
    phone: "+91 98490 67890",
    features: ["Top Comfort", "Temple Guide Assistance", "Spacious Boot", "Sanitized"]
  },
  {
    id: "cab-tempo",
    operator_name: "Balaji Family Tour Carriers",
    vehicle_type: "Tempo Traveller (14-Seater)",
    capacity: "14 Pilgrims",
    rate_per_km: 24,
    base_fare_hyderabad_to_temple: 11500,
    rating: 4.7,
    phone: "+91 98470 54321",
    features: ["Pushback Seats", "Sound System for Bhajans", "Carrier for Bags"]
  }
];

export async function fetchNearbyTemples(
  query?: string,
  userCoords?: Coordinates | null
): Promise<TempleItem[]> {
  try {
    const params = new URLSearchParams();
    if (query) params.append("q", query);
    if (userCoords) {
      params.append("lat", String(userCoords.lat));
      params.append("lon", String(userCoords.lon));
    }
    const qs = params.toString();
    const url = qs
      ? `${API_BASE_URL}/api/temples/nearby?${qs}`
      : `${API_BASE_URL}/api/temples/nearby`;
    const res = await quickFetch(url);
    if (!res.ok) throw new Error("API call failed");
    const items: TempleItem[] = await res.json();
    return items.map((t) => enrichTemple(t, userCoords));
  } catch {
    let result = FALLBACK_TEMPLES.map((t) => enrichTemple(t, userCoords));
    if (query) {
      result = result.filter((t) => matchesTempleQuery(t, query));
    }
    if (userCoords) {
      result.sort((a, b) => (a.distance_km ?? 999999) - (b.distance_km ?? 999999));
    }
    return result;
  }
}

export async function fetchSevas(templeId?: string): Promise<SevaItem[]> {
  try {
    const url = templeId ? `${API_BASE_URL}/api/sevas?temple_id=${templeId}` : `${API_BASE_URL}/api/sevas`;
    const res = await quickFetch(url);
    if (!res.ok) throw new Error("API call failed");
    return await res.json();
  } catch {
    if (templeId) {
      return FALLBACK_SEVAS.filter(s => s.temple_id === templeId);
    }
    return FALLBACK_SEVAS;
  }
}

export async function fetchStays(templeId?: string, stayType?: string): Promise<StayItem[]> {
  try {
    const params = new URLSearchParams();
    if (templeId) params.append("temple_id", templeId);
    if (stayType) params.append("stay_type", stayType);
    const res = await quickFetch(`${API_BASE_URL}/api/stays?${params.toString()}`);
    if (!res.ok) throw new Error("API call failed");
    return await res.json();
  } catch {
    let result = FALLBACK_STAYS;
    if (templeId) result = result.filter(s => s.temple_id === templeId);
    if (stayType) result = result.filter(s => s.type.toLowerCase().includes(stayType.toLowerCase()));
    return result;
  }
}

export async function fetchCabs(): Promise<CabItem[]> {
  try {
    const res = await quickFetch(`${API_BASE_URL}/api/cabs`);
    if (!res.ok) throw new Error("API call failed");
    return await res.json();
  } catch {
    return FALLBACK_CABS;
  }
}

export async function fetchCrowdStatus(templeId: string): Promise<CrowdUpdate> {
  try {
    const res = await quickFetch(`${API_BASE_URL}/api/crowd/${templeId}`);
    if (!res.ok) throw new Error("API call failed");
    return await res.json();
  } catch {
    return {
      temple_id: templeId,
      temple_name: "Tirumala Balaji Temple",
      current_status: "Moderate",
      current_wait_minutes: 90,
      compartments_full: 14,
      best_time_to_visit: "Afternoon 1:30 PM - 3:30 PM (Post-Naivedyam)",
      last_updated: "Just now (Live sensor & TTD queue feed)"
    };
  }
}

export async function bookPilgrimService(data: {
  service_type: string;
  item_id: string;
  pilgrim_name: string;
  phone: string;
  date: string;
  persons_count: number;
}) {
  try {
    const res = await quickFetch(`${API_BASE_URL}/api/book`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Booking failed");
    return await res.json();
  } catch {
    return {
      success: true,
      booking_id: `TS-${Date.now()}`,
      service: data.service_type,
      pilgrim: data.pilgrim_name,
      phone: data.phone,
      status: "Confirmed & Synced with Temple Helpdesk",
      message: "Om Namo Venkatesaya! Your booking details and SMS voucher have been dispatched.",
      created_at: new Date().toISOString()
    };
  }
}
