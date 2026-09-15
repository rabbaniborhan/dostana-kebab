"use client";

import React, { useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import AdminPageHeader from "@/components/AdminPageHeader";
import StatsFilterBar from "@/components/StatsFilterBar";
import { Share2, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatLocationName } from "@/lib/locationUtils";

import { exportToCSV } from "@/utils/excelExport";

export default function SourceMediumPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  const [searchQuery, setSearchQuery] = useState("");
  const [activePreset, setActivePreset] = useState("ten miesiąc");
  const [startDate, setStartDate] = useState("09/01/2026");
  const [endDate, setEndDate] = useState("09/07/2026");

  const [showFilters, setShowFilters] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState("Wszystkie lokale");

  const sourceMediumData = [
    { sourceMedium: "ig / social", visits: 100, pct: "60.2%" },
    { sourceMedium: "chatgpt.com /", visits: 35, pct: "21.1%" },
    { sourceMedium: "fb / paid", visits: 32, pct: "19.3%" },
    { sourceMedium: "google / organic", visits: 14, pct: "8.4%" },
    { sourceMedium: "restaumatic-website / referral", visits: 7, pct: "4.2%" },
    { sourceMedium: "review_email / email", visits: 5, pct: "3.0%" },
    { sourceMedium: "perplexity /", visits: 2, pct: "1.2%" },
    { sourceMedium: "restaurantguru / referral", visits: 2, pct: "1.2%" },
    { sourceMedium: "copilot.com /", visits: 1, pct: "0.6%" },
  ];

  const VENUE_SOURCE_MEDIUM: Record<string, typeof sourceMediumData> = {
    "Wszystkie lokale": sourceMediumData,
    "Dostana Kebab Wróbla": [
      { sourceMedium: "ig / social", visits: 45, pct: "56.3%" },
      { sourceMedium: "chatgpt.com /", visits: 18, pct: "22.5%" },
      { sourceMedium: "fb / paid", visits: 12, pct: "15.0%" },
      { sourceMedium: "google / organic", visits: 5, pct: "6.2%" },
    ],
    "Dostana Kebab Lipowa": [
      { sourceMedium: "ig / social", visits: 30, pct: "60.0%" },
      { sourceMedium: "chatgpt.com /", visits: 10, pct: "20.0%" },
      { sourceMedium: "fb / paid", visits: 8, pct: "16.0%" },
      { sourceMedium: "google / organic", visits: 2, pct: "4.0%" },
    ],
    "Dostana Kebab Krakowskie Przedmieście": [
      { sourceMedium: "ig / social", visits: 20, pct: "57.1%" },
      { sourceMedium: "chatgpt.com /", visits: 8, pct: "22.8%" },
      { sourceMedium: "fb / paid", visits: 5, pct: "14.3%" },
      { sourceMedium: "google / organic", visits: 2, pct: "5.8%" },
    ],
    "Dostana Kebab Sympatyczna": [
      { sourceMedium: "ig / social", visits: 5, pct: "50.0%" },
      { sourceMedium: "chatgpt.com /", visits: 3, pct: "30.0%" },
      { sourceMedium: "fb / paid", visits: 2, pct: "20.0%" },
    ],
    "Dostana Kebab Nadbystrzycka": [
      { sourceMedium: "ig / social", visits: 2, pct: "66.7%" },
      { sourceMedium: "chatgpt.com /", visits: 1, pct: "33.3%" },
    ],
    "Dostana Kebab Turystyczna": []
  };

  const canonicalVenue = formatLocationName(selectedVenue, true) || "Wszystkie lokale";
  const currentSourceMediumData = VENUE_SOURCE_MEDIUM[canonicalVenue] || VENUE_SOURCE_MEDIUM["Wszystkie lokale"];
  const totalVisits = currentSourceMediumData.reduce((acc, item) => acc + item.visits, 0);

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-white flex font-lato">
      <AdminSidebar pendingOrdersCount={1} pendingReservationsCount={1} />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedVenue={selectedVenue}
          setSelectedVenue={setSelectedVenue}
          activeTab="statistics"
          onRefresh={() => {}}
        />

        <main className="p-4 sm:p-6 lg:p-8 space-y-5 flex-1 overflow-y-auto bg-[#0e0e0e] text-neutral-200">
          {/* Header Title */}
          <AdminPageHeader
            title={isPl ? "Odwiedziny ze źródła / medium" : "Source / Medium Visits"}
            actionText={isPl ? "Oceń raport" : "Rate report"}
          />

          {/* Reusable Filter Controls Bar */}
          <StatsFilterBar
            activePreset={activePreset}
            onPresetChange={setActivePreset}
            startDate={startDate}
            onStartDateChange={setStartDate}
            endDate={endDate}
            onEndDateChange={setEndDate}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
            selectedVenue={selectedVenue}
            onVenueChange={setSelectedVenue}
            onExportCSV={() => exportToCSV(currentSourceMediumData, isPl ? "Zrodlo_Medium_Raport.csv" : "Source_Medium_Report.csv")}
          />

          {/* Table Card */}
          <div className="bg-[#141414] border border-white/10 rounded-2xl relative shadow-xl overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-[#f26522]" />
                  <span>{isPl ? "Odwiedziny ze źródła / medium" : "Source / Medium Visits"}</span>
                </h3>
                <p className="text-[11px] text-neutral-400 mt-0.5">
                  {isPl ? "Łączna liczba odwiedzin" : "Total number of visits"}:{" "}
                  <span className="text-white font-bold">{totalVisits.toLocaleString()}</span>
                </p>
              </div>
            </div>

            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-collapse text-[11px] sm:text-xs">
                <thead>
                  <tr className="bg-[#0e0e0e] border-b border-white/10 text-neutral-400 text-[10px] sm:text-[11px]">
                    <th className="py-2.5 px-3 sm:px-6 font-bold text-neutral-300 whitespace-nowrap">
                      {isPl ? "Źródło / medium" : "Source / Medium"}
                    </th>
                    <th className="py-2.5 px-3 sm:px-6 font-bold text-right text-neutral-300 whitespace-nowrap">
                      {isPl ? "Liczba odwiedzin" : "Number of visits"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-neutral-200">
                  {currentSourceMediumData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="py-2.5 px-3 sm:px-6 font-medium text-white flex items-center gap-2 whitespace-nowrap">
                        <span className="text-neutral-400 font-mono text-[11px] w-5 text-right">{idx + 1}.</span>
                        <span className="font-semibold text-neutral-200">{row.sourceMedium}</span>
                      </td>
                      <td className="py-2.5 px-3 sm:px-6 text-right font-bold text-white font-mono whitespace-nowrap">
                        {row.visits.toLocaleString()} <span className="text-[10px] text-neutral-500 font-sans font-normal ml-1">({row.pct})</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-[#0e0e0e]/80 border-t border-white/5 text-xs text-neutral-400 space-y-1">
              <p className="font-semibold text-neutral-300">
                {isPl ? "Chcesz badać efekty zmiany cen, promocji, reklamy ... ?" : "Want to analyze the effects of price changes, promotions, ads... ?"}
              </p>
              <ul className="list-disc pl-5 text-[11px] text-[#f26522] space-y-0.5">
                <li>
                  <a href="#" className="hover:underline flex items-center gap-1 font-medium">
                    <span>{isPl ? "Analiza ruchu Dostana Kebab" : "Traffic Analysis Dostana Kebab"}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
