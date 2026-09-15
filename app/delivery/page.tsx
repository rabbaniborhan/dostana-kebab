"use client";

import SubpageHero from "@/components/SubpageHero";
import DeliverySection from "@/components/DeliverySection";
import { useLanguage } from "@/context/LanguageContext";

export default function DeliveryPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <div>
      <SubpageHero
        title={isPl ? "Informacje o dostawie" : "Delivery Information"}
        breadcrumb={isPl ? "Dostawa" : "Delivery"}
        subtitle={
          isPl
            ? "Ekspresowa dostawa termiczna w Lublinie. Darmowa dostawa dla wszystkich zamówień powyżej 150 zł!"
            : "Express thermal delivery across Lublin. Free delivery on all orders over 150 PLN!"
        }
      />

      <div className="">
        <DeliverySection />
      </div>
    </div>
  );
}
