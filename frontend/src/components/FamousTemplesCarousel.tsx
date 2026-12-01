"use client";

import React, { useState } from "react";
import { TempleItem } from "@/types";
import { MapPin, Flame } from "lucide-react";
import { FALLBACK_TEMPLE_IMAGE } from "@/data/templesMaster";

interface FamousTemplesCarouselProps {
  temples: TempleItem[];
  onSelectTemple: (temple: TempleItem) => void;
  onSeeAll?: () => void;
}

const getSplitTitle = (temple: TempleItem) => {
  if (temple.id === "tirumala-balaji" || temple.name.toLowerCase().includes("tirumala")) {
    return { main: "Tirumala", sub: "Balaji Temple" };
  }
  if (temple.id === "kanipakam-vinayaka" || temple.name.toLowerCase().includes("kanipakam")) {
    return { main: "Kanipakam", sub: "Vinayaka Temple" };
  }
  if (temple.id === "srikalahasti-temple" || temple.name.toLowerCase().includes("srikalahasti")) {
    return { main: "Srikalahasti", sub: "Temple" };
  }
  if (temple.id === "varaha-lakshmi-narasimha" || temple.name.toLowerCase().includes("varaha")) {
    return { main: "Varaha Lakshmi", sub: "Narasimha Temple" };
  }
  const parts = temple.name.split(" ");
  return { main: parts[0], sub: parts.slice(1).join(" ") };
};

export const FamousTemplesCarousel: React.FC<FamousTemplesCarouselProps> = ({
  temples,
  onSelectTemple,
  onSeeAll,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const cardWidth = 135;
    const index = Math.round(scrollLeft / cardWidth);
    if (index !== activeIndex && index >= 0 && index < temples.length) {
      setActiveIndex(index);
    }
  };

  return (
    <div className="w-full mt-3 px-3.5">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5">
          <Flame className="w-4 h-4 text-[#EA580C] fill-[#EA580C]" />
          <h2 className="text-[13.5px] font-bold text-[#1E293B] tracking-tight font-serif">
            Famous Temples Near You
          </h2>
        </div>
        <button
          onClick={onSeeAll}
          className="text-[11.5px] font-semibold text-[#C2410C] hover:text-[#EA580C] flex items-center gap-0.5 transition-colors"
        >
          <span>See All</span>
          <span>&rarr;</span>
        </button>
      </div>

      {/* Horizontal Scroll Carousel */}
      <div
        onScroll={handleScroll}
        className="flex gap-2.5 overflow-x-auto no-scrollbar scroll-smooth pb-1 pt-0.5"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {temples.slice(0, 10).map((temple) => {
          const title = getSplitTitle(temple);
          return (
            <div
              key={temple.id}
              onClick={() => onSelectTemple(temple)}
              className="flex-shrink-0 w-[124px] bg-[#FFFFFF] rounded-2xl p-1.5 border border-[#F1E9DE] shadow-[0_2px_8px_rgba(0,0,0,0.04)] cursor-pointer hover:shadow-md transition-all active:scale-[0.98] flex flex-col justify-between"
              style={{ scrollSnapAlign: "start" }}
            >
              {/* Image Thumbnail */}
              <div className="relative w-full h-[88px] rounded-xl overflow-hidden bg-stone-100">
                <img
                  src={temple.image_url}
                  alt={temple.name}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.src !== FALLBACK_TEMPLE_IMAGE) {
                      img.src = FALLBACK_TEMPLE_IMAGE;
                    }
                  }}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Title & Distance matching screenshot */}
              <div className="pt-2 pb-1 px-0.5 flex flex-col justify-between flex-1">
                <div className="min-h-[30px]">
                  <h3 className="text-[11px] font-bold text-[#1E293B] leading-tight">
                    {title.main}
                  </h3>
                  <p className="text-[9.5px] text-[#475569] font-medium leading-tight">
                    {title.sub}
                  </p>
                </div>

                {temple.distance_km != null ? (
                  <div className="flex items-center gap-1 mt-1 text-[9.5px] text-[#C2410C] font-semibold">
                    <MapPin className="w-3 h-3 text-[#C2410C] stroke-[2.2]" />
                    <span>({temple.distance_km} km)</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 mt-1 text-[9px] text-stone-500 font-medium truncate">
                    <MapPin className="w-3 h-3 text-[#C2410C] stroke-[2.2] flex-shrink-0" />
                    <span className="truncate">{temple.village_or_town}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Indicator Dots matching screenshot */}
      <div className="flex justify-center items-center gap-1.5 mt-2.5">
        <span
          className={`h-1.5 rounded-full transition-all duration-300 ${
            activeIndex === 0 ? "w-4 bg-[#EA580C]" : "w-1.5 bg-[#CBD5E1]"
          }`}
        />
        <span
          className={`h-1.5 rounded-full transition-all duration-300 ${
            activeIndex === 1 ? "w-4 bg-[#EA580C]" : "w-1.5 bg-[#CBD5E1]"
          }`}
        />
        <span
          className={`h-1.5 rounded-full transition-all duration-300 ${
            activeIndex === 2 ? "w-4 bg-[#EA580C]" : "w-1.5 bg-[#CBD5E1]"
          }`}
        />
        <span
          className={`h-1.5 rounded-full transition-all duration-300 ${
            activeIndex >= 3 ? "w-4 bg-[#EA580C]" : "w-1.5 bg-[#CBD5E1]"
          }`}
        />
      </div>
    </div>
  );
};
