export function formatLocationName(loc: string | undefined | null, isPl: boolean): string {
  if (!loc) return "";
  const trimmed = loc.trim();
  const lower = trimmed.toLowerCase();

  if (
    lower === "wszystkie lokale" ||
    lower === "all venues" ||
    lower === "all locations" ||
    lower === "wszystkie lokale (all venues)" ||
    lower === "all venues (wszystkie lokale)"
  ) {
    return isPl ? "Wszystkie lokale" : "All Locations";
  }

  if (isPl) {
    if (lower.includes("krakowskie") || lower.includes("city center") || lower === "lublin centrum") {
      return "Dostana Kebab Krakowskie Przedmieście";
    }
    if (lower.includes("lipowa")) {
      return "Dostana Kebab Lipowa";
    }
    if (lower.includes("turystyczna")) {
      return "Dostana Kebab Turystyczna";
    }
    if (lower.includes("sympatyczna")) {
      return "Dostana Kebab Sympatyczna";
    }
    if (lower.includes("wróbla") || lower.includes("wrobla")) {
      return "Dostana Kebab Wróbla";
    }
    if (lower.includes("nadbystrzycka") || lower.includes("university campus")) {
      return "Dostana Kebab Nadbystrzycka";
    }
    return trimmed;
  }

  // English (EN)
  if (lower.includes("krakowskie") || lower.includes("city center") || lower === "lublin centrum") {
    return "Dostana Kebab - City Center";
  }
  if (lower.includes("lipowa")) {
    return "Dostana Kebab - Lipowa";
  }
  if (lower.includes("turystyczna")) {
    return "Dostana Kebab - Turystyczna";
  }
  if (lower.includes("sympatyczna")) {
    return "Dostana Kebab - Sympatyczna";
  }
  if (lower.includes("wróbla") || lower.includes("wrobla")) {
    return "Dostana Kebab - Wrobla";
  }
  if (lower.includes("nadbystrzycka") || lower.includes("university campus")) {
    return "Dostana Kebab - University Campus";
  }

  return trimmed;
}

export function formatShortLocationName(loc: string | undefined | null, isPl: boolean): string {
  if (!loc) return "";
  const trimmed = loc.trim();
  const lower = trimmed.toLowerCase();

  if (
    lower === "wszystkie lokale" ||
    lower === "all venues" ||
    lower === "all locations" ||
    lower === "wszystkie lokale (all venues)"
  ) {
    return isPl ? "Wszystkie lokale" : "All Locations";
  }

  if (isPl) {
    if (lower.includes("krakowskie") || lower.includes("city center") || lower === "lublin centrum") {
      return "Krakowskie Przedmieście";
    }
    if (lower.includes("lipowa")) {
      return "Lipowa";
    }
    if (lower.includes("turystyczna")) {
      return "Turystyczna";
    }
    if (lower.includes("sympatyczna")) {
      return "Sympatyczna";
    }
    if (lower.includes("wróbla") || lower.includes("wrobla")) {
      return "Wróbla";
    }
    if (lower.includes("nadbystrzycka") || lower.includes("university campus")) {
      return "Nadbystrzycka";
    }
    return trimmed.replace(/^ul\.\s*/i, "").replace(/^dostana kebab\s*[-–—]?\s*/i, "");
  }

  // English (EN)
  if (lower.includes("krakowskie") || lower.includes("city center") || lower === "lublin centrum") {
    return "City Center";
  }
  if (lower.includes("lipowa")) {
    return "Lipowa";
  }
  if (lower.includes("turystyczna")) {
    return "Turystyczna";
  }
  if (lower.includes("sympatyczna")) {
    return "Sympatyczna";
  }
  if (lower.includes("wróbla") || lower.includes("wrobla")) {
    return "Wrobla";
  }
  if (lower.includes("nadbystrzycka") || lower.includes("university campus")) {
    return "University Campus";
  }

  return trimmed.replace(/^ul\.\s*/i, "").replace(/^dostana kebab\s*[-–—]?\s*/i, "");
}

export function formatLocationAddress(locIdOrStreet: string | undefined | null, isPl: boolean): string {
  if (!locIdOrStreet) return "";
  const lower = locIdOrStreet.toLowerCase().trim();

  if (lower.includes("krakowskie") || lower.includes("city center") || lower === "krakowskie") {
    return isPl ? "Krakowskie Przedmieście 8, Lublin" : "8 Krakowskie Przedmiescie St., Lublin";
  }
  if (lower.includes("lipowa") || lower === "lipowa") {
    return isPl ? "Lipowa 11/8, Lublin" : "11/8 Lipowa St., Lublin";
  }
  if (lower.includes("turystyczna") || lower === "turystyczna") {
    return isPl ? "Turystyczna 9b, Lublin" : "9b Turystyczna St., Lublin";
  }
  if (lower.includes("sympatyczna") || lower === "sympatyczna") {
    return isPl ? "Sympatyczna 5b, Lublin" : "5b Sympatyczna St., Lublin";
  }
  if (lower.includes("wróbla") || lower.includes("wrobla") || lower === "wrobla") {
    return isPl ? "Wróbla 66, Lublin" : "66 Wrobla St., Lublin";
  }
  if (lower.includes("nadbystrzycka") || lower.includes("university campus") || lower === "nadbystrzycka") {
    return isPl ? "Nadbystrzycka 7, Lublin" : "7 Nadbystrzycka St., Lublin";
  }

  return locIdOrStreet;
}

export function getTranslatedReviewComment(id: string, original: string, isPl: boolean): string {
  if (isPl) return original;
  const enComments: Record<string, string> = {
    r1: "Best kebab in Lublin! The hardwood charcoal aroma makes all the difference. The meat is always tender and juicy, and the garlic sauce is unmatched.",
    r2: "Ordered the Mega Giant for a house party - the portion was enormous and the lavash was perfectly toasted. Arrived hot in 28 minutes!",
    r3: "The Cheesy Bucket with Jalapenos is a masterpiece for spicy food lovers. Melted cheddar cheese and hot sauce - 10/10.",
    r4: "Awesome loyalty stamp program! We just claimed our free Rollo. Quality is always consistently top-notch.",
  };
  return enComments[id] || original;
}

export function getTranslatedReviewDate(date: string, isPl: boolean): string {
  if (isPl) return date;
  if (date.includes("2 dni temu")) return "2 days ago";
  if (date.includes("dni temu")) {
    const days = date.replace(/[^0-9]/g, "");
    return `${days} days ago`;
  }
  if (date.includes("2 tygodnie temu")) return "2 weeks ago";
  if (date.includes("tygodnie temu") || date.includes("tydzień temu") || date.includes("w zeszłym tygodniu")) {
    return "last week";
  }
  if (date.includes("wczoraj")) return "Yesterday";
  if (date.includes("dzisiaj")) return "Today";
  return date;
}

export function getTranslatedPayment(payment: string | undefined | null, isPl: boolean): string {
  if (!payment) return "";
  const lower = payment.toLowerCase().trim();
  if (lower.includes("wszystkie") || lower.includes("all")) {
    return isPl ? "Wszystkie płatności" : "All payments";
  }
  if (isPl) {
    if (lower.includes("online")) return "Płatność online";
    if (lower.includes("karta") || lower.includes("card")) return "Karta przy odbiorze";
    if (lower.includes("lokalu") || lower.includes("venue")) return "Gotówka w lokalu";
    if (lower.includes("gotówka") || lower.includes("cash")) return "Gotówka przy odbiorze";
    return payment;
  }
  // English
  if (lower.includes("online")) return "Online payment";
  if (lower.includes("karta") || lower.includes("card")) return "Card on delivery";
  if (lower.includes("lokalu") || lower.includes("venue")) return "Cash at venue";
  if (lower.includes("gotówka") || lower.includes("cash")) return "Cash on delivery";
  return payment;
}

export function getTranslatedSource(source: string | undefined | null, isPl: boolean): string {
  if (!source) return "";
  const lower = source.toLowerCase().trim();
  if (lower.includes("wszystkie") || lower.includes("all")) {
    return isPl ? "Wszystkie źródła" : "All sources";
  }
  if (isPl) {
    if (lower.includes("strona") || lower.includes("web")) return "Strona WWW";
    if (lower.includes("android")) return "Aplikacja Android";
    if (lower.includes("ios") || lower.includes("apple")) return "Aplikacja iOS";
    if (lower.includes("telefon") || lower.includes("phone")) return "Telefon";
    return source;
  }
  // English
  if (lower.includes("strona") || lower.includes("web")) return "Website";
  if (lower.includes("android")) return "Android App";
  if (lower.includes("ios") || lower.includes("apple")) return "iOS App";
  if (lower.includes("telefon") || lower.includes("phone")) return "Phone";
  return source;
}

export function getTranslatedFulfillment(type: string | undefined | null, isPl: boolean): string {
  if (!type) return "";
  const lower = type.toLowerCase().trim();
  if (lower.includes("wszystkie") || lower.includes("all")) {
    return isPl ? "Wszystkie sposoby" : "All methods";
  }
  if (isPl) {
    if (lower.includes("dostawa") || lower.includes("delivery")) return "Dostawa";
    if (lower.includes("odbiór") || lower.includes("pickup") || lower.includes("na miejscu")) return "Odbiór osobisty";
    return type;
  }
  // English
  if (lower.includes("dostawa") || lower.includes("delivery")) return "Delivery";
  if (lower.includes("odbiór") || lower.includes("pickup") || lower.includes("na miejscu")) return "Takeaway / Pickup";
  return type;
}

export function getTranslatedStatusText(statusText: string | undefined | null, isPl: boolean): string {
  if (!statusText) return "";
  if (isPl) {
    if (statusText.includes("Cancelled") || statusText.includes("Odrzucono")) {
      return "✕ Odrzucono: Przekroczono czas realizowania";
    }
    if (statusText.includes("Preparing") || statusText.includes("W realizacji")) {
      return "⏳ W realizacji (w trakcie)";
    }
    return statusText.replace(/mins?/, "minut");
  }
  // English
  if (statusText.includes("Odrzucono") || statusText.includes("Cancelled")) {
    return "✕ Cancelled: Execution timeout";
  }
  if (statusText.includes("W realizacji") || statusText.includes("Preparing")) {
    return "⏳ In progress (Preparing)";
  }
  return statusText.replace(/minut/, "mins").replace(/minuty/, "mins");
}

export function getTranslatedAddress(address: string | undefined | null, isPl: boolean): string {
  if (!address) return "";
  if (address.toLowerCase().includes("odbiór osobisty") || address.toLowerCase().includes("pickup")) {
    return isPl ? "Odbiór osobisty w lokalu" : "Takeaway pickup at venue";
  }
  return address;
}

export function normalizePolishText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/Ł/g, "L")
    .trim()
    .toLowerCase();
}

export function getTranslatedItemName(name: string | undefined | null, isPl: boolean): string {
  if (!name) return "";
  const trimmed = name.trim();
  if (isPl) return trimmed;

  const enNames: Record<string, string> = {
    // Products exact match
    "Kebab Duży": "Large Kebab",
    "Kebab Duzy": "Large Kebab",
    "Duży Kebab": "Large Kebab",
    "Duzy Kebab": "Large Kebab",
    "Duży kebab": "Large Kebab",
    "Duzy kebab": "Large Kebab",
    "Kebab Studencki": "Student Kebab",
    "Kebab z Frytkami": "Kebab with Fries",
    "Kebab z frytkami": "Kebab with Fries",
    "Kebab z serem": "Kebab with Cheese",
    "Kebab Rollo Wołowina (Duży)": "Beef Rollo Kebab (Large)",
    "Kebab Rollo Wolowina (Duzy)": "Beef Rollo Kebab (Large)",
    "Kebab Rollo Drób": "Chicken Rollo Kebab",
    "Kebab Rollo Drob": "Chicken Rollo Kebab",
    "Kebab Rollo Wołowina": "Beef Rollo Kebab",
    "Kebab Rollo Wolowina": "Beef Rollo Kebab",
    "Kebab Box Specjalny": "Special Kebab Box",
    "Kebab Box Serowy": "Cheesy Kebab Box",
    "Kebab Box": "Kebab Box",
    "Baklava z Orzechami": "Nut Baklava",
    "Zestaw Obiadowy XL": "Dinner Set XL",
    "Zestaw obiadowy XXL": "Dinner Set XXL",
    "Zestaw obiadowy": "Dinner Set",
    "Ayran Klasyczny 0.25l": "Classic Ayran 0.25L",
    "Ayran Klasyczny": "Classic Turkish Ayran",
    "Ayran 0.25l": "Ayran 0.25L",
    "Średni kebab": "Medium Kebab",
    "Sredni kebab": "Medium Kebab",
    "Średni Kebab": "Medium Kebab",
    "Sredni Kebab": "Medium Kebab",
    "Kebab Gigant": "Gigant Kebab",
    "Kebab Grecki": "Greek Kebab",
    "Mega Kebab": "Mega Kebab",
    "Duży Rollo Kebab": "Large Rollo Kebab",
    "Duzy Rollo Kebab": "Large Rollo Kebab",
    "Kebab Rollo Nuggets": "Rollo Nuggets Kebab",
    "XL Kebab": "XL Kebab",
    "XXL Kebab": "XXL Kebab",
    "Kebab falafel w picie": "Falafel Kebab in Pita",
    "Kebab rollo z frytkami i serem": "Rollo Kebab with Fries & Cheese",
    "Duża Tortilla": "Large Tortilla",
    "Duza Tortilla": "Large Tortilla",
    "Mała sałatka box": "Small Salad Box",
    "Mala salatka box": "Small Salad Box",
    "Duża bułka z frytkami": "Large Bun with Fries",
    "Duza bulka z frytkami": "Large Bun with Fries",
    "Małe frytki": "Small Fries",
    "Male frytki": "Small Fries",
    "Duże frytki z posypką": "Large Seasoned Fries",
    "Duze frytki z posypka": "Large Seasoned Fries",
    "Średnie frytki z posypką": "Medium Seasoned Fries",
    "Srednie frytki z posypka": "Medium Seasoned Fries",
    "Coca-Cola 0.5l": "Coca-Cola 0.5L",
    "Pepsi 0.5l": "Pepsi 0.5L",
    "Pepsi 0.5L": "Pepsi 0.5L",
    "Frytki Belgijskie": "Belgian Fries",
    "Dostana Box Specjalny": "Dostana Special Box",
    "Sosy Dodatkowe": "Extra Signature Sauces",
    "Kebab Talerz Kurczak": "Chicken Kebab Platter",
    "Vege Falafel Rollo": "Vegetarian Falafel Rollo",
    "Kebab Rollo Gigant Wołowina": "Monster XL Beef Rollo Kebab",
    "Sos Czosnkowy": "Garlic Sauce",
    "Sos Ostry": "Hot Spicy Sauce",
    "Sos Mieszany": "Mixed Sauce",
    "Ser Feta": "Feta Cheese",
    "Papryczki Jalapeno": "Jalapeno Peppers",
    "Dodatkowe Mięso": "Extra Meat",
    "Dodatkowe Mieso": "Extra Meat",
    "Dodatkowy Ser": "Extra Cheese",

    // Extras & Add-ons
    "Chipotle ostry": "Spicy Chipotle",
    "baranina": "Lamb Meat",
    "Baranina": "Lamb Meat",
    "kapusta biała i czerwona": "White & Red Cabbage",
    "kapusta biala i czerwona": "White & Red Cabbage",
    "ostry chipotle": "Spicy Chipotle",
    "dodatkowe mięso 100g": "Extra Meat 100g",
    "dodatkowe mieso 100g": "Extra Meat 100g",
    "Dodatkowe mięso 100g": "Extra Meat 100g",
    "ser żółty": "Yellow Cheese",
    "ser zolty": "Yellow Cheese",
    "Ser żółty": "Yellow Cheese",
    "jalapeno": "Jalapeno",
    "Jalapeno": "Jalapeno",
    "ketchup": "Ketchup",
    "Ketchup": "Ketchup",
    "kurczak": "Chicken Meat",
    "Kurczak": "Chicken Meat",
    "mięso mieszane": "Mixed Meat",
    "mieso mieszane": "Mixed Meat",
    "Mięso mieszane": "Mixed Meat",
    "mięso mieszane 100g": "Mixed Meat 100g",
    "mieso mieszane 100g": "Mixed Meat 100g",
    "ogórek kiszony": "Pickled Cucumber",
    "ogorek kiszony": "Pickled Cucumber",
    "Ogórek kiszony": "Pickled Cucumber",
    "sos czosnkowy": "Garlic Sauce",
    "sos mango majo": "Mango Mayo Sauce",
    "sos mieszany": "Mixed Sauce",
    "sos łagodny": "Mild Sauce",
    "sos lagodny": "Mild Sauce",
    "wołowo - barani": "Beef & Lamb Meat",
    "wolowo - barani": "Beef & Lamb Meat",
    "Wołowo - barani": "Beef & Lamb Meat",
  };

  if (enNames[trimmed]) return enNames[trimmed];

  const norm = normalizePolishText(trimmed);
  for (const [key, val] of Object.entries(enNames)) {
    if (normalizePolishText(key) === norm) return val;
  }

  return trimmed;
}

export function getTranslatedCategory(cat: string | undefined | null, isPl: boolean): string {
  if (!cat) return "";
  const trimmed = cat.trim();
  if (isPl) return trimmed;

  const enCategories: Record<string, string> = {
    "Dania fit & vege": "Fit & Veggie Meals",
    "Dodatki": "Sides & Extras",
    "Dodatki i Napoje": "Sides & Drinks",
    "Rollo Kebab": "Rollo Kebab",
    "Kebab rollo": "Rollo Kebab",
    "Rollo": "Rollo Kebab",
    "Kebab w bułce": "Kebab in Bun",
    "Kebab w bulce": "Kebab in Bun",
    "Kebab w picie": "Kebab in Pita",
    "Kebab w picie / pita": "Kebab in Pita",
    "Napoje": "Drinks",
    "Napoje & Dodatki": "Drinks & Sides",
    "Zestawy na Talerzu": "Platter Sets",
    "Zestawy na talerzu": "Platter Sets",
    "Dania na talerzu": "Platter Meals",
    "Zestawy dla 2 osób": "Sets for 2 People",
    "Zestawy dla 2 osob": "Sets for 2 People",
    "Kebab na talerzu": "Kebab on Plate",
    "Kebab Box": "Kebab Box",
    "Burgery": "Burgers",
    "Sosy": "Sauces",
    "Desery": "Desserts",
    "Wegetariańskie": "Vegetarian",
    "Wegetarianskie": "Vegetarian",
    "Wszystkie kategorie": "All Categories",
    "Wszystkie produkty": "All Products",
    "Wszystkie": "All",
    "wszystkie": "all",
  };


  if (enCategories[trimmed]) return enCategories[trimmed];

  const norm = normalizePolishText(trimmed);
  for (const [key, val] of Object.entries(enCategories)) {
    if (normalizePolishText(key) === norm) return val;
  }

  return trimmed;
}

export function getTranslatedParameter(param: string | undefined | null, isPl: boolean): string {
  if (!param) return "";
  if (isPl) return param;
  const enParams: Record<string, string> = {
    "Duży": "Large",
    "Średni": "Medium",
    "Mały": "Small",
    "Gigant": "Monster XL",
    "Wołowina": "Beef",
    "Drób": "Chicken",
    "Mieszane": "Mixed",
    "Łagodny": "Mild",
    "Pikantny": "Spicy",
    "Mieszany": "Mixed",
  };
  return enParams[param] || param;
}

export function getTranslatedCustomerName(name: string | undefined | null, isPl: boolean): string {
  if (!name) return "";
  const trimmed = name.trim();
  if (isPl) return trimmed;

  const enCustomerNames: Record<string, string> = {
    "Aneta Dziadosz": "Aneta Dziadosz",
    "Jarosław Majek": "Jaroslaw Mayek",
    "Marcin Ciechoński": "Marcin Ciechonski",
    "Katarzyna Wójcik": "Catherine Wojcik",
    "Paweł Kamiński": "Paul Kaminski",
    "Ewa Lewandowska": "Eva Lewandowska",
    "Jan Kowalski": "John Kowalski",
    "Anna Nowak": "Anna Novak",
    "Piotr Wiśniewski": "Peter Wisniewski",
    "Michał Zieliński": "Michael Zielinski",
    "Marek Kamiński": "Marek Kaminski",
    "Magdalena Lewandowska": "Magdalena Lewandowska",
    "Tomasz Dąbrowski": "Tomasz Dabrowski",
    "Agata Kowalczyk": "Agata Kowalczyk",
    "Krzysztof Wójcik": "Krzysztof Wojcik",
    "Joanna Szymańska": "Joanna Szymanska",
  };

  return enCustomerNames[trimmed] || trimmed;
}

export function formatReservationId(id: string | undefined | null, isPl: boolean): string {
  if (!id) return "";
  if (isPl) {
    return id.replace(/^RES-/i, "REZ-");
  }
  return id.replace(/^REZ-/i, "RES-");
}

export function getTranslatedReservationNote(note: string | undefined | null, isPl: boolean): string {
  if (!note) return "";
  if (isPl) return note;

  const enNotes: Record<string, string> = {
    "Prośba o stolik przy oknie": "Window table requested",
    "Urodziny": "Birthday celebration",
    "Spotkanie firmowe": "Corporate meeting",
    "Stolik na zewnątrz": "Outdoor table requested",
    "Rezerwacja rodzinna": "Family dinner booking",
    "Kolacja": "Dinner reservation",
  };

  return enNotes[note] || note;
}

export function getTranslatedDayName(day: string | undefined | null, isPl: boolean): string {
  if (!day) return "";
  const trimmed = day.trim();
  if (isPl) return trimmed;

  const enDays: Record<string, string> = {
    "Poniedziałek": "Monday",
    "Wtorek": "Tuesday",
    "Środa": "Wednesday",
    "Czwartek": "Thursday",
    "Piątek": "Friday",
    "Sobota": "Saturday",
    "Niedziela": "Sunday",
    "Wszystkie dni": "All Days",
    "Wszystkie godziny": "All Hours",
    "Brak danych": "No data",
  };

  if (enDays[trimmed]) return enDays[trimmed];

  const norm = normalizePolishText(trimmed);
  for (const [key, val] of Object.entries(enDays)) {
    if (normalizePolishText(key) === norm) return val;
  }

  return trimmed;
}

export function getTranslatedShortDayName(day: string | undefined | null, isPl: boolean): string {
  if (!day) return "";
  const trimmed = day.trim();
  if (isPl) return trimmed;

  const enShortDays: Record<string, string> = {
    "Pn": "Mon",
    "Wt": "Tue",
    "Śr": "Wed",
    "Czw": "Thu",
    "Pt": "Fri",
    "Sb": "Sat",
    "Nd": "Sun",
  };

  return enShortDays[trimmed] || trimmed;
}

export function getTranslatedDeliveryZone(zone: string | undefined | null, isPl: boolean): string {
  if (!zone) return "";
  const trimmed = zone.trim();
  if (isPl) return trimmed;

  const enZones: Record<string, string> = {
    "Strefa Wróbla (3 km)": "Wróbla Zone (3 km)",
    "Strefa Centrum (4 km)": "City Center Zone (4 km)",
    "Strefa Stare Miasto (3 km)": "Old Town Zone (3 km)",
    "Strefa Czuby (5 km)": "Czuby Zone (5 km)",
    "Strefa 5 km": "5 km Zone",
    "Strefa 2": "Zone 2",
    "Wszystkie strefy": "All Zones",
  };

  if (enZones[trimmed]) return enZones[trimmed];

  const norm = normalizePolishText(trimmed);
  for (const [key, val] of Object.entries(enZones)) {
    if (normalizePolishText(key) === norm) return val;
  }

  return trimmed.replace(/^Strefa\s+/i, "Zone ");
}

export function getTranslatedPackagingName(name: string | undefined | null, isPl: boolean): string {
  if (!name) return "";
  const trimmed = name.trim();
  if (isPl) return trimmed;

  const enPackagings: Record<string, string> = {
    "Opakowanie kaucyjne Burger Box": "Burger Box Deposit Packaging",
    "Opakowanie kaucyjne Rollo Box": "Rollo Box Deposit Packaging",
    "Wszystkie opakowania kaucyjne": "All Deposit Packaging",
  };

  if (enPackagings[trimmed]) return enPackagings[trimmed];

  const norm = normalizePolishText(trimmed);
  for (const [key, val] of Object.entries(enPackagings)) {
    if (normalizePolishText(key) === norm) return val;
  }

  return trimmed.replace(/^Opakowanie kaucyjne\s+/i, "Deposit Packaging ");
}


