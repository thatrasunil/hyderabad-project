"use client";

import React from "react";
import { Bed, Building, Users, Check, User } from "lucide-react";

interface SmartPilgrimCardsProps {
  onOpenFreeStay: () => void;
  onOpenPaidStay: () => void;
  onOpenCrowdDetails: () => void;
}

export const SmartPilgrimCards: React.FC<SmartPilgrimCardsProps> = ({
  onOpenFreeStay,
  onOpenPaidStay,
  onOpenCrowdDetails,
}) => {
  return (
    <div className="w-full mt-3 px-3.5">
      <div className="grid grid-cols-3 gap-2">
        {/* Card 1: Free Stay (Satram) */}
        <div
          onClick={onOpenFreeStay}
          className="bg-[#FCFBF9] rounded-2xl p-2.5 border border-[#F1E9DE] shadow-[0_2px_6px_rgba(0,0,0,0.03)] flex flex-col justify-between cursor-pointer hover:border-[#E27823] transition-all active:scale-[0.98] min-h-[148px]"
        >
          <div>
            <div className="text-[#EA580C] mb-1.5">
              <Bed className="w-4 h-4 stroke-[2.2]" />
            </div>
            <h4 className="text-[11px] font-bold text-[#1E293B] leading-tight">
              Free Stay
            </h4>
            <span className="text-[9.5px] text-[#64748B] block leading-none mt-0.5">
              (Satram)
            </span>

            <div className="mt-2.5">
              <span className="inline-flex items-center gap-0.5 bg-[#DCFCE7] text-[#15803D] text-[8.5px] font-bold px-1.5 py-0.5 rounded-full">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
                Available
              </span>
            </div>
          </div>

          <div className="mt-3 text-[9px] font-bold text-[#475569] flex items-center gap-0.5 hover:text-[#C2410C]">
            View Details &rarr;
          </div>
        </div>

        {/* Card 2: Paid Stay (Hotels) */}
        <div
          onClick={onOpenPaidStay}
          className="bg-[#FCFBF9] rounded-2xl p-2.5 border border-[#F1E9DE] shadow-[0_2px_6px_rgba(0,0,0,0.03)] flex flex-col justify-between cursor-pointer hover:border-[#E27823] transition-all active:scale-[0.98] min-h-[148px]"
        >
          <div>
            <div className="text-[#EA580C] mb-1.5">
              <Building className="w-4 h-4 stroke-[2.2]" />
            </div>
            <h4 className="text-[11px] font-bold text-[#1E293B] leading-tight">
              Paid Stay
            </h4>
            <span className="text-[9.5px] text-[#64748B] block leading-none mt-0.5">
              (Hotels)
            </span>

            <div className="mt-2 text-[8.5px] text-[#64748B] font-medium leading-tight">
              Starting from <br />
              <strong className="text-[#1E293B] font-bold text-[9.5px]">
                ₹1,000/night
              </strong>
            </div>
          </div>

          <div className="mt-3 text-[9px] font-bold text-[#475569] flex items-center gap-0.5 hover:text-[#C2410C]">
            View Rooms &rarr;
          </div>
        </div>

        {/* Card 3: Today's Crowd */}
        <div
          onClick={onOpenCrowdDetails}
          className="bg-[#FCFBF9] rounded-2xl p-2.5 border border-[#F1E9DE] shadow-[0_2px_6px_rgba(0,0,0,0.03)] flex flex-col justify-between cursor-pointer hover:border-[#E27823] transition-all active:scale-[0.98] min-h-[148px]"
        >
          <div>
            <div className="text-[#EA580C] mb-1.5">
              <Users className="w-4 h-4 stroke-[2.2]" />
            </div>
            <h4 className="text-[11px] font-bold text-[#1E293B] leading-tight">
              Today&apos;s Crowd
            </h4>

            <div className="mt-1.5">
              <span className="inline-flex items-center gap-0.5 bg-[#DCFCE7] text-[#15803D] text-[8.5px] font-bold px-1.5 py-0.5 rounded-full">
                <User className="w-2.5 h-2.5 fill-current" />
                Moderate
              </span>
            </div>

            <div className="mt-1.5 text-[8.5px] text-[#64748B] font-medium leading-tight">
              Expected Darshan <br />
              in <strong className="text-[#1E293B] font-bold text-[9.5px]">~ 1.5 hrs</strong>
            </div>
          </div>

          <div className="mt-2 text-[9px] font-bold text-[#475569] flex items-center gap-0.5 hover:text-[#C2410C]">
            View Details &rarr;
          </div>
        </div>
      </div>
    </div>
  );
};
