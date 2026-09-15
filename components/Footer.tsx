"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  PhoneCall,
  X,
  Cookie,
  Check,
  ChevronRight,
  ArrowUpRight
} from "lucide-react";
import { LOCATIONS } from "@/app/data/restaurantData";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [savedCookies, setSavedCookies] = useState(false);

  return (
    <footer className="bg-[#0b0b0b] text-neutral-400 pt-16 pb-12 border-t border-white/10 font-lato relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block group">
              <img
                src="https://restaumatic-production.imgix.net/uploads/restaurants/347020/logo/1733232577.png?auto=compress%2Cformat&crop=focalpoint&fit=clip&h=300&w=800"
                alt="Dostana Kebab Logo"
                className="h-20 sm:h-24 md:h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-lato max-w-sm">
              {t.footer.description}
            </p>

            <div className="pt-1">
              <a
                href="https://www.facebook.com/dostanakebab/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#171717] hover:bg-[#d9531e] text-white rounded-xl border border-white/10 hover:border-transparent transition-all duration-300 text-xs font-bold font-lato shadow-md group"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>{t.footer.followFb}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-judson font-bold text-white text-lg tracking-wide flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[#f26522] rounded-full inline-block" />
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              {[
                { label: t.nav.home, href: "/" },
                { label: t.nav.menu, href: "/menu" },
                { label: t.nav.reviews, href: "/opinions" },
                { label: t.nav.reservations, href: "/reservations" },
                { label: t.nav.delivery, href: "/delivery" },
                { label: t.nav.gallery, href: "/gallery" },
                { label: t.nav.contact, href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3 h-3 text-[#f26522] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-judson font-bold text-white text-lg tracking-wide flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#f26522]" />
              {t.footer.locationsTitle}
            </h4>
            <ul className="space-y-2 text-xs font-lato">
              {LOCATIONS.map((loc) => {
                const streetName = (t.locations.branchAddresses && t.locations.branchAddresses[loc.id]) 
                  ? t.locations.branchAddresses[loc.id].split(",")[0] 
                  : loc.street;
                return (
                  <li key={loc.id} className="flex justify-between items-center py-1">
                    <span className="text-neutral-400 font-medium">{streetName}</span>
                    <a
                      href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                      className="text-[#f26522] font-bold hover:underline flex items-center shrink-0 ml-2"
                    >
                      <span>{loc.phone}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="lg:col-span-3 space-y-4 font-lato">
            <h4 className="font-judson font-bold text-white text-lg tracking-wide flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#e5a93c]" />
              {t.footer.openingHoursTitle}
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between pb-1.5 border-b border-white/5">
                <span className="text-neutral-400">{t.footer.monThu}</span>
              </div>
              <div className="flex justify-between pb-1.5 border-b border-white/5">
                <span className="text-[#f26522] font-bold">{t.footer.friSat}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">{t.footer.sunday}</span>
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/menu"
                className="w-full flame-btn-gradient text-white font-bold text-xs uppercase py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all transform hover:scale-[1.02]"
              >
                <span>{t.nav.orderOnline}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs text-neutral-400 font-lato text-center py-3 px-4 rounded-2xl bg-[#141414]/70 border border-white/5">
            <Link href="/terms" className="hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
            <span className="text-neutral-700">|</span>
            
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <span className="text-neutral-700">|</span>
            
            <button
              onClick={() => setCookieModalOpen(true)}
              className="hover:text-[#f26522] transition-colors cursor-pointer"
            >
              {t.footer.cookieSettings}
            </button>
            <span className="text-neutral-700">|</span>
            
            <Link href="/marketing-consents" className="hover:text-white transition-colors">
              {t.footer.marketingConsents}
            </Link>
            <span className="text-neutral-700">|</span>
            
            <Link href="/accessibility-statement" className="hover:text-white transition-colors">
              {t.footer.accessibility}
            </Link>
            <span className="text-neutral-700">|</span>
            
            <Link href="/admin/login" className="text-[#f26522] font-bold hover:underline">
              {t.footer.adminPanel}
            </Link>
          </div>
        </div>
        <div className="text-center text-xs text-neutral-500 font-lato">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
        </div>
      </div>

      {cookieModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-[#141414] border border-white/15 rounded-3xl overflow-hidden text-white shadow-2xl p-6 sm:p-8 space-y-6 font-lato">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5 font-judson font-bold text-2xl text-white">
                <Cookie className="w-6 h-6 text-[#f26522]" />
                <span>{t.footer.cookieModal.title}</span>
              </div>
              <button
                onClick={() => setCookieModalOpen(false)}
                className="text-neutral-400 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {t.footer.cookieModal.desc}
            </p>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#1c1c1c] border border-white/10">
                <div className="pr-4">
                  <span className="font-bold text-white text-sm block">{t.footer.cookieModal.essentialTitle}</span>
                  <span className="text-[11px] text-neutral-400">{t.footer.cookieModal.essentialDesc}</span>
                </div>
                <span className="text-xs font-bold text-emerald-400 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 whitespace-nowrap">{t.footer.cookieModal.alwaysActive}</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#1c1c1c] border border-white/10">
                <div className="pr-4">
                  <span className="font-bold text-white text-sm block">{t.footer.cookieModal.statsTitle}</span>
                  <span className="text-[11px] text-neutral-400">{t.footer.cookieModal.statsDesc}</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-9 h-5 bg-neutral-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#f26522]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#1c1c1c] border border-white/10">
                <div className="pr-4">
                  <span className="font-bold text-white text-sm block">{t.footer.cookieModal.marketingTitle}</span>
                  <span className="text-[11px] text-neutral-400">{t.footer.cookieModal.marketingDesc}</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-9 h-5 bg-neutral-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#f26522]"></div>
                </label>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => {
                  setSavedCookies(true);
                  setTimeout(() => {
                    setSavedCookies(false);
                    setCookieModalOpen(false);
                  }, 800);
                }}
                className="w-full sm:flex-1 flame-btn-gradient text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
              >
                {savedCookies ? (
                  <>
                    <Check className="w-4 h-4" /> {t.footer.cookieModal.savePrefs} ✓
                  </>
                ) : (
                  t.footer.cookieModal.acceptAll
                )}
              </button>
              <button
                onClick={() => {
                  setSavedCookies(true);
                  setTimeout(() => {
                    setSavedCookies(false);
                    setCookieModalOpen(false);
                  }, 800);
                }}
                className="w-full sm:w-auto px-5 py-3.5 bg-[#1f1f1f] hover:bg-[#282828] text-neutral-300 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-white/10 transition-colors"
              >
                {t.footer.cookieModal.savePrefs}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
