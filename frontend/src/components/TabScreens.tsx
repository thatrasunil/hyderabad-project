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
} from "lucide-react";
import { TempleItem, SevaItem, StayItem, CabItem } from "@/types";

// ------------------- Temples Screen -------------------
export const TemplesTabScreen: React.FC<{
  temples: TempleItem[];
  onSelectTemple: (t: TempleItem) => void;
  onBookSeva: (templeId: string) => void;
}> = ({ temples, onSelectTemple, onBookSeva }) => {
  const [filterDeity, setFilterDeity] = useState<string>("all");

  const filtered = temples.filter((t) => {
    if (filterDeity === "all") return true;
    return t.deity.toLowerCase().includes(filterDeity.toLowerCase());
  });

  return (
    <div className="w-full px-4 py-3 space-y-3 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-stone-900 font-serif">
            Sacred Temples Directory
          </h2>
          <p className="text-[11px] text-stone-500">
            Timings, crowd updates & divine rituals
          </p>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-1">
        {[
          { id: "all", label: "All Temples" },
          { id: "Venkateswara", label: "Lord Balaji" },
          { id: "Shiva", label: "Lord Shiva" },
          { id: "Vinayaka", label: "Ganesha" },
          { id: "Narasimha", label: "Narasimha" },
        ].map((chip) => (
          <button
            key={chip.id}
            onClick={() => setFilterDeity(chip.id)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              filterDeity === chip.id
                ? "bg-orange-600 text-white shadow-sm"
                : "bg-white text-stone-600 border border-stone-200"
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map((temple) => (
          <div
            key={temple.id}
            className="bg-white rounded-2xl p-3 border border-amber-200/80 shadow-sm flex flex-col sm:flex-row gap-3 hover:shadow-md transition-shadow"
          >
            <div className="relative w-full sm:w-28 h-32 sm:h-28 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
              <img
                src={temple.image_url}
                alt={temple.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2 left-2 bg-black/60 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-xs flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5 text-amber-400" />
                {temple.distance_km} km
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-1">
                  <h3 className="text-xs sm:text-sm font-bold text-stone-900 leading-snug">
                    {temple.name}
                  </h3>
                  <span className="inline-flex items-center gap-0.5 bg-emerald-50 text-emerald-700 text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-emerald-200 flex-shrink-0">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    Open
                  </span>
                </div>
                <p className="text-[10px] text-amber-800 font-medium mt-0.5">
                  {temple.deity} • {temple.location}
                </p>
                <p className="text-[10px] text-stone-500 mt-1 line-clamp-2">
                  {temple.description}
                </p>
              </div>

              <div className="mt-2 pt-2 border-t border-stone-100 flex items-center justify-between">
                <div className="text-[10px] text-stone-600 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-600" />
                  <span>{temple.timings}</span>
                </div>
                <button
                  onClick={() => onBookSeva(temple.id)}
                  className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-[10px] rounded-lg border border-amber-200 transition-colors"
                >
                  View Sevas &rarr;
                </button>
              </div>
            </div>
          </div>
        ))}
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
    <div className="w-full px-4 py-3 space-y-3 pb-20">
      <div>
        <h2 className="text-base font-bold text-stone-900 font-serif">
          Temple Sevas & Archanas
        </h2>
        <p className="text-[11px] text-stone-500">
          Book sacred rituals, homams & special darshan tokens
        </p>
      </div>

      <div className="space-y-3">
        {sevas.map((seva) => (
          <div
            key={seva.id}
            className="bg-white rounded-2xl p-3.5 border border-amber-200/80 shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-semibold text-orange-700 uppercase tracking-wider">
                  {seva.temple_name}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-stone-900 mt-0.5">
                  {seva.seva_name}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-xs sm:text-sm font-extrabold text-stone-900">
                  ₹{seva.price_inr}
                </span>
                <span className="block text-[9px] text-emerald-700 font-semibold">
                  {seva.availability_status}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-stone-600 mt-2">{seva.description}</p>

            <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between">
              <div className="text-[10px] text-stone-500">
                <span className="font-semibold text-stone-700">Prasadam:</span>{" "}
                {seva.prasad_included}
              </div>
              <button
                onClick={() => onSelectSeva(seva)}
                className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-[11px] rounded-lg shadow-sm transition-colors"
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
    <div className="w-full px-4 py-3 space-y-3 pb-20">
      <div>
        <h2 className="text-base font-bold text-stone-900 font-serif">
          Pilgrim Accommodations
        </h2>
        <p className="text-[11px] text-stone-500">
          Verified Free Dharmashalas (Satrams) & Budget Hotels
        </p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1 bg-stone-200/70 p-1 rounded-xl">
        <button
          onClick={() => setFilterType("all")}
          className={`py-1 text-xs font-semibold rounded-lg transition-colors ${
            filterType === "all" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"
          }`}
        >
          All Stays
        </button>
        <button
          onClick={() => setFilterType("Satram")}
          className={`py-1 text-xs font-semibold rounded-lg transition-colors ${
            filterType === "Satram" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"
          }`}
        >
          Free Satram
        </button>
        <button
          onClick={() => setFilterType("Hotel")}
          className={`py-1 text-xs font-semibold rounded-lg transition-colors ${
            filterType === "Hotel" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"
          }`}
        >
          Hotels
        </button>
      </div>

      <div className="space-y-3">
        {filtered.map((stay) => (
          <div
            key={stay.id}
            className="bg-white rounded-2xl p-3.5 border border-amber-200/80 shadow-sm flex flex-col justify-between"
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
    <div className="w-full px-4 py-3 space-y-3 pb-20">
      <div>
        <h2 className="text-base font-bold text-stone-900 font-serif">
          Pilgrim Cab Services
        </h2>
        <p className="text-[11px] text-stone-500">
          Direct verified cabs from Hyderabad, Tirupati & Renigunta
        </p>
      </div>

      <div className="space-y-3">
        {cabs.map((cab) => (
          <div
            key={cab.id}
            className="bg-white rounded-2xl p-3.5 border border-indigo-100 shadow-sm"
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
