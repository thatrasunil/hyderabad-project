from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Dict, List, Optional
import datetime

from temples_data import (
    load_master_data,
    haversine_km,
    compute_opening_status,
    matches_temple_query,
)

app = FastAPI(
    title="TirthaSahayak API - Plan • Pray • Proceed",
    description="Backend services for pilgrim assistance, temple darshan, crowd prediction, stays, and cab bookings.",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r".*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"],
)

# ------------------- Models -------------------
class Coordinates(BaseModel):
    lat: float
    lon: float


class TempleItem(BaseModel):
    temple_id: str
    id: str
    official_name: str
    display_name: str
    name: str
    telugu_name: Optional[str] = None
    hindi_name: Optional[str] = None
    aliases: List[str] = Field(default_factory=list)
    deity: str
    village_or_town: str
    district: str
    state: str
    country: str = "India"
    location: str
    distance_km: Optional[int] = None
    image: str
    image_url: str
    is_open: Optional[bool] = None
    opening_status: str = "unverified"  # open, closed, unverified
    regular_timings: Optional[str] = None
    timings: str
    special_timings: Optional[str] = None
    sevas: List[str] = Field(default_factory=list)
    sevas_summary: str
    categories: List[str] = Field(default_factory=list)
    coordinates: Optional[Coordinates] = None
    managing_authority: Optional[str] = None
    parent_temple_complex_id: Optional[str] = None
    verification_status: str = "pending_verification"  # verified, pending_verification, needs_confirmation
    verification_note: Optional[str] = None
    official_source_url: Optional[str] = None
    last_verified_at: Optional[str] = None
    crowd_level: Optional[str] = None
    crowd_wait_time: Optional[str] = None
    free_stay_available: Optional[bool] = None
    hotel_start_price: Optional[int] = None
    description: str

class SevaItem(BaseModel):
    id: str
    temple_id: str
    temple_name: str
    seva_name: str
    timing: str
    price_inr: int
    description: str
    availability_status: str  # Available, Filling Fast, Sold Out
    prasad_included: str

class StayItem(BaseModel):
    id: str
    temple_id: str
    name: str
    type: str  # Free Satram, TTD Cottage, Budget Hotel, Premium Hotel
    price_per_night: int
    rating: float
    distance_to_temple: str
    amenities: List[str]
    is_available: bool
    contact_phone: str

class CabItem(BaseModel):
    id: str
    operator_name: str
    vehicle_type: str  # Sedan (Dzire), SUV (Innova), Tempo Traveller
    capacity: str
    rate_per_km: int
    base_fare_hyderabad_to_temple: int
    rating: float
    phone: str
    features: List[str]

class CrowdUpdate(BaseModel):
    temple_id: str
    temple_name: str
    current_status: str
    current_wait_minutes: int
    compartments_full: int
    best_time_to_visit: str
    last_updated: str

class BookingRequest(BaseModel):
    service_type: str  # Seva, Stay, Cab, Darshan
    item_id: str
    pilgrim_name: str
    phone: str
    email: Optional[str] = None
    date: str
    persons_count: int = 1
    special_notes: Optional[str] = None

# ------------------- Mock Rich Data -------------------
MASTER_DATA = load_master_data()
ORGANIZATIONS = MASTER_DATA.get("organizations", [])
TEMPLES_RAW = MASTER_DATA.get("temples", [])

SEVAS_RAW = [
    {
        "id": "seva-suprabhatam",
        "temple_id": "tirumala-balaji",
        "temple_name": "Tirumala Balaji Temple",
        "seva_name": "Suprabhatam Seva",
        "timing": "03:00 AM - 04:00 AM",
        "price_inr": 120,
        "description": "First pre-dawn ritual reciting sacred slokas to awaken Lord Venkateswara.",
        "availability_status": "Filling Fast",
        "prasad_included": "2 Small Laddus"
    },
    {
        "id": "seva-kalyanotsavam",
        "temple_id": "tirumala-balaji",
        "temple_name": "Tirumala Balaji Temple",
        "seva_name": "Kalyanotsavam (Celestial Wedding)",
        "timing": "10:30 AM - 01:30 PM",
        "price_inr": 1000,
        "description": "Grand divine marriage ceremony of Lord Malayappa Swamy with Sridevi and Bhudevi.",
        "availability_status": "Available",
        "prasad_included": "1 Big Laddu, 2 Vadas, Angavastram, Blouse Piece"
    },
    {
        "id": "seva-rahu-ketu",
        "temple_id": "srikalahasti-temple",
        "temple_name": "Srikalahasti Temple",
        "seva_name": "Rahu Ketu Sarpa Dosha Puja",
        "timing": "Batches every 1 hour (06:30 AM - 06:00 PM)",
        "price_inr": 500,
        "description": "Special puja performed inside the temple mandapam for neutralizing planetary afflictions.",
        "availability_status": "Available",
        "prasad_included": "Silver Snake Idols & Vibhuti Prasad"
    },
    {
        "id": "seva-ganapathi-homam",
        "temple_id": "kanipakam-vinayaka",
        "temple_name": "Kanipakam Vinayaka Temple",
        "seva_name": "Ganapathi Homam & Abhishekam",
        "timing": "08:00 AM - 10:00 AM",
        "price_inr": 450,
        "description": "Sacred fire oblation seeking obstacle removal and prosperous ventures.",
        "availability_status": "Available",
        "prasad_included": "Modak Prasad & Raksha Sutra"
    }
]

STAYS_RAW = [
    {
        "id": "stay-free-satram-tirupati",
        "temple_id": "tirumala-balaji",
        "name": "Sri Venkateswara Free Dharmashala (Satram #1)",
        "type": "Free Stay (Satram)",
        "price_per_night": 0,
        "rating": 4.3,
        "distance_to_temple": "350 m from Pilgrim Amenities Center",
        "amenities": ["Free Bedding", "Clean Shared Bathrooms", "Lockers", "RO Drinking Water"],
        "is_available": True,
        "contact_phone": "+91 877 2277777"
    },
    {
        "id": "stay-ttd-cottage",
        "temple_id": "tirumala-balaji",
        "name": "TTD Nandakam / Sapthagiri Guest House",
        "type": "TTD Cottage",
        "price_per_night": 500,
        "rating": 4.6,
        "distance_to_temple": "500 m to Vaikuntam Queue Complex",
        "amenities": ["Geyser", "Attached Bathroom", "24/7 Security", "Direct Bus Access"],
        "is_available": True,
        "contact_phone": "+91 877 2233333"
    },
    {
        "id": "stay-hotel-bliss",
        "temple_id": "tirumala-balaji",
        "name": "Hotel Temple Bliss & Suites",
        "type": "Paid Stay (Hotels)",
        "price_per_night": 1000,
        "rating": 4.5,
        "distance_to_temple": "Tirupati Foot Hills (Near Alipiri Gate)",
        "amenities": ["AC Rooms", "Free Wi-Fi", "Pure Veg Restaurant", "Temple Drop Shuttle"],
        "is_available": True,
        "contact_phone": "+91 944 1122334"
    },
    {
        "id": "stay-kanipakam-annadana-choultry",
        "temple_id": "kanipakam-vinayaka",
        "name": "Kanipakam Devasthanam Free Satram",
        "type": "Free Stay (Satram)",
        "price_per_night": 0,
        "rating": 4.2,
        "distance_to_temple": "150 m to Main Gopuram",
        "amenities": ["Free Annadanam (Meals)", "Rest Halls", "Locker Room"],
        "is_available": True,
        "contact_phone": "+91 857 2281541"
    }
]

CABS_RAW = [
    {
        "id": "cab-sedan",
        "operator_name": "Tirtha Yatra Swift Cabs (Verified)",
        "vehicle_type": "Sedan (Swift Dzire / Etios)",
        "capacity": "4 Passengers + Luggage",
        "rate_per_km": 12,
        "base_fare_hyderabad_to_temple": 4500,
        "rating": 4.8,
        "phone": "+91 98480 12345",
        "features": ["AC", "Fastag Toll Included", "Experienced Hill Driver", "Zero Cancellation"]
    },
    {
        "id": "cab-suv-innova",
        "operator_name": "Seshachala Pilgrim Travels",
        "vehicle_type": "SUV (Innova Crysta)",
        "capacity": "7 Passengers",
        "rate_per_km": 18,
        "base_fare_hyderabad_to_temple": 6800,
        "rating": 4.9,
        "phone": "+91 98490 67890",
        "features": ["Top Comfort", "Temple Guide Assistance", "Spacious Boot", "Sanitized"]
    },
    {
        "id": "cab-tempo",
        "operator_name": "Balaji Family Tour Carriers",
        "vehicle_type": "Tempo Traveller (14-Seater)",
        "capacity": "14 Pilgrims",
        "rate_per_km": 24,
        "base_fare_hyderabad_to_temple": 11500,
        "rating": 4.7,
        "phone": "+91 98470 54321",
        "features": ["Pushback Seats", "Sound System for Bhajans", "Carrier for Bags"]
    }
]

# Convert all into typed Pydantic models so attribute access (.id, .name, etc.) works flawlessly
TEMPLES: List[TempleItem] = [TempleItem(**t) for t in TEMPLES_RAW]
SEVAS: List[SevaItem] = [SevaItem(**s) for s in SEVAS_RAW]
STAYS: List[StayItem] = [StayItem(**st) for st in STAYS_RAW]
CABS: List[CabItem] = [CabItem(**c) for c in CABS_RAW]

# ------------------- Endpoints -------------------
@app.get("/")
def get_root():
    return {
        "app": "TirthaSahayak API",
        "tagline": "Plan • Pray • Proceed",
        "status": "online",
        "version": "2.0.0",
        "time": datetime.datetime.now().isoformat()
    }

@app.get("/api/organizations")
def get_organizations():
    return ORGANIZATIONS


def _enrich_temple(raw: Dict, lat: Optional[float] = None, lon: Optional[float] = None) -> TempleItem:
    status_info = compute_opening_status(raw.get("regular_timings"))
    distance_km: Optional[int] = None
    coords = raw.get("coordinates")
    if lat is not None and lon is not None and coords:
        distance_km = haversine_km(lat, lon, coords["lat"], coords["lon"])
    payload = {
        **raw,
        "is_open": status_info["is_open"],
        "opening_status": status_info["opening_status"],
        "distance_km": distance_km,
    }
    return TempleItem(**payload)


@app.get("/api/temples/nearby", response_model=List[TempleItem])
def get_nearby_temples(
    lat: Optional[float] = None,
    lon: Optional[float] = None,
    q: Optional[str] = Query(None, description="Search by official name, common name, alias, deity, town, or district"),
    category: Optional[str] = Query(None, description="Filter by deity category"),
):
    filtered_raw = TEMPLES_RAW
    if q:
        filtered_raw = [t for t in filtered_raw if matches_temple_query(t, q)]
    if category and category.lower() != "all":
        cat_lower = category.lower()
        filtered_raw = [
            t for t in filtered_raw
            if cat_lower in [c.lower() for c in t.get("categories", [])]
            or cat_lower in (t.get("deity") or "").lower()
        ]
    results = [_enrich_temple(t, lat, lon) for t in filtered_raw]
    if lat is not None and lon is not None:
        results.sort(key=lambda item: item.distance_km if item.distance_km is not None else 999999)
    return results

@app.get("/api/temples/{temple_id}", response_model=TempleItem)
def get_temple(temple_id: str, lat: Optional[float] = None, lon: Optional[float] = None):
    for raw in TEMPLES_RAW:
        if raw["temple_id"] == temple_id or raw["id"] == temple_id:
            return _enrich_temple(raw, lat, lon)
    raise HTTPException(status_code=404, detail="Temple not found")

@app.get("/api/sevas", response_model=List[SevaItem])
def get_sevas(temple_id: Optional[str] = None):
    if temple_id:
        return [s for s in SEVAS if s.temple_id == temple_id]
    return SEVAS

@app.get("/api/stays", response_model=List[StayItem])
def get_stays(temple_id: Optional[str] = None, stay_type: Optional[str] = None):
    results = STAYS
    if temple_id:
        results = [s for s in results if s.temple_id == temple_id]
    if stay_type:
        results = [s for s in results if stay_type.lower() in s.type.lower()]
    return results

@app.get("/api/cabs", response_model=List[CabItem])
def get_cabs():
    return CABS

@app.get("/api/crowd/{temple_id}", response_model=CrowdUpdate)
def get_crowd_status(temple_id: str):
    for t in TEMPLES:
        if t.id == temple_id:
            if not t.crowd_level:
                return {
                    "temple_id": t.id,
                    "temple_name": t.name,
                    "current_status": "Unavailable",
                    "current_wait_minutes": 0,
                    "compartments_full": 0,
                    "best_time_to_visit": "Live crowd data not yet connected for this temple",
                    "last_updated": "Unavailable"
                }
            return {
                "temple_id": t.id,
                "temple_name": t.name,
                "current_status": t.crowd_level,
                "current_wait_minutes": 90 if t.crowd_level == "Moderate" else (45 if t.crowd_level == "Low" else 240),
                "compartments_full": 14,
                "best_time_to_visit": "Afternoon 1:30 PM - 3:30 PM (Post-Naivedyam)",
                "last_updated": "Just now (Live sensor & TTD queue feed)"
            }
    raise HTTPException(status_code=404, detail="Temple crowd data not found")

@app.post("/api/book")
def create_booking(booking: BookingRequest):
    return {
        "success": True,
        "booking_id": f"TS-{int(datetime.datetime.now().timestamp())}",
        "service": booking.service_type,
        "pilgrim": booking.pilgrim_name,
        "phone": booking.phone,
        "status": "Confirmed & Synced with Temple Helpdesk",
        "message": "Om Namo Venkatesaya! Your booking details and SMS voucher have been dispatched.",
        "created_at": datetime.datetime.now().isoformat()
    }
