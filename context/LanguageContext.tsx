"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { MenuItem, Location } from "@/app/data/restaurantData";

export type Language = "pl" | "en";

export interface TranslatedPromo {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullTerms: string;
  discountBadge: string;
  code: string;
  borderColor: string;
  image: string;
  minOrder: string;
  validDays: string[];
}

export interface TranslatedReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Translations {
  nav: {
    home: string;
    menu: string;
    reviews: string;
    reservations: string;
    delivery: string;
    gallery: string;
    contact: string;
    orderOnline: string;
    languageLabel: string;
  };
  hero: {
    slides: Array<{
      id: number;
      supTitle: string;
      title: string;
      description: string;
      buttonText: string;
    }>;
  };
  quickInfo: {
    whereTitle: string;
    allLocations: string;
    callTitle: string;
    callDesc: string;
    callOpen: string;
    hoursTitle: string;
    today: string;
    hoursWeekend: string;
    openNow: string;
    charcoalTitle: string;
    charcoalSub: string;
    charcoalDesc: string;
    checkMenu: string;
  };
  about: {
    badge: string;
    heading: string;
    flameBadge: string;
    saladsBadge: string;
    favBadge: string;
    boxBadge: string;
    rating: string;
    ratingCount: string;
    p1: string;
    p2: string;
    pSub: string;
    stat1: string;
    stat2: string;
    stat3: string;
    stat4: string;
    stat1Sub: string;
    stat2Sub: string;
    stat3Sub: string;
    stat4Sub: string;
    viewMenu: string;
    findNearest: string;
  };
  promotions: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    viewFullMenu: string;
    useCode: string;
    codeApplied: string;
    items: TranslatedPromo[];
    dialogDeliveryBadge: string;
    dialogValidDays: string;
    dialogApplyOrder: string;
  };
  menu: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    searchPlaceholder: string;
    all: string;
    rollo: string;
    box: string;
    plates: string;
    pita: string;
    veggie: string;
    sides: string;
    customizeBtn: string;
    noResults: string;
    resetFilters: string;
    vegetarianBadge: string;
    itemTranslations: Record<string, { name: string; description: string; badge?: string }>;
  };
  reviews: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    subheading: string;
    items: TranslatedReview[];
  };
  gallery: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    photoTitles: Record<string, string>;
  };
  locations: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    subheading: string;
    activeBadge: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    selectBtn: string;
    selectedBtn: string;
    city: string;
    openInMaps: string;
    allVenues: string;
    branchNames: Record<string, string>;
    branchAddresses: Record<string, string>;
    branchHours: Record<string, string>;
  };
  contact: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    selectVenueLabel: string;
    interactiveMapTitle: string;
    selectedVenueBadge: string;
    phoneLabel: string;
    hoursLabel: string;
    openMaps: string;
    alwaysFresh: string;
    orderHot: string;
    deliveringFromBranches: string;
    mainBranchTitle: string;
    directPhone: string;
    openingHoursTitle: string;
    openingHoursValue: string;
    sendMessageTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    sentSuccessTitle: string;
    sentSuccessText: string;
    sendAnotherBtn: string;
  };
  delivery: {
    badge: string;
    heading: string;
    subheading: string;
    checkAddressTitle: string;
    streetLabel: string;
    streetPlaceholder: string;
    houseNumberLabel: string;
    houseNumberPlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    checkBtn: string;
    weDeliverPrefix: string;
    weDeliverSuffix: string;
    servingBranch: string;
    infoline: string;
    deliveryHours: string;
    today: string;
    estimatedTime: string;
    estimatedTimeVal: string;
    freeDeliveryFrom: string;
    freeDeliveryVal: string;
    orderOnline: string;
    feesTitle: string;
    freeDeliveryDesc: string;
    standardDeliveryDesc: string;
    minOrderDesc: string;
    cashLimitTitle: string;
    cashLimit1: string;
    cashLimit2: string;
    cashLimit3: string;
    paymentsTitle: string;
    payCash: string;
    payOnline: string;
    payCard: string;
    phoneContactTitle: string;
    phoneContactDesc: string;
    branchPhonesTitle: string;
    branchPhonesSubtitle: string;
  };
  itemCustomizer: {
    subtitle: string;
    basePrice: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    step5: string;
    required: string;
    included: string;
    optional: string;
    specialPlaceholder: string;
    addToOrder: string;
    sizes: Record<string, string>;
    meats: Record<string, string>;
    sauces: Record<string, string>;
    extras: Record<string, string>;
  };
  cart: {
    drawerTitle: string;
    freeDeliveryQualified: string;
    addMoreForFreeDeliveryPrefix: string;
    addMoreForFreeDeliverySuffix: string;
    emptyCartTitle: string;
    emptyCartDesc: string;
    browseMenuBtn: string;
    saucePrefix: string;
    couponPlaceholder: string;
    applyCouponBtn: string;
    couponActivePrefix: string;
    couponActiveSuffix: string;
    invalidCoupon: string;
    subtotal: string;
    discount: string;
    deliveryFee: string;
    free: string;
    total: string;
    proceedToCheckout: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    locationsTitle: string;
    openingHoursTitle: string;
    monThu: string;
    friSat: string;
    sunday: string;
    rights: string;
    terms: string;
    privacy: string;
    cookieSettings: string;
    marketingConsents: string;
    accessibility: string;
    adminPanel: string;
    followFb: string;
    cookieModal: {
      title: string;
      desc: string;
      essentialTitle: string;
      essentialDesc: string;
      alwaysActive: string;
      statsTitle: string;
      statsDesc: string;
      marketingTitle: string;
      marketingDesc: string;
      savePrefs: string;
      acceptAll: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  pl: {
    nav: {
      home: "Start",
      menu: "Menu",
      reviews: "Opinie",
      reservations: "Rezerwacje",
      delivery: "Dostawa",
      gallery: "Galeria",
      contact: "Kontakt",
      orderOnline: "Zamów online",
      languageLabel: "Język / Language",
    },
    hero: {
      slides: [
        {
          id: 1,
          supTitle: "Darmowa dostawa",
          title: "dla zamówień od 150 zł!",
          description:
            "Ciesz się świeżym i aromatycznym kebabem z węgla drzewnego dostarczonym prosto do Twoich drzwi w Lublinie!",
          buttonText: "Zamów online",
        },
        {
          id: 2,
          supTitle: "Promocja",
          title: "dla nowych klientów!",
          description:
            "Otrzymaj 5% rabatu na pierwsze zamówienie online za minimum 70 zł! Otrzymasz SMS z jednorazowym kodem rabatowym.",
          buttonText: "Zamów online",
        },
        {
          id: 3,
          supTitle: "Zbieraj pieczątki",
          title: "i odbierz darmowy rollo!",
          description:
            "Po każdym zamówieniu otrzymujesz pieczątkę. Uzbieraj 5 pieczątek i odbierz DARMOWY mały rollo kebab w 6. zamówieniu!",
          buttonText: "Zamów online",
        },
      ],
    },
    quickInfo: {
      whereTitle: "Gdzie jesteśmy?",
      allLocations: "Zobacz wszystkie 6 lokalizacji",
      callTitle: "Zadzwoń do nas",
      callDesc: "Bezpośrednia infolinia lokalna do zamawiania na wynos i z dostawą.",
      callOpen: "Infolinia otwarta na zamówienia",
      hoursTitle: "Godziny otwarcia",
      today: "Dzisiaj:",
      hoursWeekend: "Pt - Sob: 10:00 - 00:00",
      openNow: "Teraz otwarte",
      charcoalTitle: "Prawdziwy Kebab z Węgla",
      charcoalSub: "Oryginalny smak",
      charcoalDesc: "Szybkie zamawianie bez logowania. Zapłać gotówką, kartą lub BLIKiem.",
      checkMenu: "Zobacz ofertę",
    },
    about: {
      badge: "Nasza historia i dbałość o jakość",
      heading: "Dostana Kebab Lublin",
      flameBadge: "Z rożna opalanego węglem",
      saladsBadge: "Świeże surówki",
      favBadge: "Ulubieniec klientów",
      boxBadge: "Wypasiony Box z frytkami",
      rating: "Ocena 4.9",
      ratingCount: "Ponad 2,000 opinii",
      p1: "Zapraszamy na prawdziwie aromatyczne dania, gdzie każdy kebab to połączenie świeżych warzyw 🥒, soczystego mięsa pieczonego na ogniu 🔥 i naszych oryginalnych sosów. W \"Dostana Kebab\" stawiamy na jakość i smak, który zadowoli każdego fana dobrego kebaba! 😋",
      p2: "Wpadnij, skosztuj i zakochaj się w naszych wyjątkowych smakach!",
      pSub: "W Dostana Kebab nie uznajemy kompromisów.",
      stat1: "Z rożna",
      stat1Sub: "100% Węgiel",
      stat2: "Świeżość",
      stat2Sub: "Codzienne surówki",
      stat3: "Opiekanie węglem",
      stat3Sub: "Tradycyjny ogień",
      stat4: "Dostawa",
      stat4Sub: "Szybko i na gorąco",
      viewMenu: "Zobacz pełne menu",
      findNearest: "Znajdź najbliższy lokal",
    },
    promotions: {
      badge: "Oferty Specjalne & Rabaty",
      headingPrefix: "PROMOCJE ",
      headingHighlight: "& ZNIŻKI",
      viewFullMenu: "Zobacz całe menu",
      useCode: "SKORZYSTAJ Z PROMOCJI",
      codeApplied: "KOD RABATOWY NALICZONY!",
      dialogDeliveryBadge: "Dostawa i odbiór osobisty",
      dialogValidDays: "Dostępne dni:",
      dialogApplyOrder: "ZASTOSUJ KOD & ZAMÓW TERAZ",
      items: [
        {
          id: "promo-1",
          title: "5% rabatu na pierwsze zamówienie online",
          tagline: "PREZENT POWITALNY DLA NOWYCH KLIENTÓW",
          description: "Otrzymaj 5% rabatu na pierwsze zamówienie online za minimum 70 zł!",
          fullTerms: "Otrzymaj 5% rabatu na pierwsze zamówienie online.\n1. Wejdź w menu i dodaj swoje ulubione dania do koszyka za min. 70 zł.\n2. W formularzu zamówienia, podaj swoje dane.\n3. Otrzymasz SMS z jednorazowym kodem rabatowym na to zamówienie.",
          discountBadge: "5% RABATU",
          code: "DOSTANA5",
          borderColor: "border-[#f26522]",
          image: "https://restaumatic-production.imgix.net/uploads/accounts/308281/media_library/imageye___-_imgi_32_d4cdebe687ae8357ddbd0422f5d84230-1-6f516b90be782e231d1e1dfe082d3819.jpg?auto=compress%2Cformat&blur=0&crop=focalpoint&fit=crop&fp-x=0.5&fp-y=0.5&max-h=625&max-w=800",
          minOrder: "70 PLN",
          validDays: ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"],
        },
        {
          id: "promo-2",
          title: "Zbieraj pieczątki i odbierz darmowy Rollo!",
          tagline: "KARTA LOJALNOŚCIOWA DOSTANA KEBAB",
          description: "Po każdym zamówieniu otrzymujesz pieczątkę. Zgromadź 5 pieczątek i odbierz DARMOWY mały rollo kebab!",
          fullTerms: "Po każdym zamówieniu otrzymujesz pieczątkę. Uzbieraj 5 pieczątek. Po 5 zamówieniu online otrzymasz kod rabatowy na Rollo Mały Gratis. *Gratis zostanie dodany do koszyka po wpisaniu kodu do zamówienia za min. 70 zł. **Promocja wymaga zgody marketingowej.",
          discountBadge: "DARMOWY ROLLO",
          code: "STAMP5",
          borderColor: "border-[#e5a93c]",
          image: "https://restaumatic-production.imgix.net/uploads/accounts/308281/media_library/imageye___-_imgi_31_5fb241fb6377e060e75bb960e11c4cc9-1-ac48b6f9294dd70f0360ca5743faa3e0.jpg?auto=compress%2Cformat&blur=0&crop=focalpoint&fit=crop&fp-x=0.5&fp-y=0.5&max-h=625&max-w=800",
          minOrder: "70 PLN",
          validDays: ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"],
        },
        {
          id: "promo-3",
          title: "Darmowa dostawa od 150 zł",
          tagline: "SPECJALNA OFERTA DOSTAWY W LUBLINIE",
          description: "Zamów jedzenie dla rodziny, znajomych lub do biura powyżej 150 zł i skorzystaj z darmowej dostawy pod same drzwi.",
          fullTerms: "Darmowa dostawa na terenie Lublina dla wszystkich zamówień powyżej 150 zł. *Rabat na darmową dostawę nalicza się automatycznie w podsumowaniu koszyka. **Dotyczy wszystkich stref dostawy w granicach miasta Lublin.",
          discountBadge: "DARMOWA DOSTAWA",
          code: "FREEDEL150",
          borderColor: "border-emerald-500",
          image: "https://restaumatic-production.imgix.net/uploads/accounts/308281/media_library/imageye___-_imgi_30_65e0cea829fe4acd3e3ff508bd30d5f8-1-e58f399429647cbce366334758f1110e.jpg?auto=compress%2Cformat&blur=0&crop=focalpoint&fit=crop&fp-x=0.5&fp-y=0.5&max-h=625&max-w=800",
          minOrder: "150 PLN",
          validDays: ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"],
        },
      ],
    },
    menu: {
      badge: "Przysmaki z węgla drzewnego",
      headingPrefix: "POZNAJ NASZE",
      headingHighlight: "MENU",
      description: "Dostosuj swoje ulubione mięso, rozmiar porcji, sosy czosnkowe lub harissa oraz dodatki!",
      searchPlaceholder: "Szukaj Rollo, Box, Falafel...",
      all: "🔥 Wszystkie",
      rollo: "🌯 Rollo",
      box: "📦 Kebab Box",
      plates: "🍽️ Dania na talerzu",
      pita: "🥙 Pita i Bułka",
      veggie: "🌱 Wegetariańskie",
      sides: "🍟 Dodatki i Napoje",
      customizeBtn: "Dostosuj i dodaj",
      noResults: "Nie znaleziono dań pasujących do wybranego zapytania.",
      resetFilters: "Resetuj filtry",
      vegetarianBadge: "🌱 WEGETARIAŃSKIE",
      itemTranslations: {
        "rollo-classic": {
          name: "Klasyczny Rollo Kebab",
          description: "Soczyste mięso pieczone na węglu drzewnym, zawinięte w gorącą chrupiącą tortillę z sałatą lodową, czerwoną kapustą, świeżym ogórkiem, pomidorem i domowym sosem.",
          badge: "Bestseller ⭐",
        },
        "rollo-monster-xl": {
          name: "Dostana Monster XL Rollo",
          description: "Pogromca głodu! Ogromna 50-centymetrowa chrupiąca tortilla wypełniona 350g mięsa, frytkami w środku, podwójnym serem, świeżymi warzywami i sosem.",
          badge: "Specjalność Szefa 👑",
        },
        "rollo-cheese-melt": {
          name: "Potrójnie Serowy Rollo",
          description: "Mięso pieczone na rożnie zatopione w roztopionym serze cheddar, mozzarella oraz kremowej fecie, zawinięte z chrupiącą cebulką i sosem czosnkowym.",
          badge: "Dla Seromaniaków 🧀",
        },
        "rollo-standard": {
          name: "Rollo Kebab Tradycyjny",
          description: "Cienkie ciasto lawasz opiekane na chrupko, soczyste mięso z rożna na węglu drzewnym, świeża surówka (kapusta pekińska, pomidor, ogórek) i nasz autorski sos.",
          badge: "Bestseller ⭐",
        },
        "rollo-cheese-blast": {
          name: "Rollo Kebab Serowy",
          description: "Nasz klasyczny rollo wzbogacony podwójną warstwą topionego sera cheddar, grillowanym mięsem i sosem czosnkowym.",
          badge: "Hit Serowy 🧀",
        },
        "rollo-gigant-xxl": {
          name: "Rollo Mega Gigant",
          description: "Ponad 650g potężnej porcji! Podwójne mięso z węgla drzewnego, chrupiące frytki w środku, świeże warzywa i 2 wybrane sosy.",
          badge: "Dla Głodomorów 👑",
        },
        "box-classic": {
          name: "Klasyczny Kebab Box",
          description: "Porcja chrupiących frytek z solidną ilością gorącego, soczystego mięsa z rożna, świeżymi warzywami i wybranym sosem.",
          badge: "Popularny 📦",
        },
        "box-deluxe-loaded": {
          name: "Serowy Kubełek z Jalapeno",
          description: "Podwójna porcja mięsa na złocistych frytkach, z dodatkiem ostrych papryczek jalapeño, płynnego sosu serowego cheddar i świeżej czerwonej cebuli.",
          badge: "Bardzo Ostry 🌶️",
        },
        "plate-dostana-royal": {
          name: "Królewski Talerz Dostana",
          description: "Pełny talerz z solidną porcją grillowanego mięsa kebab, podawany z frytkami lub aromatycznym ryżem, zestawem świeżych surówek oraz ciepłą pitą.",
          badge: "Uczta 🍽️",
        },
        "plate-mix-grill": {
          name: "Supreme Mix Grill i Talerz Falafel",
          description: "Kompozycja soczystego mięsa wołowego i drobiowego, 2 chrupiące falafele, frytki, świeża sałatka, pita i 4 autorskie sosy.",
          badge: "Wybór Smakoszy 🔥",
        },
        "veggie-greek-feta": {
          name: "Wrap Grecki z Fetą",
          description: "Oryginalny grecki ser feta, czarne oliwki, świeży ogórek, papryka, czerwona cebula oraz ziołowy sos winegret.",
          badge: "Wege Fit 🥗",
        },
        "veggie-falafel-box": {
          name: "Falafel Box Wegetariański",
          description: "5 sztuk chrupiących falafeli z ciecierzycy podanych na frytkach ze świeżym pomidorem, ogórkiem, sosem tahini i sosem czosnkowym.",
          badge: "100% Vege 🌱",
        },
        "sides-french-fries": {
          name: "Złociste Frytki Chrupiące",
          description: "Porcja bardzo chrupiących, idealnie posolonych frytek ziemniaczanych.",
          badge: "Chrupiące 🍟",
        },
        "side-fries": {
          name: "Złociste Frytki Belgijskie",
          description: "Grubo cięte, chrupiące na zewnątrz i puszyste w środku frytki z aromatyczną przyprawą ziołową.",
          badge: "Chrupiące 🍟",
        },
        "side-ayran": {
          name: "Tradycyjny Turecki Ayran",
          description: "Orzeźwiający, lekko solony napój jogurtowy, doskonale gaszący ostrość kebaba.",
        },
        "side-coke": {
          name: "Coca-Cola Original 0.5L",
          description: "Schłodzona butelka klasycznej Coca-Cola.",
        },
      },
    },
    reviews: {
      badge: "Zweryfikowane opinie klientów",
      headingPrefix: "99.2% Zadowolonych ",
      headingHighlight: "Klientów",
      subheading: "Sprawdź, dlaczego tysiące miłośników kebaba w Lublinie wybiera Dostana Kebab każdego dnia!",
      items: [
        {
          id: "r1",
          author: "Michał Kowalski",
          location: "Dostana Kebab Lipowa",
          rating: 5,
          comment: "Najlepszy kebab w Lublinie! Zapach węgla drzewnego robi niesamowitą robotę. Mięso zawsze soczyste, a sos czosnkowy nie ma sobie równych.",
          date: "wczoraj",
        },
        {
          id: "r2",
          author: "Katarzyna Wiśniewska",
          location: "Dostana Kebab Krakowskie Przedmieście",
          rating: 5,
          comment: "Zamówiłam Mega Giganta na domówkę - porcja była ogromna, a lawasz idealnie chrupki. Dostawa przyjechała w 28 minut, jedzenie było gorące!",
          date: "2 dni temu",
        },
        {
          id: "r3",
          author: "Piotr Zieliński",
          location: "Dostana Kebab Nadbystrzycka",
          rating: 5,
          comment: "Serowy Kubełek z Jalapeno to po prostu mistrzostwo świata dla fanów ostrzejszych smaków. Płynny cheddar i ostry sos - 10/10.",
          date: "w zeszłym tygodniu",
        },
        {
          id: "r4",
          author: "Ola & Tomasz",
          location: "Dostana Kebab Turystyczna",
          rating: 5,
          comment: "Super program lojalnościowy! Właśnie odebraliśmy darmowego rollosa z pieczątek. Jakość zawsze na najwyższym poziomie.",
          date: "2 tygodnie temu",
        },
      ],
    },
    gallery: {
      badge: "Jedz oczami",
      headingPrefix: "NASZA ",
      headingHighlight: "GALERIA DAŃ",
      description: "Prawdziwy smak, świeże składniki. Przygotowywane codziennie ze świeżych warzyw, ciepłego chlebka lawasz i soczystego mięsa z grilla.",
      photoTitles: {
        "Chrupiący Rollo Kebab z rożna": "Chrupiący Rollo Kebab z rożna",
        "Uczta Dostana Monster XL": "Uczta Dostana Monster XL",
        "Potrójnie Serowy Rollo": "Potrójnie Serowy Rollo",
        "Kebab Box z frytkami": "Kebab Box z frytkami",
        "Serowy Box z Jalapeno": "Serowy Box z Jalapeno",
        "Królewski Talerz Dostana": "Królewski Talerz Dostana",
      },
    },
    locations: {
      badge: "Dogodne lokalizacje w Lublinie",
      headingPrefix: "NASZE ",
      headingHighlight: "6 LOKALIZACJI W LUBLINIE",
      subheading: "Wybierz najbliższy lokal Dostana Kebab, aby zamówić ekspresową dostawę lub odebrać na wynos!",
      activeBadge: "AKTYWNY",
      hoursLabel: "Godziny:",
      hoursValue: "11:00 - 21:30",
      phoneLabel: "Infolinia:",
      selectBtn: "Wybierz ten lokal",
      selectedBtn: "Zamów z tego lokalu",
      city: "Lublin",
      openInMaps: "Otwórz w Google Maps",
      allVenues: "Wszystkie lokale",
      branchNames: {
        krakowskie: "Dostana Kebab Krakowskie Przedmieście",
        lipowa: "Dostana Kebab Lipowa",
        turystyczna: "Dostana Kebab Turystyczna",
        sympatyczna: "Dostana Kebab Sympatyczna",
        wrobla: "Dostana Kebab Wróbla",
        nadbystrzycka: "Dostana Kebab Nadbystrzycka",
      },
      branchAddresses: {
        krakowskie: "Krakowskie Przedmieście 8, Lublin",
        lipowa: "Lipowa 11/8, Lublin",
        turystyczna: "Turystyczna 9b, Lublin",
        sympatyczna: "Sympatyczna 5b, Lublin",
        wrobla: "Wróbla 66, Lublin",
        nadbystrzycka: "Nadbystrzycka 7, Lublin",
      },
      branchHours: {
        krakowskie: "11:00 - 21:30",
        lipowa: "11:00 - 21:30",
        turystyczna: "10:00 - 00:00",
        sympatyczna: "11:00 - 21:30",
        wrobla: "11:00 - 21:30",
        nadbystrzycka: "09:00 - 00:00",
      },
    },
    contact: {
      badge: "Napisz do nas",
      titlePrefix: "KONTAKT ",
      titleHighlight: "DOSTANA KEBAB",
      subtitle: "Wybierz preferowany lokal w Lublinie, aby zobaczyć wskazówki na mapie lub wyślij do nas wiadomość!",
      selectVenueLabel: "Kliknij, aby wybrać lokal:",
      interactiveMapTitle: "Interaktywny lokalizator mapy restauracji",
      selectedVenueBadge: "WYBRANY LOKAL",
      phoneLabel: "Telefon:",
      hoursLabel: "Godziny:",
      openMaps: "Otwórz w Google Maps",
      alwaysFresh: "Zawsze świeże w Lublinie",
      orderHot: "Zamawiaj na gorąco i smacznie",
      deliveringFromBranches: "Dostarczamy z 6 lokalnych oddziałów w Lublinie.",
      mainBranchTitle: "Kontakt z głównym oddziałem",
      directPhone: "Bezpośredni telefon:",
      openingHoursTitle: "Godziny otwarcia:",
      openingHoursValue: "Poniedziałek - Niedziela: 11:00 - 21:30",
      sendMessageTitle: "Wyślij do nas wiadomość",
      nameLabel: "Twoje imię *",
      namePlaceholder: "Jan Kowalski",
      emailLabel: "Adres e-mail *",
      emailPlaceholder: "jan.kowalski@example.com",
      messageLabel: "Twoja wiadomość *",
      messagePlaceholder: "W czym możemy pomóc?",
      submitBtn: "WYŚLIJ WIADOMOŚĆ",
      sentSuccessTitle: "Wiadomość wysłana!",
      sentSuccessText: "Dziękujemy! Otrzymaliśmy Twoją wiadomość i wkrótce odpowiemy.",
      sendAnotherBtn: "Wyślij kolejną wiadomość",
    },
    delivery: {
      badge: "Ekspresowa dostawa jedzenia",
      heading: "Sprawdź gdzie dowozimy!",
      subheading: "Wpisz swoją ulicę, numer domu oraz miasto, aby zweryfikować dostępność ekspresowej dostawy i dane kontaktowe lokalu.",
      checkAddressTitle: "Sprawdź dostępność adresu dostawy:",
      streetLabel: "Nazwa ulicy *",
      streetPlaceholder: "np. Lipowa, Krakowskie Przedmieście",
      houseNumberLabel: "Numer domu / lokalu *",
      houseNumberPlaceholder: "np. 11/8 lub 8",
      cityLabel: "Miasto *",
      cityPlaceholder: "Lublin",
      checkBtn: "SPRAWDŹ OBSZAR DOSTAWY",
      weDeliverPrefix: "Dowozimy na adres ",
      weDeliverSuffix: "!",
      servingBranch: "Obsługujący lokal:",
      infoline: "Infolinia:",
      deliveryHours: "Godziny realizacji dostaw:",
      today: "Dzisiaj:",
      estimatedTime: "Szacowany czas:",
      estimatedTimeVal: "~30 minut",
      freeDeliveryFrom: "Darmowa dostawa od:",
      freeDeliveryVal: "150 zł",
      orderOnline: "Zamów online",
      feesTitle: "Opłaty za dostawę",
      freeDeliveryDesc: "Darmowa dostawa: od 150 zł",
      standardDeliveryDesc: "Dostawa standardowa: Wyliczana wg strefy",
      minOrderDesc: "Minimalne zamówienie: Zależne od strefy",
      cashLimitTitle: "Limit gotówki kuriera",
      cashLimit1: "Kurier posiada resztę do: 20 zł",
      cashLimit2: "W miarę możliwości prosimy o odliczoną kwotę przy gotówce",
      cashLimit3: "Płatność wysokimi nominałami zgłoś przy zamówieniu",
      paymentsTitle: "Akceptowane płatności",
      payCash: "Gotówka przy odbiorze",
      payOnline: "Szybki przelew online & BLIK",
      payCard: "Karta płatnicza u kuriera",
      phoneContactTitle: "Kontakt telefoniczny",
      phoneContactDesc: "Jeśli Twój adres leży poza standardowym obszarem automatycznej lokalizacji, zadzwoń bezpośrednio do najbliższego lokalu.",
      branchPhonesTitle: "Numery telefonów oddziałów w Lublinie",
      branchPhonesSubtitle: "Skontaktuj się z lokalnym oddziałem w sprawie zamówień specjalnych lub pytań o dostawę",
    },
    itemCustomizer: {
      subtitle: "Dostosuj smak, mięso i autorskie sosy",
      basePrice: "Cena podstawowa:",
      step1: "1. Wybierz rozmiar porcji",
      step2: "2. Wybierz mięso z węgla drzewnego",
      step3: "3. Wybierz autorski sos",
      step4: "4. Dodaj dodatki i ser (Opcjonalnie)",
      step5: "5. Specjalne instrukcje dla kuchni (Opcjonalnie)",
      required: "*WYMAGANE",
      included: "W cenie",
      optional: "(Opcjonalnie)",
      specialPlaceholder: "np. bardzo chrupiąca pita, bez surowej cebuli, sos osobno...",
      addToOrder: "DODAJ DO ZAMÓWIENIA",
      sizes: {
        "Standardowy (35cm)": "Standardowy (35cm)",
        "Duży (+100g mięsa)": "Duży (+100g mięsa)",
        "Monster XL (50cm)": "Monster XL (50cm)",
        "Mały (ok. 350g)": "Mały (ok. 350g)",
        "Średni (ok. 480g)": "Średni (ok. 480g)",
        "Duży (ok. 650g)": "Duży (ok. 650g)",
        "Porcja standardowa": "Porcja standardowa",
        "Średni Box (450g)": "Średni Box (450g)",
        "Duży Box (650g)": "Duży Box (650g)",
        "Porcja standardowa (180g)": "Porcja standardowa (180g)",
        "Duża porcja (320g)": "Duża porcja (320g)",
      },
      meats: {
        "Kurczak (100% z rożna)": "Kurczak (100% z rożna)",
        "Wołowina Premium": "Wołowina Premium",
        "Mięso mieszane (Kurczak i Wołowina)": "Mięso mieszane (Kurczak i Wołowina)",
        "Chrupiący Falafel": "Chrupiący Falafel",
      },
      sauces: {
        "Sos czosnkowy": "Sos czosnkowy",
        "Sos ostry (Harissa)": "Sos ostry (Harissa)",
        "Sos łagodny (Ziołowy)": "Sos łagodny (Ziołowy)",
        "Sos mieszany (Czosnek & Harissa)": "Sos mieszany (Czosnek & Harissa)",
        "Sos Czosnkowy (Łagodny)": "Sos Czosnkowy (Łagodny)",
        "Sos Mieszany (Czosnek + Ostry)": "Sos Mieszany (Czosnek + Ostry)",
        "Sos Ostry (Harissa)": "Sos Ostry (Harissa)",
        "Sos Pomidorowy Kebab": "Sos Pomidorowy Kebab",
        "Sos Koperkowo-Ziołowy": "Sos Koperkowo-Ziołowy",
        "Sos Serowy Jalapeno (Ciepły)": "Sos Serowy Jalapeno (Ciepły)",
      },
      extras: {
        "Dodatkowa porcja mięsa (+50g)": "Dodatkowa porcja mięsa (+50g)",
        "Podwójna roztopiona mozzarella": "Podwójna roztopiona mozzarella",
        "Ostre papryczki jalapeño": "Ostre papryczki jalapeño",
        "Grecka Feta": "Grecka Feta",
        "Złociste frytki w środku": "Złociste frytki w środku",
        "Dodatkowy Ser Cheddar": "Dodatkowy Ser Cheddar",
        "Papryczki Jalapeno": "Papryczki Jalapeno",
        "Dodatkowe Mięso (+100g)": "Dodatkowe Mięso (+100g)",
        "Frytki w środku (Belgijskie)": "Frytki w środku (Belgijskie)",
        "Cebulka Prażona": "Cebulka Prażona",
        "Ser Feta Grecki": "Ser Feta Grecki",
      },
    },
    cart: {
      drawerTitle: "Twój koszyk zamówień",
      freeDeliveryQualified: "🎉 Zakwalifikowałeś się na DARMOWĄ dostawę!",
      addMoreForFreeDeliveryPrefix: "Dodaj jeszcze ",
      addMoreForFreeDeliverySuffix: " zł, aby otrzymać DARMOWĄ dostawę",
      emptyCartTitle: "Twój koszyk jest pusty",
      emptyCartDesc: "Wygląda na to, że nie dodałeś jeszcze żadnego pysznego kebaba Dostana. Zobacz nasze menu!",
      browseMenuBtn: "PRZEGLĄDAJ MENU",
      saucePrefix: "Sos: ",
      couponPlaceholder: "Kod kuponu (np. DOSTANA5)",
      applyCouponBtn: "Zastosuj",
      couponActivePrefix: "Kupon \"",
      couponActiveSuffix: "\" aktywny!",
      invalidCoupon: "Nieprawidłowy kod. Użyj DOSTANA5, STAMP5 lub FREEDEL150",
      subtotal: "Suma częściowa:",
      discount: "Rabat:",
      deliveryFee: "Koszt dostawy:",
      free: "DARMOWA",
      total: "Razem do zapłaty:",
      proceedToCheckout: "PRZEJDŹ DO PODSUMOWANIA",
    },
    footer: {
      description: "Zapraszamy na prawdziwie aromatyczne dania z węgla drzewnego! Każdy kebab to wyśmienite połączenie chrupiących warzyw, soczystego mięsa pieczonego na ogniu i naszych autorskich sosów.",
      quickLinks: "Nawigacja",
      locationsTitle: "Oddziały w Lublinie",
      openingHoursTitle: "Godziny otwarcia",
      monThu: "Pon - Czw: 11:00 - 21:30",
      friSat: "Pt - Sob: 10:00 - 00:00",
      sunday: "Niedziela: 11:00 - 21:30",
      rights: "Dostana Kebab Lublin. Wszelkie prawa zastrzeżone.",
      terms: "Regulamin",
      privacy: "Polityka Prywatności",
      cookieSettings: "Ustawienia Cookies",
      marketingConsents: "Zgody Marketingowe",
      accessibility: "Deklaracja Dostępności",
      adminPanel: "Panel Administratora",
      followFb: "Śledź na Facebooku",
      cookieModal: {
        title: "Preferencje Cookies",
        desc: "Używamy plików cookie, aby zapewnić szybkie składanie zamówień online, zapamiętać wybrany lokal w Lublinie i poprawić wydajność witryny. Możesz dostosować swoje preferencje poniżej.",
        essentialTitle: "Niezbędne pliki cookie",
        essentialDesc: "Wymagane do zamawiania online i koszyka zakupowego",
        alwaysActive: "Zawsze aktywne",
        statsTitle: "Statystyka i wydajność",
        statsDesc: "Pomaga nam optymalizować szybkość dostawy i wydajność strony",
        marketingTitle: "Marketing i program lojalnościowy",
        marketingDesc: "Umożliwia zbieranie pieczątek na darmowy Rollo Kebab",
        savePrefs: "Zapisz preferencje",
        acceptAll: "Zaakceptuj wszystkie pliki cookie",
      },
    },
  },
  en: {
    nav: {
      home: "Home",
      menu: "Menu",
      reviews: "Reviews",
      reservations: "Reservations",
      delivery: "Delivery",
      gallery: "Gallery",
      contact: "Contact",
      orderOnline: "Order Online",
      languageLabel: "Language / Język",
    },
    hero: {
      slides: [
        {
          id: 1,
          supTitle: "Free Delivery",
          title: "for orders over 150 PLN!",
          description:
            "Enjoy fresh, smoky charcoal-grilled kebab delivered hot and fast straight to your doorstep across Lublin!",
          buttonText: "Order Online",
        },
        {
          id: 2,
          supTitle: "Special Offer",
          title: "for new customers!",
          description:
            "Get a 5% discount on your first online order for a minimum of 70 PLN! You'll receive a one-time discount SMS code.",
          buttonText: "Order Online",
        },
        {
          id: 3,
          supTitle: "Collect Stamps",
          title: "and get a free Rollo!",
          description:
            "Collect a digital stamp with every order. Gather 5 stamps and claim a FREE small rollo kebab on your 6th order!",
          buttonText: "Order Online",
        },
      ],
    },
    quickInfo: {
      whereTitle: "Where Are We?",
      allLocations: "View all 6 locations",
      callTitle: "Call Us Directly",
      callDesc: "Direct local ordering hotline for takeaway and home delivery.",
      callOpen: "Hotline is open for orders",
      hoursTitle: "Opening Hours",
      today: "Today:",
      hoursWeekend: "Fri - Sat: 10:00 AM - Midnight",
      openNow: "Open Now",
      charcoalTitle: "Authentic Charcoal Kebab",
      charcoalSub: "Original Taste",
      charcoalDesc: "Fast ordering with no login required. Pay with cash, card, or BLIK.",
      checkMenu: "View Menu",
    },
    about: {
      badge: "Our Story & Commitment to Quality",
      heading: "Dostana Kebab Lublin",
      flameBadge: "Charcoal Spit-Roasted",
      saladsBadge: "Fresh Daily Salads",
      favBadge: "Fan Favorite",
      boxBadge: "Loaded Box with Fries",
      rating: "Rating 4.9",
      ratingCount: "Over 2,000 reviews",
      p1: "Welcome to truly aromatic charcoal cuisine, where every kebab is a feast of crisp vegetables 🥒, juicy fire-roasted meat 🔥, and signature homemade sauces. At \"Dostana Kebab\", we pride ourselves on authentic flavor and supreme quality! 😋",
      p2: "Stop by, taste the difference, and fall in love with our one-of-a-kind flavors!",
      pSub: "At Dostana Kebab, we never compromise on quality.",
      stat1: "On Spit",
      stat1Sub: "100% Charcoal",
      stat2: "Freshness",
      stat2Sub: "Cut Daily",
      stat3: "Charcoal Grilling",
      stat3Sub: "Authentic Flame",
      stat4: "Delivery",
      stat4Sub: "Fast & Hot",
      viewMenu: "View Full Menu",
      findNearest: "Find Nearest Branch",
    },
    promotions: {
      badge: "Special Offers & Deals",
      headingPrefix: "DEALS & ",
      headingHighlight: "DISCOUNTS",
      viewFullMenu: "View entire menu",
      useCode: "CLAIM THIS OFFER",
      codeApplied: "DISCOUNT CODE APPLIED!",
      dialogDeliveryBadge: "Delivery & Takeaway",
      dialogValidDays: "Available days:",
      dialogApplyOrder: "APPLY CODE & ORDER NOW",
      items: [
        {
          id: "promo-1",
          title: "5% off your first online order",
          tagline: "WELCOME GIFT FOR NEW CUSTOMERS",
          description: "Get 5% off your first online order with a minimum spend of 70 PLN!",
          fullTerms: "Get 5% discount on your first online order.\n1. Go to menu and add items to your cart for at least 70 PLN.\n2. In the checkout form, fill in your details.\n3. You will receive an SMS with a one-time promo code for this order.",
          discountBadge: "5% OFF",
          code: "DOSTANA5",
          borderColor: "border-[#f26522]",
          image: "https://restaumatic-production.imgix.net/uploads/accounts/308281/media_library/imageye___-_imgi_32_d4cdebe687ae8357ddbd0422f5d84230-1-6f516b90be782e231d1e1dfe082d3819.jpg?auto=compress%2Cformat&blur=0&crop=focalpoint&fit=crop&fp-x=0.5&fp-y=0.5&max-h=625&max-w=800",
          minOrder: "70 PLN",
          validDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        },
        {
          id: "promo-2",
          title: "Collect stamps and get a free Rollo!",
          tagline: "DOSTANA KEBAB LOYALTY CARD",
          description: "Receive a digital stamp after every order. Collect 5 stamps and enjoy a FREE small rollo kebab!",
          fullTerms: "Collect a digital stamp with every order. Once you collect 5 stamps, you'll get a promo code for a Free Small Rollo. *Free item will be added to cart with code on orders over 70 PLN. **Promotion requires marketing consent.",
          discountBadge: "FREE ROLLO",
          code: "STAMP5",
          borderColor: "border-[#e5a93c]",
          image: "https://restaumatic-production.imgix.net/uploads/accounts/308281/media_library/imageye___-_imgi_31_5fb241fb6377e060e75bb960e11c4cc9-1-ac48b6f9294dd70f0360ca5743faa3e0.jpg?auto=compress%2Cformat&blur=0&crop=focalpoint&fit=crop&fp-x=0.5&fp-y=0.5&max-h=625&max-w=800",
          minOrder: "70 PLN",
          validDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        },
        {
          id: "promo-3",
          title: "Free delivery from 150 PLN",
          tagline: "EXCLUSIVE DELIVERY DEAL IN LUBLIN",
          description: "Order food for your family, friends, or office over 150 PLN and enjoy free delivery right to your door.",
          fullTerms: "Free delivery across Lublin for all orders exceeding 150 PLN. *Free delivery discount is applied automatically in the cart breakdown. **Valid for all delivery zones within Lublin city borders.",
          discountBadge: "FREE DELIVERY",
          code: "FREEDEL150",
          borderColor: "border-emerald-500",
          image: "https://restaumatic-production.imgix.net/uploads/accounts/308281/media_library/imageye___-_imgi_30_65e0cea829fe4acd3e3ff508bd30d5f8-1-e58f399429647cbce366334758f1110e.jpg?auto=compress%2Cformat&blur=0&crop=focalpoint&fit=crop&fp-x=0.5&fp-y=0.5&max-h=625&max-w=800",
          minOrder: "150 PLN",
          validDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        },
      ],
    },
    menu: {
      badge: "Charcoal Ember Specialties",
      headingPrefix: "EXPLORE OUR",
      headingHighlight: "MENU",
      description: "Customize your favorite meat, portion size, garlic or harissa sauces, and tasty toppings!",
      searchPlaceholder: "Search Rollo, Box, Falafel...",
      all: "🔥 All",
      rollo: "🌯 Rollo",
      box: "📦 Kebab Box",
      plates: "🍽️ Plates",
      pita: "🥙 Pita & Buns",
      veggie: "🌱 Vegetarian",
      sides: "🍟 Sides & Drinks",
      customizeBtn: "Customize & add",
      noResults: "No dishes found matching your search query.",
      resetFilters: "Reset filters",
      vegetarianBadge: "🌱 VEGETARIAN",
      itemTranslations: {
        "rollo-classic": {
          name: "Classic Rollo Kebab",
          description: "Juicy charcoal flame-roasted meat wrapped in a hot crispy tortilla with iceberg lettuce, red cabbage, fresh cucumber, tomato, and homemade sauce.",
          badge: "Bestseller ⭐",
        },
        "rollo-monster-xl": {
          name: "Dostana Monster XL Rollo",
          description: "The ultimate hunger crusher! Huge 50cm crispy tortilla packed with 350g meat, golden fries inside, double melted cheese, fresh veggies, and signature sauce.",
          badge: "Chef's Special 👑",
        },
        "rollo-cheese-melt": {
          name: "Triple Cheese Melt Rollo",
          description: "Spit-roasted meat melted with triple cheese blend: cheddar, mozzarella and creamy feta, rolled with crispy onions and garlic sauce.",
          badge: "For Cheese Lovers 🧀",
        },
        "rollo-standard": {
          name: "Traditional Rollo Kebab",
          description: "Crispy grilled thin lavash flatbread, juicy charcoal-roasted meat, fresh mixed salad (Chinese cabbage, tomato, cucumber), and signature sauce.",
          badge: "Bestseller ⭐",
        },
        "rollo-cheese-blast": {
          name: "Cheesy Rollo Kebab",
          description: "Our signature rollo topped with a double layer of melted cheddar cheese, fire-roasted meat, and creamy garlic sauce.",
          badge: "Cheese Hit 🧀",
        },
        "rollo-gigant-xxl": {
          name: "Mega Giant Rollo",
          description: "Over 650g massive feast! Double charcoal-roasted meat, golden fries wrapped inside, crisp vegetables, and 2 sauces of your choice.",
          badge: "Heavy Eater 👑",
        },
        "box-classic": {
          name: "Classic Kebab Box",
          description: "Generous portion of crispy fries loaded with steaming, juicy spit-roasted meat, fresh vegetables, and your choice of sauce.",
          badge: "Popular 📦",
        },
        "box-deluxe-loaded": {
          name: "Cheesy Bucket with Jalapeno",
          description: "Double meat on golden fries, spicy pickled jalapeños, warm melted cheddar cheese sauce, and crisp red onion.",
          badge: "Very Spicy 🌶️",
        },
        "plate-dostana-royal": {
          name: "Dostana Royal Platter",
          description: "Full platter with a hearty portion of charcoal-grilled kebab meat, served with fries or fragrant rice, fresh salad assortment, and warm pita.",
          badge: "Feast 🍽️",
        },
        "plate-mix-grill": {
          name: "Supreme Mix Grill & Falafel Platter",
          description: "Combination of juicy beef and chicken, 2 crispy falafels, fries, garden salad, pita bread, and 4 homemade sauces.",
          badge: "Gourmet Choice 🔥",
        },
        "veggie-greek-feta": {
          name: "Greek Wrap with Feta",
          description: "Authentic Greek feta cheese, crisp vegetables, black olives, tzatziki sauce, and fresh herbs wrapped in a warm tortilla.",
          badge: "Vege Fit 🥗",
        },
        "veggie-falafel-box": {
          name: "Vegetarian Falafel Box",
          description: "5 pieces of crispy golden chickpea falafels on fries with fresh tomato, cucumber, creamy tahini, and garlic sauce.",
          badge: "100% Vege 🌱",
        },
        "sides-french-fries": {
          name: "Crispy Golden Fries",
          description: "Portion of extra-crispy, perfectly salted golden potato fries.",
          badge: "Crispy 🍟",
        },
        "side-fries": {
          name: "Golden Belgian Fries",
          description: "Thick-cut, crispy on the outside and fluffy on the inside Belgian fries with savory herb seasoning.",
          badge: "Crispy 🍟",
        },
        "side-ayran": {
          name: "Traditional Turkish Ayran",
          description: "Refreshing, lightly salted Turkish yogurt drink that balances the spicy kick of kebab perfectly.",
        },
        "side-coke": {
          name: "Coca-Cola Original 0.5L",
          description: "Chilled bottle of classic Coca-Cola.",
        },
      },
    },
    reviews: {
      badge: "Verified Customer Reviews",
      headingPrefix: "99.2% Satisfied ",
      headingHighlight: "Customers",
      subheading: "Find out why thousands of kebab lovers in Lublin choose Dostana Kebab every single day!",
      items: [
        {
          id: "r1",
          author: "Michael K.",
          location: "Dostana Kebab - Lipowa",
          rating: 5,
          comment: "Best kebab in Lublin! The hardwood charcoal aroma makes all the difference. The meat is always tender and juicy, and the garlic sauce is unmatched.",
          date: "yesterday",
        },
        {
          id: "r2",
          author: "Katherine W.",
          location: "Dostana Kebab - City Center",
          rating: 5,
          comment: "Ordered the Mega Giant for a house party - the portion was enormous and the lavash was perfectly toasted. Arrived hot in 28 minutes!",
          date: "2 days ago",
        },
        {
          id: "r3",
          author: "Peter Z.",
          location: "Dostana Kebab - University Campus",
          rating: 5,
          comment: "The Cheesy Bucket with Jalapenos is a masterpiece for spicy food lovers. Melted cheddar cheese and hot sauce - 10/10.",
          date: "last week",
        },
        {
          id: "r4",
          author: "Olivia & Thomas",
          location: "Dostana Kebab - Turystyczna",
          rating: 5,
          comment: "Awesome loyalty stamp program! We just claimed our free Rollo. Quality is always consistently top-notch.",
          date: "2 weeks ago",
        },
      ],
    },
    gallery: {
      badge: "Feast with your eyes",
      headingPrefix: "OUR ",
      headingHighlight: "DISH GALLERY",
      description: "Authentic taste, farm-fresh ingredients. Prepared daily with fresh vegetables, warm lavash flatbread, and sizzling charcoal-grilled meat.",
      photoTitles: {
        "Chrupiący Rollo Kebab z rożna": "Crispy Spit-Roasted Rollo Kebab",
        "Uczta Dostana Monster XL": "Dostana Monster XL Feast",
        "Potrójnie Serowy Rollo": "Triple Cheese Melt Rollo",
        "Kebab Box z frytkami": "Loaded Kebab Box with Fries",
        "Serowy Box z Jalapeno": "Cheesy Box with Jalapenos",
        "Królewski Talerz Dostana": "Dostana Royal Platter",
      },
    },
    locations: {
      badge: "Convenient Locations in Lublin",
      headingPrefix: "OUR ",
      headingHighlight: "6 LOCATIONS IN LUBLIN",
      subheading: "Select your nearest Dostana Kebab branch for express delivery or quick takeaway pickup!",
      activeBadge: "ACTIVE",
      hoursLabel: "Hours:",
      hoursValue: "11:00 AM - 9:30 PM",
      phoneLabel: "Phone:",
      selectBtn: "Select this location",
      selectedBtn: "Order from this location",
      city: "Lublin",
      openInMaps: "Open in Google Maps",
      allVenues: "All Locations",
      branchNames: {
        krakowskie: "Dostana Kebab - City Center",
        lipowa: "Dostana Kebab - Lipowa",
        turystyczna: "Dostana Kebab - Turystyczna",
        sympatyczna: "Dostana Kebab - Sympatyczna",
        wrobla: "Dostana Kebab - Wrobla",
        nadbystrzycka: "Dostana Kebab - University Campus",
      },
      branchAddresses: {
        krakowskie: "8 Krakowskie Przedmiescie St., Lublin",
        lipowa: "11/8 Lipowa St., Lublin",
        turystyczna: "9b Turystyczna St., Lublin",
        sympatyczna: "5b Sympatyczna St., Lublin",
        wrobla: "66 Wrobla St., Lublin",
        nadbystrzycka: "7 Nadbystrzycka St., Lublin",
      },
      branchHours: {
        krakowskie: "11:00 AM - 9:30 PM",
        lipowa: "11:00 AM - 9:30 PM",
        turystyczna: "10:00 AM - Midnight",
        sympatyczna: "11:00 AM - 9:30 PM",
        wrobla: "11:00 AM - 9:30 PM",
        nadbystrzycka: "9:00 AM - Midnight",
      },
    },
    contact: {
      badge: "Write to Us",
      titlePrefix: "CONTACT ",
      titleHighlight: "DOSTANA KEBAB",
      subtitle: "Choose your preferred venue in Lublin to view map directions or send us a message!",
      selectVenueLabel: "Click to select venue:",
      interactiveMapTitle: "Interactive Restaurant Map Locator",
      selectedVenueBadge: "SELECTED VENUE",
      phoneLabel: "Phone:",
      hoursLabel: "Hours:",
      openMaps: "Open in Google Maps",
      alwaysFresh: "Always Fresh in Lublin",
      orderHot: "Order Hot & Delicious",
      deliveringFromBranches: "Delivering from 6 local branches in Lublin.",
      mainBranchTitle: "Main Branch Contact",
      directPhone: "Direct Phone:",
      openingHoursTitle: "Opening Hours:",
      openingHoursValue: "Monday - Sunday: 11:00 AM - 9:30 PM",
      sendMessageTitle: "Send Us a Message",
      nameLabel: "Your Name *",
      namePlaceholder: "John Doe",
      emailLabel: "Email Address *",
      emailPlaceholder: "john.doe@example.com",
      messageLabel: "Your Message *",
      messagePlaceholder: "How can we help you?",
      submitBtn: "SEND MESSAGE",
      sentSuccessTitle: "Message Sent!",
      sentSuccessText: "Thank you! We have received your message and will reply shortly.",
      sendAnotherBtn: "Send Another Message",
    },
    delivery: {
      badge: "Express Food Delivery",
      heading: "Check Where We Deliver!",
      subheading: "Enter your street, house number, and city to verify express delivery availability and venue contact details.",
      checkAddressTitle: "Check Delivery Address Availability:",
      streetLabel: "Street Name *",
      streetPlaceholder: "e.g. Lipowa, Krakowskie Przedmieście",
      houseNumberLabel: "House / Flat Number *",
      houseNumberPlaceholder: "e.g. 11/8 or 8",
      cityLabel: "City *",
      cityPlaceholder: "Lublin",
      checkBtn: "CHECK DELIVERY AREA",
      weDeliverPrefix: "We deliver to ",
      weDeliverSuffix: "!",
      servingBranch: "Serving Branch:",
      infoline: "Infoline:",
      deliveryHours: "Delivery Hours:",
      today: "Today:",
      estimatedTime: "Estimated Time:",
      estimatedTimeVal: "~30 minutes",
      freeDeliveryFrom: "Free Delivery From:",
      freeDeliveryVal: "150 PLN",
      orderOnline: "Order Online",
      feesTitle: "Delivery Fees",
      freeDeliveryDesc: "Free delivery: from 150 PLN",
      standardDeliveryDesc: "Standard delivery: Calculated by zone",
      minOrderDesc: "Minimum order: Depending on zone",
      cashLimitTitle: "Courier Cash Limit",
      cashLimit1: "Courier carries change up to: 20 PLN",
      cashLimit2: "If possible, please prepare exact amount in cash",
      cashLimit3: "Please report large bills when placing your order",
      paymentsTitle: "Accepted Payments",
      payCash: "Cash on delivery",
      payOnline: "Fast online payment & BLIK",
      payCard: "Credit card with courier",
      phoneContactTitle: "Phone Contact",
      phoneContactDesc: "If your address lies outside the standard automated zone, call your nearest venue directly.",
      branchPhonesTitle: "Phone Numbers of Branches in Lublin",
      branchPhonesSubtitle: "Contact local branches for special catering orders or delivery questions",
    },
    itemCustomizer: {
      subtitle: "Customize flavor, charcoal meat and signature sauces",
      basePrice: "Base price:",
      step1: "1. Choose portion size",
      step2: "2. Choose charcoal-grilled meat",
      step3: "3. Choose signature sauce",
      step4: "4. Add extra toppings & cheese (Optional)",
      step5: "5. Special kitchen instructions (Optional)",
      required: "*REQUIRED",
      included: "Included",
      optional: "(Optional)",
      specialPlaceholder: "e.g. extra crispy pita, no raw onions, sauce on the side...",
      addToOrder: "ADD TO ORDER",
      sizes: {
        "Standardowy (35cm)": "Standard (35cm)",
        "Duży (+100g mięsa)": "Large (+100g Meat)",
        "Monster XL (50cm)": "Monster XL (50cm)",
        "Mały (ok. 350g)": "Small (approx. 350g)",
        "Średni (ok. 480g)": "Medium (approx. 480g)",
        "Duży (ok. 650g)": "Large (approx. 650g)",
        "Porcja standardowa": "Standard portion",
        "Średni Box (450g)": "Medium Box (450g)",
        "Duży Box (650g)": "Large Box (650g)",
        "Porcja standardowa (180g)": "Standard portion (180g)",
        "Duża porcja (320g)": "Large portion (320g)",
      },
      meats: {
        "Kurczak (100% z rożna)": "Chicken (100% Charcoal Spit)",
        "Wołowina Premium": "Premium Beef",
        "Mięso mieszane (Kurczak i Wołowina)": "Mixed Meat (Chicken & Beef)",
        "Chrupiący Falafel": "Crispy Falafel",
      },
      sauces: {
        "Sos czosnkowy": "Garlic Sauce (Mild)",
        "Sos ostry (Harissa)": "Spicy Sauce (Harissa)",
        "Sos łagodny (Ziołowy)": "Mild Herb Sauce",
        "Sos mieszany (Czosnek & Harissa)": "Mixed Sauce (Garlic & Harissa)",
        "Sos Czosnkowy (Łagodny)": "Garlic Sauce (Mild)",
        "Sos Mieszany (Czosnek + Ostry)": "Mixed Sauce (Garlic + Spicy)",
        "Sos Ostry (Harissa)": "Spicy Sauce (Harissa)",
        "Sos Pomidorowy Kebab": "Kebab Tomato Sauce",
        "Sos Koperkowo-Ziołowy": "Dill & Herb Sauce",
        "Sos Serowy Jalapeno (Ciepły)": "Jalapeno Cheese Sauce (Warm)",
      },
      extras: {
        "Dodatkowa porcja mięsa (+50g)": "Extra Meat (+50g)",
        "Podwójna roztopiona mozzarella": "Double Melted Mozzarella",
        "Ostre papryczki jalapeño": "Spicy Jalapeño Peppers",
        "Grecka Feta": "Greek Feta Cheese",
        "Złociste frytki w środku": "Golden Fries Inside",
        "Dodatkowy Ser Cheddar": "Extra Cheddar Cheese",
        "Papryczki Jalapeno": "Jalapeno Peppers",
        "Dodatkowe Mięso (+100g)": "Extra Meat (+100g)",
        "Frytki w środku (Belgijskie)": "Fries Inside (Belgian)",
        "Cebulka Prażona": "Crispy Fried Onions",
        "Ser Feta Grecki": "Greek Feta Cheese",
      },
    },
    cart: {
      drawerTitle: "Your Shopping Cart",
      freeDeliveryQualified: "🎉 You qualified for FREE delivery!",
      addMoreForFreeDeliveryPrefix: "Add another ",
      addMoreForFreeDeliverySuffix: " PLN to get FREE delivery",
      emptyCartTitle: "Your cart is empty",
      emptyCartDesc: "Looks like you haven't added any delicious Dostana Kebab yet. Explore our menu!",
      browseMenuBtn: "BROWSE MENU",
      saucePrefix: "Sauce: ",
      couponPlaceholder: "Promo code (e.g. DOSTANA5)",
      applyCouponBtn: "Apply",
      couponActivePrefix: "Coupon \"",
      couponActiveSuffix: "\" active!",
      invalidCoupon: "Invalid code. Use DOSTANA5, STAMP5 or FREEDEL150",
      subtotal: "Subtotal:",
      discount: "Discount:",
      deliveryFee: "Delivery fee:",
      free: "FREE",
      total: "Total to pay:",
      proceedToCheckout: "PROCEED TO CHECKOUT",
    },
    footer: {
      description: "Welcome to truly aromatic hardwood charcoal dishes! Every kebab is a tasty combination of crisp fresh vegetables, flame-roasted meat, and our signature homemade sauces.",
      quickLinks: "Navigation",
      locationsTitle: "Branches in Lublin",
      openingHoursTitle: "Opening Hours",
      monThu: "Mon - Thu: 11:00 AM - 9:30 PM",
      friSat: "Fri - Sat: 10:00 AM - Midnight",
      sunday: "Sunday: 11:00 AM - 9:30 PM",
      rights: "Dostana Kebab Lublin. All rights reserved.",
      terms: "Terms & Conditions",
      privacy: "Privacy Policy",
      cookieSettings: "Cookie Preferences",
      marketingConsents: "Marketing Consents",
      accessibility: "Accessibility Statement",
      adminPanel: "Admin Panel",
      followFb: "Follow on Facebook",
      cookieModal: {
        title: "Cookie Preferences",
        desc: "We use cookies to ensure fast online ordering, remember your preferred Lublin branch, and improve website performance. You can customize your settings below.",
        essentialTitle: "Strictly Necessary Cookies",
        essentialDesc: "Required for online ordering and shopping cart functionality",
        alwaysActive: "Always Active",
        statsTitle: "Analytics & Performance",
        statsDesc: "Helps us optimize delivery speed and website loading times",
        marketingTitle: "Marketing & Loyalty Program",
        marketingDesc: "Enables collecting digital stamps for free Rollo Kebab rewards",
        savePrefs: "Save Preferences",
        acceptAll: "Accept All Cookies",
      },
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pl");

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("dostana_language") as Language | null;
      if (savedLang === "pl" || savedLang === "en") {
        setLanguageState(savedLang);
      }
    } catch {
      // localStorage may not be accessible
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("dostana_language", lang);
    } catch {
      // ignore storage error
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "pl" ? "en" : "pl");
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    toggleLanguage,
    t: TRANSLATIONS[language],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
