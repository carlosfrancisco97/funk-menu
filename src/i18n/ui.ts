import type { Locale } from "./config";

export interface UIStrings {
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  hotelNote: string;
  servingNow: string;
  closedNow: string;
  comingSoon: string;
  comingSoonSubtitle: string;
  comingSoonMessage: string;
  exploreOtherMenus: string;
  ordersAvailableNotice: (schedule: string) => string;
  cartClosedWarning: string;
  restaurantOnlyBadge: string;
  restaurantOnlyTitle: string;
  restaurantOnlyNotice: string;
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
  viewPhoto: string;
  extrasLabel: string;
  optionsLabel: string;
  glassLabel: string;
  bottleLabel: string;
  pairingLabel: string;
  organicLabel: string;
  wineQuote: string;
  wineSubtitle: string;
  foodQuote: string;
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
    vaBreakfast: string;
    vaKitchen: string;
    vaPizzas: string;
    vaDesserts: string;
    drinksWines: string;
    drinksCocktails: string;
    drinksFresh: string;
  };
  order: {
    add: string;
    choose: string;
    addGlass: string;
    addBottle: string;
    itemNoteLabel: string;
    itemNotePlaceholder: string;
    addItemNote: string;
    oneOfEach: string;
    selectedPieces: (current: number, total: number) => string;
    requiredBadge: string;
    optionalBadge: string;
    confirmAdd: string;
    barCta: string;
    emptyBarCta: string;
    drawerTitle: string;
    drawerSubtitle: string;
    emptyCartTitle: string;
    emptyCartSubtitle: string;
    directWhatsappCta: string;
    whereAreYou: string;
    roomLabel: string;
    roomPlaceholder: string;
    otherSpotPlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    paymentLabel: string;
    paymentHint: string;
    paymentCard: string;
    paymentCash: string;
    notesLabel: string;
    notesPlaceholder: string;
    totalLabel: string;
    sendWhatsapp: string;
    clearCart: string;
    selectSpotHint: string;
    addDrinkTitle: string;
    addDrinkSubtitle: string;
    addDrinkCta: string;
    itemsCount: (count: number) => string;
    spots: {
      pier: string;
      pool: string;
      lagoon: string;
      room: string;
      daypass: string;
      other: string;
    };
  };
}

export const UI_STRINGS: Record<Locale, UIStrings> = {
  es: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "Nuestras Cartas",
    heroSubtitle: "De la mañana junto a la laguna hasta la cena bajo las estrellas.",
    hotelNote: "Puedes disfrutar nuestro menú en cualquier lugar del hotel.",
    servingNow: "Disponible ahora",
    closedNow: "Fuera de horario",
    comingSoon: "Próximamente",
    comingSoonSubtitle: "Aún no disponible",
    comingSoonMessage:
      "Este menú aún no está disponible. Muy pronto podrás descubrir nuestra cocina de autor aquí.",
    exploreOtherMenus: "Explorar otras cartas",
    ordersAvailableNotice: (s) => `Pedidos disponibles en horario de ${s}`,
    cartClosedWarning:
      "Hay productos fuera de horario en tu pedido. Elimínalos para poder enviarlo.",
    restaurantOnlyBadge: "Solo en restaurante",
    restaurantOnlyTitle: "Servicio exclusivo en restaurante",
    restaurantOnlyNotice:
      "Nuestra cocina de autor está pensada para disfrutarse recién salida de cocina, cuidando su temperatura y emplatado. Por ello estos platillos se sirven únicamente en mesa dentro del restaurante VerdeAzzul (sin entrega en muelle, laguna o alberca).",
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
    viewPhoto: "Ver foto",
    extrasLabel: "Adicionales",
    optionsLabel: "A elegir",
    glassLabel: "Copa",
    bottleLabel: "Botella",
    pairingLabel: "Marida con",
    organicLabel: "Orgánico",
    wineQuote: "Para beber con todos los sentidos.",
    wineSubtitle: "Descubre nuestra carta de vinos",
    foodQuote: "Para comer con todos los sentidos.",
    byGustavo: "Por Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Horno de leña artesanal · VerdeAzzul",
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
      vaBreakfast: "Desayunos",
      vaKitchen: "Comida y Cena",
      vaPizzas: "Pizzas",
      vaDesserts: "Postres",
      drinksWines: "Vinos",
      drinksCocktails: "Coctelería",
      drinksFresh: "Café, Jugos & Cerveza",
    },
    order: {
      add: "Agregar",
      choose: "Elegir",
      addGlass: "+ Copa",
      addBottle: "+ Botella",
      itemNoteLabel: "Indicaciones para este platillo (opcional)",
      itemNotePlaceholder: "Ej. sin mayonesa, sin cebolla, término medio...",
      addItemNote: "Agregar comentario",
      oneOfEach: "1 de cada uno",
      selectedPieces: (c, tot) => `${c} de ${tot} elegidos`,
      requiredBadge: "Obligatorio",
      optionalBadge: "Opcional",
      confirmAdd: "Agregar al pedido",
      barCta: "Ordenar a recepción",
      emptyBarCta: "Pedir a recepción",
      drawerTitle: "Tu pedido a recepción",
      drawerSubtitle: "Te lo llevamos a donde te encuentres en el hotel.",
      emptyCartTitle: "Tu pedido está vacío",
      emptyCartSubtitle:
        "Agrega platillos o bebidas del menú para enviar tu pedido a recepción.",
      directWhatsappCta: "Enviar pedido por WhatsApp",
      whereAreYou: "¿Dónde te encuentras?",
      roomLabel: "Habitación *",
      roomPlaceholder: "Ej. Halcón, Jaguar...",
      otherSpotPlaceholder: "Indica dónde estás (ej. Jardín, Palapa)",
      nameLabel: "Tu nombre *",
      namePlaceholder: "Ej. Carlos",
      paymentLabel: "Método de pago *",
      paymentHint: "Pagas al recibir tu pedido — así llevamos terminal o cambio.",
      paymentCard: "Tarjeta",
      paymentCash: "Efectivo",
      notesLabel: "Notas o alergias (opcional)",
      notesPlaceholder: "Sin cebolla, término medio, extra salsa...",
      totalLabel: "Total estimado",
      sendWhatsapp: "Enviar pedido por WhatsApp",
      clearCart: "Vaciar pedido",
      selectSpotHint: "Completa ubicación, nombre, habitación y pago para enviar",
      addDrinkTitle: "¿Deseas agregar una bebida?",
      addDrinkSubtitle: "Cócteles, jugos, cervezas o una copa de vino para acompañar.",
      addDrinkCta: "Ver bebidas",
      itemsCount: (n) => (n === 1 ? "1 producto" : `${n} productos`),
      spots: {
        pier: "Muelle",
        pool: "Alberca / Pool",
        lagoon: "Camastros / Laguna",
        room: "Habitación",
        daypass: "Day Pass",
        other: "Otro lugar",
      },
    },
  },
  en: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "Our Menus",
    heroSubtitle: "From lagoon-side mornings to wood-fired afternoons and starlit dining.",
    hotelNote: "You can enjoy our menu anywhere in the hotel.",
    servingNow: "Serving now",
    closedNow: "Closed now",
    comingSoon: "Coming soon",
    comingSoonSubtitle: "Not available yet",
    comingSoonMessage:
      "This menu is not available yet. You'll be able to explore our signature cuisine here very soon.",
    exploreOtherMenus: "Explore other menus",
    ordersAvailableNotice: (s) => `Ordering available from ${s}`,
    cartClosedWarning:
      "Your order contains items from a menu that is currently closed. Remove them to continue.",
    restaurantOnlyBadge: "Dine-in only",
    restaurantOnlyTitle: "Restaurant dine-in exclusive",
    restaurantOnlyNotice:
      "Our signature cuisine is crafted to be enjoyed straight from the kitchen at its ideal temperature and plating. For this reason, these dishes are served exclusively at the table in Restaurant VerdeAzzul (not available for pier, lagoon, or pool delivery).",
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
    viewPhoto: "View photo",
    extrasLabel: "Add-ons",
    optionsLabel: "Choice of",
    glassLabel: "Glass",
    bottleLabel: "Bottle",
    pairingLabel: "Pairs with",
    organicLabel: "Organic",
    wineQuote: "A pour to savor with all your senses.",
    wineSubtitle: "Discover our wine list",
    foodQuote: "An experience to savor with all your senses.",
    byGustavo: "By Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Artisanal wood-fired oven · VerdeAzzul",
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
      vaBreakfast: "Breakfast",
      vaKitchen: "Lunch & Dinner",
      vaPizzas: "Pizzas",
      vaDesserts: "Desserts",
      drinksWines: "Wine List",
      drinksCocktails: "Cocktails",
      drinksFresh: "Coffee, Smoothies & Beer",
    },
    order: {
      add: "Add",
      choose: "Choose",
      addGlass: "+ Glass",
      addBottle: "+ Bottle",
      itemNoteLabel: "Special instructions for this item (optional)",
      itemNotePlaceholder: "e.g. no mayo, no onions, medium rare...",
      addItemNote: "Add note",
      oneOfEach: "1 of each",
      selectedPieces: (c, tot) => `${c} of ${tot} selected`,
      requiredBadge: "Required",
      optionalBadge: "Optional",
      confirmAdd: "Add to order",
      barCta: "Order to reception",
      emptyBarCta: "Order to reception",
      drawerTitle: "Your order to reception",
      drawerSubtitle: "We'll deliver it wherever you are in the hotel.",
      emptyCartTitle: "Your order is empty",
      emptyCartSubtitle:
        "Add dishes or drinks from the menu to send your order to reception.",
      directWhatsappCta: "Send order via WhatsApp",
      whereAreYou: "Where are you?",
      roomLabel: "Room *",
      roomPlaceholder: "e.g. Halcón, Jaguar...",
      otherSpotPlaceholder: "Tell us where you are (e.g. Garden, Palapa)",
      nameLabel: "Your name *",
      namePlaceholder: "e.g. Alex",
      paymentLabel: "Payment method *",
      paymentHint: "You pay upon delivery — so we can bring the card terminal or change.",
      paymentCard: "Card",
      paymentCash: "Cash",
      notesLabel: "Notes or allergies (optional)",
      notesPlaceholder: "No onions, medium rare, extra sauce...",
      totalLabel: "Estimated total",
      sendWhatsapp: "Send order via WhatsApp",
      clearCart: "Clear order",
      selectSpotHint: "Please fill in location, name, room & payment to send",
      addDrinkTitle: "Would you like to add a drink?",
      addDrinkSubtitle: "Cocktails, smoothies, beer or a glass of wine to pair.",
      addDrinkCta: "Browse drinks",
      itemsCount: (n) => (n === 1 ? "1 item" : `${n} items`),
      spots: {
        pier: "Pier / Dock",
        pool: "Pool",
        lagoon: "Lagoon Loungers",
        room: "Room",
        daypass: "Day Pass",
        other: "Other spot",
      },
    },
  },
  fr: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "Nos Cartes",
    heroSubtitle: "Des matins au bord de la lagune jusqu'au dîner sous les étoiles.",
    hotelNote: "Vous pouvez profiter de notre menu partout dans l'hôtel.",
    servingNow: "Disponible maintenant",
    closedNow: "Fermé actuellement",
    comingSoon: "Bientôt disponible",
    comingSoonSubtitle: "Pas encore disponible",
    comingSoonMessage:
      "Ce menu n'est pas encore disponible. Vous pourrez très bientôt découvrir notre cuisine d'auteur ici.",
    exploreOtherMenus: "Découvrir nos autres cartes",
    ordersAvailableNotice: (s) => `Commandes disponibles de ${s}`,
    cartClosedWarning:
      "Votre commande contient des articles hors horaires. Supprimez-les pour envoyer.",
    restaurantOnlyBadge: "Sur place uniquement",
    restaurantOnlyTitle: "Exclusivement au restaurant",
    restaurantOnlyNotice:
      "Notre cuisine d'auteur est conçue pour être dégustée dès sa sortie de cuisine, dans le respect de sa température et de son dressage. Ces plats sont donc servis uniquement à table au restaurant VerdeAzzul (non disponibles pour livraison au ponton, à la lagune ou à la piscine).",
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
    viewPhoto: "Voir la photo",
    extrasLabel: "Suppléments",
    optionsLabel: "Au choix",
    glassLabel: "Verre",
    bottleLabel: "Bouteille",
    pairingLabel: "Accord parfait",
    organicLabel: "Biologique",
    wineQuote: "À savourer avec tous vos sens.",
    wineSubtitle: "Découvrez notre carte des vins",
    foodQuote: "Pour savourer avec tous vos sens.",
    byGustavo: "Par Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Four à bois artisanal · VerdeAzzul",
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
      vaBreakfast: "Petit-déjeuner",
      vaKitchen: "Déjeuner & Dîner",
      vaPizzas: "Pizzas",
      vaDesserts: "Desserts",
      drinksWines: "Vins",
      drinksCocktails: "Cocktails",
      drinksFresh: "Café, Jus & Bières",
    },
    order: {
      add: "Ajouter",
      choose: "Choisir",
      addGlass: "+ Verre",
      addBottle: "+ Bouteille",
      itemNoteLabel: "Instructions pour cet article (optionnel)",
      itemNotePlaceholder: "Ex. sans mayonnaise, sans oignon, à point...",
      addItemNote: "Ajouter une note",
      oneOfEach: "1 de chaque",
      selectedPieces: (c, tot) => `${c} sur ${tot} choisis`,
      requiredBadge: "Requis",
      optionalBadge: "Optionnel",
      confirmAdd: "Ajouter à la commande",
      barCta: "Commander à la réception",
      emptyBarCta: "Commander à la réception",
      drawerTitle: "Votre commande à la réception",
      drawerSubtitle: "Nous vous l'apportons où que vous soyez dans l'hôtel.",
      emptyCartTitle: "Votre commande est vide",
      emptyCartSubtitle:
        "Ajoutez des plats ou boissons du menu pour envoyer votre commande.",
      directWhatsappCta: "Envoyer via WhatsApp",
      whereAreYou: "Où êtes-vous ?",
      roomLabel: "Chambre *",
      roomPlaceholder: "Ex. Halcón, Jaguar...",
      otherSpotPlaceholder: "Précisez votre emplacement (ex. Jardin)",
      nameLabel: "Votre nom *",
      namePlaceholder: "Ex. Camille",
      paymentLabel: "Mode de paiement *",
      paymentHint: "Vous payez à la livraison — pour apporter le terminal ou la monnaie.",
      paymentCard: "Carte",
      paymentCash: "Espèces",
      notesLabel: "Notes ou allergies (optionnel)",
      notesPlaceholder: "Sans oignon, cuisson à point...",
      totalLabel: "Total estimé",
      sendWhatsapp: "Envoyer via WhatsApp",
      clearCart: "Vider",
      selectSpotHint: "Indiquez emplacement, nom, chambre et paiement",
      addDrinkTitle: "Souhaitez-vous ajouter une boisson ?",
      addDrinkSubtitle: "Cocktails, jus frais, bières ou un verre de vin.",
      addDrinkCta: "Voir les boissons",
      itemsCount: (n) => (n === 1 ? "1 article" : `${n} articles`),
      spots: {
        pier: "Ponton / Quai",
        pool: "Piscine",
        lagoon: "Transats / Lagune",
        room: "Chambre",
        daypass: "Day Pass",
        other: "Autre endroit",
      },
    },
  },
  de: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "Unsere Karten",
    heroSubtitle: "Vom Morgen an der Lagune bis zum Abendessen unter den Sternen.",
    hotelNote: "Du kannst unsere Speisekarte überall im Hotel genießen.",
    servingNow: "Jetzt geöffnet",
    closedNow: "Derzeit geschlossen",
    comingSoon: "Demnächst",
    comingSoonSubtitle: "Noch nicht verfügbar",
    comingSoonMessage:
      "Diese Karte ist noch nicht verfügbar. Schon bald kannst du hier unsere Autorenküche entdecken.",
    exploreOtherMenus: "Andere Karten entdecken",
    ordersAvailableNotice: (s) => `Bestellungen möglich von ${s}`,
    cartClosedWarning:
      "Deine Bestellung enthält Artikel außerhalb der Öffnungszeiten. Bitte entferne sie.",
    restaurantOnlyBadge: "Nur im Restaurant",
    restaurantOnlyTitle: "Exklusiv im Restaurant",
    restaurantOnlyNotice:
      "Unsere Autorenküche ist darauf ausgelegt, frisch aus der Küche bei idealer Temperatur und Anrichtung genossen zu werden. Daher werden diese Gerichte ausschließlich am Tisch im Restaurant VerdeAzzul serviert (keine Lieferung an Steg, Lagune oder Pool).",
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
    viewPhoto: "Foto ansehen",
    extrasLabel: "Extras",
    optionsLabel: "Zur Auswahl",
    glassLabel: "Glas",
    bottleLabel: "Flasche",
    pairingLabel: "Passt zu",
    organicLabel: "Bio",
    wineQuote: "Ein Genuss für alle Sinne.",
    wineSubtitle: "Entdecke unsere Weinkarte",
    foodQuote: "Ein Erlebnis für alle Sinne.",
    byGustavo: "Von Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Handwerklicher Holzofen · VerdeAzzul",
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
      vaBreakfast: "Frühstück",
      vaKitchen: "Mittag & Abend",
      vaPizzas: "Pizzas",
      vaDesserts: "Desserts",
      drinksWines: "Weine",
      drinksCocktails: "Cocktails",
      drinksFresh: "Kaffee, Säfte & Bier",
    },
    order: {
      add: "Hinzufügen",
      choose: "Wählen",
      addGlass: "+ Glas",
      addBottle: "+ Flasche",
      itemNoteLabel: "Anmerkungen zu diesem Gericht (optional)",
      itemNotePlaceholder: "z. B. ohne Mayonnaise, ohne Zwiebeln, medium...",
      addItemNote: "Anmerkung hinzufügen",
      oneOfEach: "Je 1 Stück",
      selectedPieces: (c, tot) => `${c} von ${tot} gewählt`,
      requiredBadge: "Pflichtfeld",
      optionalBadge: "Optional",
      confirmAdd: "Zur Bestellung hinzufügen",
      barCta: "An Rezeption bestellen",
      emptyBarCta: "An Rezeption bestellen",
      drawerTitle: "Deine Bestellung an die Rezeption",
      drawerSubtitle: "Wir bringen es dir überall hin im Hotel.",
      emptyCartTitle: "Deine Bestellung ist leer",
      emptyCartSubtitle:
        "Füge Gerichte oder Getränke hinzu, um deine Bestellung zu senden.",
      directWhatsappCta: "Per WhatsApp bestellen",
      whereAreYou: "Wo befindest du dich?",
      roomLabel: "Zimmer *",
      roomPlaceholder: "z. B. Halcón, Jaguar...",
      otherSpotPlaceholder: "Wo genau bist du? (z. B. Garten)",
      nameLabel: "Dein Name *",
      namePlaceholder: "z. B. Lukas",
      paymentLabel: "Zahlungsart *",
      paymentHint: "Bezahlung bei Lieferung — damit wir Kartengerät oder Wechselgeld mitbringen.",
      paymentCard: "Karte",
      paymentCash: "Bar",
      notesLabel: "Hinweise oder Allergien (optional)",
      notesPlaceholder: "Ohne Zwiebeln, extra Soße...",
      totalLabel: "Geschätzte Summe",
      sendWhatsapp: "Per WhatsApp bestellen",
      clearCart: "Leeren",
      selectSpotHint: "Bitte Standort, Name, Zimmer & Zahlungsart angeben",
      addDrinkTitle: "Möchtest du noch ein Getränk?",
      addDrinkSubtitle: "Cocktails, frische Säfte, Bier oder ein Glas Wein.",
      addDrinkCta: "Getränke ansehen",
      itemsCount: (n) => (n === 1 ? "1 Artikel" : `${n} Artikel`),
      spots: {
        pier: "Steg / Pier",
        pool: "Pool",
        lagoon: "Lagunen-Liegen",
        room: "Zimmer",
        daypass: "Day Pass",
        other: "Anderer Ort",
      },
    },
  },
  pt: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "Nossos Cardápios",
    heroSubtitle: "Das manhãs à beira da lagoa ao jantar sob as estrelas.",
    hotelNote: "Você pode aproveitar nosso cardápio em qualquer lugar do hotel.",
    servingNow: "Disponível agora",
    closedNow: "Fora do horário",
    comingSoon: "Em breve",
    comingSoonSubtitle: "Ainda não disponível",
    comingSoonMessage:
      "Este cardápio ainda não está disponível. Muito em breve você poderá descobrir nossa cozinha autoral por aqui.",
    exploreOtherMenus: "Explorar outros cardápios",
    ordersAvailableNotice: (s) => `Pedidos disponíveis das ${s}`,
    cartClosedWarning:
      "Há itens fora do horário no seu pedido. Remova-os para continuar.",
    restaurantOnlyBadge: "Somente no restaurante",
    restaurantOnlyTitle: "Exclusivo no restaurante",
    restaurantOnlyNotice:
      "Nossa cozinha autoral foi criada para ser apreciada recém-saída da cozinha, preservando sua temperatura e apresentação. Por isso, estes pratos são servidos exclusivamente à mesa no restaurante VerdeAzzul (sem entrega no píer, lagoa ou piscina).",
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
    viewPhoto: "Ver foto",
    extrasLabel: "Adicionais",
    optionsLabel: "À escolha",
    glassLabel: "Taça",
    bottleLabel: "Garrafa",
    pairingLabel: "Harmoniza com",
    organicLabel: "Orgânico",
    wineQuote: "Para saborear com todos os sentidos.",
    wineSubtitle: "Descubra nossa carta de vinhos",
    foodQuote: "Para saborear com todos os sentidos.",
    byGustavo: "Por Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Forno a lenha artesanal · VerdeAzzul",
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
      vaBreakfast: "Café da Manhã",
      vaKitchen: "Almoço & Jantar",
      vaPizzas: "Pizzas",
      vaDesserts: "Sobremesas",
      drinksWines: "Vinhos",
      drinksCocktails: "Coquetelaria",
      drinksFresh: "Café, Sucos & Cervejas",
    },
    order: {
      add: "Adicionar",
      choose: "Escolher",
      addGlass: "+ Taça",
      addBottle: "+ Garrafa",
      itemNoteLabel: "Observações para este item (opcional)",
      itemNotePlaceholder: "Ex. sem maionese, sem cebola, ao ponto...",
      addItemNote: "Adicionar observação",
      oneOfEach: "1 de cada",
      selectedPieces: (c, tot) => `${c} de ${tot} escolhidos`,
      requiredBadge: "Obrigatório",
      optionalBadge: "Opcional",
      confirmAdd: "Adicionar ao pedido",
      barCta: "Pedir à recepção",
      emptyBarCta: "Pedir à recepção",
      drawerTitle: "Seu pedido para a recepção",
      drawerSubtitle: "Levamos até onde você estiver no hotel.",
      emptyCartTitle: "Seu pedido está vazio",
      emptyCartSubtitle:
        "Adicione pratos ou bebidas do cardápio para enviar seu pedido.",
      directWhatsappCta: "Enviar pedido pelo WhatsApp",
      whereAreYou: "Onde você está?",
      roomLabel: "Quarto *",
      roomPlaceholder: "Ex. Halcón, Jaguar...",
      otherSpotPlaceholder: "Informe onde você está (ex. Jardim)",
      nameLabel: "Seu nome *",
      namePlaceholder: "Ex. Marina",
      paymentLabel: "Forma de pagamento *",
      paymentHint: "Você paga na entrega — assim levamos a maquininha ou troco.",
      paymentCard: "Cartão",
      paymentCash: "Dinheiro",
      notesLabel: "Observações ou alergias (opcional)",
      notesPlaceholder: "Sem cebola, ponto médio...",
      totalLabel: "Total estimado",
      sendWhatsapp: "Enviar pedido pelo WhatsApp",
      clearCart: "Limpar",
      selectSpotHint: "Preencha localização, nome, quarto e pagamento",
      addDrinkTitle: "Deseja adicionar uma bebida?",
      addDrinkSubtitle: "Drinks, sucos, cervejas ou uma taça de vinho.",
      addDrinkCta: "Ver bebidas",
      itemsCount: (n) => (n === 1 ? "1 item" : `${n} itens`),
      spots: {
        pier: "Píer / Deck",
        pool: "Piscina / Pool",
        lagoon: "Espreguiçadeiras",
        room: "Quarto",
        daypass: "Day Pass",
        other: "Outro local",
      },
    },
  },
  it: {
    heroKicker: "Hotel BoaBoa · Bacalar, Quintana Roo",
    heroTitle: "I Nostri Menu",
    heroSubtitle: "Dalle mattine in laguna fino alla cena sotto le stelle.",
    hotelNote: "Puoi gustare il nostro menu ovunque nell'hotel.",
    servingNow: "Disponibile ora",
    closedNow: "Fuori orario",
    comingSoon: "Prossimamente",
    comingSoonSubtitle: "Non ancora disponibile",
    comingSoonMessage:
      "Questo menu non è ancora disponibile. Molto presto potrai scoprire la nostra cucina d'autore qui.",
    exploreOtherMenus: "Esplora gli altri menu",
    ordersAvailableNotice: (s) => `Ordini disponibili dalle ${s}`,
    cartClosedWarning:
      "Il tuo ordine contiene articoli fuori orario. Rimuovili per inviare.",
    restaurantOnlyBadge: "Solo al ristorante",
    restaurantOnlyTitle: "Esclusivo al ristorante",
    restaurantOnlyNotice:
      "La nostra cucina d'autore è pensata per essere gustata appena uscita dalla cucina, preservandone temperatura e impiattamento. Per questo motivo questi piatti sono serviti esclusivamente al tavolo nel ristorante VerdeAzzul (non disponibili per consegna al molo, in laguna o in piscina).",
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
    viewPhoto: "Vedi foto",
    extrasLabel: "Extra",
    optionsLabel: "A scelta",
    glassLabel: "Calice",
    bottleLabel: "Bottiglia",
    pairingLabel: "Abbinamento",
    organicLabel: "Biologico",
    wineQuote: "Un calice da assaporare con tutti i sensi.",
    wineSubtitle: "Scopri la nostra carta dei vini",
    foodQuote: "Un'esperienza da gustare con tutti i sensi.",
    byGustavo: "Di Gustavo Ardila · 2026 Bacalar",
    woodFireSubtitle: "Forno a legna artigianale · VerdeAzzul",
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
      vaBreakfast: "Colazione",
      vaKitchen: "Pranzo & Cena",
      vaPizzas: "Pizze",
      vaDesserts: "Dolci",
      drinksWines: "Vini",
      drinksCocktails: "Cocktail",
      drinksFresh: "Caffè, Succhi & Birre",
    },
    order: {
      add: "Aggiungi",
      choose: "Scegli",
      addGlass: "+ Calice",
      addBottle: "+ Bottiglia",
      itemNoteLabel: "Note per questo piatto (opzionale)",
      itemNotePlaceholder: "Es. senza maionese, senza cipolla, cottura media...",
      addItemNote: "Aggiungi nota",
      oneOfEach: "1 per tipo",
      selectedPieces: (c, tot) => `${c} di ${tot} scelti`,
      requiredBadge: "Obbligatorio",
      optionalBadge: "Opzionale",
      confirmAdd: "Aggiungi all'ordine",
      barCta: "Ordina alla reception",
      emptyBarCta: "Ordina alla reception",
      drawerTitle: "Il tuo ordine alla reception",
      drawerSubtitle: "Te lo portiamo ovunque ti trovi in hotel.",
      emptyCartTitle: "Il tuo ordine è vuoto",
      emptyCartSubtitle:
        "Aggiungi piatti o bevande dal menu per inviare il tuo ordine.",
      directWhatsappCta: "Invia ordine su WhatsApp",
      whereAreYou: "Dove ti trovi?",
      roomLabel: "Camera *",
      roomPlaceholder: "Es. Halcón, Jaguar...",
      otherSpotPlaceholder: "Indica dove sei (es. Giardino)",
      nameLabel: "Il tuo nome *",
      namePlaceholder: "Es. Marco",
      paymentLabel: "Metodo di pagamento *",
      paymentHint: "Paghi alla consegna — così portiamo il POS o il resto.",
      paymentCard: "Carta",
      paymentCash: "Contanti",
      notesLabel: "Note o allergie (opzionale)",
      notesPlaceholder: "Senza cipolla, cottura media...",
      totalLabel: "Totale stimato",
      sendWhatsapp: "Invia ordine su WhatsApp",
      clearCart: "Svuota",
      selectSpotHint: "Inserisci posizione, nome, camera e pagamento",
      addDrinkTitle: "Vuoi aggiungere una bevanda?",
      addDrinkSubtitle: "Cocktail, succhi freschi, birra o un calice di vino.",
      addDrinkCta: "Vedi bevande",
      itemsCount: (n) => (n === 1 ? "1 articolo" : `${n} articoli`),
      spots: {
        pier: "Molo / Pontile",
        pool: "Piscina",
        lagoon: "Lettini Laguna",
        room: "Camera",
        daypass: "Day Pass",
        other: "Altro posto",
      },
    },
  },
};
