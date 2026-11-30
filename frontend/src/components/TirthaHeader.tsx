"use client";

import React, { useState } from "react";
import { Menu, Bell } from "lucide-react";
import { playTempleBell } from "@/utils/audio";

interface TirthaHeaderProps {
  unreadNotifications?: number;
  onOpenMenu?: () => void;
  onOpenNotifications?: () => void;
}

export const TirthaHeader: React.FC<TirthaHeaderProps> = ({
  unreadNotifications = 2,
  onOpenMenu,
  onOpenNotifications,
}) => {
  const [isRinging, setIsRinging] = useState(false);

  const handleBellClick = () => {
    playTempleBell();
    setIsRinging(true);
    setTimeout(() => setIsRinging(false), 800);
    if (onOpenNotifications) {
      onOpenNotifications();
    }
  };

  return (
    <header className="w-full bg-transparent pt-6 sm:pt-7 pb-2.5 px-4 flex items-center justify-between select-none z-10">
      {/* Left Menu Button */}
      <button
        onClick={onOpenMenu}
        aria-label="Open menu"
        className="p-1 -ml-1 text-[#2A1F18] hover:text-[#C84411] transition-colors rounded-lg active:scale-95"
      >
        <Menu className="w-5 h-5 stroke-[2.2]" />
      </button>

      {/* Center Brand Identity */}
      <div className="flex items-center gap-2">
        {/* Sacred Gopuram Icon Badge */}
        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-b from-[#EA6925] via-[#DF6A1B] to-[#C84411] text-amber-50 shadow-sm shadow-orange-500/20 flex-shrink-0">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            className="w-5 h-5 text-amber-100"
            style={{ width: "20px", height: "20px", display: "block" }}
          >
            {/* Kalasam / Flag pinnacle */}
            <path d="M12 1.5L10.5 4.5H13.5L12 1.5Z" />
            <circle cx="12" cy="2" r="0.75" fill="#FFE082" />
            {/* Tier 1 */}
            <path d="M9 5H15L15.8 7.5H8.2L9 5Z" />
            {/* Tier 2 */}
            <path d="M7.5 8H16.5L17.5 11H6.5L7.5 8Z" />
            {/* Tier 3 */}
            <path d="M5.8 11.5H18.2L19.2 15H4.8L5.8 11.5Z" />
            {/* Main Sanctum / Base with pillars */}
            <path d="M4 15.5H20V22H16.5V18.5H14.5V22H9.5V18.5H7.5V22H4V15.5Z" />
          </svg>
        </div>

        <div className="flex flex-col items-start leading-none">
          <div className="text-[17.5px] font-extrabold tracking-tight font-serif">
            <span className="text-[#B84010]">Tirtha</span>
            <span className="text-[#DE7019]">Sahayak</span>
          </div>
          <span className="text-[9px] text-[#4A3D31] font-bold tracking-wider mt-0.5">
            Plan • Pray • Proceed
          </span>
        </div>
      </div>

      {/* Right Bell with Notification Badge */}
      <button
        onClick={handleBellClick}
        aria-label="Notifications"
        title="Notifications"
        className={`relative p-1.5 -mr-1 text-[#2A1F18] hover:text-[#C84411] transition-transform duration-200 active:scale-90 ${
          isRinging ? "rotate-12 scale-110 text-amber-600" : ""
        }`}
      >
        <Bell className="w-5 h-5 stroke-[2.2]" />
        {unreadNotifications > 0 && (
          <span className="absolute top-0.5 right-0.5 bg-[#E11D48] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center ring-2 ring-[#FCE9D4]">
            {unreadNotifications}
          </span>
        )}
      </button>
    </header>
  );
};
