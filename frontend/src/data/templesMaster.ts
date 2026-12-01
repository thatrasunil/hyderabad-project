import masterData from "./temples_master.json";
import { Coordinates, OpeningStatus, TempleItem } from "@/types";
import { getTempleImageRecord } from "./templeImages";

export const TEMPLE_CATEGORIES = [
  { id: "all", label: "All Temples" },
  { id: "venkateswara", label: "Lord Venkateswara / Balaji" },
  { id: "shiva", label: "Lord Shiva" },
  { id: "vishnu", label: "Lord Vishnu" },
  { id: "shakti", label: "Goddess / Shakti" },
  { id: "ganesha", label: "Lord Ganesha" },
  { id: "hanuman", label: "Lord Hanuman" },
  { id: "other", label: "Other Deities" },
] as const;

export type TempleCategoryId = (typeof TEMPLE_CATEGORIES)[number]["id"];

export const FALLBACK_TEMPLE_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" fill="none">
      <rect width="400" height="260" fill="#FDF3E7"/>
      <path d="M200 32L245 86H155L200 32Z" fill="#D97706"/>
      <rect x="165" y="86" width="70" height="36" rx="2" fill="#B45309"/>
      <rect x="145" y="122" width="110" height="44" rx="2" fill="#92400E"/>
      <rect x="125" y="166" width="150" height="58" rx="4" fill="#78350F"/>
      <rect x="184" y="182" width="32" height="42" rx="16" fill="#FEF3C7"/>
      <text x="200" y="246" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#78350F">Sacred Temple Shrine</text>
    </svg>`
  );

function parseTimeToMinutes(timeStr: string): number | null {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === "AM") {
    hour = hour === 12 ? 0 : hour;
  } else {
    hour = hour === 12 ? 12 : hour + 12;
  }
  return hour * 60 + minute;
}

export function computeOpeningStatus(
  regularTimings?: string | null
): { is_open: boolean | null; opening_status: OpeningStatus } {
  if (!regularTimings || !regularTimings.includes("-")) {
    return { is_open: null, opening_status: "unverified" };
  }
  const [startRaw, endRaw] = regularTimings.split("-", 2);
  const startMin = parseTimeToMinutes(startRaw);
  const endMin = parseTimeToMinutes(endRaw);
  if (startMin === null || endMin === null) {
    return { is_open: null, opening_status: "unverified" };
  }

  // Compute current time in IST (UTC+05:30)
  const now = new Date();
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const istMinutes = (utcMinutes + 330) % (24 * 60);
  const isOpen = istMinutes >= startMin && istMinutes <= endMin;
  return {
    is_open: isOpen,
    opening_status: isOpen ? "open" : "closed",
  };
}

export function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export function enrichTemple(
  temple: TempleItem,
  userCoords?: Coordinates | null
): TempleItem {
  const status = computeOpeningStatus(temple.regular_timings);
  const distance_km =
    userCoords && temple.coordinates
      ? haversineKm(
          userCoords.lat,
          userCoords.lon,
          temple.coordinates.lat,
          temple.coordinates.lon
        )
      : temple.distance_km ?? null;

  const imgRecord = getTempleImageRecord(temple.temple_id || temple.id);
  const resolvedImage = imgRecord
    ? imgRecord.verification_status === "verified" && imgRecord.image_url
      ? imgRecord.image_url
      : FALLBACK_TEMPLE_IMAGE
    : temple.image_url || FALLBACK_TEMPLE_IMAGE;

  return {
    ...temple,
    image: resolvedImage,
    image_url: resolvedImage,
    image_record: imgRecord,
    is_open: status.is_open,
    opening_status: status.opening_status,
    distance_km,
  };
}

export function matchesTempleQuery(temple: TempleItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const fields = [
    temple.official_name,
    temple.display_name,
    temple.name,
    temple.deity,
    temple.location,
    temple.village_or_town,
    temple.district,
    temple.state,
    temple.telugu_name ?? "",
    temple.hindi_name ?? "",
    ...(temple.aliases ?? []),
  ];
  return fields.some((field) => field.toLowerCase().includes(q));
}

export function matchesTempleCategory(
  temple: TempleItem,
  category: string
): boolean {
  if (!category || category === "all") return true;
  const catLower = category.toLowerCase();
  if (temple.categories?.some((c) => c.toLowerCase() === catLower)) {
    return true;
  }
  return temple.deity.toLowerCase().includes(catLower);
}

export const MASTER_TEMPLES: TempleItem[] = (
  masterData.temples as unknown as TempleItem[]
).map((t) => enrichTemple(t));

export const MASTER_ORGANIZATIONS = masterData.organizations;
