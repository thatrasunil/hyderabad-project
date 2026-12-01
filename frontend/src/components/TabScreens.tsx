"use client";

import React, { useState } from "react";
import {
  MapPin,
  Clock,
  Star,
  CheckCircle2,
  Check,
  Bed,
  Building2,
  Car,
  Phone,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Search,
  AlertTriangle,
  XCircle,
  X,
} from "lucide-react";
import { TempleItem, SevaItem, StayItem, CabItem } from "@/types";
import {
  TEMPLE_CATEGORIES,
  FALLBACK_TEMPLE_IMAGE,
  matchesTempleCategory,
} from "@/data/templesMaster";

// ------------------- Temples Screen -------------------
export const TemplesTabScreen: React.FC<{
  temples: TempleItem[];
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  isLoading?: boolean;
  errorMessage?: string | null;
  onSelectTemple: (t: TempleItem) => void;
  onBookSeva: (templeId: string) => void;
}> = ({
  temples,
  searchQuery = "",
  onSearchChange,
  isLoading = false,
  errorMessage = null,
  onSelectTemple,
  onBookSeva,
}) => {
  const [filterDeity, setFilterDeity] = useState<string>("all");

  const filtered = temples.filter((t) =>
    matchesTempleCategory(t, filterDeity)
  );

  return (
    <div className="w-full px-4 md:px-0 py-3 md:py-0 space-y-3 md:space-y-5 pb-20 md:pb-8">
      <div className="flex items-center justify-between md:hidden">
        <div>
          <h2 className="text-base font-bold text-stone-900 font-serif">
            Sacred Temples Directory
          </h2>
          <p className="text-[11px] text-stone-500">
            {filtered.length} {filtered.length === 1 ? "temple" : "temples"} • Timings, locations &amp; divine rituals
          </p>
        </div>
      </div>

      {/* Desktop Search & Filter Toolbar */}
      <div className="md:bg-white md:rounded-2xl md:p-4 md:border md:border-[#EFE5D8] md:shadow-card-subtle space-y-3">
        <div className="md:flex md:items-center md:justify-between md:gap-4">
          {/* Directory Search Input */}
          {onSearchChange && (
            <div className="relative md:flex-1 md:max-w-md">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search temple, alias, deity, town or district..."
                aria-label="Search Sacred Temples Directory"
                className="w-full pl-8 pr-8 py-2 md:py-2.5 bg-white border border-amber-200/80 rounded-xl text-xs md:text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          <p className="hidden md:block text-xs font-semibold text-[#6E5E52]">
            Showing <span className="text-[#291E14] font-bold">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "temple" : "temples"}
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-1.5 md:gap-2 overflow-x-auto md:overflow-visible md:flex-wrap no-scrollbar py-1 md:py-0">
          {TEMPLE_CATEGORIES.map((chip) => (
            <button
              key={chip.id}
              onClick={() => setFilterDeity(chip.id)}
              className={`px-3 py-1 md:px-3.5 md:py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                filterDeity === chip.id
                  ? "bg-orange-600 text-white shadow-sm"
                  : "bg-white text-stone-600 border border-stone-200 hover:border-amber-300"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Optional Loading / Fallback Notice */}
      {isLoading && (
        <div className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
          Refreshing temple directory...
        </div>
      )}
      {errorMessage && (
        <div className="text-[11px] text-stone-600 bg-stone-100 border border-stone-200 rounded-xl px-3 py-2">
          {errorMessage}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && filtered.length === 0 && (
        <div className="bg-white rounded-2xl p-6 border border-amber-200/80 text-center space-y-2">
          <p className="text-xs font-bold text-stone-800">
            No temples matched your search or category filter.
          </p>
          <p className="text-[11px] text-stone-500">
            Try searching by common name, official name, deity, or town (e.g., Kanipakam, Srisailam, Tirupati).
          </p>
          {(searchQuery || filterDeity !== "all") && (
            <button
              type="button"
              onClick={() => {
                setFilterDeity("all");
                onSearchChange?.("");
              }}
              className="px-3 py-1.5 bg-orange-600 text-white text-xs font-semibold rounded-lg"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      {/* List / Desktop Grid */}
      <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-2 xl:grid-cols-3 md:gap-5">
        {filtered.map((temple) => {
          const status = temple.opening_status ?? (temple.is_open === true ? "open" : temple.is_open === false ? "closed" : "unverified");
          return (
            <div
              key={temple.temple_id || temple.id}
              onClick={() => onSelectTemple(temple)}
              className="bg-white rounded-2xl p-3 md:p-4 border border-amber-200/80 shadow-sm flex flex-col sm:flex-row md:flex-col gap-3 hover:shadow-md hover:border-[#E2B78A] transition-all cursor-pointer"
            >
              <div className="relative w-full sm:w-28 md:w-full h-32 sm:h-28 md:h-48 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
                <img
                  src={temple.image_url || temple.image}
                  alt={temple.display_name || temple.name}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.src !== FALLBACK_TEMPLE_IMAGE) {
                      img.src = FALLBACK_TEMPLE_IMAGE;
                    }
                  }}
                  className="w-full h-full object-cover"
                />
                {temple.distance_km != null && (
                  <span className="absolute top-2 left-2 bg-black/60 text-white text-[10px] md:text-xs font-semibold px-2 py-0.5 rounded-full backdrop-blur-xs flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5 text-amber-400" />
                    {temple.distance_km} km
                  </span>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-1.5">
                    <h3 className="text-xs sm:text-sm md:text-base font-bold text-stone-900 leading-snug">
                      {temple.display_name || temple.name}
                    </h3>
                    {status === "open" && (
                      <span className="inline-flex items-center gap-0.5 bg-emerald-50 text-emerald-700 text-[9px] md:text-[11px] font-bold px-1.5 md:px-2 py-0.5 rounded-full border border-emerald-200 flex-shrink-0">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        Open
                      </span>
                    )}
                    {status === "closed" && (
                      <span className="inline-flex items-center gap-0.5 bg-rose-50 text-rose-700 text-[9px] md:text-[11px] font-bold px-1.5 md:px-2 py-0.5 rounded-full border border-rose-200 flex-shrink-0">
                        <XCircle className="w-2.5 h-2.5" />
                        Closed
                      </span>
                    )}
                    {status === "unverified" && (
                      <span className="inline-flex items-center gap-0.5 bg-stone-100 text-stone-600 text-[9px] md:text-[11px] font-bold px-1.5 md:px-2 py-0.5 rounded-full border border-stone-200 flex-shrink-0">
                        <Clock className="w-2.5 h-2.5" />
                        Unverified
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] md:text-xs text-amber-800 font-medium mt-0.5 md:mt-1">
                    {temple.deity} • {temple.location}
                  </p>
                  {temple.verification_status === "needs_confirmation" && (
                    <span className="inline-flex items-center gap-1 mt-1 bg-amber-50 text-amber-800 border border-amber-300 text-[9px] font-semibold px-2 py-0.5 rounded-full">
                      <AlertTriangle className="w-2.5 h-2.5 text-amber-600" />
                      Confirmation needed (Avanigadda / Mopidevi)
                    </span>
                  )}
                  <p className="text-[10px] md:text-xs text-stone-500 mt-1 md:mt-2 line-clamp-2 md:line-clamp-3">
                    {temple.description}
                  </p>
                </div>

                <div className="mt-2 md:mt-3 pt-2 md:pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                  <div className="text-[10px] md:text-xs text-stone-600 flex items-center gap-1 min-w-0">
                    <Clock className="w-3 h-3 text-amber-600 flex-shrink-0" />
                    <span className="truncate">{temple.regular_timings || temple.timings}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookSeva(temple.id);
                    }}
                    className="px-2.5 py-1 md:px-3 md:py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-[10px] md:text-xs rounded-lg border border-amber-200 transition-colors flex-shrink-0"
                  >
                    View Sevas &rarr;
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ------------------- Sevas Screen -------------------
export const SevasTabScreen: React.FC<{
  sevas: SevaItem[];
  onSelectSeva: (s: SevaItem) => void;
}> = ({ sevas, onSelectSeva }) => {
  return (
    <div className="w-full px-4 md:px-0 py-3 md:py-0 space-y-3 md:space-y-5 pb-20 md:pb-8">
      <div className="md:hidden">
        <h2 className="text-base font-bold text-stone-900 font-serif">
          Temple Sevas & Archanas
        </h2>
        <p className="text-[11px] text-stone-500">
          Book sacred rituals, homams & special darshan tokens
        </p>
      </div>

      <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-2 xl:grid-cols-3 md:gap-5">
        {sevas.map((seva) => (
          <div
            key={seva.id}
            className="bg-white rounded-2xl p-3.5 md:p-5 border border-amber-200/80 shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] md:text-xs font-semibold text-orange-700 uppercase tracking-wider">
                  {seva.temple_name}
                </span>
                <h3 className="text-xs sm:text-sm md:text-base font-bold text-stone-900 mt-0.5">
                  {seva.seva_name}
                </h3>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-xs sm:text-sm md:text-base font-extrabold text-stone-900">
                  ₹{seva.price_inr}
                </span>
                <span className="block text-[9px] md:text-[11px] text-emerald-700 font-semibold">
                  {seva.availability_status}
                </span>
              </div>
            </div>

            <p className="text-[11px] md:text-xs text-stone-600 mt-2 leading-relaxed">{seva.description}</p>
            <p className="hidden md:block text-xs text-stone-500 mt-2">
              <strong className="text-stone-700">Timing:</strong> {seva.timing}
            </p>

            <div className="mt-3 pt-2 md:pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
              <div className="text-[10px] md:text-xs text-stone-500">
                <span className="font-semibold text-stone-700">Prasadam:</span>{" "}
                {seva.prasad_included}
              </div>
              <button
                onClick={() => onSelectSeva(seva)}
                className="px-3 py-1.5 md:px-4 md:py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold text-[11px] md:text-xs rounded-lg shadow-sm transition-colors flex-shrink-0"
              >
                Book Seva
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ------------------- Stays Screen -------------------
export const StaysTabScreen: React.FC<{
  stays: StayItem[];
}> = ({ stays }) => {
  const [filterType, setFilterType] = useState<string>("all");

  const filtered = stays.filter((s) => {
    if (filterType === "all") return true;
    return s.type.toLowerCase().includes(filterType.toLowerCase());
  });

  return (
    <div className="w-full px-4 md:px-0 py-3 md:py-0 space-y-3 md:space-y-5 pb-20 md:pb-8">
      <div className="md:hidden">
        <h2 className="text-base font-bold text-stone-900 font-serif">
          Pilgrim Accommodations
        </h2>
        <p className="text-[11px] text-stone-500">
          Verified Free Dharmashalas (Satrams) & Budget Hotels
        </p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1 bg-stone-200/70 p-1 rounded-xl md:max-w-md">
        <button
          onClick={() => setFilterType("all")}
          className={`py-1 md:py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            filterType === "all" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"
          }`}
        >
          All Stays
        </button>
        <button
          onClick={() => setFilterType("Satram")}
          className={`py-1 md:py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            filterType === "Satram" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"
          }`}
        >
          Free Satram
        </button>
        <button
          onClick={() => setFilterType("Hotel")}
          className={`py-1 md:py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            filterType === "Hotel" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"
          }`}
        >
          Hotels
        </button>
      </div>

      <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-2 xl:grid-cols-3 md:gap-5">
        {filtered.map((stay) => (
          <div
            key={stay.id}
            className="bg-white rounded-2xl p-3.5 md:p-5 border border-amber-200/80 shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                  {stay.type}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-stone-900 mt-1">
                  {stay.name}
                </h3>
                <p className="text-[10px] text-stone-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-stone-400" />
                  {stay.distance_to_temple}
                </p>
              </div>

              <div className="text-right">
                <div className="text-sm font-extrabold text-stone-900">
                  {stay.price_per_night === 0 ? "FREE" : `₹${stay.price_per_night}`}
                </div>
                <span className="text-[10px] text-stone-500">per night</span>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {stay.amenities.map((a, i) => (
                <span
                  key={i}
                  className="text-[9px] bg-stone-100 text-stone-600 font-medium px-2 py-0.5 rounded-md flex items-center gap-1"
                >
                  <Check className="w-2.5 h-2.5 text-emerald-600 stroke-[3]" />
                  <span>{a}</span>
                </span>
              ))}
            </div>

            <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between">
              <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Verified Devasthanam Partner
              </span>
              <a
                href={`tel:${stay.contact_phone}`}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-[11px] rounded-lg flex items-center gap-1 transition-colors"
              >
                <Phone className="w-3 h-3" />
                Call Helpdesk
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ------------------- Cabs Screen -------------------
export const CabsTabScreen: React.FC<{
  cabs: CabItem[];
}> = ({ cabs }) => {
  return (
    <div className="w-full px-4 md:px-0 py-3 md:py-0 space-y-3 md:space-y-5 pb-20 md:pb-8">
      <div className="md:hidden">
        <h2 className="text-base font-bold text-stone-900 font-serif">
          Pilgrim Cab Services
        </h2>
        <p className="text-[11px] text-stone-500">
          Direct verified cabs from Hyderabad, Tirupati & Renigunta
        </p>
      </div>

      <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-2 xl:grid-cols-3 md:gap-5">
        {cabs.map((cab) => (
          <div
            key={cab.id}
            className="bg-white rounded-2xl p-3.5 md:p-5 border border-indigo-100 shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-stone-900">
                    {cab.vehicle_type}
                  </h3>
                  <p className="text-[10px] text-stone-500">{cab.operator_name}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs sm:text-sm font-extrabold text-stone-900">
                  ₹{cab.rate_per_km}/km
                </span>
                <span className="text-[9px] text-indigo-700 font-semibold flex items-center justify-end gap-0.5">
                  <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400 inline" />
                  <span>{cab.rating} (400+ Trips)</span>
                </span>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {cab.features.map((f, i) => (
                <span
                  key={i}
                  className="text-[9px] bg-indigo-50 text-indigo-700 font-medium px-2 py-0.5 rounded-md flex items-center gap-1"
                >
                  <Check className="w-2.5 h-2.5 text-indigo-600 stroke-[3]" />
                  <span>{f}</span>
                </span>
              ))}
            </div>

            <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between">
              <div className="text-[10px] text-stone-600">
                Capacity: <strong>{cab.capacity}</strong>
              </div>
              <a
                href={`tel:${cab.phone}`}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] rounded-lg flex items-center gap-1 transition-colors"
              >
                <Phone className="w-3 h-3" />
                Book & Call
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ------------------- Pilgrimage Circuits Screen -------------------
export const CircuitsTabScreen: React.FC<{
  temples: TempleItem[];
  onSelectTemple: (t: TempleItem) => void;
  onBookSeva: () => void;
}> = ({ temples, onSelectTemple, onBookSeva }) => {
  const circuits = [
    {
      id: "tirupati-triad",
      title: "Tirupati Divine Triad",
      region: "Tirupati & Chittoor Districts",
      duration: "2 Days • Recommended",
      description:
        "Begin with Tirumala Sri Venkateswara Swamy darshan, proceed to Srikalahasti for Rahu-Ketu Puja, and seek blessings at Kanipakam Swayambhu Vinayaka Temple.",
      templeIds: ["tirumala-balaji", "srikalahasti-temple", "kanipakam-vinayaka"],
    },
    {
      id: "nallamala-trail",
      title: "Nallamala & Rayalaseema Sacred Trail",
      region: "Nandyal & Kurnool Districts",
      duration: "2–3 Days",
      description:
        "Combine Srisailam Mallikarjuna Jyotirlinga & Bhramaramba Shakti Peetha with Mahanandi and Ahobilam Narasimha shrines.",
      templeIds: ["srisailam-mallikarjuna", "mahanandi-temple", "ahobilam-narasimha"],
    },
    {
      id: "coastal-circuit",
      title: "Coastal Andhra Sacred Circuit",
      region: "Vijayawada • Annavaram • Visakhapatnam",
      duration: "2–3 Days",
      description:
        "Visit Kanaka Durga on Indrakeeladri Hill, Sri Veera Venkata Satyanarayana Swamy at Annavaram, and Simhachalam Varaha Lakshmi Narasimha Temple.",
      templeIds: [
        "kanaka-durga-vijayawada",
        "annavaram-satyanarayana",
        "varaha-lakshmi-narasimha",
      ],
    },
  ];

  return (
    <div className="w-full px-4 md:px-0 py-3 md:py-0 space-y-5 pb-20 md:pb-8">
      <div className="md:hidden">
        <h2 className="text-base font-bold text-stone-900 font-serif">
          Pilgrimage Circuits
        </h2>
        <p className="text-[11px] text-stone-500">
          Curated multi-temple routes from verified shrines
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {circuits.map((circuit) => {
          const stops = circuit.templeIds
            .map((id) => temples.find((t) => t.id === id || t.temple_id === id))
            .filter((t): t is TempleItem => Boolean(t));

          return (
            <div
              key={circuit.id}
              className="bg-white rounded-2xl p-5 border border-[#EFE5D8] shadow-card-subtle flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#9A4D1A] bg-[#FAF4EA] px-2.5 py-0.5 rounded-full border border-[#EFE5D8]">
                    {circuit.duration}
                  </span>
                  <span className="text-[11px] text-[#6E5E52] font-medium">
                    {circuit.region}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#291E14] font-serif mt-3">
                  {circuit.title}
                </h3>
                <p className="text-xs text-[#6E5E52] mt-1.5 leading-relaxed">
                  {circuit.description}
                </p>

                <div className="mt-4 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#96867A]">
                    Temple Stops ({stops.length})
                  </p>
                  {stops.map((stop, idx) => (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => onSelectTemple(stop)}
                      className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#FFF3E6] border border-[#EFE5D8] text-left transition-colors group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-6 h-6 rounded-full bg-[#C84411] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#291E14] truncate group-hover:text-[#C84411]">
                            {stop.display_name || stop.name}
                          </p>
                          <p className="text-[11px] text-[#6E5E52] truncate">
                            {stop.village_or_town} • {stop.regular_timings || stop.timings}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#C84411] flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={onBookSeva}
                className="mt-5 w-full py-2.5 bg-[#C84411] hover:bg-[#B23B0D] text-white text-xs font-bold rounded-xl transition-colors"
              >
                Book Sevas for Circuit &rarr;
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
