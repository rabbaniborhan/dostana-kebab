"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Flame } from "lucide-react";
import { Location } from "@/app/data/restaurantData";
import { useLanguage } from "@/context/LanguageContext";

interface HeroProps {
  currentLocation: Location;
}

export default function Hero({ currentLocation }: HeroProps) {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = t.hero.slides;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide] || slides[0];
  const branchSlug = currentLocation?.id || "dostana-kebab-lipowa";

  return (
    <section id="hero" className="relative min-h-[100svh] sm:h-screen flex flex-col justify-center items-center overflow-hidden pt-32 sm:pt-40 pb-16 sm:pb-20 bg-[#121212]">
      <div className="absolute inset-0 z-0">
        <img
          src="https://restaumatic-production.imgix.net/uploads/accounts/308281/media_library/d605db37-0ee9-4cff-be61-3d8645a7553c.jpg?auto=compress%2Cformat&blur=0&crop=focalpoint&fit=max&fp-x=0.5&fp-y=0.5&h=1080&w=1920"
          alt="Dostana Kebab Hero Cover"
          className="w-full h-full object-cover object-center filter brightness-80 contrast-105"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 sm:space-y-8 mt-16 sm:mt-6">
        <div key={slide.id} className="space-y-3 sm:space-y-4 animate-in fade-in duration-500">
          <div className="text-orange-400 font-extrabold text-xs sm:text-base md:text-lg uppercase tracking-widest flex items-center justify-center gap-1.5 sm:gap-2 drop-shadow">
            <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 fill-orange-500" />
            <span>{slide.supTitle}</span>
          </div>

          <h1 className="font-judson text-3xl sm:text-5xl lg:text-7xl font-black text-white tracking-tight capitalize leading-tight drop-shadow-md">
            {slide.title}
          </h1>

          <p className="font-lato text-sm sm:text-lg lg:text-xl text-neutral-100 max-w-2xl mx-auto font-normal leading-relaxed drop-shadow px-2">
            {slide.description}
          </p>

          <div className="pt-4 sm:pt-6">
            <Link
              href={`/menu/restauracja/${branchSlug}`}
              className="flame-btn-gradient text-white font-black text-sm sm:text-lg px-7 sm:px-9 py-3.5 sm:py-4 rounded-full inline-flex items-center gap-2.5 sm:gap-3 shadow-none transform hover:scale-105 active:scale-95 transition-all uppercase tracking-wide"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>{slide.buttonText}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? "h-8 bg-orange-500"
                : "h-2.5 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
}
