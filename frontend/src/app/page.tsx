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
  CircuitsTabScreen,
} from "@/components/TabScreens";
import { DesktopSidebar } from "@/components/DesktopSidebar";
import { DesktopHeader } from "@/components/DesktopHeader";
import { DesktopHome } from "@/components/DesktopHome";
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
import { matchesTempleQuery } from "@/data/templesMaster";
import { TempleItem, SevaItem, StayItem, CabItem, CrowdUpdate, Coordinates } from "@/types";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [isMockupMode, setIsMockupMode] = useState<boolean>(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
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
  const [userCoords, setUserCoords] = useState<Coordinates | null>(null);
  const [isLoadingTemples, setIsLoadingTemples] = useState<boolean>(false);
  const [templesError, setTemplesError] = useState<string | null>(null);
  const [crowdData, setCrowdData] = useState<CrowdUpdate>({
    temple_id: "tirumala-balaji",
    temple_name: "Tirumala Venkateswara Temple",
    current_status: "Moderate",
    current_wait_minutes: 90,
    compartments_full: 14,
    best_time_to_visit: "Afternoon 1:30 PM - 3:30 PM (Post-Naivedyam)",
    last_updated: "Just now (Live sensor & TTD queue feed)",
  });

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserCoords({
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
          });
        },
        () => {
          // Permission denied or unavailable; omit distance rather than fabricating it
        },
        { timeout: 5000, maximumAge: 300000 }
      );
    }
  }, []);

  // Initial Load from Python API (and re-fetch distances if geolocation resolves)
  useEffect(() => {
    async function loadData() {
      setIsLoadingTemples(true);
      setTemplesError(null);
      try {
        const [loadedTemples, loadedSevas, loadedStays, loadedCabs, loadedCrowd] =
          await Promise.all([
            fetchNearbyTemples(undefined, userCoords),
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
        setTemplesError("Live backend unavailable; showing verified local directory.");
      } finally {
        setIsLoadingTemples(false);
      }
    }
    loadData();
  }, [userCoords]);

  // Filtered temples based on search (official name, common name, aliases, deity, town, district)
  const filteredTemples = temples.filter((t) =>
    matchesTempleQuery(t, searchQuery)
  );

  const featuredTemple =
    temples.find((t) => t.id === "tirumala-balaji") || temples[0];

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#241a15] md:bg-[#FAF7F2] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-amber-600/30 border-t-amber-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <MobileFrame
      isMockupMode={isMockupMode}
      onToggleMockup={() => setIsMockupMode(!isMockupMode)}
    >
      {/* Desktop Left Sidebar */}
      <DesktopSidebar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        unreadNotifications={2}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenCrowdModal={() => setIsCrowdModalOpen(true)}
        onOpenMenu={() => setIsMenuOpen(true)}
      />

      {/* Right Column: Mobile Header/Hero OR Desktop Header + Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Top Header & Hero Banner Container */}
        <div className="md:hidden relative w-full overflow-hidden bg-gradient-to-b from-[#FCECD8] via-[#F8DEC0] to-[#FAF6EE] pb-4">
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

        {/* Desktop Top Header */}
        <DesktopHeader
          activeTab={activeTab}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={() => {
            if (activeTab !== "home" && activeTab !== "temples") {
              setActiveTab("temples");
            }
          }}
          userCoords={userCoords}
          unreadNotifications={2}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          onOpenMenu={() => setIsMenuOpen(true)}
        />

        {/* Main Tab Content */}
        <main className="flex-1 w-full min-w-0 pb-16 md:pb-8 md:px-6 lg:px-8 md:py-6 md:max-w-[1440px] md:mx-auto">
          {activeTab === "home" && (
            <div className="w-full min-w-0 animate-in fade-in duration-200">
              {/* Mobile Home Layout (preserved unchanged) */}
              <div className="md:hidden">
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

              {/* Desktop Home Dashboard */}
              <DesktopHome
                temples={filteredTemples}
                featuredTemple={featuredTemple}
                sevas={sevas}
                stays={stays}
                cabs={cabs}
                crowdData={crowdData}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onVoiceSearch={() => setSearchQuery("Tirumala")}
                onSelectTemple={(t) => setDarshanTemple(t)}
                onSelectSeva={(seva) => setSelectedSeva(seva)}
                onNavigateTab={setActiveTab}
                onOpenCrowdModal={() => setIsCrowdModalOpen(true)}
              />
            </div>
          )}

          {activeTab === "temples" && (
            <TemplesTabScreen
              temples={filteredTemples}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              isLoading={isLoadingTemples}
              errorMessage={templesError}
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

          {activeTab === "circuits" && (
            <CircuitsTabScreen
              temples={temples}
              onSelectTemple={(t) => setDarshanTemple(t)}
              onBookSeva={() => setActiveTab("sevas")}
            />
          )}
        </main>
      </div>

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
