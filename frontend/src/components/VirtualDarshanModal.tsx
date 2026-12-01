"use client";

import React, { useState } from "react";
import { X, Sparkles, Bell, Flame, CheckCircle2, MapPin, Clock, Flower2, AlertTriangle, ExternalLink } from "lucide-react";
import { TempleItem } from "@/types";
import { playTempleBell } from "@/utils/audio";
import { FALLBACK_TEMPLE_IMAGE } from "@/data/templesMaster";

interface VirtualDarshanModalProps {
  temple: TempleItem | null;
  isOpen: boolean;
  onClose: () => void;
  onBookSeva: () => void;
}

export const VirtualDarshanModal: React.FC<VirtualDarshanModalProps> = ({
  temple,
  isOpen,
  onClose,
  onBookSeva,
}) => {
  const [isDiyaLit, setIsDiyaLit] = useState(true);
  const [flowersActive, setFlowersActive] = useState(false);
  const [blessingCount, setBlessingCount] = useState(108);

  if (!isOpen || !temple) return null;

  const handleShowerFlowers = () => {
    playTempleBell();
    setFlowersActive(true);
    setBlessingCount((prev) => prev + 1);
    setTimeout(() => setFlowersActive(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in">
      <div className="w-full max-w-md md:max-w-xl bg-[#fdfbf7] rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col relative">
        {/* Floating Petals */}
        {flowersActive && (
          <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
            {[...Array(16)].map((_, i) => (
              <span
                key={i}
                className="absolute animate-petal flex items-center justify-center"
                style={{
                  left: `${(i * 6.5) % 95}%`,
                  animationDelay: `${(i * 0.15) % 1.2}s`,
                }}
              >
                <Flower2 className={`w-5 h-5 ${i % 2 === 0 ? "text-rose-400" : "text-amber-400"}`} />
              </span>
            ))}
          </div>
        )}

        {/* Top Image Banner */}
        <div className="relative w-full h-56 md:h-64 bg-stone-900 flex-shrink-0">
          <img
            src={temple.image_url}
            alt={temple.name}
            onError={(e) => {
              const img = e.currentTarget;
              if (img.src !== FALLBACK_TEMPLE_IMAGE) {
                img.src = FALLBACK_TEMPLE_IMAGE;
              }
            }}
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70 backdrop-blur-xs transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Temple Title & Deity */}
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <span className="text-[11px] font-bold text-amber-300 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Sacred Abode
            </span>
            <h2 className="text-lg font-bold font-sacred text-white leading-tight">
              {temple.display_name || temple.name}
            </h2>
            {temple.official_name && temple.official_name !== (temple.display_name || temple.name) && (
              <p className="text-[11px] text-amber-200/90 font-medium leading-tight mt-0.5">
                {temple.official_name}
              </p>
            )}
            <p className="text-xs text-stone-300 font-medium mt-0.5 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-amber-400" />
              {temple.location}
            </p>
          </div>
        </div>

        {/* Interactive Devotional Actions */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3">
          {temple.verification_status === "needs_confirmation" && temple.verification_note && (
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-2.5 flex items-start gap-2 text-[11px] text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>{temple.verification_note}</span>
            </div>
          )}
          {/* Quick Offering Bar */}
          <div className="bg-amber-50/80 border border-amber-200/90 rounded-2xl p-3 flex items-center justify-around shadow-xs">
            {/* Ring Bell */}
            <button
              onClick={() => playTempleBell()}
              className="flex flex-col items-center gap-1 text-stone-700 hover:text-amber-800 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-white border border-amber-200 flex items-center justify-center text-amber-700 group-hover:bg-amber-100 shadow-xs">
                <Bell className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-[10px] font-bold">Ring Ghanta</span>
            </button>

            {/* Offer Flowers */}
            <button
              onClick={handleShowerFlowers}
              className="flex flex-col items-center gap-1 text-stone-700 hover:text-orange-700 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-white border border-amber-200 flex items-center justify-center text-rose-500 group-hover:bg-rose-50 shadow-xs">
                <Flower2 className="w-5 h-5 text-rose-500" />
              </div>
              <span className="text-[10px] font-bold">Pushpa Arpan</span>
            </button>

            {/* Diya Light */}
            <button
              onClick={() => setIsDiyaLit(!isDiyaLit)}
              className="flex flex-col items-center gap-1 text-stone-700 hover:text-amber-700 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-white border border-amber-200 flex items-center justify-center text-amber-500 group-hover:bg-amber-100 shadow-xs">
                <Flame className={`w-5 h-5 ${isDiyaLit ? "animate-flame text-amber-500" : "text-stone-300"}`} />
              </div>
              <span className="text-[10px] font-bold">
                {isDiyaLit ? "Deepam (Lit)" : "Light Deepam"}
              </span>
            </button>
          </div>

          {/* Temple Details */}
          <div className="bg-white rounded-2xl p-3 border border-stone-200/80 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-600 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                Darshan Timings:
              </span>
              <span className="font-bold text-stone-900">{temple.timings}</span>
            </div>

            <div className="flex items-center justify-between text-xs pt-1.5 border-t border-stone-100">
              <span className="font-semibold text-stone-600">Crowd Rush Today:</span>
              {temple.crowd_level ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3" />
                  {temple.crowd_level}{temple.crowd_wait_time ? ` (${temple.crowd_wait_time})` : ""}
                </span>
              ) : (
                <span className="text-[10px] font-medium text-stone-500">
                  Live crowd data unavailable
                </span>
              )}
            </div>

            {temple.managing_authority && (
              <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-stone-100 gap-2">
                <span className="font-semibold text-stone-600">Authority:</span>
                <span className="text-stone-800 font-medium text-right">{temple.managing_authority}</span>
              </div>
            )}

            <p className="text-[11px] text-stone-600 pt-1 leading-relaxed">
              {temple.description}
            </p>

            {temple.official_source_url && (
              <a
                href={temple.official_source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-700 hover:text-orange-800 pt-1"
              >
                Official Temple Portal <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {temple.image_record?.verification_status === "verified" && (
              <p className="text-[10px] text-stone-400 pt-1 border-t border-stone-100">
                Photo:{" "}
                {temple.image_record.source_page_url ? (
                  <a
                    href={temple.image_record.source_page_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-stone-600"
                  >
                    {temple.image_record.attribution_text}
                  </a>
                ) : (
                  temple.image_record.attribution_text
                )}
              </p>
            )}
          </div>

          {/* Book Seva CTA */}
          <div className="pt-2 flex gap-2">
            <button
              onClick={() => {
                onClose();
                onBookSeva();
              }}
              className="flex-1 py-3 bg-gradient-to-r from-[#d4561d] to-[#c84411] hover:from-[#c84411] hover:to-[#b73a0c] text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-98"
            >
              Book Sevas & Special Darshan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
