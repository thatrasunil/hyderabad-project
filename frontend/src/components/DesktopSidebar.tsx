"use client";

import React from "react";
import {
  Home,
  Calendar,
  Bed,
  Car,
  Compass,
  Bell,
  Users,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  User,
} from "lucide-react";
import { TabType } from "@/components/BottomNav";

interface DesktopSidebarProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  unreadNotifications?: number;
  onOpenNotifications: () => void;
  onOpenCrowdModal: () => void;
  onOpenMenu: () => void;
}

const TempleGopuramOutlineIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    className={className}
  >
    <path d="M12 2L10 6H14L12 2Z" />
    <path d="M7 6H17L18 10H6L7 6Z" />
    <path d="M5 10H19L20 14H4L5 10Z" />
    <path d="M4 14H20V21H16V17H14V21H10V17H8V21H4V14Z" />
    <path d="M12 1V3" />
  </svg>
);

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  activeTab,
  onChangeTab,
  isCollapsed,
  onToggleCollapse,
  unreadNotifications = 0,
  onOpenNotifications,
  onOpenCrowdModal,
  onOpenMenu,
}) => {
  const navItems: {
    id: TabType;
    label: string;
    renderIcon: (active: boolean) => React.ReactNode;
  }[] = [
    {
      id: "home",
      label: "Home",
      renderIcon: (active) => (
        <Home className={`w-5 h-5 shrink-0 ${active ? "stroke-[2.4]" : "stroke-[1.9]"}`} />
      ),
    },
    {
      id: "temples",
      label: "Temples",
      renderIcon: (active) => (
        <TempleGopuramOutlineIcon
          className={`w-5 h-5 shrink-0 ${active ? "stroke-[2.4]" : "stroke-[1.9]"}`}
        />
      ),
    },
    {
      id: "sevas",
      label: "Sevas",
      renderIcon: (active) => (
        <Calendar className={`w-5 h-5 shrink-0 ${active ? "stroke-[2.4]" : "stroke-[1.9]"}`} />
      ),
    },
    {
      id: "stays",
      label: "Stays",
      renderIcon: (active) => (
        <Bed className={`w-5 h-5 shrink-0 ${active ? "stroke-[2.4]" : "stroke-[1.9]"}`} />
      ),
    },
    {
      id: "cabs",
      label: "Cabs",
      renderIcon: (active) => (
        <Car className={`w-5 h-5 shrink-0 ${active ? "stroke-[2.4]" : "stroke-[1.9]"}`} />
      ),
    },
    {
      id: "circuits",
      label: "Pilgrimage Circuits",
      renderIcon: (active) => (
        <Compass className={`w-5 h-5 shrink-0 ${active ? "stroke-[2.4]" : "stroke-[1.9]"}`} />
      ),
    },
  ];

  return (
    <aside
      aria-label="Desktop navigation"
      className={`hidden md:flex flex-col shrink-0 bg-[#FFFFFF] border-r border-[#EFE5D8] sticky top-0 h-screen transition-all duration-200 select-none z-30 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 border-b border-[#F3EBDF] flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onChangeTab("home")}
          className={`flex items-center gap-2.5 text-left min-w-0 ${
            isCollapsed ? "justify-center w-full" : ""
          }`}
        >
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-b from-[#EA6925] via-[#DF6A1B] to-[#C84411] text-amber-50 shadow-sm shadow-orange-500/20 shrink-0">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
              className="w-5 h-5 text-amber-100"
            >
              <path d="M12 1.5L10.5 4.5H13.5L12 1.5Z" />
              <circle cx="12" cy="2" r="0.75" fill="#FFE082" />
              <path d="M9 5H15L15.8 7.5H8.2L9 5Z" />
              <path d="M7.5 8H16.5L17.5 11H6.5L7.5 8Z" />
              <path d="M5.8 11.5H18.2L19.2 15H4.8L5.8 11.5Z" />
              <path d="M4 15.5H20V22H16.5V18.5H14.5V22H9.5V18.5H7.5V22H4V15.5Z" />
            </svg>
          </div>
          {!isCollapsed && (
            <div className="flex flex-col leading-none min-w-0">
              <div className="text-[17px] font-extrabold tracking-tight font-serif truncate">
                <span className="text-[#B84010]">Tirtha</span>
                <span className="text-[#DE7019]">Sahayak</span>
              </div>
              <span className="text-[10px] text-[#6E5E52] font-semibold tracking-wider mt-0.5">
                Plan • Pray • Proceed
              </span>
            </div>
          )}
        </button>

        {!isCollapsed && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
            className="p-1.5 rounded-lg text-[#6E5E52] hover:text-[#C84411] hover:bg-[#FAF6EE] transition-colors shrink-0"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Expand button when collapsed */}
      {isCollapsed && (
        <div className="px-3 pt-3 flex justify-center">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="p-2 rounded-lg text-[#6E5E52] hover:text-[#C84411] hover:bg-[#FAF6EE] transition-colors"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Primary Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {!isCollapsed && (
          <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#96867A]">
            Explore
          </div>
        )}
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              title={isCollapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                isCollapsed ? "justify-center" : ""
              } ${
                isActive
                  ? "bg-[#FFF3E6] text-[#C84411] font-bold shadow-2xs border border-[#F5D9B8]"
                  : "text-[#52463B] font-medium hover:bg-[#FAF6EE] hover:text-[#291E14] border border-transparent"
              }`}
            >
              {item.renderIcon(isActive)}
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}

        {/* Utility Links */}
        <div className="pt-4 mt-4 border-t border-[#F3EBDF] space-y-1">
          {!isCollapsed && (
            <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#96867A]">
              Pilgrim Tools
            </div>
          )}
          <button
            type="button"
            onClick={onOpenCrowdModal}
            title={isCollapsed ? "Live Crowd Monitor" : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#52463B] hover:bg-[#FAF6EE] hover:text-[#291E14] transition-colors ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <Users className="w-5 h-5 shrink-0 stroke-[1.9] text-[#E67319]" />
            {!isCollapsed && <span className="truncate">Live Crowd Monitor</span>}
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            title={isCollapsed ? "Notifications" : undefined}
            className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#52463B] hover:bg-[#FAF6EE] hover:text-[#291E14] transition-colors ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <span className="flex items-center gap-3 min-w-0">
              <Bell className="w-5 h-5 shrink-0 stroke-[1.9]" />
              {!isCollapsed && <span className="truncate">Notifications</span>}
            </span>
            {!isCollapsed && unreadNotifications > 0 && (
              <span className="bg-[#E11D48] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {unreadNotifications}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            title={isCollapsed ? "Language & Helplines" : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#52463B] hover:bg-[#FAF6EE] hover:text-[#291E14] transition-colors ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <Settings className="w-5 h-5 shrink-0 stroke-[1.9]" />
            {!isCollapsed && <span className="truncate">Guide &amp; Helplines</span>}
          </button>
        </div>
      </nav>

      {/* Bottom Pilgrim Profile */}
      <div className="p-3 border-t border-[#F3EBDF]">
        <button
          type="button"
          onClick={onOpenMenu}
          title="Pilgrim Profile & Preferences"
          className={`w-full flex items-center gap-2.5 p-2 rounded-xl bg-[#FAF7F2] hover:bg-[#FFF3E6] border border-[#EFE5D8] transition-colors text-left ${
            isCollapsed ? "justify-center" : ""
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#EA6925] to-[#C84411] text-white flex items-center justify-center shrink-0">
            <User className="w-4 h-4" />
          </div>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-[#291E14] truncate">
                Pilgrim Devotee
              </div>
              <div className="text-[10px] text-[#6E5E52] truncate">
                Language • Helplines
              </div>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};
