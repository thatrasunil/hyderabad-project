"use client";

import React from "react";
import { X, Bell, PhoneCall, BookOpen, Globe, Check } from "lucide-react";

export const NotificationDrawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      title: "TTD Angapradakshinam Quota",
      desc: "Lucky dip registration for next month's seva quota opens tomorrow at 10:00 AM.",
      time: "20 mins ago",
      urgent: true,
    },
    {
      id: 2,
      title: "Srikalahasti Rahu-Ketu Timings",
      desc: "Special evening batch added from 4:30 PM to 6:00 PM for Pradosham.",
      time: "2 hours ago",
      urgent: false,
    },
    {
      id: 3,
      title: "Kanipakam Free Annadanam",
      desc: "Nitya Annadana hall is now serving hot afternoon prasadam till 3:30 PM.",
      time: "4 hours ago",
      urgent: false,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-orange-100 text-orange-700 rounded-lg">
              <Bell className="w-5 h-5" />
            </span>
            <h3 className="text-sm font-bold text-stone-900">
              Pilgrim Notifications & Alerts
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-3 space-y-2.5">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-3 rounded-xl border text-left transition-all ${
                n.urgent
                  ? "bg-amber-50/80 border-amber-200"
                  : "bg-stone-50 border-stone-200/80"
              }`}
            >
              <div className="flex justify-between items-start">
                <h4 className="text-xs font-bold text-stone-900">{n.title}</h4>
                <span className="text-[9px] text-stone-400 font-medium">
                  {n.time}
                </span>
              </div>
              <p className="text-[11px] text-stone-600 mt-1">{n.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const MenuDrawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const [currentLang, setCurrentLang] = React.useState("English");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-start bg-black/50 backdrop-blur-xs animate-in fade-in">
      <div className="w-4/5 max-w-xs h-full bg-[#fdfbf7] p-5 shadow-2xl flex flex-col justify-between overflow-y-auto">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-stone-200 pb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md flex items-center justify-center bg-gradient-to-br from-amber-500 to-orange-600 text-white font-bold text-xs">
                TS
              </div>
              <div>
                <h3 className="text-sm font-bold text-stone-900">TirthaSahayak</h3>
                <p className="text-[9px] text-stone-500 uppercase tracking-wider">
                  Plan • Pray • Proceed
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-stone-400 hover:text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Language Selector */}
          <div className="mt-4">
            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-amber-700" />
              App Language
            </label>
            <div className="grid grid-cols-2 gap-1.5 mt-2">
              {["English", "తెలుగు", "हिंदी", "தமிழ்"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setCurrentLang(lang)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-between border ${
                    currentLang === lang
                      ? "bg-orange-600 text-white border-orange-600"
                      : "bg-white text-stone-700 border-stone-200"
                  }`}
                >
                  <span>{lang}</span>
                  {currentLang === lang && <Check className="w-3 h-3" />}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Helplines */}
          <div className="mt-6">
            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5 text-amber-700" />
              Official Temple Helplines
            </label>
            <div className="mt-2 space-y-1.5 text-xs text-stone-700">
              <div className="p-2.5 bg-white rounded-xl border border-stone-200">
                <span className="font-bold text-[11px] block text-stone-900">
                  TTD Toll Free Helpline:
                </span>
                <a
                  href="tel:18004254141"
                  className="text-amber-800 font-bold hover:underline"
                >
                  1800-425-4141
                </a>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-stone-200">
                <span className="font-bold text-[11px] block text-stone-900">
                  Srikalahasti Devasthanam:
                </span>
                <a
                  href="tel:+918578222240"
                  className="text-amber-800 font-bold hover:underline"
                >
                  +91 8578 222240
                </a>
              </div>
            </div>
          </div>

          {/* Dress Code Guidelines */}
          <div className="mt-6 p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-950">
            <div className="flex items-center gap-1.5 font-bold text-amber-900">
              <BookOpen className="w-4 h-4 text-amber-700" />
              Temple Dress Code
            </div>
            <p className="mt-1 text-[10px] leading-relaxed">
              • Men: Dhoti, Kurta or White Pyjama. <br />
              • Women: Saree, Half Saree, or Churidar with Dupatta.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-stone-200 text-center text-[10px] text-stone-400">
          TirthaSahayak v2.0 • Made with devotion
        </div>
      </div>
    </div>
  );
};
