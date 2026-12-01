"use client";

import React, { useRef } from "react";
import {
  Search,
  Mic,
  X,
  Flame,
  MapPin,
  Clock,
  Star,
  ChevronLeft,
  ChevronRight,
  Users,
  Bed,
  Building,
  Car,
  Check,
  Sparkles,
  Compass,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { TempleItem, SevaItem, StayItem, CabItem, CrowdUpdate } from "@/types";
import { TabType } from "@/components/BottomNav";
import { FALLBACK_TEMPLE_IMAGE } from "@/data/templesMaster";
import { TEMPLE_IMAGE_MAP } from "@/data/templeImages";

interface DesktopHomeProps {
  temples: TempleItem[];
  featuredTemple?: TempleItem;
  sevas: SevaItem[];
  stays: StayItem[];
  cabs: CabItem[];
  crowdData: CrowdUpdate;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onVoiceSearch: () => void;
  onSelectTemple: (t: TempleItem) => void;
  onSelectSeva: (s: SevaItem) => void;
  onNavigateTab: (tab: TabType) => void;
  onOpenCrowdModal: () => void;
}

const QUICK_SEARCHES = ["Tirumala", "Srikalahasti", "Kanipakam", "Srisailam", "Simhachalam"];

export const DesktopHome: React.FC<DesktopHomeProps> = ({
  temples,
  featuredTemple,
  sevas,
  stays,
  cabs,
  crowdData,
  searchQuery,
  onSearchChange,
  onVoiceSearch,
  onSelectTemple,
  onSelectSeva,
  onNavigateTab,
  onOpenCrowdModal,
}) => {
  const templesScrollRef = useRef<HTMLDivElement>(null);

  const scrollTemples = (direction: "left" | "right") => {
    if (!templesScrollRef.current) return;
    templesScrollRef.current.scrollBy({
      left: direction === "left" ? -560 : 560,
      behavior: "smooth",
    });
  };

  const freeStaysCount = stays.filter((s) => s.price_per_night === 0).length;
  const paidStays = stays.filter((s) => s.price_per_night > 0);
  const minPaidPrice = paidStays.length
    ? Math.min(...paidStays.map((s) => s.price_per_night))
    : 1000;
  const minCabRate = cabs.length
    ? Math.min(...cabs.map((c) => c.rate_per_km))
    : 12;

  const circuits = [
    {
      title: "Tirupati Divine Triad",
      duration: "2 Days • Chittoor & Tirupati",
      templeIds: ["tirumala-balaji", "srikalahasti-temple", "kanipakam-vinayaka"],
      highlights: "Venkateswara Darshan, Rahu-Ketu Puja & Swayambhu Vinayaka",
    },
    {
      title: "Nallamala & Rayalaseema Trail",
      duration: "2–3 Days • Kurnool & Nandyal",
      templeIds: ["srisailam-mallikarjuna", "mahanandi-temple", "ahobilam-narasimha"],
      highlights: "Jyotirlinga & Shakti Peetha with sacred Nava Narasimha shrines",
    },
    {
      title: "Coastal Andhra Sacred Circuit",
      duration: "2 Days • Vijayawada to Vizag",
      templeIds: ["kanaka-durga-vijayawada", "annavaram-satyanarayana", "varaha-lakshmi-narasimha"],
      highlights: "Indrakeeladri Shakti Peetha, Ratnagiri & Simhachalam",
    },
  ];

  return (
    <div className="hidden md:block w-full min-w-0 space-y-8">
      {/* Hero Section */}
      <section className="relative rounded-2xl overflow-hidden border border-[#EFE5D8] bg-gradient-to-r from-[#FCECD8] via-[#F9E1C4] to-[#FAF6EE] shadow-temple">
        {/* Sunlit Temple Gopuram Background */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <div
            className="w-full h-full bg-cover bg-right opacity-45 mix-blend-multiply"
            style={{
              backgroundImage: `url('${TEMPLE_IMAGE_MAP["tirumala-balaji"]?.image_url || ""}')`,
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 42%, rgba(0,0,0,0.85) 85%, rgba(0,0,0,1) 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 42%, rgba(0,0,0,0.85) 85%, rgba(0,0,0,1) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#E8D5BD] text-[11px] font-bold text-[#B84010] uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Plan • Pray • Proceed
            </span>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-[#1F1A14] tracking-tight font-serif">
              Welcome, Pilgrim!
            </h1>
            <p className="text-sm lg:text-base text-[#52463B] mt-2 font-medium leading-relaxed max-w-xl">
              Your smart companion for a peaceful temple visit — explore verified darshan timings,
              live queue status, sacred sevas, satrams, and pilgrim cabs.
            </p>

            {/* Prominent Desktop Search */}
            <div className="mt-5 relative flex items-center max-w-xl">
              <Search className="w-4 h-4 text-[#8C7E72] absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by temple name, deity, town, or district..."
                aria-label="Search temples on dashboard"
                className="w-full bg-white text-[#1F1A14] placeholder-[#8C7E72] text-sm pl-11 pr-20 py-3.5 rounded-full border border-[#E8DCCB] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C] transition-all font-medium"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-11 p-1 text-[#8C7E72] hover:text-[#1F1A14]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onVoiceSearch}
                aria-label="Quick voice sample search"
                title="Try sample search: Tirumala"
                className="absolute right-3.5 p-1.5 text-[#8C7E72] hover:text-[#EA580C] transition-colors"
              >
                <Mic className="w-4 h-4 stroke-[2.2]" />
              </button>
            </div>

            {/* Quick Search Chips */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#6E5E52]">Popular:</span>
              {QUICK_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => onSearchChange(searchQuery === term ? "" : term)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                    searchQuery.toLowerCase() === term.toLowerCase()
                      ? "bg-[#C84411] text-white"
                      : "bg-white/80 hover:bg-white text-[#52463B] border border-[#E8D5BD]"
                  }`}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Right Quick Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:w-64 flex-shrink-0">
            <button
              type="button"
              onClick={() => onNavigateTab("temples")}
              className="bg-white/90 hover:bg-white backdrop-blur-xs rounded-xl p-4 border border-[#EFE5D8] text-left shadow-xs transition-all"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#96867A]">
                Verified Directory
              </p>
              <p className="text-2xl font-extrabold text-[#291E14] mt-1">
                {temples.length} Temples
              </p>
              <p className="text-xs text-[#C84411] font-semibold mt-1 flex items-center gap-1">
                Browse All <ChevronRight className="w-3.5 h-3.5" />
              </p>
            </button>

            <button
              type="button"
              onClick={onOpenCrowdModal}
              className="bg-white/90 hover:bg-white backdrop-blur-xs rounded-xl p-4 border border-[#EFE5D8] text-left shadow-xs transition-all"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#96867A]">
                Tirumala Live Queue
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-extrabold text-[#291E14]">
                  ~{Math.round((crowdData.current_wait_minutes / 60) * 10) / 10} hrs
                </span>
                <span className="text-xs font-bold text-[#15803D] bg-[#DCFCE7] px-2 py-0.5 rounded-full">
                  {crowdData.current_status}
                </span>
              </div>
              <p className="text-xs text-[#6E5E52] mt-1">
                {crowdData.compartments_full}/31 compartments occupied
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Famous Temples Near You - Side-Scrolling Carousel */}
      <section className="w-full min-w-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#EA580C] fill-[#EA580C]" />
            <div>
              <h2 className="text-xl font-bold text-[#291E14] font-serif">
                Famous Temples Near You
              </h2>
              <p className="text-xs text-[#6E5E52]">
                Click any shrine for virtual darshan, timings &amp; official portal details
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {temples.length > 0 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollTemples("left")}
                  aria-label="Scroll temples left"
                  className="p-1.5 rounded-full bg-white border border-[#EFE5D8] text-[#52463B] hover:border-[#C84411] hover:text-[#C84411] shadow-2xs transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTemples("right")}
                  aria-label="Scroll temples right"
                  className="p-1.5 rounded-full bg-white border border-[#EFE5D8] text-[#52463B] hover:border-[#C84411] hover:text-[#C84411] shadow-2xs transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => onNavigateTab("temples")}
              className="text-sm font-bold text-[#C84411] hover:text-[#EA580C] flex items-center gap-1 transition-colors"
            >
              <span>See All Temples</span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>

        {temples.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-[#EFE5D8] text-center">
            <p className="text-sm font-bold text-[#291E14]">
              No temples matched &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="mt-3 px-4 py-2 bg-[#C84411] text-white text-xs font-bold rounded-lg"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div
            ref={templesScrollRef}
            className="w-full max-w-full flex gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
          >
            {temples.slice(0, 12).map((temple) => {
              const status =
                temple.opening_status ??
                (temple.is_open === true
                  ? "open"
                  : temple.is_open === false
                  ? "closed"
                  : "unverified");
              return (
                <div
                  key={temple.temple_id || temple.id}
                  onClick={() => onSelectTemple(temple)}
                  className="w-[250px] lg:w-[265px] flex-shrink-0 snap-start bg-white rounded-2xl border border-[#EFE5D8] shadow-card-subtle hover:shadow-md hover:border-[#E2B78A] transition-all cursor-pointer overflow-hidden flex flex-col group"
                >
                  <div className="relative h-40 w-full bg-stone-100 overflow-hidden">
                    <img
                      src={temple.image_url || temple.image}
                      alt={temple.display_name || temple.name}
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src !== FALLBACK_TEMPLE_IMAGE) {
                          img.src = FALLBACK_TEMPLE_IMAGE;
                        }
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {temple.distance_km != null && (
                      <span className="absolute top-2.5 left-2.5 bg-black/65 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full backdrop-blur-xs flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-amber-400" />
                        {temple.distance_km} km
                      </span>
                    )}
                    <span className="absolute top-2.5 right-2.5">
                      {status === "open" && (
                        <span className="inline-flex items-center gap-1 bg-[#DCFCE7] text-[#15803D] text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                          <CheckCircle2 className="w-3 h-3" />
                          Open
                        </span>
                      )}
                      {status === "closed" && (
                        <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                          <XCircle className="w-3 h-3" />
                          Closed
                        </span>
                      )}
                    </span>
                  </div>

                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-[#291E14] leading-snug group-hover:text-[#C84411] transition-colors">
                        {temple.display_name || temple.name}
                      </h3>
                      <p className="text-xs text-[#9A4D1A] font-medium mt-1">
                        {temple.deity}
                      </p>
                      <p className="text-xs text-[#6E5E52] mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#C84411] flex-shrink-0" />
                        <span>
                          {temple.village_or_town}, {temple.district}
                        </span>
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between text-[11px] text-[#6E5E52]">
                      <span className="flex items-center gap-1 truncate pr-2">
                        <Clock className="w-3 h-3 text-[#D97706] flex-shrink-0" />
                        <span className="truncate">{temple.regular_timings || temple.timings}</span>
                      </span>
                      <span className="font-bold text-[#C84411] flex-shrink-0">
                        Darshan &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Featured Temple + Live Crowd Monitor Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {featuredTemple && (
          <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-[#EFE5D8] shadow-card-subtle flex flex-col sm:flex-row gap-5">
            <div
              onClick={() => onSelectTemple(featuredTemple)}
              className="w-full sm:w-52 h-48 sm:h-auto rounded-xl overflow-hidden bg-stone-100 flex-shrink-0 cursor-pointer group"
            >
              <img
                src={featuredTemple.image_url}
                alt={featuredTemple.name}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src !== FALLBACK_TEMPLE_IMAGE) {
                    img.src = FALLBACK_TEMPLE_IMAGE;
                  }
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="flex-1 flex flex-col justify-between min-w-0">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C84411]">
                      Featured Shrine
                    </span>
                    <h3
                      onClick={() => onSelectTemple(featuredTemple)}
                      className="text-lg font-bold text-[#291E14] font-serif cursor-pointer hover:text-[#C84411]"
                    >
                      {featuredTemple.name}
                    </h3>
                  </div>
                  {featuredTemple.opening_status === "open" && (
                    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] text-[#15803D] text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
                      Open Now
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#6E5E52] mt-2 line-clamp-2 leading-relaxed">
                  {featuredTemple.description}
                </p>

                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="bg-[#FAF7F2] rounded-xl p-2.5 border border-[#EFE5D8]">
                    <span className="text-[11px] text-[#6E5E52] font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                      Darshan Timings
                    </span>
                    <p className="text-xs font-bold text-[#291E14] mt-0.5">
                      {featuredTemple.timings}
                    </p>
                  </div>
                  <div className="bg-[#FAF7F2] rounded-xl p-2.5 border border-[#EFE5D8]">
                    <span className="text-[11px] text-[#6E5E52] font-medium flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                      Key Sevas
                    </span>
                    <p className="text-xs font-bold text-[#291E14] mt-0.5 truncate">
                      {featuredTemple.sevas_summary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectTemple(featuredTemple)}
                  className="px-4 py-2 bg-[#C84411] hover:bg-[#B23B0D] text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Virtual Darshan &amp; Details
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab("sevas")}
                  className="px-4 py-2 bg-[#FFF3E6] hover:bg-[#FDE6CC] text-[#C84411] border border-[#F5D9B8] text-xs font-bold rounded-xl transition-colors"
                >
                  View Sevas &rarr;
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Live Crowd Monitor Card */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#EFE5D8] shadow-card-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-[#FFF3E6] text-[#C84411]">
                  <Users className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#291E14] font-serif">
                    Live Crowd &amp; Queue Monitor
                  </h3>
                  <p className="text-xs text-[#6E5E52]">{crowdData.temple_name}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 bg-[#DCFCE7] text-[#15803D] text-xs font-bold px-2.5 py-1 rounded-full">
                {crowdData.current_status}
              </span>
            </div>

            <div className="mt-4 bg-[#FAF7F2] rounded-xl p-3.5 border border-[#EFE5D8]">
              <div className="flex justify-between items-center text-xs font-semibold text-[#52463B]">
                <span>Vaikuntam Compartments Occupied</span>
                <span className="text-[#C84411] font-bold">
                  {crowdData.compartments_full} / 31
                </span>
              </div>
              <div className="w-full bg-[#E8DCCB] h-2.5 rounded-full overflow-hidden mt-2">
                <div
                  className="bg-[#D97706] h-full rounded-full transition-all"
                  style={{ width: `${(crowdData.compartments_full / 31) * 100}%` }}
                />
              </div>
              <p className="text-xs text-[#6E5E52] mt-2.5">
                <strong>Best Time to Visit:</strong> {crowdData.best_time_to_visit}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCrowdModal}
            className="mt-4 w-full py-2.5 bg-[#FAF4EA] hover:bg-[#F5E9D6] text-[#C84411] border border-[#EFE5D8] text-xs font-bold rounded-xl transition-colors"
          >
            Open Full Queue Monitor &rarr;
          </button>
        </div>
      </section>

      {/* Pilgrim Services: Free Stay, Paid Stay, Cabs */}
      <section>
        <h2 className="text-xl font-bold text-[#291E14] font-serif mb-4">
          Pilgrim Stays &amp; Travel Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            onClick={() => onNavigateTab("stays")}
            className="bg-white rounded-2xl p-5 border border-[#EFE5D8] hover:border-[#E2B78A] shadow-card-subtle cursor-pointer transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-[#FFF3E6] text-[#EA580C]">
                  <Bed className="w-5 h-5" />
                </span>
                <span className="inline-flex items-center gap-1 bg-[#DCFCE7] text-[#15803D] text-xs font-bold px-2.5 py-0.5 rounded-full">
                  <Check className="w-3 h-3 stroke-[3]" />
                  {freeStaysCount} Verified Free
                </span>
              </div>
              <h3 className="text-base font-bold text-[#291E14] mt-3">
                Free Stay (Satrams)
              </h3>
              <p className="text-xs text-[#6E5E52] mt-1 leading-relaxed">
                Clean Devasthanam Dharmashalas with lockers, RO drinking water, and Annadanam access.
              </p>
            </div>
            <span className="mt-4 text-xs font-bold text-[#C84411]">
              View Free Stays &rarr;
            </span>
          </div>

          <div
            onClick={() => onNavigateTab("stays")}
            className="bg-white rounded-2xl p-5 border border-[#EFE5D8] hover:border-[#E2B78A] shadow-card-subtle cursor-pointer transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-[#FFF3E6] text-[#EA580C]">
                  <Building className="w-5 h-5" />
                </span>
                <span className="text-xs font-bold text-[#291E14] bg-[#FAF4EA] px-2.5 py-0.5 rounded-full border border-[#EFE5D8]">
                  From ₹{minPaidPrice}/night
                </span>
              </div>
              <h3 className="text-base font-bold text-[#291E14] mt-3">
                Paid Stay (Cottages &amp; Hotels)
              </h3>
              <p className="text-xs text-[#6E5E52] mt-1 leading-relaxed">
                TTD guest houses and budget pilgrim hotels near temple gates and foothills.
              </p>
            </div>
            <span className="mt-4 text-xs font-bold text-[#C84411]">
              View Rooms &amp; Cottages &rarr;
            </span>
          </div>

          <div
            onClick={() => onNavigateTab("cabs")}
            className="bg-[#F3F6FF] rounded-2xl p-5 border border-[#DCE4FF] hover:border-[#B6C7FF] shadow-card-subtle cursor-pointer transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-white text-[#2848C4] border border-[#DCE4FF]">
                  <Car className="w-5 h-5" />
                </span>
                <span className="text-xs font-bold text-[#2848C4] bg-white px-2.5 py-0.5 rounded-full border border-[#DCE4FF]">
                  From ₹{minCabRate}/km
                </span>
              </div>
              <h3 className="text-base font-bold text-[#291E14] mt-3">
                Verified Pilgrim Cabs
              </h3>
              <p className="text-xs text-[#52463B] mt-1 leading-relaxed">
                {cabs.length} verified operators for sedans, Innova Crysta &amp; 14-seater Tempo Travellers.
              </p>
            </div>
            <span className="mt-4 text-xs font-bold text-[#2848C4]">
              View Cab Operators &rarr;
            </span>
          </div>
        </div>
      </section>

      {/* Popular Sevas */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-[#291E14] font-serif">
              Popular Sevas &amp; Archanas
            </h2>
            <p className="text-xs text-[#6E5E52]">
              Book sacred rituals and special darshan slots directly
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("sevas")}
            className="text-sm font-bold text-[#C84411] hover:text-[#EA580C] flex items-center gap-1"
          >
            All Sevas &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {sevas.slice(0, 4).map((seva) => (
            <div
              key={seva.id}
              className="bg-white rounded-2xl p-4 border border-[#EFE5D8] shadow-card-subtle flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#C84411] uppercase tracking-wider">
                    {seva.temple_name}
                  </span>
                  <span className="text-sm font-extrabold text-[#291E14]">
                    ₹{seva.price_inr}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#291E14] mt-1">
                  {seva.seva_name}
                </h3>
                <p className="text-xs text-[#6E5E52] mt-1.5 line-clamp-2">
                  {seva.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#6E5E52] truncate">
                  {seva.timing}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectSeva(seva)}
                  className="px-3 py-1.5 bg-[#C84411] hover:bg-[#B23B0D] text-white text-xs font-bold rounded-lg flex-shrink-0 transition-colors"
                >
                  Book Seva
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Pilgrimage Circuits */}
      <section className="pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#C84411]" />
            <div>
              <h2 className="text-xl font-bold text-[#291E14] font-serif">
                Recommended Pilgrimage Circuits
              </h2>
              <p className="text-xs text-[#6E5E52]">
                Multi-temple spiritual routes built from verified shrines
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("circuits")}
            className="text-sm font-bold text-[#C84411] hover:text-[#EA580C] flex items-center gap-1"
          >
            Explore Circuits &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {circuits.map((circuit) => (
            <div
              key={circuit.title}
              onClick={() => onNavigateTab("circuits")}
              className="bg-white rounded-2xl p-5 border border-[#EFE5D8] hover:border-[#E2B78A] shadow-card-subtle cursor-pointer transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-[#9A4D1A] bg-[#FAF4EA] px-2.5 py-0.5 rounded-full border border-[#EFE5D8]">
                  {circuit.duration}
                </span>
                <h3 className="text-base font-bold text-[#291E14] mt-2.5 font-serif">
                  {circuit.title}
                </h3>
                <p className="text-xs text-[#6E5E52] mt-1.5 leading-relaxed">
                  {circuit.highlights}
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-[#C84411]">
                View Route &amp; Temples &rarr;
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
