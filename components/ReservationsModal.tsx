"use client";

import React, { useState } from "react";
import { X, Calendar, Clock, Users, CheckCircle2, UtensilsCrossed } from "lucide-react";
import { Location } from "@/app/data/restaurantData";
import { useLanguage } from "@/context/LanguageContext";

interface ReservationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLocation: Location;
}

export default function ReservationsModal({
  isOpen,
  onClose,
  currentLocation,
}: ReservationsModalProps) {
  const { language, t } = useLanguage();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:00");
  const [guests, setGuests] = useState("2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false);
  const [guestsDropdownOpen, setGuestsDropdownOpen] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  const isPl = language === "pl";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 font-lato">
      <div className="bg-neutral-900 border border-neutral-800 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        <div className="p-6 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-3">
            <UtensilsCrossed className="w-5 h-5 text-[#f26522]" />
            <div>
              <h3 className="text-xl font-extrabold text-white">
                {isPl ? "Rezerwacja stolika" : "Table Reservation"}
              </h3>
              <p className="text-xs text-neutral-400">{t.locations.branchNames[currentLocation.id] || currentLocation.name}</p>
            </div>
          </div>
          <button
            onClick={() => {
              setConfirmed(false);
              onClose();
            }}
            className="p-2 text-neutral-400 hover:text-white rounded-full bg-neutral-900 border border-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          {confirmed ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 rounded-full flex items-center justify-center mx-auto text-3xl">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-white font-judson">
                {isPl ? "Stolik zarezerwowany!" : "Table Reserved Successfully!"}
              </h4>
              <p className="text-xs text-neutral-300 max-w-sm mx-auto">
                {isPl 
                  ? `Dziękujemy, ${name}! Twój stolik dla ${guests === "1" ? "1 osoby" : guests === "8+" ? "grupy 8+" : `${guests} osób`} w dniu ${date} o godzinie ${time} został pomyślnie zarezerwowany w ${t.locations.branchNames[currentLocation.id] || currentLocation.name}.`
                  : `Thank you, ${name}! Your table for ${guests === "1" ? "1 guest" : guests === "8+" ? "group of 8+" : `${guests} guests`} on ${date} at ${time} has been reserved at ${t.locations.branchNames[currentLocation.id] || currentLocation.name}.`}
              </p>
              <button
                onClick={() => {
                  setConfirmed(false);
                  onClose();
                }}
                className="flame-btn-gradient text-white text-xs font-bold px-6 py-3 rounded-full inline-block shadow-lg"
              >
                {isPl ? "Zamknij okno" : "Close Window"}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1">
                    {isPl ? "Data *" : "Date *"}
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#f26522]"
                  />
                </div>

                <div className="relative">
                  <label className="block text-xs font-bold text-neutral-300 mb-1">
                    {isPl ? "Godzina *" : "Time *"}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setTimeDropdownOpen(!timeDropdownOpen);
                      setGuestsDropdownOpen(false);
                    }}
                    className={`w-full bg-neutral-950 border rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none cursor-pointer flex items-center justify-between transition-colors ${
                      timeDropdownOpen ? "border-[#f26522]" : "border-neutral-800 hover:border-neutral-700"
                    }`}
                  >
                    <span>
                      {time.includes("AM") || time.includes("PM") ? time : 
                        parseInt(time.split(":")[0]) >= 12 
                          ? `${parseInt(time.split(":")[0]) === 12 ? 12 : parseInt(time.split(":")[0]) - 12}:${time.split(":")[1]} PM`
                          : `${time} AM`
                      }
                    </span>
                    <span className="text-[#f26522] text-[10px]">▼</span>
                  </button>

                  {timeDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setTimeDropdownOpen(false)} />
                      <div className="absolute right-0 left-0 mt-1 bg-neutral-950 border border-[#f26522] rounded-xl overflow-hidden shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-100 max-h-48 overflow-y-auto">
                        {[
                          { value: "12:00", label: "12:00 PM" },
                          { value: "13:00", label: "1:00 PM" },
                          { value: "14:00", label: "2:00 PM" },
                          { value: "15:00", label: "3:00 PM" },
                          { value: "17:00", label: "5:00 PM" },
                          { value: "18:00", label: "6:00 PM" },
                          { value: "19:00", label: "7:00 PM" },
                          { value: "20:00", label: "8:00 PM" },
                        ].map((item) => {
                          const isSelected = time === item.value;
                          return (
                            <button
                              key={item.value}
                              type="button"
                              onClick={() => {
                                setTime(item.value);
                                setTimeDropdownOpen(false);
                              }}
                              className={`w-full text-left px-4 py-2 text-xs font-bold transition-all flex items-center justify-between ${
                                isSelected 
                                  ? "bg-[#f26522] text-white" 
                                  : "text-neutral-300 hover:bg-[#f26522] hover:text-white"
                              }`}
                            >
                              <span>{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="relative">
                <label className="block text-xs font-bold text-neutral-300 mb-1">
                  {isPl ? "Liczba gości *" : "Number of Guests *"}
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setGuestsDropdownOpen(!guestsDropdownOpen);
                    setTimeDropdownOpen(false);
                  }}
                  className={`w-full bg-neutral-950 border rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none cursor-pointer flex items-center justify-between transition-colors ${
                    guestsDropdownOpen ? "border-[#f26522]" : "border-neutral-800 hover:border-neutral-700"
                  }`}
                >
                  <span>
                    {isPl 
                      ? (guests === "1" ? "1 osoba" : guests === "8+" ? "Grupa 8+" : `${guests} osoby`)
                      : (guests === "1" ? "1 guest" : guests === "8+" ? "Group of 8+" : `${guests} guests`)}
                  </span>
                  <span className="text-[#f26522] text-[10px]">▼</span>
                </button>

                {guestsDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setGuestsDropdownOpen(false)} />
                    <div className="absolute right-0 left-0 mt-1 bg-neutral-950 border border-[#f26522] rounded-xl overflow-hidden shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-100 max-h-48 overflow-y-auto">
                      {[
                        { value: "1", label: isPl ? "1 osoba" : "1 guest" },
                        { value: "2", label: isPl ? "2 osoby" : "2 guests" },
                        { value: "4", label: isPl ? "4 osoby" : "4 guests" },
                        { value: "6", label: isPl ? "6 osób" : "6 guests" },
                        { value: "8+", label: isPl ? "Grupa 8+" : "Group 8+" },
                      ].map((item) => {
                        const isSelected = guests === item.value;
                        return (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => {
                              setGuests(item.value);
                              setGuestsDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-xs font-bold transition-all flex items-center justify-between ${
                              isSelected 
                                ? "bg-[#f26522] text-white" 
                                : "text-neutral-300 hover:bg-[#f26522] hover:text-white"
                            }`}
                          >
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1">
                    {isPl ? "Imię i nazwisko *" : "Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isPl ? "Jan Kowalski" : "John Doe"}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#f26522]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1">
                    {isPl ? "Numer telefonu *" : "Phone Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+48 123 456 789"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#f26522]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-300 mb-1">
                  {isPl ? "Uwagi specjalne (Opcjonalnie)" : "Special Requests (Optional)"}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={isPl ? "np. Urodziny, stolik przy oknie..." : "e.g. Birthday celebration, window seat..."}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#f26522]"
                />
              </div>

              <button
                type="submit"
                className="w-full flame-btn-gradient text-white font-black text-sm py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-xl"
              >
                {isPl ? "POTWIERDŹ REZERWACJĘ STOLIKA" : "CONFIRM TABLE RESERVATION"}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
