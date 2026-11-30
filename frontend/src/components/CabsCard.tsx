"use client";

import React from "react";
import { Car } from "lucide-react";

interface CabsCardProps {
  onViewCabs: () => void;
}

export const CabsCard: React.FC<CabsCardProps> = ({ onViewCabs }) => {
  return (
    <div className="w-full mt-3 px-3.5 mb-2">
      <div
        onClick={onViewCabs}
        className="w-full bg-[#F3F6FF] rounded-2xl py-2.5 px-3 border border-[#E0E7FF] shadow-[0_2px_6px_rgba(40,72,196,0.04)] flex items-center justify-between cursor-pointer hover:bg-[#EEF2FF] transition-all active:scale-[0.99]"
      >
        <div className="flex items-center gap-2.5">
          {/* Blue Car Icon matching screenshot */}
          <div className="text-[#2848C4] flex items-center justify-center flex-shrink-0">
            <Car className="w-5 h-5 stroke-[2.4]" />
          </div>

          <div className="flex flex-col text-left">
            <h4 className="text-[11.5px] font-bold text-[#1E293B] leading-tight">
              Cabs Available
            </h4>
            <p className="text-[9.5px] text-[#64748B] font-medium mt-0.5">
              Book a cab for your temple visit
            </p>
          </div>
        </div>

        <div className="text-[10px] font-bold text-[#2848C4] hover:text-[#1D3BA6] flex items-center gap-0.5 flex-shrink-0 bg-white/70 px-2.5 py-1 rounded-full border border-[#DCE4FF] shadow-xs">
          <span>View Contacts</span>
          <span>&rarr;</span>
        </div>
      </div>
    </div>
  );
};
