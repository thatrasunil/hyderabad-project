"use client";

import React from "react";

interface MobileFrameProps {
  children: React.ReactNode;
  isMockupMode?: boolean;
  onToggleMockup?: () => void;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({
  children,
  isMockupMode = true,
}) => {
  return (
    <div className="min-h-screen bg-[#241a15] flex flex-col items-center justify-start py-0 sm:py-6 selection:bg-orange-500 selection:text-white">
      {/* Main Container */}
      <div
        suppressHydrationWarning
        className={`w-full transition-all duration-300 ${
          isMockupMode
            ? "max-w-[390px] min-h-[844px] bg-[#FAF7F2] sm:rounded-[48px] sm:shadow-[0_25px_60px_rgba(0,0,0,0.6)] sm:border-[10px] sm:border-[#1E1B18] relative overflow-hidden flex flex-col"
            : "max-w-2xl min-h-screen bg-[#FAF7F2] shadow-2xl relative flex flex-col"
        }`}
      >
        {/* Content Body */}
        <div className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col">
          {children}
        </div>

        {/* iOS Home Indicator Bar */}
        {isMockupMode && (
          <div className="w-full pb-1.5 pt-1 flex justify-center bg-white pointer-events-none">
            <div className="w-32 h-1 bg-stone-900/30 rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
};
