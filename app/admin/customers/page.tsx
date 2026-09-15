"use client";

import React, { useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import { Users, MessageSquare, CheckCircle2, Star } from "lucide-react";
import { REVIEWS } from "../../data/restaurantData";
import { useLanguage } from "@/context/LanguageContext";
import { formatLocationName, getTranslatedReviewComment, getTranslatedReviewDate, getTranslatedCustomerName } from "@/lib/locationUtils";

const INITIAL_CUSTOMERS = [
  {
    id: "CUST-001",
    name: "Jan Kowalski",
    phone: "+48 501 234 567",
    email: "jan.kowalski@example.com",
    phoneMarketing: true,
    emailMarketing: true,
    business: "Kowalski Sp. z o.o."
  },
  {
    id: "CUST-002",
    name: "Anna Nowak",
    phone: "+48 602 987 654",
    email: "anna.nowak@example.com",
    phoneMarketing: true,
    emailMarketing: false,
    business: "Nowak Studio"
  },
  {
    id: "CUST-003",
    name: "Piotr Wiśniewski",
    phone: "+48 730 112 233",
    email: "piotr.w@example.com",
    phoneMarketing: false,
    emailMarketing: true,
    business: "-"
  },
  {
    id: "CUST-004",
    name: "Michał Zieliński",
    phone: "+48 512 445 667",
    email: "m.zielinski@example.com",
    phoneMarketing: false,
    emailMarketing: false,
    business: "Zieliński Tech"
  }
];

export default function AdminCustomersPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";
  const [searchQuery, setSearchQuery] = useState("");
  const [customerSubTab, setCustomerSubTab] = useState<"customers" | "opinions">("customers");

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-white flex font-lato">
      <AdminSidebar pendingOrdersCount={1} pendingReservationsCount={1} />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeTab="customers"
          onRefresh={() => {}}
        />

        <main className="p-4 sm:p-6 lg:p-8 space-y-8 flex-1 overflow-y-auto">
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-judson font-bold text-2xl text-white">
                  {customerSubTab === "customers"
                    ? (isPl ? "Baza Klientów & CRM" : "Customer Base & CRM")
                    : (isPl ? "Opinie Klientów" : "Customer Reviews")}
                </h2>
                <p className="text-xs text-neutral-400">
                  {customerSubTab === "customers"
                    ? (isPl ? "Zarządzanie danymi kontaktowymi i zgody marketingowe klientów" : "Manage customer contact information and marketing consent")
                    : (isPl ? "Zarządzanie opiniami i ocenami wystawionymi przez klientów" : "Manage customer reviews and feedback ratings")}
                </p>
              </div>

              {/* Sub-tab Navigation Pill */}
              <div className="flex items-center gap-1.5 bg-[#151515] border border-white/10 p-1 rounded-xl">
                <button
                  onClick={() => setCustomerSubTab("customers")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    customerSubTab === "customers"
                      ? "bg-[#f26522] text-white shadow-md"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>{isPl ? "Klienci" : "Customers"}</span>
                </button>
                <button
                  onClick={() => setCustomerSubTab("opinions")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    customerSubTab === "opinions"
                      ? "bg-[#f26522] text-white shadow-md"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{isPl ? "Opinie" : "Opinions"}</span>
                </button>
              </div>
            </div>

            {/* SUB TAB 1: CUSTOMERS TABLE */}
            {customerSubTab === "customers" && (
              <div className="bg-[#151515] border border-white/10 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="overflow-x-auto no-scrollbar">
                  <table className="w-full text-left text-xs text-neutral-300 border-collapse">
                    <thead className="bg-[#0e0e0e] text-neutral-400 uppercase tracking-wider text-[10px] border-b border-white/10">
                      <tr>
                        <th className="p-3.5">{isPl ? "Klient" : "Customer"}</th>
                        <th className="p-3.5">{isPl ? "Telefon" : "Phone"}</th>
                        <th className="p-3.5">{isPl ? "Email" : "Email"}</th>
                        <th className="p-3.5">{isPl ? "Marketing SMS" : "SMS Marketing"}</th>
                        <th className="p-3.5">{isPl ? "Marketing Email" : "Email Marketing"}</th>
                        <th className="p-3.5">{isPl ? "Firma / NIP" : "Business / Tax ID"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {INITIAL_CUSTOMERS.map((c) => (
                        <tr key={c.id} className="hover:bg-white/[0.02] transition-colors">
                          <td className="p-3.5 font-bold text-white whitespace-nowrap">{getTranslatedCustomerName(c.name, isPl)}</td>
                          <td className="p-3.5 text-neutral-400 font-mono whitespace-nowrap">{c.phone}</td>
                          <td className="p-3.5 text-neutral-300 whitespace-nowrap">{c.email}</td>
                          <td className="p-3.5 whitespace-nowrap">
                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              c.phoneMarketing ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                            }`}>
                              {c.phoneMarketing ? (isPl ? "Tak" : "Yes") : (isPl ? "Nie" : "No")}
                            </span>
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              c.emailMarketing ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                            }`}>
                              {c.emailMarketing ? (isPl ? "Tak" : "Yes") : (isPl ? "Nie" : "No")}
                            </span>
                          </td>
                          <td className="p-3.5 text-neutral-300 font-medium whitespace-nowrap">{c.business}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SUB TAB 2: OPINIONS & REVIEWS */}
            {customerSubTab === "opinions" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {REVIEWS.map((review) => (
                  <div key={review.id} className="bg-[#151515] border border-white/10 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-white text-base">{review.author}</h4>
                        <p className="text-xs text-neutral-400">
                          {formatLocationName(review.location, isPl)} • {getTranslatedReviewDate(review.date, isPl)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                        <span className="text-xs font-bold text-amber-400 ml-1">{review.rating}.0</span>
                      </div>
                    </div>

                    <p className="text-xs text-neutral-300 italic leading-relaxed bg-[#0e0e0e] border border-white/5 rounded-xl p-3">
                      "{getTranslatedReviewComment(review.id, review.comment, isPl)}"
                    </p>

                    <div className="flex items-center justify-between text-xs text-neutral-400 pt-1">
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {isPl ? "Zweryfikowany zakup" : "Verified Purchase"}
                      </span>
                      <div className="flex gap-2">
                        <button className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium transition-colors">
                          {isPl ? "Odpowiedz" : "Reply"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
