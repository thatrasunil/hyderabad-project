"use client";

import React from "react";
import { Compass, MapPin, Clock, ArrowRight } from "lucide-react";
import { TempleItem } from "@/types";
import { FALLBACK_TEMPLE_IMAGE } from "@/data/templesMaster";

interface CircuitsTabScreenProps {
  temples: TempleItem[];
  onSelectTemple: (t: TempleItem) => void;
  onBookSeva: () => void;
}

const CIRCUIT_DEFINITIONS = [
  {
    id: "tirupati-triad",
    title: "Tirupati Divine Triad",
    region: "Tirupati & Chittoor Districts",
    duration: "2 Days • ~95 km loop",
    description:
      "Classic spiritual circuit covering Lord Venkateswara at Tirumala, Vayu Linga Shiva at Srikalahasti, and Swayambhu Varasiddhi Vinayaka at Kanipakam.",
    templeIds: ["tirumala-balaji", "srikalahasti-temple", "kanipakam-vinayaka"],
  },
  {
    id: "nallamala-trail",
    title: "Nallamala & Rayalaseema Sacred Trail",
    region: "Nandyal & Kurnool Districts",
    duration: "2–3 Days • ~160 km trail",
    description:
      "Journey through the sacred Nallamala forest hills visiting Mallikarjuna Jyotirlinga & Bhramaramba Shakti Peetha at Srisailam, Mahanandi, and Ahobilam.",
    templeIds: ["srisailam-mallikarjuna", "mahanandi-temple", "ahobilam-narasimha"],
  },
  {
    id: "coastal-andhra-circuit",
    title: "Coastal Andhra Shakti & Narasimha Circuit",
    region: "Vijayawada, Annavaram & Visakhapatnam",
    duration: "2–3 Days • Coastal Highway",
    description:
      "A revered coastal pilgrimage connecting Kanaka Durga on Indrakeeladri, Satyanarayana Swamy at Annavaram, and Varaha Lakshmi Narasimha at Simhachalam.",
    templeIds: [
      "kanaka-durga-vijayawada",
      "annavaram-satyanarayana",
      "varaha-lakshmi-narasimha",
    ],
  },
];

export const CircuitsTabScreen: React.FC<CircuitsTabScreenProps> = ({
  temples,
  onSelectTemple,
  onBookSeva,
}) => {
  const templeMap = new Map(temples.map((t) => [t.id, t]));

  return (
    <div className="w-full px-4 md:px-0 py-3 md:py-0 space-y-4 md:space-y-6 pb-20 md:pb-8">
      <div className="md:hidden">
        <h2 className="text-base font-bold text-stone-900 font-serif">
          Pilgrimage Circuits
        </h2>
        <p className="text-[11px] text-stone-500">
          Curated multi-temple itineraries across Andhra Pradesh &amp; Telangana
        </p>
      </div>

      <div className="space-y-5">
        {CIRCUIT_DEFINITIONS.map((circuit) => {
          const stops = circuit.templeIds
            .map((id) => templeMap.get(id))
            .filter((t): t is TempleItem => Boolean(t));

          return (
            <section
              key={circuit.id}
              className="bg-white rounded-2xl p-4 md:p-6 border border-[#EFE5D8] shadow-card-subtle space-y-4"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 border-b border-stone-100 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C84411] bg-[#FFF3E6] px-2.5 py-0.5 rounded-full border border-[#F5D9B8]">
                      <Compass className="w-3 h-3" />
                      {circuit.duration}
                    </span>
                    <span className="text-xs font-medium text-[#6E5E52]">
                      {circuit.region}
                    </span>
                  </div>
                  <h3 className="text-base md:text-xl font-bold text-[#291E14] font-serif mt-2">
                    {circuit.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#6E5E52] mt-1 max-w-3xl leading-relaxed">
                    {circuit.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onBookSeva}
                  className="self-start md:self-center px-4 py-2 bg-[#C84411] hover:bg-[#B23B0D] text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 shrink-0"
                >
                  <span>Book Circuit Sevas</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Temple Stops Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stops.map((temple, idx) => (
                  <div
                    key={temple.id}
                    onClick={() => onSelectTemple(temple)}
                    className="rounded-xl border border-[#EFE5D8] bg-[#FAF7F2]/60 hover:bg-white hover:border-[#E2B78A] p-3 transition-all cursor-pointer flex gap-3 items-center group"
                  >
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-stone-100 shrink-0">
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
                      <span className="absolute top-1 left-1 w-5 h-5 rounded-full bg-[#C84411] text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                        {idx + 1}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs md:text-sm font-bold text-[#291E14] group-hover:text-[#C84411] leading-snug">
                        {temple.display_name || temple.name}
                      </h4>
                      <p className="text-[11px] text-[#9A4D1A] font-medium mt-0.5 truncate">
                        {temple.deity}
                      </p>
                      <p className="text-[11px] text-[#6E5E52] mt-1 flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 text-[#C84411] shrink-0" />
                        <span>{temple.village_or_town}</span>
                      </p>
                      <p className="text-[10px] text-[#6E5E52] mt-0.5 flex items-center gap-1 truncate">
                        <Clock className="w-3 h-3 text-[#D97706] shrink-0" />
                        <span>{temple.regular_timings || temple.timings}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
