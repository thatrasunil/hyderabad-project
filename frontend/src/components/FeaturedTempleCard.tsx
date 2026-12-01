"use client";

import React from "react";
import { Clock, Star, ChevronRight, Check } from "lucide-react";
import { TempleItem } from "@/types";
import { FALLBACK_TEMPLE_IMAGE } from "@/data/templesMaster";

interface FeaturedTempleCardProps {
  temple: TempleItem;
  onViewSevas: () => void;
  onViewDetails: () => void;
}

export const FeaturedTempleCard: React.FC<FeaturedTempleCardProps> = ({
  temple,
  onViewSevas,
  onViewDetails,
}) => {
  return (
    <div className="w-full mt-3 px-3.5">
      <div className="bg-[#FFFFFF] rounded-2xl p-2.5 border border-[#F1E9DE] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex gap-2.5 items-center">
        {/* Left Photo Thumbnail */}
        <div
          onClick={onViewDetails}
          className="relative w-[100px] h-[95px] flex-shrink-0 rounded-xl overflow-hidden bg-stone-100 cursor-pointer group"
        >
          <img
            src={temple.image_url}
            alt={temple.name}
            onError={(e) => {
              const img = e.currentTarget;
              if (img.src !== FALLBACK_TEMPLE_IMAGE) {
                img.src = FALLBACK_TEMPLE_IMAGE;
              }
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Right Details */}
        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
          {/* Title & Open Badge */}
          <div className="flex items-center justify-between gap-1">
            <h3
              onClick={onViewDetails}
              className="text-[12.5px] font-bold text-[#1E293B] leading-tight truncate cursor-pointer hover:text-[#C2410C]"
            >
              {temple.name}
            </h3>
            {temple.opening_status === "open" && (
              <span className="inline-flex items-center gap-1 bg-[#DCFCE7] text-[#15803D] text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
                Open Now
              </span>
            )}
            {temple.opening_status === "closed" && (
              <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                Closed
              </span>
            )}
            {(!temple.opening_status || temple.opening_status === "unverified") && (
              <span className="inline-flex items-center gap-1 bg-stone-100 text-stone-600 text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                Verify Timings
              </span>
            )}
          </div>

          {/* Timings */}
          <div className="mt-1.5 flex items-center gap-1.5 text-stone-600">
            <div className="w-4 h-4 rounded-full border border-[#F59E0B] flex items-center justify-center flex-shrink-0 text-[#D97706]">
              <Clock className="w-2.5 h-2.5 stroke-[2.5]" />
            </div>
            <div className="flex flex-col text-[9.5px] leading-tight">
              <span className="text-[#64748B] font-medium">Timings</span>
              <span className="text-[#1E293B] font-bold mt-0.5">{temple.timings}</span>
            </div>
          </div>

          {/* Sevas Available */}
          <button
            onClick={onViewSevas}
            className="mt-1.5 pt-1 border-t border-stone-100 flex items-center justify-between text-left w-full hover:bg-amber-50/50 rounded transition-colors group"
          >
            <div className="flex items-start gap-1.5 min-w-0 pr-1">
              <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B] flex-shrink-0 mt-0.5" />
              <div className="flex flex-col text-[9.5px] leading-tight min-w-0">
                <span className="text-[#64748B] font-medium">Sevas Available</span>
                <span className="text-[#1E293B] text-[9px] font-semibold truncate max-w-[145px]">
                  {temple.sevas_summary}
                </span>
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#C2410C] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
