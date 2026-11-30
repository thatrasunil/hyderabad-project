"use client";

import React, { useState } from "react";
import {
  X,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  Calendar,
  Phone,
  Car,
  Bed,
  Building2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { TempleItem, SevaItem, StayItem, CabItem, CrowdUpdate } from "@/types";
import { bookPilgrimService } from "@/services/api";

// ----------------- Crowd Details Modal -----------------
export const CrowdModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  crowdData: CrowdUpdate;
}> = ({ isOpen, onClose, crowdData }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-100 text-amber-800 rounded-lg">
              <Users className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-stone-900">
                Live Crowd & Queue Monitor
              </h3>
              <p className="text-[11px] text-stone-500">{crowdData.temple_name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {/* Main Status Banner */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-semibold text-emerald-800 uppercase tracking-wider">
                Current Rush Level
              </span>
              <div className="text-lg font-extrabold text-emerald-900 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                {crowdData.current_status} Rush
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-stone-500">Estimated Darshan</span>
              <div className="text-lg font-bold text-stone-900">
                ~{Math.round(crowdData.current_wait_minutes / 60 * 10) / 10} hrs
              </div>
            </div>
          </div>

          {/* Vaikuntam Queue Status */}
          <div className="bg-stone-50 rounded-xl p-3 border border-stone-200/70 space-y-2">
            <div className="flex justify-between text-xs font-semibold text-stone-700">
              <span>Compartments Occupied:</span>
              <span className="text-amber-700 font-bold">
                {crowdData.compartments_full} / 31 Compartments
              </span>
            </div>
            {/* Visual Bar */}
            <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-amber-600 h-full rounded-full transition-all"
                style={{
                  width: `${(crowdData.compartments_full / 31) * 100}%`,
                }}
              />
            </div>
            <p className="text-[10px] text-stone-500 pt-1">
              Pilgrims waiting in compartments have access to free hot milk, tea,
              medical aid, and Annaprasadam.
            </p>
          </div>

          {/* Best Time To Visit */}
          <div className="bg-amber-50/70 rounded-xl p-3 border border-amber-200/80">
            <h4 className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-700" />
              Smart Recommendation
            </h4>
            <p className="text-[11px] text-amber-950 mt-1 font-medium">
              {crowdData.best_time_to_visit}
            </p>
            <span className="text-[9px] text-amber-700 block mt-1">
              Updated: {crowdData.last_updated}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl transition-colors shadow-sm"
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};

// ----------------- Seva Booking Modal -----------------
export const SevaBookingModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  seva: SevaItem | null;
}> = ({ isOpen, onClose, seva }) => {
  const [pilgrimName, setPilgrimName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("2026-11-25");
  const [count, setCount] = useState(1);
  const [bookedReceipt, setBookedReceipt] = useState<any>(null);

  if (!isOpen || !seva) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pilgrimName || !phone) return;
    const res = await bookPilgrimService({
      service_type: "Seva",
      item_id: seva.id,
      pilgrim_name: pilgrimName,
      phone,
      date,
      persons_count: count,
    });
    setBookedReceipt(res);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
              {bookedReceipt ? (
                <>
                  <span>Seva Confirmed!</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 inline" />
                </>
              ) : (
                "Book Sacred Seva"
              )}
            </h3>
            <p className="text-[11px] text-stone-500">{seva.temple_name}</p>
          </div>
          <button
            onClick={() => {
              setBookedReceipt(null);
              onClose();
            }}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {bookedReceipt ? (
          <div className="py-4 text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-sm font-bold text-stone-900">
              Receipt ID: {bookedReceipt.booking_id}
            </h4>
            <p className="text-xs text-stone-600">
              Devotee: <strong>{bookedReceipt.pilgrim}</strong> ({bookedReceipt.phone})
            </p>
            <div className="p-3 bg-amber-50 rounded-xl text-left text-[11px] text-amber-950 border border-amber-200">
              <p>• {seva.seva_name}</p>
              <p>• Timing: {seva.timing}</p>
              <p>• Prasad: {seva.prasad_included}</p>
              <p className="text-[10px] text-amber-700 mt-1">
                Please report at the Vaikuntam entrance 45 minutes prior with a valid ID proof and traditional dress.
              </p>
            </div>
            <button
              onClick={() => {
                setBookedReceipt(null);
                onClose();
              }}
              className="w-full py-2.5 bg-orange-600 text-white font-bold text-xs rounded-xl"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-200/80">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-bold text-stone-900">
                    {seva.seva_name}
                  </h4>
                  <p className="text-[11px] text-stone-600 mt-0.5">{seva.timing}</p>
                </div>
                <span className="text-xs font-bold text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full">
                  ₹{seva.price_inr}
                </span>
              </div>
              <p className="text-[10px] text-stone-500 mt-2">
                Includes Prasadam: <strong>{seva.prasad_included}</strong>
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                Devotee Full Name *
              </label>
              <input
                required
                type="text"
                placeholder="e.g. Ramesh Chandra Sharma"
                value={pilgrimName}
                onChange={(e) => setPilgrimName(e.target.value)}
                className="w-full text-xs p-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                  Mobile Number *
                </label>
                <input
                  required
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                  Seva Date *
                </label>
                <input
                  required
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                Number of Devotees
              </label>
              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full text-xs p-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value={1}>1 Devotee (₹{seva.price_inr * 1})</option>
                <option value={2}>2 Devotees (₹{seva.price_inr * 2})</option>
                <option value={4}>4 Devotees (₹{seva.price_inr * 4})</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              Confirm & Book Slot
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
