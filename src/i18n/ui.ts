import type { Locale } from "./config";

export interface UIStrings {
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  hotelNote: string;
  servingNow: string;
  exploreMenu: string;
  backHome: string;
  searchPlaceholder: string;
  allFilter: string;
  noResultsTitle: string;
  noResultsSubtitle: string;
  clearFilters: string;
  pricesNote: string;
  allergensNote: string;
  languageLabel: string;
  close: string;
  extrasLabel: string;
  optionsLabel: string;
  glassLabel: string;
  bottleLabel: string;
  pairingLabel: string;
  organicLabel: string;
  wineQuote: string;
  wineSubtitle: string;
  byGustavo: string;
  woodFireSubtitle: string;
  tags: {
    signature: string;
    vegetarian: string;
    vegan: string;
    glutenFree: string;
    spicy: string;
    organic: string;
    share: string;
  };
  wineCategories: {
    all: string;
    sparkling: string;
    white: string;
    rose: string;
    red: string;
    house: string;
  };
  subTabs: {
    funkAm: string;
    funkPm: string;
    funkDesserts: string;
    vaAll: string;
    vaFood: string;
    vaDesserts: string;
    pizzaAll: string;
    pizzas: string;
    panuozzos: string;
    drinksWines: string;
    drinksCocktails: string;
    drinksFresh: string;
  };
}

export const UI_STRINGS: Record<Locale, UIStrings> = {
  es: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "Nuestras Cartas",
    heroSubtitle: "De la mañana junto a la laguna hasta la cena bajo las estrellas.",
    hotelNote: "Puedes disfrutar nuestro menú en cualquier lugar del hotel.",
    servingNow: "Disponible ahora",
    exploreMenu: "Ver menú",
    backHome: "Inicio",
    searchPlaceholder: "Buscar platillos, ingredientes, vinos...",
    allFilter: "Todo",
    noResultsTitle: "Sin resultados",
    noResultsSubtitle: "Prueba con otra búsqueda o quita el filtro activo.",
    clearFilters: "Limpiar búsqueda",
    pricesNote: "Precios en pesos mexicanos (MXN) · IVA incluido",
    allergensNote:
      "Si tienes alguna alergia o restricción alimentaria, por favor infórmalo a tu mesero.",
    languageLabel: "Idioma",
    close: "Cerrar",
    extrasLabel: "Adicionales",
    optionsLabel: "A elegir",
    glassLabel: "Copa",
    bottleLabel: "Botella",
    pairingLabel: "Marida con",
    organicLabel: "Orgánico",
    wineQuote: "Para beber con todos los sentidos.",
    wineSubtitle: "Descubre nuestra carta de vinos",
    byGustavo: "Por Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Horno de leña artesanal · Resto Club",
    tags: {
      signature: "De la casa",
      vegetarian: "Vegetariano",
      vegan: "Vegano",
      glutenFree: "Sin gluten",
      spicy: "Picante",
      organic: "Orgánico",
      share: "Para compartir",
    },
    wineCategories: {
      all: "Todos",
      sparkling: "Espumoso",
      white: "Blanco",
      rose: "Rosado",
      red: "Tinto",
      house: "De la Casa",
    },
    subTabs: {
      funkAm: "AM · Mañana",
      funkPm: "PM · Tarde",
      funkDesserts: "Postres",
      vaAll: "Carta Completa",
      vaFood: "Cocina",
      vaDesserts: "Postres",
      pizzaAll: "Todo",
      pizzas: "Pizzas",
      panuozzos: "Panuozzos",
      drinksWines: "Vinos",
      drinksCocktails: "Coctelería",
      drinksFresh: "Café, Jugos & Cerveza",
    },
  },
  en: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "Our Menus",
    heroSubtitle: "From lagoon-side mornings to wood-fired afternoons and starlit dining.",
    hotelNote: "You can enjoy our menu anywhere in the hotel.",
    servingNow: "Serving now",
    exploreMenu: "Explore menu",
    backHome: "Home",
    searchPlaceholder: "Search dishes, ingredients, wines...",
    allFilter: "All",
    noResultsTitle: "No results found",
    noResultsSubtitle: "Try another search term or clear active filters.",
    clearFilters: "Clear search",
    pricesNote: "Prices in Mexican Pesos (MXN) · Tax included",
    allergensNote:
      "Please inform your server of any food allergies or dietary restrictions.",
    languageLabel: "Language",
    close: "Close",
    extrasLabel: "Add-ons",
    optionsLabel: "Choice of",
    glassLabel: "Glass",
    bottleLabel: "Bottle",
    pairingLabel: "Pairs with",
    organicLabel: "Organic",
    wineQuote: "A pour to savor with all your senses.",
    wineSubtitle: "Discover our wine list",
    byGustavo: "By Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Artisanal wood-fired oven · Resto Club",
    tags: {
      signature: "Signature",
      vegetarian: "Vegetarian",
      vegan: "Vegan",
      glutenFree: "Gluten-free",
      spicy: "Spicy",
      organic: "Organic",
      share: "To share",
    },
    wineCategories: {
      all: "All",
      sparkling: "Sparkling",
      white: "White",
      rose: "Rosé",
      red: "Red",
      house: "House Wines",
    },
    subTabs: {
      funkAm: "AM · Morning",
      funkPm: "PM · Afternoon",
      funkDesserts: "Desserts",
      vaAll: "Full Menu",
      vaFood: "Kitchen",
      vaDesserts: "Desserts",
      pizzaAll: "All",
      pizzas: "Pizzas",
      panuozzos: "Panuozzos",
      drinksWines: "Wine List",
      drinksCocktails: "Cocktails",
      drinksFresh: "Coffee, Smoothies & Beer",
    },
  },
  fr: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "Nos Cartes",
    heroSubtitle: "Des matins au bord de la lagune jusqu'au dîner sous les étoiles.",
    hotelNote: "Vous pouvez profiter de notre menu partout dans l'hôtel.",
    servingNow: "Disponible maintenant",
    exploreMenu: "Voir la carte",
    backHome: "Accueil",
    searchPlaceholder: "Rechercher plats, ingrédients, vins...",
    allFilter: "Tout",
    noResultsTitle: "Aucun résultat",
    noResultsSubtitle: "Essayez un autre mot-clé ou réinitialisez les filtres.",
    clearFilters: "Effacer",
    pricesNote: "Prix en pesos mexicains (MXN) · Taxes incluses",
    allergensNote:
      "Veuillez informer votre serveur de toute allergie ou restriction alimentaire.",
    languageLabel: "Langue",
    close: "Fermer",
    extrasLabel: "Suppléments",
    optionsLabel: "Au choix",
    glassLabel: "Verre",
    bottleLabel: "Bouteille",
    pairingLabel: "Accord parfait",
    organicLabel: "Biologique",
    wineQuote: "À savourer avec tous vos sens.",
    wineSubtitle: "Découvrez notre carte des vins",
    byGustavo: "Par Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Four à bois artisanal · Resto Club",
    tags: {
      signature: "Signature",
      vegetarian: "Végétarien",
      vegan: "Végan",
      glutenFree: "Sans gluten",
      spicy: "Épicé",
      organic: "Bio",
      share: "À partager",
    },
    wineCategories: {
      all: "Tous",
      sparkling: "Effervescent",
      white: "Blanc",
      rose: "Rosé",
      red: "Rouge",
      house: "Vins Maison",
    },
    subTabs: {
      funkAm: "AM · Matin",
      funkPm: "PM · Après-midi",
      funkDesserts: "Desserts",
      vaAll: "Carte Complète",
      vaFood: "Cuisine",
      vaDesserts: "Desserts",
      pizzaAll: "Tout",
      pizzas: "Pizzas",
      panuozzos: "Panuozzos",
      drinksWines: "Vins",
      drinksCocktails: "Cocktails",
      drinksFresh: "Café, Jus & Bières",
    },
  },
  de: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "Unsere Karten",
    heroSubtitle: "Vom Morgen an der Lagune bis zum Abendessen unter den Sternen.",
    hotelNote: "Du kannst unsere Speisekarte überall im Hotel genießen.",
    servingNow: "Jetzt geöffnet",
    exploreMenu: "Menü ansehen",
    backHome: "Start",
    searchPlaceholder: "Gerichte, Zutaten oder Weine suchen...",
    allFilter: "Alle",
    noResultsTitle: "Keine Ergebnisse",
    noResultsSubtitle: "Versuche einen anderen Begriff oder setze die Filter zurück.",
    clearFilters: "Filter zurücksetzen",
    pricesNote: "Preise in Mexikanischen Pesos (MXN) · Inkl. MwSt.",
    allergensNote:
      "Bitte informiere unser Team über Allergien oder Unverträglichkeiten.",
    languageLabel: "Sprache",
    close: "Schließen",
    extrasLabel: "Extras",
    optionsLabel: "Zur Auswahl",
    glassLabel: "Glas",
    bottleLabel: "Flasche",
    pairingLabel: "Passt zu",
    organicLabel: "Bio",
    wineQuote: "Ein Genuss für alle Sinne.",
    wineSubtitle: "Entdecke unsere Weinkarte",
    byGustavo: "Von Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Handwerklicher Holzofen · Resto Club",
    tags: {
      signature: "Empfehlung",
      vegetarian: "Vegetarisch",
      vegan: "Vegan",
      glutenFree: "Glutenfrei",
      spicy: "Scharf",
      organic: "Bio",
      share: "Zum Teilen",
    },
    wineCategories: {
      all: "Alle",
      sparkling: "Schaumwein",
      white: "Weißwein",
      rose: "Rosé",
      red: "Rotwein",
      house: "Hausweine",
    },
    subTabs: {
      funkAm: "AM · Vormittag",
      funkPm: "PM · Nachmittag",
      funkDesserts: "Desserts",
      vaAll: "Gesamte Karte",
      vaFood: "Küche",
      vaDesserts: "Desserts",
      pizzaAll: "Alle",
      pizzas: "Pizzas",
      panuozzos: "Panuozzos",
      drinksWines: "Weine",
      drinksCocktails: "Cocktails",
      drinksFresh: "Kaffee, Säfte & Bier",
    },
  },
  pt: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "Nossos Cardápios",
    heroSubtitle: "Das manhãs à beira da lagoa ao jantar sob as estrelas.",
    hotelNote: "Você pode aproveitar nosso cardápio em qualquer lugar do hotel.",
    servingNow: "Disponível agora",
    exploreMenu: "Ver cardápio",
    backHome: "Início",
    searchPlaceholder: "Buscar pratos, ingredientes, vinhos...",
    allFilter: "Tudo",
    noResultsTitle: "Nenhum resultado",
    noResultsSubtitle: "Tente outro termo ou limpe os filtros ativos.",
    clearFilters: "Limpar busca",
    pricesNote: "Preços em pesos mexicanos (MXN) · Impostos incluídos",
    allergensNote:
      "Informe seu garçom sobre qualquer alergia ou restrição alimentar.",
    languageLabel: "Idioma",
    close: "Fechar",
    extrasLabel: "Adicionais",
    optionsLabel: "À escolha",
    glassLabel: "Taça",
    bottleLabel: "Garrafa",
    pairingLabel: "Harmoniza com",
    organicLabel: "Orgânico",
    wineQuote: "Para saborear com todos os sentidos.",
    wineSubtitle: "Descubra nossa carta de vinhos",
    byGustavo: "Por Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Forno a lenha artesanal · Resto Club",
    tags: {
      signature: "Da casa",
      vegetarian: "Vegetariano",
      vegan: "Vegano",
      glutenFree: "Sem glúten",
      spicy: "Picante",
      organic: "Orgânico",
      share: "Para compartilhar",
    },
    wineCategories: {
      all: "Todos",
      sparkling: "Espumante",
      white: "Branco",
      rose: "Rosé",
      red: "Tinto",
      house: "Da Casa",
    },
    subTabs: {
      funkAm: "AM · Manhã",
      funkPm: "PM · Tarde",
      funkDesserts: "Sobremesas",
      vaAll: "Cardápio Completo",
      vaFood: "Cozinha",
      vaDesserts: "Sobremesas",
      pizzaAll: "Tudo",
      pizzas: "Pizzas",
      panuozzos: "Panuozzos",
      drinksWines: "Vinhos",
      drinksCocktails: "Coquetelaria",
      drinksFresh: "Café, Sucos & Cervejas",
    },
  },
  it: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "I Nostri Menu",
    heroSubtitle: "Dalle mattine in laguna fino alla cena sotto le stelle.",
    hotelNote: "Puoi gustare il nostro menu ovunque nell'hotel.",
    servingNow: "Disponibile ora",
    exploreMenu: "Apri menu",
    backHome: "Home",
    searchPlaceholder: "Cerca piatti, ingredienti, vini...",
    allFilter: "Tutto",
    noResultsTitle: "Nessun risultato",
    noResultsSubtitle: "Prova con un altro termine o rimuovi i filtri attivi.",
    clearFilters: "Cancella",
    pricesNote: "Prezzi in pesos messicani (MXN) · IVA inclusa",
    allergensNote:
      "Ti preghiamo di informare il personale in caso di allergie o intolleranze.",
    languageLabel: "Lingua",
    close: "Chiudi",
    extrasLabel: "Extra",
    optionsLabel: "A scelta",
    glassLabel: "Calice",
    bottleLabel: "Bottiglia",
    pairingLabel: "Abbinamento",
    organicLabel: "Biologico",
    wineQuote: "Un calice da assaporare con tutti i sensi.",
    wineSubtitle: "Scopri la nostra carta dei vini",
    byGustavo: "Di Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Forno a legna artigianale · Resto Club",
    tags: {
      signature: "Della casa",
      vegetarian: "Vegetariano",
      vegan: "Vegano",
      glutenFree: "Senza glutine",
      spicy: "Piccante",
      organic: "Bio",
      share: "Da condividere",
    },
    wineCategories: {
      all: "Tutti",
      sparkling: "Spumante",
      white: "Bianco",
      rose: "Rosato",
      red: "Rosso",
      house: "Della Casa",
    },
    subTabs: {
      funkAm: "AM · Mattina",
      funkPm: "PM · Pomeriggio",
      funkDesserts: "Dolci",
      vaAll: "Menu Completo",
      vaFood: "Cucina",
      vaDesserts: "Dolci",
      pizzaAll: "Tutto",
      pizzas: "Pizze",
      panuozzos: "Panuozzi",
      drinksWines: "Vini",
      drinksCocktails: "Cocktail",
      drinksFresh: "Caffè, Succhi & Birre",
    },
  },
};
