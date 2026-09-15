"use client";

import SubpageHero from "@/components/SubpageHero";
import GalleryModal from "@/components/GalleryModal";
import { useLanguage } from "@/context/LanguageContext";

export default function GalleryPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <div>
      <SubpageHero
        title={isPl ? "Galeria dań i restauracji" : "Dishes & Restaurant Gallery"}
        breadcrumb={isPl ? "Galeria" : "Gallery"}
        subtitle={
          isPl
            ? "Zobacz nasze świeże składniki, pieczenie na węglu i pyszne kebaby!"
            : "Explore our fresh ingredients, charcoal grill craftsmanship, and mouth-watering kebabs!"
        }
      />

      <div className="">
        <GalleryModal />
      </div>
    </div>
  );
}
