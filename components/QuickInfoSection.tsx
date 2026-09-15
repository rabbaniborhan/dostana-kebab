"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, Utensils, ArrowRight, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

export default function QuickInfoSection() {
  const { currentLocation } = useCart();
  const { t } = useLanguage();

  const branchSlug = currentLocation?.id || "dostana-kebab-lipowa";

  return (
    <section className="relative py-14 bg-[#121212] border-y border-white/10 overflow-hidden font-lato">
      <div className="absolute inset-0 z-0 bg-dostana-pattern opacity-25 filter contrast-110" />
      <div className="absolute inset-0 z-0 bg-[#121212]/85" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#f26522]/50 transition-all duration-300 flex flex-col justify-between space-y-4 group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#d9531e]/20 border border-[#d9531e]/50 flex items-center justify-center text-[#f26522] group-hover:bg-[#d9531e] group-hover:text-white transition-colors">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-judson font-bold text-2xl text-white">{t.quickInfo.whereTitle}</h3>
                <p className="text-xs font-bold text-[#f26522]">{t.locations.branchNames[currentLocation.id] || currentLocation.name}</p>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {t.locations.branchAddresses[currentLocation.id] || `${currentLocation.street}, ${currentLocation.postCode} ${currentLocation.city}`}
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-400 hover:text-white transition-colors pt-2 border-t border-white/10"
            >
              <span>{t.quickInfo.allLocations}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#f26522]" />
            </Link>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#f26522]/50 transition-all duration-300 flex flex-col justify-between space-y-4 group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#d9531e]/20 border border-[#d9531e]/50 flex items-center justify-center text-[#f26522] group-hover:bg-[#d9531e] group-hover:text-white transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-judson font-bold text-2xl text-white">{t.quickInfo.callTitle}</h3>
                <a
                  href={`tel:${currentLocation.phone.replace(/\s+/g, "")}`}
                  className="block font-judson font-extrabold text-2xl text-emerald-400 hover:underline tracking-tight"
                >
                  {currentLocation.phone}
                </a>
                <p className="text-xs text-neutral-300">
                  {t.quickInfo.callDesc}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-bold pt-2 border-t border-white/10">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t.quickInfo.callOpen}</span>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#f26522]/50 transition-all duration-300 flex flex-col justify-between space-y-4 group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#d9531e]/20 border border-[#d9531e]/50 flex items-center justify-center text-[#f26522] group-hover:bg-[#d9531e] group-hover:text-white transition-colors">
                <Clock className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-judson font-bold text-2xl text-white">{t.quickInfo.hoursTitle}</h3>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-neutral-300">{t.quickInfo.today}</span>
                  <span className="font-bold text-white">{t.locations.branchHours[currentLocation.id] || t.locations.hoursValue}</span>
                </div>
                <p className="text-[11px] text-neutral-400 pt-1">
                  {t.quickInfo.hoursWeekend}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-bold pt-2 border-t border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t.quickInfo.openNow}</span>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-[#f26522]/40 bg-[#1c1c1c]/90 flex flex-col justify-between space-y-4 group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#d9531e] text-white flex items-center justify-center">
                <Utensils className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-judson font-bold text-2xl text-white">{t.nav.orderOnline}</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {t.quickInfo.charcoalDesc}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href={`/menu/${branchSlug}`}
                className="w-full flame-btn-gradient text-white font-bold text-xs uppercase py-3 rounded-xl flex items-center justify-center gap-2"
              >
                <span>{t.quickInfo.checkMenu}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
