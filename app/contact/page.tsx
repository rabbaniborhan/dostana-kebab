"use client";

import SubpageHero from "@/components/SubpageHero";
import ContactSection from "@/components/ContactSection";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <div>
      <SubpageHero
        title={isPl ? "Kontakt i lokalizacje" : "Contact & Locations"}
        breadcrumb={isPl ? "Kontakt" : "Contact"}
        subtitle={
          isPl
            ? "Skontaktuj się z nami lub znajdź numery telefonów do wszystkich 6 lokalizacji Dostana Kebab w Lublinie!"
            : "Get in touch with us or find contact phone numbers for all 6 Dostana Kebab branches across Lublin!"
        }
      />

      <div className="">
        <ContactSection />
      </div>
    </div>
  );
}
