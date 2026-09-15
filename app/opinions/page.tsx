"use client";

import SubpageHero from "@/components/SubpageHero";
import ReviewsSection from "@/components/ReviewsSection";
import { useLanguage } from "@/context/LanguageContext";

export default function OpinionsPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <div>
      <SubpageHero
        title={isPl ? "Opinie Klientów" : "Customer Reviews"}
        breadcrumb={isPl ? "Opinie" : "Reviews"}
        subtitle={
          isPl
            ? "Przeczytaj zweryfikowane opinie od 99,2% zadowolonych miłośników kebaba w Lublinie!"
            : "Read verified customer reviews from 99.2% satisfied kebab lovers across Lublin!"
        }
      />

      <div>
        <ReviewsSection showPattern={true} />
      </div>
    </div>
  );
}
