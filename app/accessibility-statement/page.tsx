"use client";

import React from "react";
import SubpageHero from "@/components/SubpageHero";
import { useLanguage } from "@/context/LanguageContext";

export default function AccessibilityStatementPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <div className="bg-[#121212] min-h-screen text-neutral-200 font-lato">
      <SubpageHero
        title={isPl ? "Deklaracja dostępności" : "Accessibility Statement"}
        breadcrumb={isPl ? "Deklaracja dostępności" : "Accessibility Statement"}
        subtitle={
          isPl
            ? "Nasze zobowiązanie do dostępności cyfrowej zgodnie z ustawą z dnia 26 kwietnia 2024 r."
            : "Our commitment to digital accessibility in accordance with European and Polish accessibility regulations."
        }
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl
                ? "NURUCTG SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ zobowiązuje się zapewnić dostępność swojej strony internetowej zgodnie z przepisami ustawy z dnia 26 kwietnia 2024 r. o zapewnianiu spełniania wymagań dostępności niektórych produktów i usług przez podmioty gospodarcze."
                : "NURUCTG SPÓŁKA Z O.O. undertakes to ensure the digital accessibility of its website in accordance with accessibility requirements for digital products and services."}
            </p>
            <p>
              {isPl ? "Deklaracja dostępności dotyczy strony internetowej " : "This accessibility statement applies to the website "}
              <a href="https://www.dostanakebab.com/" target="_blank" rel="noopener noreferrer" className="text-[#f26522] hover:underline">
                https://www.dostanakebab.com/
              </a>
            </p>
            <p>
              <strong className="text-white">{isPl ? "Data publikacji strony internetowej: " : "Website publication date: "}</strong>
              {isPl ? "28 sierpnia 2026 r." : "August 28, 2026"}
            </p>
            <p>
              <strong className="text-white">{isPl ? "Data ostatniej istotnej aktualizacji: " : "Last major update date: "}</strong>
              {isPl ? "28 sierpnia 2026 r." : "August 28, 2026"}
            </p>
          </div>
        </div>

        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "Stan dostępności cyfrowej" : "Digital Accessibility Status"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl
                ? "Strona internetowa jest częściowo zgodna z ustawą o dostępności z powodu wyłączeń i planowanych ulepszeń wymienionych poniżej."
                : "The website is partially compliant with digital accessibility standards due to the exclusions and scheduled improvements listed below."}
            </p>

            <h3 className="text-white font-bold text-base pt-2">
              {isPl ? "Treści niedostępne i planowane usprawnienia:" : "Non-accessible content & planned improvements:"}
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-neutral-400">
              <li>
                <strong className="text-neutral-200">
                  {isPl ? "Brak opisów alternatywnych dla niektórych grafik" : "Alternative text for certain decorative images"}
                </strong>{" "}
                – {isPl ? "część zdjęć poglądowych jest sukcesywnie uzupełniana o atrybuty alt." : "some food presentation photos are continuously being updated with descriptive alt attributes."}
              </li>
              <li>
                <strong className="text-neutral-200">
                  {isPl ? "Pełna obsługa nawigacji klawiaturą" : "Comprehensive keyboard navigation"}
                </strong>{" "}
                – {isPl ? "kluczowy proces zamawiania jest w pełni przystosowany do nawigacji klawiszami Tab / Enter." : "the entire core ordering workflow is fully accessible using Tab and Enter keys."}
              </li>
              <li>
                <strong className="text-neutral-200">
                  {isPl ? "Wysoki kontrast i czytelna typografia" : "High contrast and legible typography"}
                </strong>{" "}
                – {isPl ? "dbamy o optymalną czytelność elementów menu, cen i koszyka." : "we ensure optimal readability across menu items, prices, and checkout elements."}
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-[#161616] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="font-judson font-bold text-2xl text-white">
            {isPl ? "Informacje zwrotne i dane kontaktowe" : "Feedback and Contact Information"}
          </h2>
          <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
            <p>
              {isPl
                ? "Problemy z dostępnością cyfrową tej strony internetowej można zgłaszać drogą mailową: "
                : "Any digital accessibility issues regarding this website can be reported via email: "}
              <a href="mailto:contact@restaumatic.com" className="text-[#f26522] hover:underline">
                contact@restaumatic.com
              </a>
              {isPl ? " lub telefonicznie: " : " or by phone: "}
              <strong className="text-white">+48 729 202 173</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
