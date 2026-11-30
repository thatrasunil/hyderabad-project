"use client";

import React, { useState, useEffect } from "react";
import { MobileFrame } from "@/components/MobileFrame";
import { TirthaHeader } from "@/components/TirthaHeader";
import { PilgrimHero } from "@/components/PilgrimHero";
import { FamousTemplesCarousel } from "@/components/FamousTemplesCarousel";
import { FeaturedTempleCard } from "@/components/FeaturedTempleCard";
import { SmartPilgrimCards } from "@/components/SmartPilgrimCards";
import { CabsCard } from "@/components/CabsCard";
import { BottomNav, TabType } from "@/components/BottomNav";
import { CrowdModal, SevaBookingModal } from "@/components/PilgrimViews";
import { VirtualDarshanModal } from "@/components/VirtualDarshanModal";
import {
  TemplesTabScreen,
  SevasTabScreen,
  StaysTabScreen,
  CabsTabScreen,
} from "@/components/TabScreens";
import { NotificationDrawer, MenuDrawer } from "@/components/Drawers";
import {
  fetchNearbyTemples,
  fetchSevas,
  fetchStays,
  fetchCabs,
  fetchCrowdStatus,
  FALLBACK_TEMPLES,
  FALLBACK_SEVAS,
  FALLBACK_STAYS,
  FALLBACK_CABS,
} from "@/services/api";
import { TempleItem, SevaItem, StayItem, CabItem, CrowdUpdate } from "@/types";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [isMockupMode, setIsMockupMode] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Modals & Drawers
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCrowdModalOpen, setIsCrowdModalOpen] = useState(false);
  const [selectedSeva, setSelectedSeva] = useState<SevaItem | null>(null);
  const [darshanTemple, setDarshanTemple] = useState<TempleItem | null>(null);

  // Data
  const [temples, setTemples] = useState<TempleItem[]>(FALLBACK_TEMPLES);
  const [sevas, setSevas] = useState<SevaItem[]>(FALLBACK_SEVAS);
  const [stays, setStays] = useState<StayItem[]>(FALLBACK_STAYS);
  const [cabs, setCabs] = useState<CabItem[]>(FALLBACK_CABS);
  const [crowdData, setCrowdData] = useState<CrowdUpdate>({
    temple_id: "tirumala-balaji",
    temple_name: "Tirumala Balaji Temple",
    current_status: "Moderate",
    current_wait_minutes: 90,
    compartments_full: 14,
    best_time_to_visit: "Afternoon 1:30 PM - 3:30 PM (Post-Naivedyam)",
    last_updated: "Just now (Live sensor & TTD queue feed)",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Initial Load from Python API
  useEffect(() => {
    async function loadData() {
      try {
        const [loadedTemples, loadedSevas, loadedStays, loadedCabs, loadedCrowd] =
          await Promise.all([
            fetchNearbyTemples(),
            fetchSevas(),
            fetchStays(),
            fetchCabs(),
            fetchCrowdStatus("tirumala-balaji"),
          ]);
        setTemples(loadedTemples);
        setSevas(loadedSevas);
        setStays(loadedStays);
        setCabs(loadedCabs);
        setCrowdData(loadedCrowd);
      } catch (err) {
        console.warn("Using fallback local data:", err);
      }
    }
    loadData();
  }, []);

  // Filtered temples based on search
  const filteredTemples = temples.filter((t) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.name.toLowerCase().includes(q) ||
      t.location.toLowerCase().includes(q) ||
      t.deity.toLowerCase().includes(q) ||
      (t.telugu_name && t.telugu_name.toLowerCase().includes(q))
    );
  });

  const featuredTemple =
    temples.find((t) => t.id === "tirumala-balaji") || temples[0];

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#241a15] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-amber-600/30 border-t-amber-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <MobileFrame
      isMockupMode={isMockupMode}
      onToggleMockup={() => setIsMockupMode(!isMockupMode)}
    >
      {/* Top Header & Hero Banner Container */}
      <div className="relative w-full overflow-hidden bg-gradient-to-b from-[#FCECD8] via-[#F8DEC0] to-[#FAF6EE] pb-4">
        {/* Sunlit Temple Gopuram softly blended on the right */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
          <div
            className="w-full h-full bg-cover bg-right-top opacity-55 mix-blend-multiply"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80')",
              maskImage:
                "linear-gradient(to right, transparent 0%, transparent 40%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,1) 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, transparent 40%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,1) 100%)",
            }}
          />
          {/* Subtle bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FAF6EE]" />
        </div>

        {/* Content Layer */}
        <div className="relative z-10">
          <TirthaHeader
            unreadNotifications={2}
            onOpenMenu={() => setIsMenuOpen(true)}
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />

          {/* Hero Banner with Search (Home tab) */}
          {activeTab === "home" && (
            <PilgrimHero
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onVoiceSearch={() => {
                setSearchQuery("Tirumala");
              }}
            />
          )}
        </div>
      </div>

      {/* Main Tab Content */}
      <main className="flex-1 w-full pb-16">
        {activeTab === "home" && (
          <div className="animate-in fade-in duration-200">
            {/* Famous Temples Near You Carousel */}
            <FamousTemplesCarousel
              temples={filteredTemples}
              onSelectTemple={(t) => {
                setDarshanTemple(t);
              }}
              onSeeAll={() => setActiveTab("temples")}
            />

            {/* Featured Temple Quick Glance Card (Tirumala Balaji Temple) */}
            {featuredTemple && (
              <FeaturedTempleCard
                temple={featuredTemple}
                onViewSevas={() => setActiveTab("sevas")}
                onViewDetails={() => setDarshanTemple(featuredTemple)}
              />
            )}

            {/* 3-Column Smart Pilgrim Cards (Free Stay, Paid Stay, Today's Crowd) */}
            <SmartPilgrimCards
              onOpenFreeStay={() => setActiveTab("stays")}
              onOpenPaidStay={() => setActiveTab("stays")}
              onOpenCrowdDetails={() => setIsCrowdModalOpen(true)}
            />

            {/* Full-width Cabs Available Card */}
            <CabsCard onViewCabs={() => setActiveTab("cabs")} />
          </div>
        )}

        {activeTab === "temples" && (
          <TemplesTabScreen
            temples={filteredTemples}
            onSelectTemple={(t) => setDarshanTemple(t)}
            onBookSeva={() => setActiveTab("sevas")}
          />
        )}

        {activeTab === "sevas" && (
          <SevasTabScreen
            sevas={sevas}
            onSelectSeva={(seva) => setSelectedSeva(seva)}
          />
        )}

        {activeTab === "stays" && <StaysTabScreen stays={stays} />}

        {activeTab === "cabs" && <CabsTabScreen cabs={cabs} />}
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />

      {/* Modals & Drawers */}
      <VirtualDarshanModal
        temple={darshanTemple}
        isOpen={!!darshanTemple}
        onClose={() => setDarshanTemple(null)}
        onBookSeva={() => {
          setDarshanTemple(null);
          setActiveTab("sevas");
        }}
      />

      <CrowdModal
        isOpen={isCrowdModalOpen}
        onClose={() => setIsCrowdModalOpen(false)}
        crowdData={crowdData}
      />

      <SevaBookingModal
        isOpen={!!selectedSeva}
        onClose={() => setSelectedSeva(null)}
        seva={selectedSeva}
      />

      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />

      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </MobileFrame>
  );
}
