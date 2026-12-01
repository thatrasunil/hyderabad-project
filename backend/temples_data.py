import json
import math
import re
from datetime import datetime, timezone, timedelta
from pathlib import Path
from typing import Any, Dict, List, Optional

MASTER_JSON_PATH = (
    Path(__file__).resolve().parent.parent / "frontend" / "src" / "data" / "temples_master.json"
)

IST = timezone(timedelta(hours=5, minutes=30))


def load_master_data() -> Dict[str, Any]:
    with MASTER_JSON_PATH.open("r", encoding="utf-8") as f:
        return json.load(f)


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> int:
    radius_km = 6371.0
    d_lat = math.radians(lat2 - lat1)
    d_lon = math.radians(lon2 - lon1)
    a = (
        math.sin(d_lat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(d_lon / 2) ** 2
    )
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return round(radius_km * c)


def _parse_time_to_minutes(time_str: str) -> Optional[int]:
    match = re.match(r"^\s*(\d{1,2}):(\d{2})\s*(AM|PM)\s*$", time_str, re.IGNORECASE)
    if not match:
        return None
    hour = int(match.group(1))
    minute = int(match.group(2))
    period = match.group(3).upper()
    if period == "AM":
        hour = 0 if hour == 12 else hour
    else:
        hour = hour if hour == 12 else hour + 12
    return hour * 60 + minute


def compute_opening_status(regular_timings: Optional[str]) -> Dict[str, Any]:
    """Compute opening status from regular_timings in IST; never default to open when unverified."""
    if not regular_timings or "-" not in regular_timings:
        return {"is_open": None, "opening_status": "unverified"}

    parts = regular_timings.split("-", 1)
    start_min = _parse_time_to_minutes(parts[0])
    end_min = _parse_time_to_minutes(parts[1])
    if start_min is None or end_min is None:
        return {"is_open": None, "opening_status": "unverified"}

    now_ist = datetime.now(IST)
    now_min = now_ist.hour * 60 + now_ist.minute
    is_open = start_min <= now_min <= end_min
    return {
        "is_open": is_open,
        "opening_status": "open" if is_open else "closed",
    }


def matches_temple_query(temple: Dict[str, Any], query: str) -> bool:
    q = query.strip().lower()
    if not q:
        return True
    haystack: List[str] = [
        temple.get("official_name") or "",
        temple.get("display_name") or "",
        temple.get("name") or "",
        temple.get("deity") or "",
        temple.get("location") or "",
        temple.get("village_or_town") or "",
        temple.get("district") or "",
        temple.get("state") or "",
        temple.get("telugu_name") or "",
        temple.get("hindi_name") or "",
        *(temple.get("aliases") or []),
    ]
    return any(q in item.lower() for item in haystack)
