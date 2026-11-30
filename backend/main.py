from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import datetime

app = FastAPI(
    title="TirthaSahayak API - Plan • Pray • Proceed",
    description="Backend services for pilgrim assistance, temple darshan, crowd prediction, stays, and cab bookings.",
    version="2.0.0"
)

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
    "http://192.168.1.7:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"],
)

# ------------------- Models -------------------
class TempleItem(BaseModel):
    id: str
    name: str
    telugu_name: Optional[str] = None
    hindi_name: Optional[str] = None
    deity: str
    location: str
    distance_km: int
    image_url: str
    is_open: bool
    timings: str
    sevas_summary: str
    crowd_level: str  # Low, Moderate, High, Peak
    crowd_wait_time: str
    free_stay_available: bool
    hotel_start_price: int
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
TEMPLES_RAW = [
    {
        "id": "tirumala-balaji",
        "name": "Tirumala Balaji Temple",
        "telugu_name": "తిరుమల శ్రీ వేంకటేశ్వర స్వామి దేవాలయం",
        "hindi_name": "तिरुपति बालाजी मंदिर",
        "deity": "Lord Sri Venkateswara Swamy",
        "location": "Tirumala, Tirupati, AP",
        "distance_km": 125,
        "image_url": "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&auto=format&fit=crop&q=80",
        "is_open": True,
        "timings": "6:00 AM - 9:00 PM",
        "sevas_summary": "Suprabhatam, Archana, Kalyanotsavam & more",
        "crowd_level": "Moderate",
        "crowd_wait_time": "~1.5 hrs",
        "free_stay_available": True,
        "hotel_start_price": 1000,
        "description": "The sacred abode of Lord Venkateswara nestled atop the Seven Hills of Seshachalam. World's most visited holy shrine."
    },
    {
        "id": "kanipakam-vinayaka",
        "name": "Kanipakam Vinayaka Temple",
        "telugu_name": "కాణిపాకం వరసిద్ధి వినాయక దేవాలయం",
        "hindi_name": "కాణిపాకం వినాయక దేవాలయం",
        "deity": "Sri Varasiddhi Vinayaka Swamy",
        "location": "Kanipakam, Chittoor, AP",
        "distance_km": 70,
        "image_url": "https://images.unsplash.com/photo-1621847468516-1ed5d0df56fe?w=600&auto=format&fit=crop&q=80",
        "is_open": True,
        "timings": "5:00 AM - 9:30 PM",
        "sevas_summary": "Ganapathi Homam, Abhishekam, Sahasranamarchana",
        "crowd_level": "Low",
        "crowd_wait_time": "~45 mins",
        "free_stay_available": True,
        "hotel_start_price": 800,
        "description": "Historic temple situated in Bahuda river where the self-manifested (Swayambhu) idol of Lord Ganesha is known to grow continuously in size."
    },
    {
        "id": "srikalahasti-temple",
        "name": "Srikalahasti Temple",
        "telugu_name": "శ్రీకాళహస్తీశ్వర దేవాలయం",
        "hindi_name": "श्रीकालहस्ती मंदिर",
        "deity": "Sri Kalahasteeswara (Vayu Lingam)",
        "location": "Srikalahasti, Tirupati, AP",
        "distance_km": 36,
        "image_url": "https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?w=600&auto=format&fit=crop&q=80",
        "is_open": True,
        "timings": "6:00 AM - 9:00 PM",
        "sevas_summary": "Rahu Ketu Sarpa Dosha Nivarana Puja, Rudrabhishekam",
        "crowd_level": "Moderate",
        "crowd_wait_time": "~1.0 hr",
        "free_stay_available": True,
        "hotel_start_price": 950,
        "description": "One of the Pancha Bhoota Sthalams representing the element of Air (Vayu). Renowned for Rahu-Ketu Sarpa Dosha Nivarana pujas."
    },
    {
        "id": "varaha-lakshmi-narasimha",
        "name": "Varaha Lakshmi Narasimha Temple",
        "telugu_name": "సింహాచలం వరాహ లక్ష్మీ నరసింహ స్వామి",
        "hindi_name": "वराह लक्ष्मी नरसिंह मंदिर (सिंहाचलम)",
        "deity": "Lord Sri Varaha Narasimha",
        "location": "Simhachalam, Visakhapatnam, AP",
        "distance_km": 110,
        "image_url": "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&auto=format&fit=crop&q=80",
        "is_open": True,
        "timings": "7:00 AM - 8:30 PM",
        "sevas_summary": "Nitya Kalyanam, Chandana Lepana Darshan, Astottara",
        "crowd_level": "Low",
        "crowd_wait_time": "~30 mins",
        "free_stay_available": False,
        "hotel_start_price": 1200,
        "description": "Ancient hill temple where the Lord is continuously covered in sandalwood paste, showing his true form only on Akshaya Tritiya."
    },
    {
        "id": "yadagirigutta-narasimha",
        "name": "Yadagirigutta Sri Lakshmi Narasimha Swamy",
        "telugu_name": "యాదగిరిగుట్ట శ్రీ లక్ష్మీ నరసింహ స్వామి దేవాలయం",
        "hindi_name": "यादाद्री नरसिंह स्वामी मंदिर",
        "deity": "Sri Lakshmi Narasimha Swamy",
        "location": "Yadadri Bhuvanagiri, Telangana",
        "distance_km": 65,
        "image_url": "https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?w=600&auto=format&fit=crop&q=80",
        "is_open": True,
        "timings": "4:00 AM - 9:45 PM",
        "sevas_summary": "Nizhabhishekam, Sudarshana Homam, Nitya Kalyanam",
        "crowd_level": "Moderate",
        "crowd_wait_time": "~1.2 hrs",
        "free_stay_available": True,
        "hotel_start_price": 1100,
        "description": "Magnificent newly-rebuilt black granite temple architecture near Hyderabad, consecrated to Lord Narasimha."
    }
]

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

@app.get("/api/temples/nearby", response_model=List[TempleItem])
def get_nearby_temples(
    lat: Optional[float] = None,
    lon: Optional[float] = None,
    q: Optional[str] = Query(None, description="Search by name, deity, or place")
):
    results = TEMPLES
    if q:
        query = q.lower()
        results = [
            t for t in results
            if query in t.name.lower()
            or query in t.location.lower()
            or query in t.deity.lower()
            or (t.telugu_name and query in t.telugu_name.lower())
        ]
    return results

@app.get("/api/temples/{temple_id}", response_model=TempleItem)
def get_temple(temple_id: str):
    for t in TEMPLES:
        if t.id == temple_id:
            return t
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
