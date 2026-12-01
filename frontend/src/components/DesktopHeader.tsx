"use client";

import React, { useState } from "react";
import { Search, Bell, MapPin, User, X } from "lucide-react";
import { TabType } from "@/components/BottomNav";
import { playTempleBell } from "@/utils/audio";
import { Coordinates } from "@/types";

interface DesktopHeaderProps {
  activeTab: TabType;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit?: () => void;
  unreadNotifications?: number;
  onOpenNotifications: () => void;
  onOpenMenu: () => void;
  userCoords?: Coordinates | null;
}

const TAB_TITLES: Record<TabType, { title: string; subtitle: string }> = {
  home: {
    title: "Sacred Dashboard",
    subtitle: "Discover temples, live darshan timings & pilgrim services",
  },
  temples: {
    title: "Sacred Temples Directory",
    subtitle: "Verified timings, locations, deity filters & darshan details",
  },
  sevas: {
    title: "Temple Sevas & Archanas",
    subtitle: "Book sacred rituals, homams & special darshan slots",
  },
  stays: {
    title: "Pilgrim Accommodations",
    subtitle: "Verified Free Dharmashalas (Satrams), Cottages & Hotels",
  },
  cabs: {
    title: "Pilgrim Cab Services",
    subtitle: "Trusted operators from Hyderabad, Tirupati & Renigunta",
  },
  circuits: {
    title: "Pilgrimage Circuits",
    subtitle: "Curated multi-temple spiritual itineraries across Andhra & Telangana",
  },
};

export const DesktopHeader: React.FC<DesktopHeaderProps> = ({
  activeTab,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  unreadNotifications = 0,
  onOpenNotifications,
  onOpenMenu,
  userCoords,
}) => {
  const [isRinging, setIsRinging] = useState(false);
  const meta = TAB_TITLES[activeTab];

  const handleBellClick = () => {
    playTempleBell();
    setIsRinging(true);
    setTimeout(() => setIsRinging(false), 800);
    onOpenNotifications();
  };

  return (
    <header className="hidden md:flex sticky top-0 z-20 h-16 w-full bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#EFE5D8] px-6 lg:px-8 items-center justify-between gap-4">
      {/* Left: Page Title */}
      <div className="min-w-0">
        <h1 className="text-base lg:text-lg font-bold text-[#291E14] font-serif leading-tight truncate">
          {meta.title}
        </h1>
        <p className="text-[11px] text-[#6E5E52] truncate hidden lg:block">
          {meta.subtitle}
        </p>
      </div>

      {/* Center: Global Search */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearchSubmit?.();
        }}
        className="flex-1 max-w-md relative"
      >
        <Search className="w-4 h-4 text-[#8C7E72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search temples, deities, towns (e.g. Tirumala, Srisailam)..."
          aria-label="Global temple search"
          className="w-full bg-white text-xs lg:text-sm text-[#291E14] placeholder-[#8C7E72] pl-10 pr-9 py-2 rounded-full border border-[#E6DAC8] shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#E67319]/25 focus:border-[#E67319] transition-all"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear global search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C7E72] hover:text-[#291E14]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </form>

      {/* Right: Location, Notifications, Profile */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div
          className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#EFE5D8] text-xs font-medium text-[#52463B]"
          title={
            userCoords
              ? `GPS active (${userCoords.lat.toFixed(2)}, ${userCoords.lon.toFixed(2)})`
              : "Default region: Andhra Pradesh & Telangana"
          }
        >
          <MapPin className="w-3.5 h-3.5 text-[#C84411]" />
          <span>{userCoords ? "GPS Location Active" : "AP & Telangana"}</span>
        </div>

        <button
          type="button"
          onClick={handleBellClick}
          aria-label="Notifications"
          title="Notifications & Temple Alerts"
          className={`relative p-2 rounded-full bg-white border border-[#EFE5D8] text-[#291E14] hover:border-[#E67319] hover:text-[#C84411] transition-all ${
            isRinging ? "rotate-12 scale-105 text-amber-600" : ""
          }`}
        >
          <Bell className="w-4 h-4 stroke-[2.1]" />
          {unreadNotifications > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#E11D48] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center ring-2 ring-[#FAF7F2]">
              {unreadNotifications}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Pilgrim menu and preferences"
          className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-white border border-[#EFE5D8] hover:border-[#E67319] transition-colors"
        >
          <span className="w-6 h-6 rounded-full bg-[#FFF3E6] text-[#C84411] flex items-center justify-center">
            <User className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs font-semibold text-[#291E14] hidden lg:inline">
            Pilgrim Guide
          </span>
        </button>
      </div>
    </header>
  );
};
