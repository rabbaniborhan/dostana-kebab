"use client";

import React from "react";
import { Filter, ExternalLink } from "lucide-react";
import DatePresetFilter from "./DatePresetFilter";
import CustomDropdown from "./CustomDropdown";
import { LOCATIONS } from "@/app/data/restaurantData";
import { useLanguage } from "@/context/LanguageContext";
import { formatLocationName } from "@/lib/locationUtils";

interface StatsFilterBarProps {
  activePreset: string;
  onPresetChange: (preset: string) => void;
  startDate: string;
  onStartDateChange: (date: string) => void;
  endDate: string;
  onEndDateChange: (date: string) => void;

  selectedCompareMode?: string;
  onCompareModeChange?: (mode: string) => void;
  compareOptions?: string[];

  showFilters?: boolean;
  onToggleFilters?: () => void;
  selectedVenue?: string;
  onVenueChange?: (venue: string) => void;
  selectedSalesChannel?: string;
  onSalesChannelChange?: (channel: string) => void;

  onOpenColumnSettings?: () => void;
  onExportCSV?: () => void;
}

export default function StatsFilterBar({
  activePreset,
  onPresetChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,

  selectedCompareMode,
  onCompareModeChange,
  compareOptions,

  showFilters = false,
  onToggleFilters,
  selectedVenue,
  onVenueChange,
  selectedSalesChannel,
  onSalesChannelChange,

  onExportCSV,
}: StatsFilterBarProps) {
  const { language, t } = useLanguage();
  const isPl = language === "pl";

  const defaultCompareOptions = isPl 
    ? ["Porównaj z ubiegłym rokiem", "Porównaj z poprzednim okresem", "Nie porównuj"]
    : ["Compare with previous year", "Compare with previous period", "Do not compare"];

  const activeCompareOptions = compareOptions || defaultCompareOptions;
  const currentCompareMode = selectedCompareMode || activeCompareOptions[0];

  const allVenuesLabel = isPl ? "Wszystkie lokale" : "All Locations";
  const venueOptions = [allVenuesLabel, ...LOCATIONS.map((loc) => formatLocationName(loc.id, isPl))];

  const allChannelsLabel = isPl ? "Wszystkie kanały" : "All channels";
  const channelOptions = isPl ? [
    "Wszystkie kanały",
    "Strona WWW",
    "Zamówienie głosowe",
    "Telefon",
    "Na miejscu",
    "QR Kelner",
    "Aplikacja",
    "Aplikacje Android",
    "Aplikacje iOS",
    "Portal 1",
    "Uber Eats",
    "Glovo",
    "Wolt",
    "Bolt Food",
    "Własne",
    "POS"
  ] : [
    "All channels",
    "Website",
    "Voice order",
    "Phone",
    "Dine-in",
    "QR Waiter",
    "App",
    "Android App",
    "iOS App",
    "Portal 1",
    "Uber Eats",
    "Glovo",
    "Wolt",
    "Bolt Food",
    "In-house",
    "POS"
  ];

  return (
    <div className="bg-[#141414] border border-white/10 rounded-2xl p-3 sm:p-4 shadow-xl mb-6 space-y-3 sm:space-y-4 relative z-30 font-lato">
      {/* Top Filter Control Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 w-full min-w-0">
        {/* Date Presets & Custom Pickers */}
        <DatePresetFilter
          activePreset={activePreset}
          onPresetChange={onPresetChange}
          startDate={startDate}
          onStartDateChange={onStartDateChange}
          endDate={endDate}
          onEndDateChange={onEndDateChange}
        />

        {/* Right Actions (Compare, Filter, Export) */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          {onCompareModeChange && (
            <div className="flex-1 sm:flex-initial min-w-[170px]">
              <CustomDropdown
                options={activeCompareOptions}
                selectedOption={currentCompareMode}
                onSelect={onCompareModeChange}
                className="w-full sm:w-56"
              />
            </div>
          )}

          <div className="flex items-center gap-2 shrink-0">
            {onToggleFilters && (
              <button
                type="button"
                onClick={onToggleFilters}
                className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  showFilters
                    ? "border-[#f26522] bg-[#f26522]/10 text-[#f26522]"
                    : "border-white/10 text-neutral-300 hover:border-white/20 bg-[#0e0e0e]"
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                <span>{isPl ? "Filtry" : "Filters"}</span>
              </button>
            )}

            {onExportCSV && (
              <button
                type="button"
                onClick={onExportCSV}
                className="px-3.5 py-2 rounded-xl bg-[#0e0e0e] border border-white/10 text-xs font-semibold text-neutral-300 hover:text-white hover:border-[#f26522]/50 flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#f26522]" />
                <span>{isPl ? "Eksportuj CSV" : "Export CSV"}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Extra Filters Panel */}
      {showFilters && (
        <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 animate-fadeIn">
          {onVenueChange && (
            <CustomDropdown
              label={isPl ? "Lokal" : "Venue / Branch"}
              options={venueOptions}
              selectedOption={formatLocationName(selectedVenue, isPl) || venueOptions[0]}
              onSelect={onVenueChange}
            />
          )}

          {onSalesChannelChange && (
            <CustomDropdown
              label={isPl ? "Kanał sprzedaży" : "Sales channel"}
              options={channelOptions}
              selectedOption={selectedSalesChannel || channelOptions[0]}
              onSelect={onSalesChannelChange}
            />
          )}
        </div>
      )}
    </div>
  );
}
