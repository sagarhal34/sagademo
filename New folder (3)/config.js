/**
 * =====================================================================
 *  SAGAR FAMILY RESTAURANT — EASY EDIT CONFIGURATION FILE
 *  100% PURE VEGETARIAN MENU (Official Menu Edition)
 * =====================================================================
 *  Edit ONLY this file to update restaurant details, hours, phone,
 *  WhatsApp number, categories, dish prices, descriptions, or images!
 *
 *  Optional item flags:
 *   - image           : path in `images/` or `https://` URL (leave "" for clean text card)
 *   - chefRecommended : true  -> shows "Chef's Pick" badge
 *   - spicy           : true  -> shows spicy chilli badge
 *   - spicyLevel      : 2     -> extra spicy badge (optional)
 *   - timeTaking      : true  -> shows "Takes Time" badge
 *   - price           : number (e.g. 270) OR "MRP" for MRP beverages
 * =====================================================================
 */

const RESTAURANT_CONFIG = {
  // ── Basic Restaurant Details ───────────────────────────────────────
  name: "Sagar Family Restaurant",
  tagline: "A house of pure vegetarian food — serving families since 1982",
  cuisineBadge: "100% Pure Vegetarian • Since 1982",
  heroImage: "images/hero-banner.jpg",

  // ── Opening & Closing Hours ────────────────────────────────────────
  hoursText: "12:00 PM - 11:00 PM (Last order 10:45 PM)",
  daysOpen: "Open Daily",
  openHour24: 12,
  closeHour24: 23,

  // ── Contact & WhatsApp Ordering ────────────────────────────────────
  // `whatsappNumber` MUST be country code + 10-digit number with NO '+' and NO spaces.
  phoneDisplay: "+91 9064025223",
  phoneHref: "+919064025223",
  whatsappNumber: "919064025223",
  email: "sagarsiliguri@gmail.com",
  address: "Sevoke Road, Siliguri, Dist: Jalpaiguri (West Bengal)",
  footerNotes: [
    "Rates inclusive of all Govt taxes. Packaging charges extra as applicable.",
    "No-onion & no-garlic preparation available on most items — mention in notes.",
    "Please place your last order by 10:45 PM."
  ],

  // ── Currency & Charges ─────────────────────────────────────────────
  currencySymbol: "₹",
  gstPercent: 0,      // Rates in PDF are inclusive of all Govt taxes
  packagingCharge: 0, // Set a flat number (e.g. 20) if you want delivery packaging auto-added

  // ── Menu Categories (Shown as Filter Tabs) ─────────────────────────
  categories: [
    { id: "all", label: "All Dishes" },
    { id: "soups", label: "Soups" },
    { id: "street-munchies", label: "Street Munchies" },
    { id: "chaat", label: "Chaat" },
    { id: "chinese-starters", label: "Chinese Starters" },
    { id: "tandoori-starters", label: "Tandoori Starters" },
    { id: "chinese-main-course", label: "Chinese Main Course" },
    { id: "combos-thalis", label: "Combos & Thalis" },
    { id: "dal-vegetables", label: "Dal & Veg Curries" },
    { id: "paneer-specials", label: "Paneer Specials" },
    { id: "breads", label: "Roti & Naan" },
    { id: "rice-accompaniments", label: "Rice & Sides" },
    { id: "south-indian", label: "South Indian" },
    { id: "desserts", label: "Desserts & Ice Cream" },
    { id: "beverages", label: "Beverages & Mocktails" }
  ],

  // ── Optional Category Notes ────────────────────────────────────────
  categoryNotes: {
    "tandoori-starters": "Approximate preparation time: 25 mins",
    "combos-thalis": "Thalis include 1 choice of bread: Masala Kulcha (1), Butter Naan (1), Tandoori Roti (2), or Tawa Roti (3).",
    "desserts": "Ice cream flavours: Vanilla, Chocolate, Tutti Frutti, Mango, Strawberry, Two in One, Black Currant, Butter Scotch, Kesar Pista.",
    "beverages": "Standard serving: 280 ml. MRP items are billed at actual MRP."
  },

  // ── Full Official 100% Vegetarian Menu ─────────────────────────────
  menuItems: [
    // ── SOUPS (Page 4) ───────────────────────────────────────────────
    {
      id: "tomato-soup",
      name: "Tomato Soup",
      category: "soups",
      price: 180,
      isVeg: true,
      description: "A healthy and popular tomato drink prepared using tomato and spices.",
      image: "images/dishes/tomato-soup.jpg"
    },
    {
      id: "sweet-corn-soup",
      name: "Sweet Corn Soup",
      category: "soups",
      price: 180,
      isVeg: true,
      description: "Creamy and delicious sweet corn soup loaded with colorful vegetables.",
      image: "images/dishes/sweet-corn-soup.jpg"
    },
    {
      id: "hot-sour-soup",
      name: "Hot & Sour Soup",
      category: "soups",
      price: 180,
      isVeg: true,
      spicy: true,
      description: "Oriental style spicy and tangy soup simmered with assorted veggies.",
      image: "images/dishes/hot-sour-soup.jpg"
    },
    {
      id: "noodles-soup",
      name: "Noodles Soup",
      category: "soups",
      price: 180,
      isVeg: true,
      description: "A clear soup which is lightly spiced and mild. Made with mix veggies and noodles.",
      image: "images/dishes/thuppa.jpg"
    },
    {
      id: "lemon-coriander-soup",
      name: "Lemon Coriander Soup",
      category: "soups",
      price: 170,
      isVeg: true,
      description: "A clear vegetable soup flavoured with lemon and coriander leaves.",
      image: "images/dishes/lemon-coriander-soup.jpg"
    },
    {
      id: "cream-mushroom-soup",
      name: "Cream of Mushroom Soup",
      category: "soups",
      price: 180,
      isVeg: true,
      description: "Button mushrooms sautéed with onion and garlic, combined with flour and butter to make a thick roux.",
      image: "images/dishes/cream-mushroom-soup.jpg"
    },
    {
      id: "manchow-soup",
      name: "Manchow Soup",
      category: "soups",
      price: 180,
      isVeg: true,
      spicy: true,
      description: "Oriental style vegetable loaded soup topped with crunchy noodles.",
      image: "images/dishes/manchow-soup.jpg"
    },

    // ── INDIAN STREET MUNCHIES (Page 4) ──────────────────────────────
    {
      id: "pao-bhaji",
      name: "Pao Bhaji (2 Pcs Buns)",
      category: "street-munchies",
      price: 150,
      isVeg: true,
      chefRecommended: true,
      description: "Mumbai street style snack — a delicious blend of spices cooked with vegetables, served alongside pao.",
      image: "images/dishes/pao-bhaji.jpg"
    },
    {
      id: "french-fries",
      name: "French Fries",
      category: "street-munchies",
      price: 180,
      isVeg: true,
      description: "",
      image: "images/dishes/french-fries.jpg"
    },
    {
      id: "choley-bhature",
      name: "Choley Bhature (2 Pcs Bhature)",
      category: "street-munchies",
      price: 160,
      isVeg: true,
      description: "Spiced tangy chickpea curry served with soft and fluffy fried leavened bhature.",
      image: "images/dishes/choley-bhature.jpg"
    },
    {
      id: "choice-of-pakoras",
      name: "Choice of Pakoras",
      category: "street-munchies",
      price: 220,
      isVeg: true,
      timeTaking: true,
      description: "Stuffed Paneer / Onion / Vegetable / Cheese — mention your choice in notes.",
      image: "images/dishes/pakora.jpg"
    },
    {
      id: "veg-coleslaw-sandwich",
      name: "Veg Coleslaw Sandwich",
      category: "street-munchies",
      price: 120,
      isVeg: true,
      description: "Raw coleslaw sandwich stuffed with fresh crunchy cabbage, seasonings and eggless mayo.",
      image: "images/dishes/coleslaw-sandwich.jpg"
    },
    {
      id: "bombay-club-grilled-sandwich",
      name: "Bombay Club Grilled Sandwich",
      category: "street-munchies",
      price: 180,
      isVeg: true,
      description: "",
      image: "images/dishes/coleslaw-sandwich.jpg"
    },
    {
      id: "cheese-corn-sandwich",
      name: "Cheese Corn Sandwich",
      category: "street-munchies",
      price: 160,
      isVeg: true,
      description: "",
      image: "images/dishes/grilled-sandwich.jpg"
    },
    {
      id: "veg-grilled-sandwich",
      name: "Veg Grilled Sandwich",
      category: "street-munchies",
      price: 170,
      isVeg: true,
      description: "",
      image: "images/dishes/grilled-sandwich.jpg"
    },
    {
      id: "veg-cheese-burger",
      name: "Veg Cheese Burger",
      category: "street-munchies",
      price: 150,
      isVeg: true,
      description: "",
      image: "images/dishes/veg-burger.jpg"
    },
    {
      id: "onion-tomato-cap-pizza",
      name: "Onion Tomato Cap Pizza",
      category: "street-munchies",
      price: 240,
      isVeg: true,
      timeTaking: true,
      description: "",
      image: "images/dishes/pizza.jpg"
    },
    {
      id: "babycorn-otc-pizza",
      name: "Babycorn OTC Pizza",
      category: "street-munchies",
      price: 240,
      isVeg: true,
      timeTaking: true,
      description: "",
      image: "images/dishes/pizza.jpg"
    },
    {
      id: "tandoori-paneer-pizza",
      name: "Tandoori Paneer Pizza",
      category: "street-munchies",
      price: 250,
      isVeg: true,
      timeTaking: true,
      description: "",
      image: "images/dishes/pizza.jpg"
    },

    // ── CHAAT (Page 4) ───────────────────────────────────────────────
    {
      id: "papri-chaat",
      name: "Papri Chaat",
      category: "chaat",
      price: 140,
      isVeg: true,
      description: "",
      image: "images/dishes/papri-chaat.jpg"
    },
    {
      id: "dahi-aloo-chaat",
      name: "Dahi Aloo Chaat",
      category: "chaat",
      price: 120,
      isVeg: true,
      description: "",
      image: "images/dishes/dahi-aloo-chaat.jpg"
    },
    {
      id: "mix-chaat",
      name: "Mix Chaat",
      category: "chaat",
      price: 150,
      isVeg: true,
      description: "",
      image: "images/dishes/mix-chaat.jpg"
    },
    {
      id: "special-dahi-bhalla",
      name: "Special Dahi Bhalla",
      category: "chaat",
      price: 120,
      isVeg: true,
      description: "",
      image: "images/dishes/dahi-bhalla.png"
    },
    {
      id: "crispy-aloo-tikki",
      name: "Crispy Aloo Tikki",
      category: "chaat",
      price: 180,
      isVeg: true,
      chefRecommended: true,
      description: "",
      image: "images/dishes/aloo-tikki.jpg"
    },
    {
      id: "tikki-chola-chaat",
      name: "Tikki Chola Chaat",
      category: "chaat",
      price: 210,
      isVeg: true,
      description: "",
      image: "images/dishes/papri-chaat.jpg"
    },
    {
      id: "raj-kachori",
      name: "Raj Kachori",
      category: "chaat",
      price: 170,
      isVeg: true,
      description: "Crispy hollow puri filled with boiled potatoes, sprouts, chutneys, yogurt, and spices.",
      image: "images/dishes/raj-kachori.jpg"
    },

    // ── CHINESE STARTERS (Pages 5 & 6) ───────────────────────────────
    {
      id: "steamed-momo",
      name: "Steamed Momo (8 pcs)",
      category: "chinese-starters",
      price: 150,
      isVeg: true,
      chefRecommended: true,
      description: "",
      image: "images/dishes/momo.jpg"
    },
    {
      id: "fried-momo",
      name: "Fried Momo (8 pcs)",
      category: "chinese-starters",
      price: 170,
      isVeg: true,
      description: "",
      image: "images/dishes/momo.jpg"
    },
    {
      id: "chilly-garlic-momos",
      name: "Chilly Garlic Momos (6 pcs)",
      category: "chinese-starters",
      price: 230,
      isVeg: true,
      description: "",
      image: "images/dishes/momo.jpg"
    },
    {
      id: "sauteed-pepper-salt",
      name: "Sautéed Pepper Salt",
      category: "chinese-starters",
      price: 280,
      isVeg: true,
      chefRecommended: true,
      description: "American Corn / Babycorn / Mushroom — batter fried crisp and sautéed with onion, garlic, salt & pepper.",
      image: "images/dishes/veg-manchurian.jpg"
    },
    {
      id: "crispy-chilli-babycorn",
      name: "Crispy Chilli Babycorn",
      category: "chinese-starters",
      price: 270,
      isVeg: true,
      chefRecommended: true,
      spicy: true,
      description: "Batter-fried baby corn tossed with ginger, garlic, onions and bell peppers in tangy schezwan sauce.",
      image: "images/dishes/gobi-manchurian.jpg"
    },
    {
      id: "chilly-mushroom-dry",
      name: "Chilly Mushroom Dry",
      category: "chinese-starters",
      price: 280,
      isVeg: true,
      spicy: true,
      description: "Cornflour coated, deep-fried button mushrooms tossed in a wok with aromatic spices.",
      image: "images/dishes/veg-manchurian.jpg"
    },
    {
      id: "crispy-chilli-honey-potato",
      name: "Crispy Chilli Honey Potato",
      category: "chinese-starters",
      price: 260,
      isVeg: true,
      chefRecommended: true,
      description: "Fried chilli potato fingers tossed in a sweet and spicy sesame honey chilli sauce.",
      image: "images/dishes/honey-potato.jpg"
    },
    {
      id: "chinese-bhel",
      name: "Chinese Bhel",
      category: "chinese-starters",
      price: 250,
      isVeg: true,
      description: "",
      image: "images/dishes/chinese-bhel.jpg"
    },
    {
      id: "chilly-paneer-dry",
      name: "Chilly Paneer Dry (6 Pcs)",
      category: "chinese-starters",
      price: 250,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/paneer-tikka.jpg"
    },
    {
      id: "paneer-65",
      name: "Paneer 65 (8 Pcs)",
      category: "chinese-starters",
      price: 250,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/dishes/veg-manchurian.jpg"
    },
    {
      id: "gobi-manchurian",
      name: "Gobi Manchurian",
      category: "chinese-starters",
      price: 230,
      isVeg: true,
      description: "",
      image: "images/dishes/gobi-manchurian.jpg"
    },
    {
      id: "crispy-vegetable",
      name: "Crispy Vegetable",
      category: "chinese-starters",
      price: 260,
      isVeg: true,
      timeTaking: true,
      description: "Assorted vegetables battered and fried crispy, tossed in spicy Schezwan and chilli glaze.",
      image: "images/veg-spring-rolls.jpg"
    },
    {
      id: "schezwan-chilly-paneer",
      name: "Schezwan Chilly Paneer (6 Pcs)",
      category: "chinese-starters",
      price: 280,
      isVeg: true,
      spicy: true,
      description: "Fried cottage cheese cubes tossed in a sweet, sour, and spicy schezwan sauce.",
      image: "images/dishes/veg-manchurian.jpg"
    },
    {
      id: "schezwan-chilly-cheese",
      name: "Schezwan Chilly Cheese (6 Pcs)",
      category: "chinese-starters",
      price: 280,
      isVeg: true,
      spicy: true,
      description: "Batter fried cheese cubes tossed in a sweet, sour, and spicy schezwan sauce.",
      image: "images/dishes/gobi-manchurian.jpg"
    },
    {
      id: "veg-manchurian-dry",
      name: "Veg Manchurian Dry (8 Pcs)",
      category: "chinese-starters",
      price: 230,
      isVeg: true,
      description: "Deep fried vegetable balls tossed in a wok with hot Manchurian sauce.",
      image: "images/dishes/veg-manchurian.jpg"
    },
    {
      id: "american-chopsuey",
      name: "American Chopsuey",
      category: "chinese-starters",
      price: 320,
      isVeg: true,
      chefRecommended: true,
      description: "",
      image: "images/dishes/chopsuey.jpg"
    },
    {
      id: "chinese-chopsuey",
      name: "Chinese Chopsuey",
      category: "chinese-starters",
      price: 320,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/dishes/chopsuey.jpg"
    },
    {
      id: "red-sauce-pasta",
      name: "Red Sauce Pasta - Penne",
      category: "chinese-starters",
      price: 270,
      isVeg: true,
      description: "Hot and tangy penne pasta tossed in a spiced tomato-based sauce.",
      image: "images/dishes/white-pasta.jpg"
    },
    {
      id: "white-sauce-pasta",
      name: "White Sauce Pasta - Penne",
      category: "chinese-starters",
      price: 270,
      isVeg: true,
      description: "Silky smooth penne pasta in creamy white sauce seasoned with Italian herbs.",
      image: "images/dishes/white-pasta.jpg"
    },
    {
      id: "mix-sauce-pasta",
      name: "Mix Sauce Pasta - Penne",
      category: "chinese-starters",
      price: 270,
      isVeg: true,
      description: "",
      image: "images/dishes/white-pasta.jpg"
    },

    // ── TANDOORI STARTERS (Pages 5 & 6) ──────────────────────────────
    {
      id: "paneer-tikka",
      name: "Paneer Tikka (6 Pcs)",
      category: "tandoori-starters",
      price: 270,
      isVeg: true,
      description: "Char-grilled cottage cheese cubes marinated in hung curd and tandoori spices.",
      image: "images/paneer-tikka.jpg"
    },
    {
      id: "paneer-achari-kebab",
      name: "Paneer Achari Kebab (6 Pcs)",
      category: "tandoori-starters",
      price: 270,
      isVeg: true,
      spicy: true,
      timeTaking: true,
      description: "",
      image: "images/paneer-tikka.jpg"
    },
    {
      id: "afghani-paneer-tikka",
      name: "Afghani Paneer Tikka (6 Pcs)",
      category: "tandoori-starters",
      price: 270,
      isVeg: true,
      description: "",
      image: "images/paneer-tikka.jpg"
    },
    {
      id: "tandoori-momos",
      name: "Tandoori Momos (6 Pcs)",
      category: "tandoori-starters",
      price: 280,
      isVeg: true,
      chefRecommended: true,
      description: "",
      image: "images/dishes/momo.jpg"
    },
    {
      id: "tandoori-malai-chaap",
      name: "Tandoori Malai Chaap (8 Pcs)",
      category: "tandoori-starters",
      price: 300,
      isVeg: true,
      description: "Creamy malai-marinated soya chaap roasted skillfully in the tandoor.",
      image: "images/paneer-tikka.jpg"
    },
    {
      id: "achari-soya-chaap",
      name: "Achari Soya Chaap (8 Pcs)",
      category: "tandoori-starters",
      price: 290,
      isVeg: true,
      chefRecommended: true,
      spicy: true,
      timeTaking: true,
      description: "Scrumptious soya sticks marinated in chatpata achari masala and roasted in the tandoor.",
      image: "images/paneer-tikka.jpg"
    },
    {
      id: "tandoori-soya-chaap-tikka",
      name: "Tandoori Soya Chaap Tikka (8 Pcs)",
      category: "tandoori-starters",
      price: 290,
      isVeg: true,
      timeTaking: true,
      description: "Soya chaap marinated in spicy masala and grilled over open flame for a smoky flavour.",
      image: "images/paneer-tikka.jpg"
    },

    // ── CHINESE MAIN COURSE (Page 7) ─────────────────────────────────
    {
      id: "veg-hakka-noodles",
      name: "Veg Hakka Noodles",
      category: "chinese-main-course",
      price: 250,
      isVeg: true,
      description: "Popular Indo-Chinese dish with stir-fried noodles, crisp veggies and sauces.",
      image: "images/dishes/chopsuey.jpg"
    },
    {
      id: "chilly-garlic-noodles",
      name: "Chilly Garlic Noodles",
      category: "chinese-main-course",
      price: 260,
      isVeg: true,
      spicy: true,
      description: "Garlic noodles cooked with dry red chilies and red chili sauce for a vibrant, lightly spicy taste.",
      image: "images/dishes/chopsuey.jpg"
    },
    {
      id: "schezwan-noodles",
      name: "Schezwan Noodles",
      category: "chinese-main-course",
      price: 270,
      isVeg: true,
      spicy: true,
      description: "Noodles tossed with veggies in a sweet, spicy, hot & tangy schezwan sauce.",
      image: "images/dishes/chopsuey.jpg"
    },
    {
      id: "burnt-garlic-noodles",
      name: "Burnt Garlic Noodles",
      category: "chinese-main-course",
      price: 280,
      isVeg: true,
      description: "Smoky flavor of caramelized garlic tossed with cooked noodles and a blend of sauces.",
      image: "images/dishes/chopsuey.jpg"
    },
    {
      id: "veg-thuppa",
      name: "Veg Thuppa",
      category: "chinese-main-course",
      price: 250,
      isVeg: true,
      description: "",
      image: "images/dishes/thuppa.jpg"
    },
    {
      id: "triple-schezwan-fried-rice",
      name: "Triple Schezwan Fried Rice",
      category: "chinese-main-course",
      price: 270,
      isVeg: true,
      chefRecommended: true,
      description: "Rice, noodles and gravy stir fried in an iron wok with spicy schezwan sauce.",
      image: "images/dishes/veg-biryani.jpg"
    },
    {
      id: "veg-fried-rice",
      name: "Veg Fried Rice",
      category: "chinese-main-course",
      price: 250,
      isVeg: true,
      description: "Loaded with fresh mixed vegetables and fragrant spices, wok-tossed on high heat.",
      image: "images/dishes/pulao.jpg"
    },
    {
      id: "burnt-ginger-fried-rice",
      name: "Burnt Ginger Fried Rice",
      category: "chinese-main-course",
      price: 260,
      isVeg: true,
      description: "",
      image: "images/dishes/pulao.jpg"
    },
    {
      id: "schezwan-fried-rice",
      name: "Schezwan Fried Rice",
      category: "chinese-main-course",
      price: 270,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/dishes/veg-biryani.jpg"
    },
    {
      id: "veg-manchurian-gravy",
      name: "Veg Manchurian Gravy",
      category: "chinese-main-course",
      price: 240,
      isVeg: true,
      description: "Fried mixed vegetable balls dunked in a sweet, savory, spicy and sour umami sauce.",
      image: "images/dishes/veg-manchurian.jpg"
    },
    {
      id: "chilli-paneer-gravy",
      name: "Chilli Paneer Gravy",
      category: "chinese-main-course",
      price: 300,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/dishes/gobi-manchurian.jpg"
    },
    {
      id: "babycorn-sweet-sour",
      name: "Babycorn Sweet & Sour",
      category: "chinese-main-course",
      price: 300,
      isVeg: true,
      description: "",
      image: "images/dishes/gobi-manchurian.jpg"
    },
    {
      id: "garlic-vegetable",
      name: "Garlic Vegetable",
      category: "chinese-main-course",
      price: 280,
      isVeg: true,
      description: "",
      image: "images/dishes/kadhai-veg.jpg"
    },
    {
      id: "kung-pao-paneer",
      name: "Kung Pao Paneer",
      category: "chinese-main-course",
      price: 290,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/dishes/veg-manchurian.jpg"
    },

    // ── COMBO MEALS & THALIS (Page 8) ────────────────────────────────
    {
      id: "amritsari-kulcha-chole-combo",
      name: "Amritsari Kulcha with Chole",
      category: "combos-thalis",
      price: 230,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/dishes/choley-bhature.jpg"
    },
    {
      id: "malai-kofta-masala-naan-combo",
      name: "Malai Kofta with Masala Naan",
      category: "combos-thalis",
      price: 240,
      isVeg: true,
      description: "",
      image: "images/paneer-butter-masala.jpg"
    },
    {
      id: "dal-makhani-masala-naan-combo",
      name: "Dal Makhani with Masala Naan",
      category: "combos-thalis",
      price: 240,
      isVeg: true,
      description: "",
      image: "images/dal-makhani.jpg"
    },
    {
      id: "veg-biryani-aloo-dum-combo",
      name: "Veg. Biryani with Aloo Dum",
      category: "combos-thalis",
      price: 270,
      isVeg: true,
      chefRecommended: true,
      description: "",
      image: "images/dishes/veg-biryani.jpg"
    },
    {
      id: "veg-biryani-paneer-tikka-masala-combo",
      name: "Veg. Biryani & Paneer Tikka Masala",
      category: "combos-thalis",
      price: 300,
      isVeg: true,
      chefRecommended: true,
      description: "",
      image: "images/dishes/veg-biryani.jpg"
    },
    {
      id: "hakka-noodles-manchurian-combo",
      name: "Hakka Noodles & Manchurian",
      category: "combos-thalis",
      price: 250,
      isVeg: true,
      description: "",
      image: "images/dishes/veg-manchurian.jpg"
    },
    {
      id: "hakka-noodles-chilly-paneer-combo",
      name: "Hakka Noodles & Chilly Paneer",
      category: "combos-thalis",
      price: 280,
      isVeg: true,
      description: "",
      image: "images/dishes/chopsuey.jpg"
    },
    {
      id: "veg-fried-rice-manchurian-combo",
      name: "Veg. Fried Rice & Manchurian",
      category: "combos-thalis",
      price: 250,
      isVeg: true,
      description: "",
      image: "images/dishes/pulao.jpg"
    },
    {
      id: "veg-fried-rice-chilly-paneer-combo",
      name: "Veg. Fried Rice & Chilly Paneer",
      category: "combos-thalis",
      price: 280,
      isVeg: true,
      description: "",
      image: "images/dishes/gobi-manchurian.jpg"
    },
    {
      id: "steamed-rice-yellow-dal-fry-combo",
      name: "Steamed Rice & Yellow Dal Fry",
      category: "combos-thalis",
      price: 220,
      isVeg: true,
      description: "",
      image: "images/dishes/steamed-rice.jpg"
    },
    {
      id: "sagar-special-thali",
      name: "Sagar's Special Thali",
      category: "combos-thalis",
      price: 390,
      isVeg: true,
      chefRecommended: true,
      description: "Dal Makhani, Mix Vegetable, Kadhai Paneer, 1 choice of bread, Veg. Biryani, Salad, Roasted Papad, Bundi Raita, Gulab Jamun (1 pc) & Mint Chutney.",
      image: "images/dishes/thali.jpg"
    },
    {
      id: "sri-thali",
      name: "Sri Thali",
      category: "combos-thalis",
      price: 340,
      isVeg: true,
      description: "Dal Makhani, Kashmiri Aloo Dum, Paneer Butter Masala, 1 choice of bread, Jeera Rice, Salad, Roasted Papad, Bundi Raita & Mint Chutney.",
      image: "images/dishes/thali.jpg"
    },
    {
      id: "mini-thali",
      name: "Mini Thali",
      category: "combos-thalis",
      price: 290,
      isVeg: true,
      description: "Dal Makhani, Kashmiri Aloo Dum, 1 choice of bread, Jeera Rice, Salad, Roasted Papad, Bundi Raita & Mint Chutney.",
      image: "images/dishes/thali.jpg"
    },

    // ── DAL & VEGETABLE CURRIES (Pages 9 & 10) ───────────────────────
    {
      id: "yellow-dal-tadka",
      name: "Yellow Dal Tadka",
      category: "dal-vegetables",
      price: 230,
      isVeg: true,
      description: "Cooked lentils tempered with ghee fried spices & herbs.",
      image: "images/dal-makhani.jpg"
    },
    {
      id: "dal-makhani",
      name: "Dal Makhani",
      category: "dal-vegetables",
      price: 270,
      isVeg: true,
      chefRecommended: true,
      description: "Buttery smooth classic North Indian lentil curry slow-cooked with black lentils, kidney beans, and fragrant spices.",
      image: "images/dal-makhani.jpg"
    },
    {
      id: "chana-masala",
      name: "Chana Masala",
      category: "dal-vegetables",
      price: 230,
      isVeg: true,
      spicy: true,
      description: "Classic spiced chickpea curry simmered in a tangy onion-tomato masala.",
      image: "images/dishes/chana-masala.jpg"
    },
    {
      id: "aloo-do-pyaaza",
      name: "Aloo Do Pyaaza",
      category: "dal-vegetables",
      price: 240,
      isVeg: true,
      description: "",
      image: "images/dishes/dum-aloo.jpg"
    },
    {
      id: "aloo-gobi",
      name: "Aloo Gobi",
      category: "dal-vegetables",
      price: 230,
      isVeg: true,
      description: "",
      image: "images/dishes/aloo-gobi.jpg"
    },
    {
      id: "aloo-gobi-adraki",
      name: "Aloo Gobi Adraki",
      category: "dal-vegetables",
      price: 230,
      isVeg: true,
      description: "",
      image: "images/dishes/aloo-gobi.jpg"
    },
    {
      id: "aloo-gobi-matar",
      name: "Aloo Gobi Matar",
      category: "dal-vegetables",
      price: 230,
      isVeg: true,
      description: "",
      image: "images/dishes/aloo-gobi.jpg"
    },
    {
      id: "aloo-jeera",
      name: "Aloo Jeera",
      category: "dal-vegetables",
      price: 210,
      isVeg: true,
      description: "",
      image: "images/dishes/aloo-jeera.jpg"
    },
    {
      id: "aloo-matar",
      name: "Aloo Matar",
      category: "dal-vegetables",
      price: 210,
      isVeg: true,
      description: "",
      image: "images/dishes/aloo-matar.jpg"
    },
    {
      id: "babycorn-mushroom-masala",
      name: "Babycorn Mushroom Masala",
      category: "dal-vegetables",
      price: 280,
      isVeg: true,
      description: "",
      image: "images/dishes/kadhai-veg.jpg"
    },
    {
      id: "corn-tomato-capsicum",
      name: "Corn Tomato Capsicum",
      category: "dal-vegetables",
      price: 280,
      isVeg: true,
      description: "",
      image: "images/dishes/kadhai-veg.jpg"
    },
    {
      id: "gobi-matar",
      name: "Gobi Matar",
      category: "dal-vegetables",
      price: 230,
      isVeg: true,
      description: "",
      image: "images/dishes/aloo-gobi.jpg"
    },
    {
      id: "green-peas-masala",
      name: "Green Peas Masala",
      category: "dal-vegetables",
      price: 250,
      isVeg: true,
      description: "",
      image: "images/dishes/aloo-matar.jpg"
    },
    {
      id: "kadhai-subz",
      name: "Kadhai Subz",
      category: "dal-vegetables",
      price: 260,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/dishes/kadhai-veg.jpg"
    },
    {
      id: "dum-aloo-kashmiri",
      name: "Dum Aloo Kashmiri",
      category: "dal-vegetables",
      price: 240,
      isVeg: true,
      description: "",
      image: "images/dishes/dum-aloo.jpg"
    },
    {
      id: "methi-matar-malai",
      name: "Methi Matar Malai",
      category: "dal-vegetables",
      price: 260,
      isVeg: true,
      description: "",
      image: "images/dishes/matar-paneer.jpg"
    },
    {
      id: "mushroom-do-pyaaza",
      name: "Mushroom Do Pyaaza",
      category: "dal-vegetables",
      price: 280,
      isVeg: true,
      description: "",
      image: "images/dishes/kadhai-veg.jpg"
    },
    {
      id: "mushroom-masala",
      name: "Mushroom Masala",
      category: "dal-vegetables",
      price: 280,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/dishes/kadhai-veg.jpg"
    },
    {
      id: "mushroom-matar-masala",
      name: "Mushroom Matar Masala",
      category: "dal-vegetables",
      price: 270,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/dishes/kadhai-veg.jpg"
    },
    {
      id: "navratan-korma",
      name: "Navratan Korma",
      category: "dal-vegetables",
      price: 270,
      isVeg: true,
      description: "",
      image: "images/paneer-butter-masala.jpg"
    },
    {
      id: "palak-corn-cream",
      name: "Palak Corn Cream",
      category: "dal-vegetables",
      price: 250,
      isVeg: true,
      description: "",
      image: "images/dishes/palak-paneer.jpg"
    },
    {
      id: "palak-paneer",
      name: "Palak Paneer",
      category: "dal-vegetables",
      price: 270,
      isVeg: true,
      description: "",
      image: "images/dishes/palak-paneer.jpg"
    },
    {
      id: "plain-palak",
      name: "Plain Palak",
      category: "dal-vegetables",
      price: 230,
      isVeg: true,
      description: "",
      image: "images/dishes/saag.jpg"
    },
    {
      id: "mix-vegetable",
      name: "Mix Vegetable",
      category: "dal-vegetables",
      price: 250,
      isVeg: true,
      description: "",
      image: "images/dishes/kadhai-veg.jpg"
    },
    {
      id: "veg-jaipuri",
      name: "Veg Jaipuri",
      category: "dal-vegetables",
      price: 270,
      isVeg: true,
      chefRecommended: true,
      description: "",
      image: "images/dishes/kadhai-veg.jpg"
    },
    {
      id: "veg-jhalfreezi",
      name: "Veg Jhalfreezi",
      category: "dal-vegetables",
      price: 270,
      isVeg: true,
      chefRecommended: true,
      description: "",
      image: "images/dishes/kadhai-veg.jpg"
    },
    {
      id: "soya-chaap-tikka-masala",
      name: "Soya Chaap Tikka Masala",
      category: "dal-vegetables",
      price: 340,
      isVeg: true,
      chefRecommended: true,
      description: "Tandoor-roasted soya chaap in a creamy yet spicy onion-tomato gravy.",
      image: "images/paneer-butter-masala.jpg"
    },

    // ── PANEER SPECIALS (Page 10) ────────────────────────────────────
    {
      id: "cheese-kebab-masala",
      name: "Cheese Kebab Masala (Red Gravy)",
      category: "paneer-specials",
      price: 340,
      isVeg: true,
      spicy: true,
      timeTaking: true,
      description: "",
      image: "images/dishes/shahi-paneer.jpg"
    },
    {
      id: "malai-kofta",
      name: "Malai Kofta (White / Yellow Gravy)",
      category: "paneer-specials",
      price: 270,
      isVeg: true,
      description: "",
      image: "images/paneer-butter-masala.jpg"
    },
    {
      id: "nargisi-kofta",
      name: "Nargisi Kofta (Red Gravy)",
      category: "paneer-specials",
      price: 270,
      isVeg: true,
      spicy: true,
      description: "",
      image: "images/dishes/dum-aloo.jpg"
    },
    {
      id: "matar-paneer",
      name: "Matar Paneer",
      category: "paneer-specials",
      price: 250,
      isVeg: true,
      description: "",
      image: "images/dishes/matar-paneer.jpg"
    },
    {
      id: "shahi-paneer",
      name: "Shahi Paneer (White Gravy)",
      category: "paneer-specials",
      price: 280,
      isVeg: true,
      description: "Rich, creamy royal curry made with a base of nuts, yogurt and spices.",
      image: "images/dishes/shahi-paneer.jpg"
    },
    {
      id: "paneer-butter-masala",
      name: "Paneer Butter Masala",
      category: "paneer-specials",
      price: 270,
      isVeg: true,
      description: "Soft paneer cubes simmered in a rich, velvety tomato-cashew butter sauce.",
      image: "images/paneer-butter-masala.jpg"
    },
    {
      id: "kadhai-paneer",
      name: "Kadhai Paneer",
      category: "paneer-specials",
      price: 280,
      isVeg: true,
      spicy: true,
      description: "Paneer, bell peppers and onions cooked in a rustic ginger, garlic, tomato & nut gravy with Kadhai Masala.",
      image: "images/dishes/shahi-paneer.jpg"
    },
    {
      id: "paneer-pasinda",
      name: "Paneer Pasinda",
      category: "paneer-specials",
      price: 320,
      isVeg: true,
      spicy: true,
      timeTaking: true,
      description: "Soft paneer sandwiches filled with aromatic nut & spice mixture, fried crisp and served in luxurious gravy.",
      image: "images/paneer-butter-masala.jpg"
    },
    {
      id: "paneer-tikka-butter-masala",
      name: "Paneer Tikka Butter Masala",
      category: "paneer-specials",
      price: 330,
      isVeg: true,
      chefRecommended: true,
      spicy: true,
      timeTaking: true,
      description: "Marinated tandoor-roasted paneer chunks paired with a creamy yet spicy onion-tomato gravy.",
      image: "images/paneer-butter-masala.jpg"
    },
    {
      id: "paneer-methi-malai",
      name: "Paneer Methi Malai",
      category: "paneer-specials",
      price: 270,
      isVeg: true,
      description: "",
      image: "images/dishes/matar-paneer.jpg"
    },
    {
      id: "paneer-do-pyaaza",
      name: "Paneer Do Pyaaza",
      category: "paneer-specials",
      price: 270,
      isVeg: true,
      description: "",
      image: "images/dishes/shahi-paneer.jpg"
    },

    // ── RISTA ROTI KA — BREADS (Page 11) ─────────────────────────────
    { id: "butter-misi-roti", name: "Butter Misi Roti", category: "breads", price: 50, isVeg: true, description: "", image: "images/dishes/roti.jpg" },
    { id: "misi-masala-roti", name: "Misi Masala Roti", category: "breads", price: 60, isVeg: true, description: "", image: "images/dishes/roti.jpg" },
    { id: "tandoori-laccha-paratha", name: "Tandoori Laccha Paratha", category: "breads", price: 70, isVeg: true, description: "", image: "images/dishes/laccha-paratha.jpg" },
    { id: "tandoori-roti-dry", name: "Tandoori Roti Dry", category: "breads", price: 20, isVeg: true, description: "", image: "images/dishes/roti.jpg" },
    { id: "tandoori-roti-butter", name: "Tandoori Roti Butter", category: "breads", price: 30, isVeg: true, description: "", image: "images/dishes/roti.jpg" },
    { id: "tawa-roti-dry", name: "Tawa Roti Dry", category: "breads", price: 20, isVeg: true, description: "", image: "images/dishes/roti.jpg" },
    { id: "tawa-roti-butter", name: "Tawa Roti Butter", category: "breads", price: 30, isVeg: true, description: "", image: "images/dishes/roti.jpg" },
    { id: "amritsari-kulcha", name: "Amritsari Kulcha", category: "breads", price: 90, isVeg: true, chefRecommended: true, description: "", image: "images/dishes/kulcha.jpg" },
    { id: "cheese-kulcha", name: "Cheese Kulcha", category: "breads", price: 120, isVeg: true, description: "", image: "images/dishes/kulcha.jpg" },
    { id: "masala-kulcha", name: "Masala Kulcha", category: "breads", price: 80, isVeg: true, description: "", image: "images/dishes/kulcha.jpg" },
    { id: "onion-masala-kulcha", name: "Onion Masala Kulcha", category: "breads", price: 90, isVeg: true, chefRecommended: true, description: "", image: "images/dishes/kulcha.jpg" },
    { id: "plain-naan", name: "Plain Naan", category: "breads", price: 60, isVeg: true, description: "", image: "images/dishes/naan.jpg" },
    { id: "butter-naan", name: "Butter Naan", category: "breads", price: 70, isVeg: true, description: "", image: "images/dishes/naan.jpg" },
    { id: "cheese-naan", name: "Cheese Naan", category: "breads", price: 110, isVeg: true, description: "", image: "images/dishes/naan.jpg" },
    { id: "cheese-garlic-naan", name: "Cheese Garlic Naan", category: "breads", price: 120, isVeg: true, description: "", image: "images/dishes/garlic-naan.jpg" },
    { id: "chilly-cheese-naan", name: "Chilly Cheese Naan", category: "breads", price: 120, isVeg: true, spicy: true, spicyLevel: 2, description: "", image: "images/dishes/garlic-naan.jpg" },
    { id: "garlic-naan", name: "Garlic Naan", category: "breads", price: 80, isVeg: true, description: "", image: "images/dishes/garlic-naan.jpg" },
    { id: "masala-naan", name: "Masala Naan", category: "breads", price: 90, isVeg: true, description: "", image: "images/dishes/naan.jpg" },
    { id: "aloo-paratha", name: "Aloo Paratha", category: "breads", price: 60, isVeg: true, description: "", image: "images/dishes/aloo-paratha.jpg" },
    { id: "cheese-paratha", name: "Cheese Paratha", category: "breads", price: 100, isVeg: true, description: "", image: "images/dishes/paratha.jpg" },
    { id: "gobi-paratha", name: "Gobi Paratha", category: "breads", price: 70, isVeg: true, description: "", image: "images/dishes/paratha.jpg" },
    { id: "muli-paratha", name: "Muli Paratha", category: "breads", price: 70, isVeg: true, description: "", image: "images/dishes/paratha.jpg" },
    { id: "onion-paratha", name: "Onion Paratha", category: "breads", price: 70, isVeg: true, description: "", image: "images/dishes/paratha.jpg" },
    { id: "paneer-paratha", name: "Paneer Paratha", category: "breads", price: 90, isVeg: true, description: "", image: "images/dishes/aloo-paratha.jpg" },
    { id: "plain-paratha", name: "Plain Paratha", category: "breads", price: 50, isVeg: true, description: "", image: "images/dishes/paratha.jpg" },

    // ── BASMATI KHAZANA & ACCOMPANIMENTS (Pages 9 & 11) ──────────────
    { id: "steamed-rice", name: "Steamed Rice", category: "rice-accompaniments", price: 150, isVeg: true, description: "", image: "images/dishes/steamed-rice.jpg" },
    { id: "jeera-rice", name: "Jeera Rice", category: "rice-accompaniments", price: 170, isVeg: true, description: "", image: "images/dishes/jeera-rice.jpg" },
    { id: "green-peas-pulao", name: "Green Peas Pulao", category: "rice-accompaniments", price: 220, isVeg: true, description: "", image: "images/dishes/pulao.jpg" },
    { id: "veg-pulao", name: "Veg Pulao", category: "rice-accompaniments", price: 240, isVeg: true, description: "", image: "images/dishes/pulao.jpg" },
    { id: "paneer-pulao", name: "Paneer Pulao", category: "rice-accompaniments", price: 280, isVeg: true, description: "", image: "images/dishes/pulao.jpg" },
    {
      id: "vegetable-biryani",
      name: "Vegetable Biryani",
      category: "rice-accompaniments",
      price: 280,
      isVeg: true,
      chefRecommended: true,
      description: "Loaded with aromatic spices, veggies and herbs — served with Bundi Raita.",
      image: "images/dishes/veg-biryani.jpg"
    },
    { id: "green-salad", name: "Green Salad", category: "rice-accompaniments", price: 80, isVeg: true, description: "", image: "images/dishes/green-salad.jpg" },
    { id: "onion-salad", name: "Onion Salad", category: "rice-accompaniments", price: 60, isVeg: true, description: "", image: "images/dishes/green-salad.jpg" },
    { id: "plain-curd", name: "Plain Curd", category: "rice-accompaniments", price: 60, isVeg: true, description: "", image: "images/dishes/curd.jpg" },
    { id: "bundi-raita", name: "Bundi Raita", category: "rice-accompaniments", price: 100, isVeg: true, description: "", image: "images/dishes/raita.jpg" },
    { id: "onion-mix-raita", name: "Onion / Mix Raita", category: "rice-accompaniments", price: 110, isVeg: true, description: "", image: "images/dishes/raita.jpg" },
    { id: "roasted-papad", name: "Roasted Papad", category: "rice-accompaniments", price: 20, isVeg: true, description: "", image: "images/dishes/papad.jpg" },
    { id: "fried-papad", name: "Fried Papad", category: "rice-accompaniments", price: 30, isVeg: true, description: "", image: "images/dishes/papad.jpg" },
    { id: "masala-papad", name: "Masala Papad", category: "rice-accompaniments", price: 60, isVeg: true, description: "", image: "images/dishes/papad.jpg" },

    // ── SOUTH INDIAN DELICACIES (Page 12) ────────────────────────────
    { id: "idli-sambar", name: "Idli Sambar", category: "south-indian", price: 150, isVeg: true, description: "", image: "images/dishes/idli-sambar.jpg" },
    { id: "vada-sambar", name: "Vada Sambar", category: "south-indian", price: 150, isVeg: true, description: "", image: "images/dishes/vada-sambar.jpg" },
    { id: "plain-dosa", name: "Plain Dosa", category: "south-indian", price: 160, isVeg: true, description: "", image: "images/dishes/dosa.jpg" },
    { id: "masala-dosa", name: "Masala Dosa", category: "south-indian", price: 180, isVeg: true, description: "", image: "images/dishes/masala-dosa.jpg" },
    { id: "butter-plain-dosa", name: "Butter Plain Dosa", category: "south-indian", price: 190, isVeg: true, description: "", image: "images/dishes/dosa.jpg" },
    { id: "butter-masala-dosa", name: "Butter Masala Dosa", category: "south-indian", price: 210, isVeg: true, description: "", image: "images/dishes/masala-dosa.jpg" },
    { id: "plain-cheese-dosa", name: "Plain Cheese Dosa", category: "south-indian", price: 190, isVeg: true, description: "", image: "images/dishes/dosa.jpg" },
    { id: "masala-cheese-dosa", name: "Masala Cheese Dosa", category: "south-indian", price: 210, isVeg: true, description: "", image: "images/dishes/masala-dosa.jpg" },
    { id: "onion-plain-dosa", name: "Onion Plain Dosa", category: "south-indian", price: 190, isVeg: true, description: "", image: "images/dishes/dosa.jpg" },
    { id: "onion-masala-dosa", name: "Onion Masala Dosa", category: "south-indian", price: 210, isVeg: true, description: "", image: "images/dishes/masala-dosa.jpg" },
    { id: "paneer-masala-dosa", name: "Paneer Masala Dosa", category: "south-indian", price: 210, isVeg: true, description: "", image: "images/dishes/masala-dosa.jpg" },
    { id: "sagar-special-dosa", name: "Sagar Special Dosa", category: "south-indian", price: 250, isVeg: true, description: "", image: "images/dishes/masala-dosa.jpg" },
    { id: "paper-butter-plain-dosa", name: "Paper Butter Plain Dosa", category: "south-indian", price: 220, isVeg: true, description: "", image: "images/dishes/dosa.jpg" },
    { id: "paper-butter-masala-dosa", name: "Paper Butter Masala Dosa", category: "south-indian", price: 240, isVeg: true, chefRecommended: true, description: "", image: "images/dishes/masala-dosa.jpg" },
    { id: "rawa-plain-dosa", name: "Rawa Plain Dosa", category: "south-indian", price: 210, isVeg: true, description: "", image: "images/dishes/rawa-dosa.jpg" },
    { id: "rawa-masala-dosa", name: "Rawa Masala Dosa", category: "south-indian", price: 230, isVeg: true, description: "", image: "images/dishes/rawa-dosa.jpg" },
    { id: "onion-rawa-plain-dosa", name: "Onion Rawa Plain Dosa", category: "south-indian", price: 240, isVeg: true, description: "", image: "images/dishes/rawa-dosa.jpg" },
    { id: "onion-rawa-masala-dosa", name: "Onion Rawa Masala Dosa", category: "south-indian", price: 260, isVeg: true, description: "", image: "images/dishes/rawa-dosa.jpg" },
    { id: "rawa-cheese-masala-dosa", name: "Rawa Cheese Masala Dosa", category: "south-indian", price: 260, isVeg: true, description: "", image: "images/dishes/rawa-dosa.jpg" },
    { id: "plain-cheese-rawa-dosa", name: "Plain Cheese Rawa Dosa", category: "south-indian", price: 240, isVeg: true, description: "", image: "images/dishes/rawa-dosa.jpg" },
    { id: "sagar-special-rawa-dosa", name: "Sagar's Special Rawa Dosa", category: "south-indian", price: 280, isVeg: true, chefRecommended: true, description: "", image: "images/dishes/rawa-dosa.jpg" },
    { id: "mysore-masala-dosa", name: "Mysore Masala Dosa", category: "south-indian", price: 260, isVeg: true, spicy: true, description: "", image: "images/dishes/masala-dosa.jpg" },
    { id: "mix-uttapam", name: "Mix Uttapam", category: "south-indian", price: 240, isVeg: true, timeTaking: true, description: "", image: "images/dishes/uttapam.jpg" },
    { id: "onion-uttapam", name: "Onion Uttapam", category: "south-indian", price: 240, isVeg: true, timeTaking: true, description: "", image: "images/dishes/uttapam.jpg" },
    { id: "cheese-uttapam", name: "Cheese Uttapam", category: "south-indian", price: 270, isVeg: true, timeTaking: true, description: "", image: "images/dishes/uttapam.jpg" },

    // ── DESSERTS & ICE CREAM (Page 13) ───────────────────────────────
    {
      id: "gulab-jamun",
      name: "Gulab Jamun (2 pcs)",
      category: "desserts",
      price: 70,
      isVeg: true,
      description: "Warm golden milk-solid dumplings soaked in rose-cardamom sugar syrup.",
      image: "images/gulab-jamun.jpg"
    },
    {
      id: "gulab-jamun-icecream",
      name: "Gulab Jamun with Ice Cream (1 pc)",
      category: "desserts",
      price: 100,
      isVeg: true,
      description: "",
      image: "images/gulab-jamun.jpg"
    },
    {
      id: "chocolate-brownie-sundae",
      name: "Chocolate Brownie Sundae",
      category: "desserts",
      price: 270,
      isVeg: true,
      description: "",
      image: "images/dishes/brownie-sundae.jpg"
    },
    {
      id: "hot-brownie-fudge",
      name: "Hot Brownie with Chocolate Fudge",
      category: "desserts",
      price: 220,
      isVeg: true,
      description: "",
      image: "images/dishes/brownie-sundae.jpg"
    },
    {
      id: "fudgy-chocolate-sundae",
      name: "Fudgy Chocolate Sundae",
      category: "desserts",
      price: 250,
      isVeg: true,
      description: "",
      image: "images/dishes/sundae.jpg"
    },
    {
      id: "tutti-frutti-sundae",
      name: "Tutti Frutti Sundae",
      category: "desserts",
      price: 250,
      isVeg: true,
      description: "",
      image: "images/dishes/sundae.jpg"
    },
    {
      id: "single-scoop-icecream",
      name: "Single Scoop Ice Cream",
      category: "desserts",
      price: 60,
      isVeg: true,
      description: "Mention flavour in notes: Vanilla, Chocolate, Tutti Frutti, Mango, Strawberry, Two in One, Black Currant, Butter Scotch, Kesar Pista.",
      image: "images/dishes/ice-cream.jpg"
    },
    {
      id: "double-scoop-icecream",
      name: "Double Scoop Ice Cream",
      category: "desserts",
      price: 110,
      isVeg: true,
      description: "Mention flavours in notes: Vanilla, Chocolate, Tutti Frutti, Mango, Strawberry, Two in One, Black Currant, Butter Scotch, Kesar Pista.",
      image: "images/kesar-pista-kulfi.jpg"
    },

    // ── BEVERAGES, MILKSHAKES & MOCKTAILS (Page 14) ──────────────────
    // Hot & Cold
    {
      id: "tea-milk-black",
      name: "Tea : Milk / Black",
      category: "beverages",
      price: 40,
      isVeg: true,
      description: "Specify Milk or Black tea in cooking instructions.",
      image: "images/masala-chai.jpg"
    },
    {
      id: "coffee-cappuccino-latte",
      name: "Coffee : Cappuccino / Latte",
      category: "beverages",
      price: 60,
      isVeg: true,
      description: "",
      image: "images/dishes/coffee.jpg"
    },
    {
      id: "cold-coffee-icecream",
      name: "Cold Coffee with Ice Cream",
      category: "beverages",
      price: 160,
      isVeg: true,
      chefRecommended: true,
      description: "",
      image: "images/dishes/cold-coffee.jpg"
    },
    {
      id: "fresh-lime-soda-water",
      name: "Fresh Lime Soda / Water",
      category: "beverages",
      price: 70,
      isVeg: true,
      description: "Choose sweet, salted, or mixed in instructions.",
      image: "images/fresh-lime-soda.jpg"
    },
    { id: "masala-shikanji", name: "Masala Shikanji", category: "beverages", price: 80, isVeg: true, description: "", image: "images/dishes/shikanji.jpg" },
    { id: "soft-drink-canned", name: "Soft Drink Canned", category: "beverages", price: "MRP", isVeg: true, description: "Billed at actual MRP.", image: "images/dishes/soft-drink.jpg" },
    { id: "masala-soft-drink", name: "Masala Soft Drink", category: "beverages", price: 80, isVeg: true, chefRecommended: true, description: "", image: "images/dishes/soft-drink.jpg" },
    { id: "masala-chaach", name: "Masala Chaach", category: "beverages", price: 70, isVeg: true, description: "", image: "images/dishes/chaach.jpg" },
    {
      id: "special-lassi",
      name: "Special Lassi",
      category: "beverages",
      price: 100,
      isVeg: true,
      chefRecommended: true,
      description: "Hand-churned yogurt, lightly sweetened and topped with dry fruits.",
      image: "images/mango-lassi.jpg"
    },
    { id: "packaged-drinking-water", name: "Packaged Drinking Water", category: "beverages", price: "MRP", isVeg: true, description: "Billed at actual MRP.", image: "images/dishes/water.jpg" },

    // Milkshakes
    { id: "vanilla-milkshake", name: "Vanilla Milkshake", category: "beverages", price: 170, isVeg: true, description: "", image: "images/dishes/vanilla-shake.jpg" },
    { id: "chocolate-milkshake", name: "Chocolate Milkshake", category: "beverages", price: 170, isVeg: true, description: "", image: "images/dishes/chocolate-shake.jpg" },
    { id: "oreo-milkshake", name: "Oreo Milkshake", category: "beverages", price: 170, isVeg: true, chefRecommended: true, description: "", image: "images/dishes/chocolate-shake.jpg" },
    { id: "mango-milkshake", name: "Mango Milkshake", category: "beverages", price: 170, isVeg: true, description: "", image: "images/mango-lassi.jpg" },
    { id: "strawberry-milkshake", name: "Strawberry Milkshake", category: "beverages", price: 170, isVeg: true, description: "", image: "images/dishes/strawberry-shake.jpg" },
    { id: "blueberry-milkshake", name: "Blueberry Milkshake", category: "beverages", price: 170, isVeg: true, description: "", image: "images/dishes/blueberry-shake.jpg" },
    { id: "badam-milkshake", name: "Badam Milkshake", category: "beverages", price: 170, isVeg: true, chefRecommended: true, description: "", image: "images/dishes/badam-shake.jpg" },

    // Mocktails
    {
      id: "classic-mojito",
      name: "Classic Mojito",
      category: "beverages",
      price: 140,
      isVeg: true,
      description: "A refreshing blend of mint, lime, and soda with a crisp, cooling finish.",
      image: "images/dishes/mojito.jpg"
    },
    { id: "orange-mojito", name: "Orange Mojito", category: "beverages", price: 160, isVeg: true, chefRecommended: true, description: "", image: "images/dishes/mojito.jpg" },
    { id: "green-apple-mojito", name: "Green Apple Mojito", category: "beverages", price: 160, isVeg: true, description: "", image: "images/dishes/mojito.jpg" },
    { id: "lemon-ice-tea", name: "Lemon Ice Tea", category: "beverages", price: 150, isVeg: true, description: "", image: "images/dishes/iced-tea.jpg" },
    { id: "peach-ice-tea", name: "Peach Ice Tea", category: "beverages", price: 170, isVeg: true, description: "", image: "images/dishes/iced-tea.jpg" },
    { id: "blueberry-cooler", name: "Blueberry Cooler", category: "beverages", price: 180, isVeg: true, description: "", image: "images/dishes/blueberry-shake.jpg" },
    { id: "virgin-pinacolada", name: "Virgin Pinacolada", category: "beverages", price: 180, isVeg: true, description: "", image: "images/dishes/pina-colada.jpg" },
    { id: "aam-panna-cooler", name: "Aam Panna Cooler", category: "beverages", price: 150, isVeg: true, description: "", image: "images/dishes/aam-panna.jpg" },
    { id: "hibiscus-rose-fresca", name: "Hibiscus Rose Fresca", category: "beverages", price: 180, isVeg: true, chefRecommended: true, description: "", image: "images/dishes/fruit-punch.jpg" },
    { id: "khus-mint-cooler", name: "Khus Mint Cooler", category: "beverages", price: 150, isVeg: true, chefRecommended: true, description: "", image: "images/dishes/mojito.jpg" },
    { id: "tropical-fruit-punch", name: "Tropical Fruit Punch", category: "beverages", price: 190, isVeg: true, description: "", image: "images/dishes/fruit-punch.jpg" }
  ]
};
