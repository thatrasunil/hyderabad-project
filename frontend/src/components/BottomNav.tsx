"use client";

import React from "react";
import { Home, Calendar, Bed, Car } from "lucide-react";

export type TabType = "home" | "temples" | "sevas" | "stays" | "cabs" | "circuits";

interface BottomNavProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
}) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 max-w-[390px] mx-auto bg-[#FFFFFF] border-t border-[#F1E9DE] py-1.5 px-2 z-40 shadow-[0_-3px_12px_rgba(0,0,0,0.04)] select-none">
      <div className="flex items-center justify-around">
        {/* Home */}
        <button
          onClick={() => onChangeTab("home")}
          className={`flex flex-col items-center justify-center py-1 px-3 transition-colors ${
            activeTab === "home" ? "text-[#EA580C]" : "text-[#64748B] hover:text-[#1E293B]"
          }`}
        >
          <Home className={`w-5 h-5 ${activeTab === "home" ? "fill-[#EA580C] text-[#EA580C]" : "stroke-[1.8]"}`} />
          <span className={`text-[10px] mt-0.5 ${activeTab === "home" ? "font-bold text-[#EA580C]" : "font-medium"}`}>
            Home
          </span>
        </button>

        {/* Temples */}
        <button
          onClick={() => onChangeTab("temples")}
          className={`flex flex-col items-center justify-center py-1 px-3 transition-colors ${
            activeTab === "temples" ? "text-[#EA580C]" : "text-[#64748B] hover:text-[#1E293B]"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            className={`w-5 h-5 ${activeTab === "temples" ? "stroke-[2.4] text-[#EA580C]" : "stroke-[1.8]"}`}
            style={{ width: "20px", height: "20px" }}
          >
            <path d="M12 2L10 6H14L12 2Z" />
            <path d="M7 6H17L18 10H6L7 6Z" />
            <path d="M5 10H19L20 14H4L5 10Z" />
            <path d="M4 14H20V21H16V17H14V21H10V17H8V21H4V14Z" />
            <path d="M12 1V3" />
          </svg>
          <span className={`text-[10px] mt-0.5 ${activeTab === "temples" ? "font-bold text-[#EA580C]" : "font-medium"}`}>
            Temples
          </span>
        </button>

        {/* Sevas */}
        <button
          onClick={() => onChangeTab("sevas")}
          className={`flex flex-col items-center justify-center py-1 px-3 transition-colors ${
            activeTab === "sevas" ? "text-[#EA580C]" : "text-[#64748B] hover:text-[#1E293B]"
          }`}
        >
          <Calendar className={`w-5 h-5 ${activeTab === "sevas" ? "stroke-[2.4] text-[#EA580C]" : "stroke-[1.8]"}`} />
          <span className={`text-[10px] mt-0.5 ${activeTab === "sevas" ? "font-bold text-[#EA580C]" : "font-medium"}`}>
            Sevas
          </span>
        </button>

        {/* Stays */}
        <button
          onClick={() => onChangeTab("stays")}
          className={`flex flex-col items-center justify-center py-1 px-3 transition-colors ${
            activeTab === "stays" ? "text-[#EA580C]" : "text-[#64748B] hover:text-[#1E293B]"
          }`}
        >
          <Bed className={`w-5 h-5 ${activeTab === "stays" ? "stroke-[2.4] text-[#EA580C]" : "stroke-[1.8]"}`} />
          <span className={`text-[10px] mt-0.5 ${activeTab === "stays" ? "font-bold text-[#EA580C]" : "font-medium"}`}>
            Stays
          </span>
        </button>

        {/* Cabs */}
        <button
          onClick={() => onChangeTab("cabs")}
          className={`flex flex-col items-center justify-center py-1 px-3 transition-colors ${
            activeTab === "cabs" ? "text-[#EA580C]" : "text-[#64748B] hover:text-[#1E293B]"
          }`}
        >
          <Car className={`w-5 h-5 ${activeTab === "cabs" ? "stroke-[2.4] text-[#EA580C]" : "stroke-[1.8]"}`} />
          <span className={`text-[10px] mt-0.5 ${activeTab === "cabs" ? "font-bold text-[#EA580C]" : "font-medium"}`}>
            Cabs
          </span>
        </button>
      </div>
    </nav>
  );
};
