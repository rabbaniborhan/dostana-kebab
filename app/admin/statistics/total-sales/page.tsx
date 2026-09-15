"use client";

import React, { useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import AdminPageHeader from "@/components/AdminPageHeader";
import StatsFilterBar from "@/components/StatsFilterBar";
import ColumnSettingsModal from "@/components/ColumnSettingsModal";
import StatCard from "@/components/StatCard";
import DonutChartCard from "@/components/DonutChartCard";
import TotalSalesChartCard from "@/components/statistics/TotalSalesChartCard";
import TotalSalesSummaryTable from "@/components/statistics/TotalSalesSummaryTable";
import { ShoppingBag, Wallet, CreditCard } from "lucide-react";
import { exportMultipleCSVs } from "@/utils/excelExport";

import { useLanguage } from "@/context/LanguageContext";
import { 
  TOTAL_SALES_VENUE_DATASET, 
  TOTAL_SALES_COMBO_CHART, 
  TOTAL_SALES_CHANNELS_DATA 
} from "@/lib/statsData";

export default function TotalSalesPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  const [searchQuery, setSearchQuery] = useState("");
  const [activePreset, setActivePreset] = useState("ten miesiąc");
  const [startDate, setStartDate] = useState("09/01/2026");
  const [endDate, setEndDate] = useState("09/04/2026");

  const [selectedCompareMode, setSelectedCompareMode] = useState(
    isPl ? "Porównaj z ubiegłym rokiem" : "Compare with previous year"
  );
  const [showFilters, setShowFilters] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(isPl ? "Wszystkie lokale" : "All venues");
  const [selectedSalesChannel, setSelectedSalesChannel] = useState(isPl ? "Wszystkie kanały" : "All channels");
  const [isColumnSettingsOpen, setIsColumnSettingsOpen] = useState(false);

  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>({
    salesChannel: true,
    ordersCompleted: true,
    shareOfOrders: true,
    cash: true,
    card: true,
    transfer: true,
    onlinePayment: true,
    revenue: true,
    revenueShare: true,
    avgOrderValue: true,
  });

  const columnLabels: Record<string, string> = isPl
    ? {
        salesChannel: "Kanał sprzedaży",
        ordersCompleted: "Zamówienia zrealizowane",
        shareOfOrders: "Udział w zamówieniach",
        cash: "Gotówka",
        card: "Karta",
        transfer: "Przelew",
        onlinePayment: "Płatność online",
        revenue: "Przychód (zł)",
        revenueShare: "Udział w przychodzie",
        avgOrderValue: "Średnia wartość zamówienia",
      }
    : {
        salesChannel: "Sales channel",
        ordersCompleted: "Completed orders",
        shareOfOrders: "Share of orders",
        cash: "Cash",
        card: "Card",
        transfer: "Bank transfer",
        onlinePayment: "Online payment",
        revenue: "Revenue (PLN)",
        revenueShare: "Revenue share",
        avgOrderValue: "Average order value",
      };

  const handleToggleColumn = (key: string) => {
    setVisibleColumns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const currentDataset = TOTAL_SALES_VENUE_DATASET[selectedVenue] || TOTAL_SALES_VENUE_DATASET["Wszystkie lokale"];
  const comboChartData = TOTAL_SALES_COMBO_CHART[selectedVenue] || TOTAL_SALES_COMBO_CHART["Wszystkie lokale"];
  const channelsData = TOTAL_SALES_CHANNELS_DATA;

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

        <main className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto bg-[#0e0e0e] text-neutral-200">
          {/* Reusable Admin Header */}
          <AdminPageHeader
            title={isPl ? "Sprzedaż całkowita" : "Total Sales"}
            subtitle={
              isPl
                ? `Okresy porównania: 4 dni (${startDate} - ${endDate}) do 4 dni w ubiegłym roku`
                : `Comparison period: 4 days (${startDate} - ${endDate}) vs 4 days last year`
            }
            actionText={isPl ? "Oceń raport" : "Rate report"}
          />

          {/* Reusable Stats Filter Bar */}
          <StatsFilterBar
            activePreset={activePreset}
            onPresetChange={setActivePreset}
            startDate={startDate}
            onStartDateChange={setStartDate}
            endDate={endDate}
            onEndDateChange={setEndDate}
            selectedCompareMode={selectedCompareMode}
            onCompareModeChange={setSelectedCompareMode}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
            selectedVenue={selectedVenue}
            onVenueChange={setSelectedVenue}
            selectedSalesChannel={selectedSalesChannel}
            onSalesChannelChange={setSelectedSalesChannel}
            onExportCSV={() =>
              exportMultipleCSVs([
                { filename: "Sprzedaz_Calkowita_Wykres.csv", data: comboChartData },
                { filename: "Sprzedaz_Kanaly_Data.csv", data: channelsData },
                { filename: "Sprzedaz_Podsumowanie_Tabela.csv", data: currentDataset.summaryRows },
              ])
            }
          />

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard
              title={isPl ? "Zamówienia zrealizowane" : "Completed orders"}
              value={currentDataset.orders}
              changePct={currentDataset.ordersChange}
              isPositive={true}
              icon={<ShoppingBag className="w-4.5 h-4.5" />}
            />
            <StatCard
              title={isPl ? "Przychód (zł)" : "Revenue (PLN)"}
              value={currentDataset.revenue}
              changePct={currentDataset.revenueChange}
              isPositive={true}
              icon={<Wallet className="w-4.5 h-4.5" />}
            />
            <StatCard
              title={isPl ? "Średnia wartość zamówienia (zł)" : "Average order value (PLN)"}
              value={currentDataset.avgOrder}
              changePct={currentDataset.avgOrderChange}
              isPositive={true}
              icon={<CreditCard className="w-4.5 h-4.5" />}
            />
          </div>

          {/* Modular Chart Card Component */}
          <TotalSalesChartCard
            comboChartData={comboChartData}
            channelsData={channelsData}
          />

          {/* Donut Chart Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <DonutChartCard
              title={isPl ? "Udział w przychodzie" : "Revenue share"}
              centerText={`${currentDataset.webPct.toFixed(1)}%`}
              centerSubtext={isPl ? "Strona WWW" : "Website"}
              segments={[
                { label: isPl ? "Strona WWW" : "Website", percentage: currentDataset.webPct, color: "#f26522" },
                { label: isPl ? "Zamówienie głosowe" : "Voice order", percentage: currentDataset.voicePct, color: "#fbbf24" },
              ]}
            />

            <DonutChartCard
              title={isPl ? "Udział w liczbie zamówień" : "Share of order volume"}
              centerText={`${currentDataset.webPct.toFixed(1)}%`}
              centerSubtext={isPl ? "Strona WWW" : "Website"}
              segments={[
                { label: isPl ? "Strona WWW" : "Website", percentage: currentDataset.webPct, color: "#f26522" },
                { label: isPl ? "Zamówienie głosowe" : "Voice order", percentage: currentDataset.voicePct, color: "#fbbf24" },
              ]}
            />
          </div>

          {/* Modular Summary Table Component */}
          <TotalSalesSummaryTable
            summaryRows={currentDataset.summaryRows}
            visibleColumns={visibleColumns}
            onOpenColumnSettings={() => setIsColumnSettingsOpen(true)}
          />

          <ColumnSettingsModal
            isOpen={isColumnSettingsOpen}
            onClose={() => setIsColumnSettingsOpen(false)}
            columns={visibleColumns}
            columnLabels={columnLabels}
            onToggleColumn={handleToggleColumn}
          />
        </main>
      </div>
    </div>
  );
}
