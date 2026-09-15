"use client";

import React, { useState } from "react";
import { Bell, RefreshCw, ChevronDown, MapPin, Check, Menu, X } from "lucide-react";
import AdminSidebar from "./AdminSidebar";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import { formatLocationName } from "@/lib/locationUtils";

export const ALL_VENUES_OPTION = "Wszystkie lokale";

export const VENUE_LIST = [
  ALL_VENUES_OPTION,
  "Dostana Kebab Wróbla",
  "Dostana Kebab Lipowa",
  "Dostana Kebab Krakowskie Przedmieście",
  "Dostana Kebab Sympatyczna",
  "Dostana Kebab Nadbystrzycka",
  "Dostana Kebab Turystyczna",
];

interface AdminHeaderProps {
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  selectedVenue?: string;
  setSelectedVenue?: (venue: string) => void;
  activeTab: string;
  onRefresh?: () => void;
}

export default function AdminHeader({
  searchQuery,
  setSearchQuery,
  selectedVenue,
  setSelectedVenue,
  activeTab,
  onRefresh,
}: AdminHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const [localVenue, setLocalVenue] = useState(ALL_VENUES_OPTION);

  const currentVenue = selectedVenue !== undefined ? selectedVenue : localVenue;

  const handleSelectVenue = (venue: string) => {
    setLocalVenue(venue);
    if (setSelectedVenue) {
      setSelectedVenue(venue);
    }
    if (setSearchQuery) {
      setSearchQuery(venue === ALL_VENUES_OPTION ? "" : venue);
    }
    setIsOpen(false);
  };

  const filteredVenues = VENUE_LIST.filter((v) =>
    v.toLowerCase().includes(filterText.toLowerCase())
  );

  const { language } = useLanguage();
  const isPl = language === "pl";

  const getTabTitle = (tab: string) => {
    switch (tab) {
      case "overview":
        return isPl ? "Przegląd Ogólny" : "Dashboard Overview";
      case "orders":
        return isPl ? "Zarządzanie Zamówieniami" : "Order Management";
      case "reservations":
        return isPl ? "Rezerwacje Stolików" : "Table Reservations";
      case "customers":
        return isPl ? "Baza Klientów & CRM" : "Customer Base & CRM";
      case "statistics":
        return isPl ? "Statystyki & Raporty Finansowe" : "Statistics & Financial Reports";
      case "menu":
        return isPl ? "Menu" : "Menu";
      case "locations":
        return isPl ? "Lokale" : "Locations & Venues";
      default:
        return isPl ? "Panel Administratora" : "Admin Panel";
    }
  };

  const allVenuesText = isPl ? "Wszystkie lokale" : "All Locations";
  const displayCurrentVenue = (!currentVenue || currentVenue === ALL_VENUES_OPTION) 
    ? allVenuesText 
    : currentVenue;

  return (
    <>
      <header className="bg-[#141414]/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-40 px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        {/* Title & Live Status */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex items-center gap-3">
            {/* Mobile Sidebar Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white md:hidden transition-colors"
              aria-label={isPl ? "Otwórz nawigację" : "Open navigation"}
            >
              <Menu className="w-5 h-5 text-[#f26522]" />
            </button>
            <div>
              <h1 className="font-judson font-bold text-lg sm:text-2xl text-white tracking-wide">
                {getTabTitle(activeTab)}
              </h1>
              <p className="text-[11px] sm:text-xs text-neutral-400 flex items-center gap-1.5 sm:gap-2 mt-0.5">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{isPl ? "Na żywo • Aktualny stan" : "Live • Current Status"}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Actions & Venue Selector Dropdown */}
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          {/* Venue Dropdown Button */}
          <div
            className="relative flex-1 sm:w-72"
            tabIndex={0}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsOpen(false);
              }
            }}
          >
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="w-full bg-[#0e0e0e] border border-white/15 hover:border-white/25 text-xs text-white rounded-xl px-3 sm:px-3.5 py-2.5 flex items-center justify-between focus:outline-none focus:border-[#f26522] font-medium shadow-sm transition-all"
            >
              <div className="flex items-center gap-2 truncate">
                <MapPin className="w-4 h-4 text-[#f26522] shrink-0" />
                <span className="truncate font-semibold">{formatLocationName(displayCurrentVenue, isPl)}</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Options Box */}
            {isOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-[#1a1a1a] border border-white/15 rounded-2xl shadow-2xl z-50 p-2 space-y-2 animate-fadeIn max-h-80 overflow-y-auto no-scrollbar">
                {/* Filter search box inside dropdown */}
                <div className="relative">
                  <input
                    type="text"
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                    placeholder={isPl ? "Filtruj lokale..." : "Filter locations..."}
                    className="w-full bg-[#0e0e0e] border border-white/10 text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-[#f26522] placeholder-neutral-500"
                    autoFocus
                  />
                </div>

                {/* Venues List */}
                <div className="space-y-1">
                  {filteredVenues.map((venue) => {
                    const isSelected = venue === currentVenue;
                    return (
                      <button
                        key={venue}
                        type="button"
                        onClick={() => handleSelectVenue(venue)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between ${
                          isSelected
                            ? "bg-[#f26522] text-white font-bold shadow-md shadow-[#f26522]/30"
                            : "text-neutral-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span className="truncate">{formatLocationName(venue, isPl)}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0 ml-2" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Language Switcher */}
          <LanguageSwitcher variant="button" />

          {/* Refresh button */}
          {onRefresh && (
            <button
              onClick={onRefresh}
              className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-neutral-300 hover:text-white transition-all active:scale-95 shrink-0"
              title="Odśwież dane"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}

          {/* Notification indicator */}
          <button
            className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-neutral-300 hover:text-white relative transition-all active:scale-95 shrink-0"
            title="Powiadomienia"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#f26522] rounded-full" />
          </button>
        </div>
      </header>

      {/* Mobile Mobile Navigation Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fadeIn"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[80vw] bg-[#141414] h-full shadow-2xl flex flex-col animate-slideRight">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 z-20 p-2 bg-white/10 text-white rounded-full hover:bg-white/20"
              aria-label="Zamknij menu"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="h-full overflow-y-auto [&>aside]:!flex [&>aside]:!w-full [&>aside]:!static [&>aside]:!h-full">
              <AdminSidebar />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
