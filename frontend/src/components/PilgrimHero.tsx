"use client";

import React from "react";
import { Search, Mic } from "lucide-react";

interface PilgrimHeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onVoiceSearch?: () => void;
}

export const PilgrimHero: React.FC<PilgrimHeroProps> = ({
  searchQuery,
  onSearchChange,
  onVoiceSearch,
}) => {
  return (
    <div className="relative z-10 w-full px-4 pt-1">
      <h1 className="text-2xl font-extrabold text-[#1F1A14] tracking-tight font-serif">
        Welcome, Pilgrim!
      </h1>
      <p className="text-xs text-[#52463B] mt-1 max-w-[220px] font-medium leading-relaxed">
        Your smart companion for a peaceful temple visit
      </p>

      {/* Search Bar matching screenshot */}
      <div className="mt-4 relative flex items-center">
        <div className="absolute left-3.5 text-[#8C7E72] pointer-events-none">
          <Search className="w-4 h-4 stroke-[2.2]" />
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search for temple..."
          className="w-full bg-white text-[#1F1A14] placeholder-[#8C7E72] text-xs sm:text-sm pl-10 pr-10 py-3 rounded-full border border-[#EFE5D8] shadow-[0_2px_10px_rgba(180,100,20,0.08)] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C] transition-all font-medium"
        />

        <button
          onClick={onVoiceSearch}
          type="button"
          aria-label="Voice search"
          className="absolute right-3.5 p-0.5 text-[#8C7E72] hover:text-[#EA580C] transition-colors"
        >
          <Mic className="w-4 h-4 stroke-[2.2]" />
        </button>
      </div>
    </div>
  );
};
