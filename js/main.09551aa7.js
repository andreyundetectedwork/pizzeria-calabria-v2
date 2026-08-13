/**
 * Pizzeria Calabria — Interactive Engine & i18n
 */

const translations = {
  sr: {
    nav_about: "O nama",
    nav_menu: "Meni",
    nav_reviews: "Utisci",
    nav_contact: "Kontakt",
    hero_reviews_count: "(600+ recenzija)",
    hero_title: "Autentična pica iz peći na drva u srcu Podgorice",
    hero_subtitle: "Hrskavo tanko tijesto, svježi sastojci i topli kameni ambijent sa dušom starog kraja.",
    hero_btn_menu: "Pogledajte Meni",
    hero_btn_call: "Pozovite Sto",
    hero_today_hours: "Danas otvoreno: 08:00 – 00:00",
    about_tag: "Toplina i Tradicija",
    about_title: "Pravi doživljaj iz peći na drva",
    about_desc: "Miris gorenja drveta, kamene zidine i nameštaj od tamnog drveta stvaraju jedinstven rustični ambijent. Kod nas se svaka pica peče pred vašim očima, spajajući italijansku tradiciju i vrhunske lokalne specijalitete.",
    feat_1_title: "Peć na drva",
    feat_1_desc: "Živa vatra daje savršenu hrskavost i autentičan miris.",
    feat_2_title: "Domaći sastojci",
    feat_2_desc: "Njeguški pršut, domaći sir i najsvježije povrće.",
    feat_3_title: "Pet Friendly",
    feat_3_desc: "Vaši ljubimci su uvijek dobrodošli u našem objektu.",
    menu_tag: "Naša Ponuda",
    menu_title: "Jelovnik i Karta Pića",
    menu_search_ph: "Pretraži jelo ili piće...",
    cat_all: "Sve",
    cat_pizzas: "🍕 Pice",
    cat_gourmet_salads: "🥗 Gurmanske salate",
    cat_appetizers: "🧀 Predjela",
    cat_breakfast: "🍳 Doručak",
    cat_sandwiches: "🥪 Sendviči",
    cat_salads: "🥗 Salate",
    cat_al_forno: "🍲 Jela iz peći (Al Forno)",
    cat_pancakes_forno: "🥞 Pečene palačinke",
    cat_grilled: "🥩 Roštilj",
    cat_potatoes: "🥔 Krompir Al Forno",
    cat_desserts: "🍰 Deserti",
    cat_hot_drinks: "☕ Topli napici",
    cat_beer: "🍺 Pivo",
    cat_wine: "🍷 Vina",
    cat_wine_mg: "🍷 Vinarija Monte Grande",
    cat_non_alcoholic: "🥤 Bezalkoholna pića",
    cat_alcoholic: "🥃 Alkoholna pića",
    reviews_tag: "Iskustva Gostiju",
    reviews_title: "Šta kažu naši posjetioci",
    reviews_based_on: "na osnovu 600+ recenzija na Google-u",
    cta_title: "Planirate dolazak ili želite rezervaciju?",
    cta_desc: "Pozovite nas direktno i obezbijedite vaš sto u autentičnom ambijentu Pizzeria Calabria.",
    contact_tag: "Pronađite Nas",
    contact_title: "Lokacija i Radno Vrijeme",
    contact_address_label: "Adresa",
    contact_phone_label: "Telefon",
    contact_hours_label: "Radno vrijeme",
    day_mon_fri: "Ponedjeljak – Petak:",
    day_sat_sun: "Subota – Nedjelja:",
    contact_directions: "Otvori na Google Mapi ↗",
    sticky_call_now: "Pozovite +382 69 183 000",
    footer_social_title: "Pratite nas",
    footer_rights: "Sva prava zadržana.",
    size_big: "Velika (750g)",
    size_medium: "Srednja (450g)"
  },
  en: {
    nav_about: "About Us",
    nav_menu: "Menu",
    nav_reviews: "Reviews",
    nav_contact: "Contact",
    hero_reviews_count: "(600+ reviews)",
    hero_title: "Authentic Wood-Fired Pizza in the Heart of Podgorica",
    hero_subtitle: "Thin crispy crust, fresh ingredients, and a warm stone tavern atmosphere with a village soul.",
    hero_btn_menu: "View Menu",
    hero_btn_call: "Book a Table",
    hero_today_hours: "Open Today: 08:00 AM – 12:00 AM",
    about_tag: "Warmth & Tradition",
    about_title: "A Genuine Wood-Fired Experience",
    about_desc: "The aroma of burning wood, stone walls, and dark wooden furniture create a uniquely cozy rustic atmosphere. Every pizza is baked right before your eyes, blending Italian tradition with premier local flavors.",
    feat_1_title: "Wood-Fired Oven",
    feat_1_desc: "Live fire brings ideal crispiness and authentic aroma.",
    feat_2_title: "Local Ingredients",
    feat_2_desc: "Njegushi prosciutto, regional cheese, and fresh produce.",
    feat_3_title: "Pet Friendly",
    feat_3_desc: "Your furry friends are always welcome with us.",
    menu_tag: "Our Offerings",
    menu_title: "Food & Drinks Menu",
    menu_search_ph: "Search food or drinks...",
    cat_all: "All",
    cat_pizzas: "🍕 Pizzas",
    cat_gourmet_salads: "🥗 Gourmet Salads",
    cat_appetizers: "🧀 Appetizers",
    cat_breakfast: "🍳 Breakfast",
    cat_sandwiches: "🥪 Sandwiches",
    cat_salads: "🥗 Salads",
    cat_al_forno: "🍲 Baked (Al Forno)",
    cat_pancakes_forno: "🥞 Baked Pancakes",
    cat_grilled: "🥩 Grilled Food",
    cat_potatoes: "🥔 Potato Al Forno",
    cat_desserts: "🍰 Desserts",
    cat_hot_drinks: "☕ Hot Drinks",
    cat_beer: "🍺 Beer",
    cat_wine: "🍷 Wines",
    cat_wine_mg: "🍷 Winery Monte Grande",
    cat_non_alcoholic: "🥤 Soft Drinks",
    cat_alcoholic: "🥃 Spirits & Liquors",
    reviews_tag: "Guest Experience",
    reviews_title: "What Our Guests Say",
    reviews_based_on: "based on 600+ reviews on Google",
    cta_title: "Planning a Visit or Need a Table?",
    cta_desc: "Call us directly to reserve your spot in the cozy atmosphere of Pizzeria Calabria.",
    contact_tag: "Find Us",
    contact_title: "Location & Opening Hours",
    contact_address_label: "Address",
    contact_phone_label: "Phone",
    contact_hours_label: "Opening Hours",
    day_mon_fri: "Monday – Friday:",
    day_sat_sun: "Saturday – Sunday:",
    contact_directions: "Open in Google Maps ↗",
    sticky_call_now: "Call +382 69 183 000",
    footer_social_title: "Follow Us",
    footer_rights: "All rights reserved.",
    size_big: "Large (750g)",
    size_medium: "Medium (450g)"
  },
  ru: {
    nav_about: "О нас",
    nav_menu: "Меню",
    nav_reviews: "Отзывы",
    nav_contact: "Контакты",
    hero_reviews_count: "(600+ отзывов)",
    hero_title: "Аутентичная пицца из дровяной печи в центре Подгорицы",
    hero_subtitle: "Хрустящее тонкое тесто, свежие ингредиенты и уютный каменный интерьер с исторической душой.",
    hero_btn_menu: "Смотреть Меню",
    hero_btn_call: "Забронировать",
    hero_today_hours: "Сегодня открыто: 08:00 – 00:00",
    about_tag: "Тепло и Традиции",
    about_title: "Настоящая печь на дровах",
    about_desc: "Аромат живого огня, каменная кладка и мебель из темного дерева создают неповторимую атмосферу уюта. Каждая пицца выпекается на ваших глазах по классическим рецептам с добавлением лучших местных продуктов.",
    feat_1_title: "Печь на дровах",
    feat_1_desc: "Живой огонь дает идеальную хрустящую корочку и неповторимый аромат.",
    feat_2_title: "Местные продукты",
    feat_2_desc: "Негушский пршут, отборный сыр и свежие овощи.",
    feat_3_title: "Pet Friendly",
    feat_3_desc: "Мы всегда рады вашим домашним питомцам.",
    menu_tag: "Наше Меню",
    menu_title: "Блюда и Напитки",
    menu_search_ph: "Поиск блюда или напитка...",
    cat_all: "Все",
    cat_pizzas: "🍕 Пицца",
    cat_gourmet_salads: "🥗 Салаты от шефа",
    cat_appetizers: "🧀 Закуски",
    cat_breakfast: "🍳 Завтраки",
    cat_sandwiches: "🥪 Сэндвичи",
    cat_salads: "🥗 Салаты",
    cat_al_forno: "🍲 Запеченные блюда (Al Forno)",
    cat_pancakes_forno: "🥞 Запеченные блины",
    cat_grilled: "🥩 Блюда на гриле",
    cat_potatoes: "🥔 Картофель Al Forno",
    cat_desserts: "🍰 Десерты",
    cat_hot_drinks: "☕ Горячие напитки",
    cat_beer: "🍺 Пиво",
    cat_wine: "🍷 Вина",
    cat_wine_mg: "🍷 Винодельня Monte Grande",
    cat_non_alcoholic: "🥤 Безалкогольные напитки",
    cat_alcoholic: "🥃 Алкогольные напитки",
    reviews_tag: "Отзывы Гостей",
    reviews_title: "Что говорят наши посетители",
    reviews_based_on: "на основе 600+ отзывов в Google",
    cta_title: "Планируете визит или хотите забронировать стол?",
    cta_desc: "Позвоните нам напрямую и зарезервируйте столик в атмосферной Pizzeria Calabria.",
    contact_tag: "Где Мы Находимся",
    contact_title: "Локация и Часы Работы",
    contact_address_label: "Адрес",
    contact_phone_label: "Телефон",
    contact_hours_label: "Часы работы",
    day_mon_fri: "Понедельник – Пятница:",
    day_sat_sun: "Суббота – Воскресенье:",
    contact_directions: "Открыть в Google Картах ↗",
    sticky_call_now: "Позвонить +382 69 183 000",
    footer_social_title: "Мы в соцсетях",
    footer_rights: "Все права защищены.",
    size_big: "Большая (750г)",
    size_medium: "Средняя (450g)"
  }
};

// FULL REVIEWS DATA TRANSLATED
const reviewsData = [
  {
    author: "Jose Talma",
    rating: 5,
    text: {
      sr: "Ako tražite sjajnu picu, ovo je pravo mjesto. Pica se peče u peći na drva, sa tankim tijestom i svježim sastojcima. Ipunjava i sveto pravilo da se u hrani prvo uživa očima. Mjesto ima pravu seosku dušu, dajući mu poseban šarm i čineći ga nevjerovatno ugodnim kutkom.",
      en: "If you’re looking for great pizza, this is the place to go. The pizza is cooked in a wood-fired oven, with a thin crust and fresh ingredients. It also fulfills the sacred rule that food should first be enjoyed with your eyes. The place has a real village soul, giving it a special charm and making it an incredibly cozy spot.",
      ru: "Если вы ищете отличную пиццу — вам сюда. Пицца готовится в дровяной печи, на тонком тесте и из свежайших ингредиентов. Здесь соблюдается святое правило: едой сначала нужно насладиться глазами. У заведения настоящая деревенская душа, придающая ему особое очарование."
    }
  },
  {
    author: "Tamás Kiss-Polgárdi",
    rating: 5,
    text: {
      sr: "Apsolutno najbolje mjesto za picu u Podgorici, pa i u čitavoj Crnoj Gori! Ukusna hrana pripremljena u autentičnoj peći, sjajna atmosfera i veoma ljubazno osoblje. Obavezna posjeta ako ste u Podgorici!",
      en: "The absolute best pizza place in Podgorica, and in Montenegro as well! Delicious food made in an authentic furnace, great atmosphere and a helpful and kind staff. A must if you visit Podgorica!",
      ru: "Абсолютно лучшая пиццерия в Подгорице и во всей Черногории! Вкуснейшая еда из аутентичной печи, потрясающая атмосфера и очень отзывчивый персонал. Обязательно к посещению!"
    }
  },
  {
    author: "Bill Balyoz",
    rating: 5,
    text: {
      sr: "Nevjerovatna pica! Ovo je možda najbolja pica na Balkanu, ozbiljno. Pica je bila fantastična. Nisam bio u Italiji, ali sumnjam da može biti mnogo bolja od ove. Sve preporuke!",
      en: "Incredible pizza! This might be the best pizza in the Balkans, seriously. Yikes, this pizza was great. I've not been to Italy, but I doubt it is any better than this. Recommended!",
      ru: "Невероятная пицца! Серьезно, возможно лучшая пицца на Балканах. В Италии я не был, но сомневаюсь, что где-то может быть вкуснее. Очень рекомендую!"
    }
  },
  {
    author: "Smaranda Mitran",
    rating: 5,
    text: {
      sr: "Odlična hrana i predivna atmosfera — topla, dobrodošla i pun poštovanja. Iskreno najbolja pica koju sam ikada pojela (lokalna hrana je takođe odlična), a cijene su više nego poštene. Obavezno posjetite!",
      en: "Excellent food and a lovely atmosphere — warm, welcoming, and respectful. It was honestly the best pizza I’ve ever had (local food great as well) and the price was more than fair. I highly recommend this place!",
      ru: "Превосходная еда и чудесная атмосфера — теплая, радушная и уважительная. Честно говоря, это была лучшая пицца, которую я когда-либо пробовала, а цены более чем разумные."
    }
  },
  {
    author: "Georgi Angelov",
    rating: 5,
    text: {
      sr: "Veoma ljubazan konobar. Veoma ukusna hrana. Odličan odnos cijene i kvaliteta. Pet friendly! Oduševili su nas detalji u enterijeru, kao što sú stare električne instalacije. Doći ćemo opet.",
      en: "Very kind waiter. Very tasty food. Excellent value-money ratio. Pet friendly! Got very excited on some interior details, for example the working, old style electric wiring. We'll come again.",
      ru: "Очень любезный официант и вкуснейшая еда. Отличное соотношение цены и качества. Pet friendly! Очень понравились детали интерьера, например, работающая ретро-проводка. Придем снова!"
    }
  }
];

// COMPLETE MENU DATA TRANSLATED INTO SR, EN, RU
const menuCategories = [
  {
    id: "pizzas",
    titleKey: "cat_pizzas",
    isPizza: true,
    items: [
      { name: "Margherita", desc: { sr: "paradajz, sir, origano", en: "tomato, cheese, oregano", ru: "томаты, сыр, орегано" }, priceBig: "6.80", priceMed: "4.90" },
      { name: "Napoletana", desc: { sr: "paradajz, sir, origano, šunka", en: "tomato, cheese, oregano, ham", ru: "томаты, сыр, орегано, ветчина" }, priceBig: "7.40", priceMed: "5.40" },
      { name: "Capricciosa", desc: { sr: "paradajz, sir, origano, šunka, šampinjoni", en: "tomato, cheese, oregano, ham, mushrooms", ru: "томаты, сыр, орегано, ветчина, шампиньоны" }, priceBig: "7.60", priceMed: "5.50" },
      { name: "Quattro formaggi", desc: { sr: "paradajz, 4 vrste sira", en: "tomato, 4 kinds of cheese", ru: "томаты, 4 вида сыра" }, priceBig: "7.80", priceMed: "5.60" },
      { name: "Quattro stagioni", desc: { sr: "paradajz, sir, origano, šunka, tunjevina, šampinjoni, pavlaka", en: "tomato, cheese, oregano, ham, tuna, mushrooms, sour cream", ru: "томаты, сыр, орегано, ветчина, тунец, шампиньоны, сметана" }, priceBig: "7.70", priceMed: "5.50" },
      { name: "Calzone", desc: { sr: "paradajz, sir, šunka, šampinjoni", en: "tomato, cheese, ham, mushrooms", ru: "томаты, сыр, ветчина, шампиньоны" }, priceBig: "7.40", priceMed: "5.40" },
      { name: "Pescatore", desc: { sr: "paradajz, sir, origano, tunjevina, šampinjoni", en: "tomato, cheese, oregano, tuna, mushrooms", ru: "томаты, сыр, орегано, тунец, шампиньоны" }, priceBig: "7.50", priceMed: "5.40" },
      { name: "Vegetariana", desc: { sr: "paradajz, sir, origano, povrće, šampinjoni", en: "tomato, cheese, oregano, vegetables, mushrooms", ru: "томаты, сыр, орегано, овощи, шампиньоны" }, priceBig: "7.40", priceMed: "5.20" },
      { name: "Special Calzone - Piroska", desc: { sr: "paradajz, sir, origano, šunka, šampinjoni, pavlaka", en: "tomato, cheese, oregano, ham, mushrooms, sour cream", ru: "томаты, сыр, орегано, ветчина, шампиньоны, сметана" }, priceBig: "7.80", priceMed: "5.60" },
      { name: "Nutella", desc: { sr: "nutela, orasi, šlag", en: "nutella, walnuts, whipped cream", ru: "нутелла, грецкие орехи, взбитые сливки" }, priceBig: "7.40", priceMed: "5.40" },
      { name: "Calabrese", desc: { sr: "paradajz, 2 vrste sira, origano, crnogorski pršut, šampinjoni, masline", en: "tomato, 2 types of cheese, oregano, montenegrin prosciutto, mushrooms, olives", ru: "томаты, 2 вида сыра, орегано, черногорский пршут, шампиньоны, оливки" }, priceBig: "7.90", priceMed: "5.60" },
      { name: "Diavola", desc: { sr: "paradajz, sir, peperoni, čili sos, šampinjoni", en: "tomato, cheese, pepperoni, chili sauce, mushrooms", ru: "томаты, сыр, пепперони, соус чили, шампиньоны" }, priceBig: "7.60", priceMed: "5.60" },
      { name: "Frutti di mare", desc: { sr: "paradajz, sir, origano, morski plodovi, šampinjoni, masline", en: "tomato, cheese, oregano, seafood, mushrooms, olives", ru: "томаты, сыр, орегано, морепродукты, шампиньоны, оливки" }, priceBig: "8.00", priceMed: "5.60" },
      { name: "Mozzarella", desc: { sr: "paradajz, mocarela, rukola", en: "tomato, mozzarella, rocket salad", ru: "томаты, моцарелла, руккола" }, priceBig: "7.70", priceMed: "5.50" },
      { name: "Sandrina", desc: { sr: "paradajz, 2 vrste sira, slanina, šampinjoni", en: "tomato, 2 types of cheese, bacon, mushrooms", ru: "томаты, 2 вида сыра, бекон, шампиньоны" }, priceBig: "7.50", priceMed: "5.50" },
      { name: "Funggi", desc: { sr: "paradajz, sir, šampinjoni, origano", en: "tomato, cheese, mushrooms, oregano", ru: "томаты, сыр, шампиньоны, орегано" }, priceBig: "7.10", priceMed: "5.10" }
    ]
  },
  {
    id: "gourmet_salads",
    titleKey: "cat_gourmet_salads",
    items: [
      { name: { sr: "Urnebes salata", en: "Urnebes salad", ru: "Салат Урнебес" }, weight: "200 g", price: "3.30" },
      { name: { sr: "Salata sa tunjevinom i kukuruzom", en: "Tuna-corn salad", ru: "Салат с тунцом и кукурузой" }, weight: "200 g", price: "3.80" },
      { name: { sr: "Goveđa salata", en: "Beef salad", ru: "Салат с говядиной" }, weight: "200 g", price: "4.00" },
      { name: { sr: "Njeguška salata", en: "Njegushi salad", ru: "Негушский салат" }, weight: "200 g", price: "3.90" },
      { name: { sr: "Miks salata", en: "Salad mix", ru: "Салатный микс" }, weight: "250 g", price: "5.00" }
    ]
  },
  {
    id: "appetizers",
    titleKey: "cat_appetizers",
    items: [
      { name: { sr: "Njeguški pršut", en: "Njegushi prosciutto", ru: "Негушский пршут" }, weight: "150 g", price: "4.10" },
      { name: { sr: "Goveđi pršut", en: "Beef prosciutto", ru: "Говяжий пршут" }, weight: "150 g", price: "4.60" },
      { name: { sr: "Njeguški sir", en: "Njegushi cheese", ru: "Негушский сыр" }, weight: "150 g", price: "4.10" },
      { name: { sr: "Selekcija sira", en: "Cheese selection", ru: "Сырное ассорти" }, weight: "250 g", price: "7.30" },
      { name: { sr: "Masline", en: "Olives", ru: "Оливки" }, weight: "100 g", price: "2.10" },
      { name: { sr: "Crnogorski predjelo", en: "Montenegrin hors d'oeuvre", ru: "Черногорская закуска" }, desc: { sr: "Masline, sir, njeguški pršut", en: "Olives, cheese, njegushi prosciutto", ru: "Оливки, сыр, негушский пршут" }, weight: "250 g", price: "8.10" }
    ]
  },
  {
    id: "breakfast",
    titleKey: "cat_breakfast",
    items: [
      { name: { sr: "Omlet", en: "Omelette", ru: "Омлет" }, desc: { sr: "3 jaja, sir + šunka / pršut / povrće", en: "3 eggs, cheese + ham / prosciutto / vegetables", ru: "3 яйца, сыр + ветчина / пршут / овощи" }, price: "3.50" },
      { name: { sr: "Jaja na oko", en: "Fried eggs", ru: "Яичница-глазунья" }, desc: { sr: "prilog: šunka / pršut / slanina / kobasica", en: "side dish: ham / prosciutto / bacon / sausage", ru: "гарнир: ветчина / пршут / бекон / колбаса" }, price: "3.50" }
    ]
  },
  {
    id: "sandwiches",
    titleKey: "cat_sandwiches",
    items: [
      { name: { sr: "Sendvič sa šunkom i sirom", en: "Ham & cheese sandwich", ru: "Сэндвич с ветчиной и сыром" }, desc: { sr: "Šunka, sir, prilog", en: "Ham, cheese, side dish", ru: "Ветчина, сыр, гарнир" }, weight: "250 g", price: "3.30" },
      { name: { sr: "Peperoni sendvič", en: "Pepperoni sandwich", ru: "Сэндвич Пепперони" }, desc: { sr: "Peperoni, sir, prilog", en: "Pepperoni, cheese, side dish", ru: "Пепперони, сыр, гарнир" }, weight: "250 g", price: "3.50" },
      { name: { sr: "Goveđi pršut sendvič", en: "Beef prosciutto sandwich", ru: "Сэндвич с говяжьим пршутом" }, desc: { sr: "Goveđi pršut, sir, prilog", en: "Beef prosciutto, cheese, side dish", ru: "Говяжий пршут, сыр, гарнир" }, weight: "250 g", price: "3.70" },
      { name: { sr: "Njeguški pršut sendvič", en: "Njegushi prosciutto sandwich", ru: "Сэндвич с негушским пршутом" }, desc: { sr: "Njeguški pršut, sir, prilog", en: "Njegushi prosciutto, cheese, side dish", ru: "Негушский пршут, сыр, гарнир" }, weight: "250 g", price: "3.60" },
      { name: { sr: "Tunjevina sendvič", en: "Tuna sandwich", ru: "Сэндвич с тунцом" }, desc: { sr: "Tunjevina, prilog", en: "Tuna, side dish", ru: "Тунец, гарнир" }, weight: "250 g", price: "3.50" },
      { name: { sr: "Pohovana piletina sendvič", en: "Fried chicken sandwich", ru: "Сэндвич с жареной курицей" }, desc: { sr: "Pohovana piletina, sir", en: "Fried chicken, cheese", ru: "Жареная курица, сыр" }, weight: "250 g", price: "3.60" },
      { name: { sr: "Calabria sendvič", en: "Calabria sandwich", ru: "Сэндвич Калабрия" }, weight: "350 g", price: "4.00" }
    ]
  },
  {
    id: "salads",
    titleKey: "cat_salads",
    items: [
      { name: { sr: "Grčka salata", en: "Greek salad", ru: "Греческий салат" }, weight: "150 g", price: "4.70" },
      { name: { sr: "Tuna Garden salata", en: "Tuna Garden salad", ru: "Салат Тунец Гарден" }, weight: "150 g", price: "4.90" },
      { name: { sr: "Sezonska salata", en: "Seasonal salad", ru: "Сезонный салат" }, weight: "150 g", price: "2.30" },
      { name: { sr: "Cezar salata", en: "Caesar salad", ru: "Цезарь" }, weight: "150 g", price: "5.80" },
      { name: { sr: "Vitaminska salata", en: "Vitamin salad", ru: "Витаминный салат" }, weight: "150 g", price: "4.10" },
      { name: { sr: "Biftek salata", en: "Beefsteak salad", ru: "Салат с бифштексом" }, weight: "250 g", price: "7.90" },
      { name: { sr: "Rukola salata", en: "Rocket salad", ru: "Салат из рукколы" }, weight: "100 g", price: "4.10" },
      { name: { sr: "Šopska salata", en: "Sopska salad", ru: "Шопский салат" }, weight: "200 g", price: "2.90" },
      { name: { sr: "Proteinska salata", en: "Protein salad", ru: "Протеиновый салат" }, weight: "250 g", price: "6.00" }
    ]
  },
  {
    id: "al_forno",
    titleKey: "cat_al_forno",
    items: [
      { name: "Pasta 'pasticciata'", desc: { sr: "pene, mljeveno junetinsko meso, sir", en: "penne, minced beef meat, cheese", ru: "пенне, рубленый говяжий фарш, сыр" }, weight: "400 g", price: "5.70" },
      { name: "Pasta 'vegetariana'", desc: { sr: "pene, povrće, sir", en: "penne, vegetables, cheese", ru: "пенне, овощи, сыр" }, weight: "400 g", price: "5.60" },
      { name: "Chicken pasta", desc: { sr: "pene, piletina, šampinjoni, sir", en: "penne, chicken, mushrooms, cheese", ru: "пенне, курица, шампиньоны, сыр" }, weight: "400 g", price: "6.00" },
      { name: "Pasta carbonara", desc: { sr: "pene, sos, slanina, sir", en: "penne, sauce, bacon, cheese", ru: "пенне, соус, бекон, сыр" }, weight: "400 g", price: "5.70" },
      { name: "Pasta 4 types of cheese", desc: { sr: "pene, 4 vrste sira", en: "penne, 4 types of cheese", ru: "пенне, 4 вида сыра" }, weight: "400 g", price: "6.00" },
      { name: "Pasta 'arrabbiata'", desc: { sr: "pene, ljuti paradajz sos", en: "penne, spicy tomato sauce", ru: "пенне, острый томатный соус" }, weight: "400 g", price: "5.50" },
      { name: { sr: "Piletina Al Forno", en: "Chicken Al Forno", ru: "Курица Al Forno" }, desc: { sr: "pileći file, povrće, sir", en: "chicken fillet, vegetables, cheese", ru: "куриное филе, овощи, сыр" }, price: "8.10" },
      { name: { sr: "Biftek Al Forno", en: "Beefsteak Al Forno", ru: "Бифштекс Al Forno" }, desc: { sr: "biftek, povrće, sir", en: "beefsteak, vegetables, cheese", ru: "бифштекс, овощи, сыр" }, price: "18.20" },
      { name: { sr: "Svinjska rebra Al Forno", en: "Pork ribs Al Forno", ru: "Свиные ребрышки Al Forno" }, desc: { sr: "svinjska rebra, krompir, kajmak", en: "pork ribs, potato, kajmak", ru: "свиные ребрышки, картофель, каймак" }, price: "9.00" },
      { name: { sr: "Kobasice Al Forno", en: "Sausages Al Forno", ru: "Колбаски Al Forno" }, desc: { sr: "dimljena kobasica, krompir", en: "smoked sausage, potato", ru: "копченая колбаса, картофель" }, price: "8.10" }
    ]
  },
  {
    id: "pancakes_forno",
    titleKey: "cat_pancakes_forno",
    items: [
      { name: { sr: "Pečene palačinke sa šunkom", en: "Baked pancakes with ham", ru: "Запеченные блины с ветчиной" }, desc: { sr: "Sir, prešana šunka, sos", en: "Cheese, pressed ham, sauce", ru: "Сыр, ветчина, соус" }, price: "4.00" },
      { name: { sr: "Pečene palačinke sa peperonijem", en: "Baked pancakes with pepperoni", ru: "Запеченные блины с пепперони" }, desc: { sr: "Sir, peperoni, sos", en: "Cheese, pepperoni, sauce", ru: "Сыр, пепперони, соус" }, price: "4.00" },
      { name: { sr: "Pečene palačinke sa pršutom", en: "Baked pancakes with prosciutto", ru: "Запеченные блины с пршутом" }, desc: { sr: "Sir, Njeguški pršut, sos", en: "Cheese, Njegusi prosciutto, sauce", ru: "Сыр, негушский пршут, соус" }, price: "4.10" },
      { name: { sr: "Pečene palačinke sa piletinom", en: "Baked pancakes with chicken", ru: "Запеченные блины с курицей" }, desc: { sr: "Piletina, šampinjoni, parmezan, sos", en: "Chicken, mushrooms, parmesan, sauce", ru: "Курица, шампиньоны, пармезан, соус" }, price: "4.10" }
    ]
  },
  {
    id: "grilled",
    titleKey: "cat_grilled",
    items: [
      { name: { sr: "Pileći file", en: "Chicken fillet", ru: "Куриное филе" }, weight: "250 g", price: "6.20" },
      { name: { sr: "Pileći medaljoni sa pečurkama", en: "Chicken medallions with mushrooms", ru: "Куриные медальоны с грибами" }, weight: "250 g", price: "6.50" },
      { name: { sr: "Pileći file u gorgonzola sosu", en: "Chicken fillet in gorgonzola sauce", ru: "Куриное филе в соусе горгонзола" }, weight: "250 g", price: "6.60" },
      { name: { sr: "Pileći ražnjići", en: "Chicken brochettes", ru: "Куриные шашлычки" }, weight: "250 g", price: "6.30" },
      { name: { sr: "Pileći batak", en: "Chicken leg", ru: "Куриный окорочок" }, weight: "250 g", price: "6.10" },
      { name: { sr: "Punjeni pileći batak", en: "Stuffed chicken leg", ru: "Фаршированный куриный окорочок" }, weight: "250 g", price: "6.50" },
      { name: { sr: "Pileći stek", en: "Chicken steak", ru: "Куриный стейк" }, weight: "250 g", price: "7.20" },
      { name: { sr: "Pljeskavica", en: "Pljeskavica (grilled patty)", ru: "Плескавица" }, weight: "250 g", price: "5.50" },
      { name: { sr: "Punjena Pljeskavica", en: "Stuffed Pljeskavica", ru: "Фаршированная Плескавица" }, desc: { sr: "punjena šunkom i sirom", en: "stuffed with ham and cheese", ru: "фаршированная ветчиной и сыром" }, weight: "250 g", price: "5.90" },
      { name: { sr: "Gurmanska Pljeskavica", en: "Gourmet Pljeskavica", ru: "Гурманская Плескавица" }, desc: { sr: "slanina, sir, ljuta papričica", en: "bacon, cheese, chilli inside", ru: "бекон, сыр, острый перец" }, weight: "250 g", price: "5.80" },
      { name: { sr: "Uštipci", en: "Ustipci (meatballs with cheese)", ru: "Уштипцы (фрикадельки с сыром)" }, weight: "250 g", price: "5.90" },
      { name: { sr: "Roštiljska kobasica", en: "Grill sausage", ru: "Колбаска на гриле" }, weight: "250 g", price: "6.10" },
      { name: { sr: "Dimljena kobasica", en: "Smoked sausage", ru: "Копченая колбаса" }, weight: "250 g", price: "6.10" },
      { name: { sr: "Punjeni ražnjići", en: "Stuffed skewers", ru: "Фаршированные шашлычки" }, weight: "250 g", price: "6.70" },
      { name: { sr: "Punjeni pileći ražnjići", en: "Chicken stuffed skewers", ru: "Куриные фаршированные шашлычки" }, weight: "300 g", price: "6.70" },
      { name: { sr: "Biftek na žaru", en: "Beefsteak", ru: "Бифштекс на гриле" }, weight: "300 g", price: "19.00" },
      { name: { sr: "Biftek sa pečurkama", en: "Beefsteak with mushrooms", ru: "Бифштекс с грибами" }, weight: "300 g", price: "19.70" },
      { name: { sr: "Velji Pjat (mješovito meso)", en: "Velji Pjat (grilled meat selection)", ru: "Мясное ассорти Velji Pjat" }, weight: "600 g", price: "11.70" },
      { name: { sr: "Povrće na žaru", en: "Grilled vegetables", ru: "Овощи на гриле" }, weight: "300 g", price: "4.50" },
      { name: { sr: "Pečurke na žaru", en: "Grilled mushrooms", ru: "Грибы на гриле" }, weight: "300 g", price: "4.10" }
    ]
  },
  {
    id: "potatoes",
    titleKey: "cat_potatoes",
    items: [
      { name: { sr: "Krompir Al Forno", en: "Potato Al Forno", ru: "Картофель Al Forno" }, weight: "200 g", price: "2.30" }
    ]
  },
  {
    id: "desserts",
    titleKey: "cat_desserts",
    items: [
      { name: { sr: "Žito sa šlagom", en: "Wheat Berry with whipped cream", ru: "Пшеница со сливками" }, weight: "300 g", price: "2.80" },
      { name: { sr: "Palačinke", en: "Pancakes", ru: "Блинчики" }, weight: "200 g", price: "2.90" }
    ]
  },
  {
    id: "hot_drinks",
    titleKey: "cat_hot_drinks",
    items: [
      { name: "Espresso coffee", price: "1.20" },
      { name: "Deutch coffee", price: "1.50" },
      { name: "Cappuccino", price: "1.50" },
      { name: "Coffee with whipped cream (Julius Meinl)", price: "1.60" },
      { name: "Nescafe", price: "1.70" },
      { name: "Nescafe with whipped cream", price: "1.80" },
      { name: { sr: "Mlijeko 0.2l", en: "Milk 0.2l", ru: "Молоко 0.2л" }, price: "1.20" },
      { name: { sr: "Čokoladno mlijeko 0.2l", en: "Chocolate milk 0.2l", ru: "Шоколадное молоко 0.2л" }, price: "1.20" },
      { name: { sr: "Čaj", en: "Tea", ru: "Чай" }, price: "1.50" }
    ]
  },
  {
    id: "beer",
    titleKey: "cat_beer",
    items: [
      { name: "Nik draft 0.25l", price: "1.90" },
      { name: "Nik draft 0.33l", price: "2.20" },
      { name: "Nik draft 0.50l", price: "3.20" },
      { name: "Nikšićko 0.33l", price: "2.50" },
      { name: "Heineken 0.25l", price: "2.80" },
      { name: "Hoegaarden draft 0.25l", price: "2.30" },
      { name: "Hoegaarden draft 0.33l", price: "2.90" }
    ]
  },
  {
    id: "wine",
    titleKey: "cat_wine",
    items: [
      { name: "Vranac 1 l", price: "11.00" },
      { name: "Podg. bijelo 1 l", price: "11.00" },
      { name: "Chardonnay 0.75 l", price: "13.00" },
      { name: "White wine 0.187 l", price: "3.60" },
      { name: "Red wine 0.187 l", price: "3.60" },
      { name: "Cabernet 0.75 l", price: "10.00" },
      { name: "Epoha 0.75 l", price: "24.00" },
      { name: "Pro Corde 0.75 l", price: "16.00" },
      { name: "Pro Corde 0.187 l", price: "3.60" },
      { name: "Vrh. Vranac 0.75 l", price: "13.00" },
      { name: "Vranac Reserve 0.75 l", price: "45.00" },
      { name: "Vranac Barrique 0.75 l", price: "26.00" },
      { name: "Graševina 0.187 l", price: "4.40" },
      { name: "Mix 0.10 l", price: "0.50" },
      { name: "Spritzer 0.20 l", price: "2.20" },
      { name: "Malvazija 0.187 l", price: "4.40" }
    ]
  },
  {
    id: "wine_mg",
    titleKey: "cat_wine_mg",
    items: [
      { name: "Chardonnay 0.75 l", price: "28.00" },
      { name: "Rose 0.75 l", price: "28.00" },
      { name: "Vranac & Cabernet 0.75 l", price: "29.00" }
    ]
  },
  {
    id: "non_alcoholic",
    titleKey: "cat_non_alcoholic",
    items: [
      { name: { sr: "Voćni sok 0.20l", en: "Fruit juice 0.20l", ru: "Фруктовый сок 0.20л" }, price: "2.20" },
      { name: "Cedevita 0.20 l", price: "1.80" },
      { name: { sr: "Ledeni čaj 0.25l", en: "Ice tea 0.25l", ru: "Холодный чай 0.25л" }, price: "2.00" },
      { name: "Coca Cola 0.33 l", price: "2.30" },
      { name: "Bitter lemon 0.33 l", price: "2.30" },
      { name: "Orangina 0.25 l", price: "2.80" },
      { name: { sr: "Gusta narandža 0.25l", en: "Orange squash 0.25l", ru: "Апельсиновый сок 0.25л" }, price: "2.70" },
      { name: { sr: "Limunada 0.25l", en: "Lemonade 0.25l", ru: "Лимонад 0.25л" }, price: "2.00" },
      { name: { sr: "Gazirana mineralna voda 0.20l", en: "Mineral water (sparkling) 0.20l", ru: "Газированная вода 0.20л" }, price: "1.50" },
      { name: { sr: "Negazirana mineralna voda 0.25l", en: "Mineral water (still) 0.25l", ru: "Негазированная вода 0.25л" }, price: "1.50" }
    ]
  },
  {
    id: "alcoholic",
    titleKey: "cat_alcoholic",
    items: [
      { name: "Jameson 0.03 l", price: "2.40" },
      { name: "Ballantine's 0.03 l", price: "2.20" },
      { name: "Johnnie Walker Red Label 0.03 l", price: "2.20" },
      { name: "Johnnie Walker Black Label 0.03 l", price: "3.50" },
      { name: "Chivas 12 y.o. 0.03 l", price: "3.50" },
      { name: "Chivas Royal Salute 0.03 l", price: "15.00" },
      { name: "Jack Daniel's 0.03 l", price: "3.50" },
      { name: "Remy Martin VSOP 0.03 l", price: "4.50" },
      { name: "Gin 0.03 l", price: "2.00" },
      { name: "Vodka 0.03 l", price: "2.00" },
      { name: "Campari 0.03 l", price: "2.00" },
      { name: "Amaro Montenegro 0.03 l", price: "2.50" },
      { name: "Jägermeister 0.03 l", price: "2.20" },
      { name: "Pelinkovac 0.03 l", price: "2.00" },
      { name: "Loza Rajković 0.03 l", price: "2.00" },
      { name: { sr: "Voćna rakija 0.03l", en: "Fruit brandy 0.03l", ru: "Фруктовая ракия 0.03л" }, price: "2.50" }
    ]
  }
];

// STATE MANAGEMENT
let currentLang = "sr";
let activeCategory = "all";
let searchQuery = "";

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initLanguage();
  renderCategoryBar();
  renderMenu();
  renderReviews();
  setYear();
  initSearch();
});

function initNavbar() {
  const burger = document.getElementById("burger-btn");
  const navMenu = document.getElementById("nav-menu");

  burger?.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // Close menu on click outside or link click
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });
}

function initLanguage() {
  const langBtns = document.querySelectorAll(".lang-btn");
  langBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang && lang !== currentLang) {
        currentLang = lang;
        langBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        updateUI();
      }
    });
  });
}

function updateUI() {
  const langObj = translations[currentLang];
  if (!langObj) return;

  // Translate static data-i18n elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (langObj[key]) {
      el.textContent = langObj[key];
    }
  });

  // Translate placeholders
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const key = el.dataset.i18nPh;
    if (langObj[key]) {
      el.placeholder = langObj[key];
    }
  });

  renderCategoryBar();
  renderMenu();
  renderReviews();
}

function renderCategoryBar() {
  const bar = document.getElementById("category-bar");
  if (!bar) return;

  const langObj = translations[currentLang];

  let html = `<button class="category-btn ${activeCategory === 'all' ? 'active' : ''}" data-cat="all">${langObj.cat_all}</button>`;

  menuCategories.forEach(cat => {
    const catTitle = langObj[cat.titleKey] || cat.id;
    html += `<button class="category-btn ${activeCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">${catTitle}</button>`;
  });

  bar.innerHTML = html;

  bar.querySelectorAll(".category-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      bar.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderMenu();
    });
  });
}

function getText(field) {
  if (typeof field === "object") {
    return field[currentLang] || field["en"] || field["sr"] || "";
  }
  return field || "";
}

function renderMenu() {
  const container = document.getElementById("menu-content");
  if (!container) return;

  const langObj = translations[currentLang];
  let html = "";

  menuCategories.forEach(cat => {
    if (activeCategory !== "all" && activeCategory !== cat.id) return;

    // Filter items if search is active
    const filteredItems = cat.items.filter(item => {
      if (!searchQuery) return true;
      const name = getText(item.name).toLowerCase();
      const desc = getText(item.desc).toLowerCase();
      const q = searchQuery.toLowerCase();
      return name.includes(q) || desc.includes(q);
    });

    if (filteredItems.length === 0) return;

    const categoryTitle = langObj[cat.titleKey] || cat.id;

    html += `
      <div class="menu-category-block">
        <h3 class="menu-category-title">${categoryTitle}</h3>
        <div class="menu-grid">
    `;

    filteredItems.forEach(item => {
      const name = getText(item.name);
      const desc = getText(item.desc);
      const weight = item.weight ? `<span class="menu-item-card__weight">${item.weight}</span>` : '';

      if (cat.isPizza) {
        html += `
          <div class="menu-item-card">
            <div class="menu-item-card__head">
              <h4 class="menu-item-card__title">${name}</h4>
            </div>
            ${desc ? `<p class="menu-item-card__desc">${desc}</p>` : ''}
            <div class="menu-item-card__price-row">
              <div class="pizza-sizes">
                <div class="pizza-size-pill">
                  <span class="pizza-size-label">${langObj.size_big}</span>
                  <span class="pizza-size-price">€${item.priceBig}</span>
                </div>
                <div class="pizza-size-pill">
                  <span class="pizza-size-label">${langObj.size_medium}</span>
                  <span class="pizza-size-price">€${item.priceMed}</span>
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        html += `
          <div class="menu-item-card">
            <div>
              <div class="menu-item-card__head">
                <h4 class="menu-item-card__title">${name}</h4>
                ${weight}
              </div>
              ${desc ? `<p class="menu-item-card__desc">${desc}</p>` : ''}
            </div>
            <div class="menu-item-card__price-row">
              <span class="menu-item-card__price">€${item.price}</span>
            </div>
          </div>
        `;
      }
    });

    html += `
        </div>
      </div>
    `;
  });

  if (html === "") {
    html = `<p style="text-align:center; color: var(--text-muted); padding: 40px 0;">Nema pronađenih stavki.</p>`;
  }

  container.innerHTML = html;
}

function renderReviews() {
  const container = document.getElementById("reviews-grid");
  if (!container) return;

  let html = "";
  reviewsData.forEach(rev => {
    const text = rev.text[currentLang] || rev.text['en'];
    html += `
      <div class="review-card">
        <div>
          <div class="review-card__stars">★★★★★</div>
          <p class="review-card__text">“${text}”</p>
        </div>
        <div class="review-card__author">${rev.author}</div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function initSearch() {
  const searchInput = document.getElementById("menu-search-input");
  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderMenu();
  });
}

function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}