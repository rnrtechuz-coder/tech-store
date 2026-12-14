(() => {
  "use strict";

  const LANGS = ["ru", "en", "uz", "uzc"];
  const LANG_LABELS = { ru: "RU", en: "EN", uz: "UZ", uzc: "ЎЗ" };
  const CATEGORIES = [
    { id: "phones", name: { ru: "Смартфоны", en: "Smartphones", uz: "Smartfonlar", uzc: "Смартфонлар" }, icon: "01" },
    { id: "laptops", name: { ru: "Ноутбуки", en: "Laptops", uz: "Noutbuklar", uzc: "Ноутбуклар" }, icon: "02" },
    { id: "tablets", name: { ru: "Планшеты", en: "Tablets", uz: "Planshetlar", uzc: "Планшетлар" }, icon: "03" },
    { id: "audio", name: { ru: "Аудио", en: "Audio", uz: "Audio", uzc: "Аудио" }, icon: "04" },
    { id: "watches", name: { ru: "Смарт-часы", en: "Smart watches", uz: "Aqlli soatlar", uzc: "Ақлли соатлар" }, icon: "05" },
    { id: "tv", name: { ru: "Телевизоры", en: "TVs", uz: "Televizorlar", uzc: "Телевизорлар" }, icon: "06" },
    { id: "gaming", name: { ru: "Игры", en: "Gaming", uz: "O'yinlar", uzc: "Ўйинлар" }, icon: "07" },
    { id: "accessories", name: { ru: "Аксессуары", en: "Accessories", uz: "Aksessuarlar", uzc: "Аксессуарлар" }, icon: "08" },
    { id: "cameras", name: { ru: "Камеры", en: "Cameras", uz: "Kameralar", uzc: "Камералар" }, icon: "09" },
    { id: "home", name: { ru: "Для дома", en: "Smart home", uz: "Aqlli uy", uzc: "Ақлли уй" }, icon: "10" }
  ];
  const TEXT = {
    ru: { catalog: "Каталог", deals: "Акции", new: "Новинки", popular: "Популярное", favorites: "Избранное", cart: "Корзина", account: "Войти", heroEyebrow: "Технологии ближе", heroTitle: "Техника для вашего ритма", heroCopy: "Выбирайте устройства, которые делают каждый день удобнее. Оригинальная техника с быстрой доставкой по Узбекистану.", shopNow: "Перейти в каталог", explore: "Найти своё", categories: "Популярные категории", categorySub: "Всё нужное — в одном месте", picks: "Выбор NOVA", picksSub: "Надёжные устройства на каждый день", latest: "Новые поступления", benefits: "Покупайте с уверенностью", delivery: "Доставка по Узбекистану", deliveryCopy: "Бережно доставим заказ в ваш город", warranty: "Официальная гарантия", warrantyCopy: "Только оригинальная техника", payment: "Удобная оплата", paymentCopy: "Выберите подходящий способ", support: "Поддержка рядом", supportCopy: "Поможем с выбором и покупкой", reviews: "Нам доверяют", reviewsSub: "Мнения покупателей NOVA", footerAbout: "Технологии, которые делают жизнь проще. Подбираем оригинальную технику и заботимся о каждом заказе.", contacts: "Контакты", customerCare: "Покупателям", deliveryInfo: "Доставка и оплата", warrantyInfo: "Гарантия и возврат", about: "О магазине", search: "Найти смартфон, ноутбук, бренд...", add: "В корзину", inStock: "В наличии", outStock: "Нет в наличии", all: "Все товары", filters: "Фильтры", brand: "Бренд", price: "Цена", available: "В наличии", rating: "Рейтинг от 4+", sort: "Сортировка", sortPopular: "Сначала популярные", sortPriceAsc: "Сначала дешевле", sortPriceDesc: "Сначала дороже", sortNew: "Сначала новинки", sortDiscount: "По размеру скидки", products: "товаров", clear: "Сбросить", empty: "Ничего не найдено", emptyCopy: "Попробуйте изменить запрос или фильтры.", checkout: "Оформить заказ", total: "Итого", remove: "Удалить", name: "Имя и фамилия", phone: "Телефон", email: "Email", city: "Город", address: "Адрес доставки", deliveryMethod: "Доставка", paymentMethod: "Способ оплаты", comment: "Комментарий", placeOrder: "Подтвердить заказ", cash: "Наличными", card: "Перевод на карту", upon: "Оплата при получении", toCart: "Добавлено в корзину", orderDone: "Заказ оформлен", emptyCart: "Корзина пока пуста", signIn: "Войти в аккаунт", password: "Пароль", demoAccess: "Демо-доступ", signUp: "Создать аккаунт", admin: "Панель управления", logout: "Выйти", stock: "Остаток", orders: "Заказы", customers: "Клиенты", inventory: "Склад", finance: "Финансы", overview: "Обзор", manageProducts: "Товары", promos: "Промокоды", export: "Экспорт JSON", import: "Импорт JSON", reset: "Сбросить демо-данные", addProduct: "Добавить товар", edit: "Изменить", save: "Сохранить", cancel: "Отмена", status: "Статус", allCategories: "Все категории", welcome: "Добро пожаловать", role: "Роль", noOrders: "Заказов пока нет", order: "Заказ", productsLabel: "Товары", revenue: "Выручка", lowStock: "Мало на складе", average: "Средний чек", user: "Пользователь", manager: "Менеджер", warehouse: "Склад", accountant: "Бухгалтер", orderCreated: "Новый", confirmed: "Подтверждён", packing: "Собирается", shipping: "Передан в доставку", delivered: "Доставлен", cancelled: "Отменён", sold: "Продано", receive: "Поступление", writeoff: "Списание", quantity: "Количество", apply: "Применить", promo: "Промокод", useDemo: "Заполнить демо-данные", roleAccess: "Доступ по ролям проверяется в панели управления." },
    en: { catalog: "Catalog", deals: "Deals", new: "New", popular: "Popular", favorites: "Favorites", cart: "Cart", account: "Sign in", heroEyebrow: "Technology, closer", heroTitle: "Tech for your rhythm", heroCopy: "Choose devices that make every day easier. Original tech with fast delivery across Uzbekistan.", shopNow: "Browse catalog", explore: "Find your fit", categories: "Popular categories", categorySub: "Everything you need in one place", picks: "NOVA picks", picksSub: "Reliable devices for every day", latest: "New arrivals", benefits: "Shop with confidence", delivery: "Delivery across Uzbekistan", deliveryCopy: "Careful delivery to your city", warranty: "Official warranty", warrantyCopy: "Original products only", payment: "Flexible payment", paymentCopy: "Choose what works for you", support: "Here to help", supportCopy: "Guidance before and after purchase", reviews: "Trusted by customers", reviewsSub: "What NOVA customers say", footerAbout: "Technology that makes life simpler. We source original devices and care about every order.", contacts: "Contacts", customerCare: "Customer care", deliveryInfo: "Delivery & payment", warrantyInfo: "Warranty & returns", about: "About NOVA", search: "Search phones, laptops, brands...", add: "Add to cart", inStock: "In stock", outStock: "Out of stock", all: "All products", filters: "Filters", brand: "Brand", price: "Price", available: "In stock", rating: "Rating 4+", sort: "Sort by", sortPopular: "Most popular", sortPriceAsc: "Price: low to high", sortPriceDesc: "Price: high to low", sortNew: "Newest", sortDiscount: "Biggest discount", products: "products", clear: "Clear all", empty: "No products found", emptyCopy: "Try changing your search or filters.", checkout: "Checkout", total: "Total", remove: "Remove", name: "Full name", phone: "Phone", email: "Email", city: "City", address: "Delivery address", deliveryMethod: "Delivery", paymentMethod: "Payment method", comment: "Comment", placeOrder: "Place order", cash: "Cash", card: "Card transfer", upon: "Pay on delivery", toCart: "Added to cart", orderDone: "Order placed", emptyCart: "Your cart is empty", signIn: "Sign in", password: "Password", demoAccess: "Demo access", signUp: "Create account", admin: "Admin panel", logout: "Sign out", stock: "Stock", orders: "Orders", customers: "Customers", inventory: "Inventory", finance: "Finance", overview: "Overview", manageProducts: "Products", promos: "Promo codes", export: "Export JSON", import: "Import JSON", reset: "Restore demo data", addProduct: "Add product", edit: "Edit", save: "Save", cancel: "Cancel", status: "Status", allCategories: "All categories", welcome: "Welcome", role: "Role", noOrders: "No orders yet", order: "Order", productsLabel: "Products", revenue: "Revenue", lowStock: "Low stock", average: "Average order", user: "Customer", manager: "Manager", warehouse: "Warehouse", accountant: "Accountant", orderCreated: "New", confirmed: "Confirmed", packing: "Packing", shipping: "Out for delivery", delivered: "Delivered", cancelled: "Cancelled", sold: "Sold", receive: "Stock in", writeoff: "Write-off", quantity: "Quantity", apply: "Apply", promo: "Promo code", useDemo: "Fill demo credentials", roleAccess: "Access permissions are enforced in the admin panel." },
    uz: { catalog: "Katalog", deals: "Chegirmalar", new: "Yangi", popular: "Mashhur", favorites: "Saralangan", cart: "Savat", account: "Kirish", heroEyebrow: "Texnologiya yaqinroq", heroTitle: "Sizning ritmingizga mos texnika", heroCopy: "Har kunni qulay qiladigan qurilmalarni tanlang. O'zbekiston bo'ylab tez yetkazib berish.", shopNow: "Katalogni ko'rish", explore: "Tanlash", categories: "Mashhur toifalar", categorySub: "Kerakli narsalarning barchasi", picks: "NOVA tanlovi", picksSub: "Har kun uchun ishonchli qurilmalar", latest: "Yangi kelganlar", benefits: "Ishonch bilan xarid qiling", delivery: "O'zbekiston bo'ylab yetkazish", deliveryCopy: "Buyurtmangiz shahringizga ehtiyotkorlik bilan yetkaziladi", warranty: "Rasmiy kafolat", warrantyCopy: "Faqat original texnika", payment: "Qulay to'lov", paymentCopy: "O'zingizga mos usulni tanlang", support: "Yordam doim yoningizda", supportCopy: "Tanlov va xaridda yordam beramiz", reviews: "Mijozlar ishonchi", reviewsSub: "NOVA xaridorlarining fikrlari", footerAbout: "Hayotni osonlashtiradigan texnologiyalar. Original qurilmalarni tanlaymiz va har bir buyurtmaga e'tibor beramiz.", contacts: "Aloqa", customerCare: "Xaridorlarga", deliveryInfo: "Yetkazish va to'lov", warrantyInfo: "Kafolat va qaytarish", about: "Do'kon haqida", search: "Telefon, noutbuk yoki brendni qidiring...", add: "Savatga", inStock: "Mavjud", outStock: "Mavjud emas", all: "Barcha mahsulotlar", filters: "Filtrlar", brand: "Brend", price: "Narx", available: "Mavjud", rating: "Reyting 4+", sort: "Saralash", sortPopular: "Mashhurligi bo'yicha", sortPriceAsc: "Avval arzonlari", sortPriceDesc: "Avval qimmatlari", sortNew: "Avval yangilari", sortDiscount: "Chegirma bo'yicha", products: "mahsulot", clear: "Tozalash", empty: "Mahsulot topilmadi", emptyCopy: "Qidiruv yoki filtrlarni o'zgartirib ko'ring.", checkout: "Buyurtma berish", total: "Jami", remove: "O'chirish", name: "Ism va familiya", phone: "Telefon", email: "Email", city: "Shahar", address: "Yetkazish manzili", deliveryMethod: "Yetkazish", paymentMethod: "To'lov usuli", comment: "Izoh", placeOrder: "Buyurtmani tasdiqlash", cash: "Naqd pul", card: "Kartaga o'tkazma", upon: "Qabul qilganda to'lash", toCart: "Savatga qo'shildi", orderDone: "Buyurtma rasmiylashtirildi", emptyCart: "Savatingiz hozircha bo'sh", signIn: "Hisobga kirish", password: "Parol", demoAccess: "Demo kirish", signUp: "Hisob yaratish", admin: "Boshqaruv paneli", logout: "Chiqish", stock: "Zaxira", orders: "Buyurtmalar", customers: "Mijozlar", inventory: "Ombor", finance: "Moliya", overview: "Umumiy", manageProducts: "Mahsulotlar", promos: "Promo-kodlar", export: "JSON eksport", import: "JSON import", reset: "Demo ma'lumotlarni tiklash", addProduct: "Mahsulot qo'shish", edit: "Tahrirlash", save: "Saqlash", cancel: "Bekor qilish", status: "Holat", allCategories: "Barcha toifalar", welcome: "Xush kelibsiz", role: "Rol", noOrders: "Buyurtmalar yo'q", order: "Buyurtma", productsLabel: "Mahsulotlar", revenue: "Tushum", lowStock: "Kam qoldiq", average: "O'rtacha chek", user: "Mijoz", manager: "Menejer", warehouse: "Ombor", accountant: "Hisobchi", orderCreated: "Yangi", confirmed: "Tasdiqlangan", packing: "Yig'ilmoqda", shipping: "Yetkazilmoqda", delivered: "Yetkazildi", cancelled: "Bekor qilindi", sold: "Sotildi", receive: "Kirim", writeoff: "Chiqim", quantity: "Miqdor", apply: "Qo'llash", promo: "Promo-kod", useDemo: "Demo ma'lumotni to'ldirish", roleAccess: "Ruxsatlar boshqaruv panelida tekshiriladi." },
    uzc: { catalog: "Каталог", deals: "Чегирмалар", new: "Янги", popular: "Машҳур", favorites: "Сараланган", cart: "Сават", account: "Кириш", heroEyebrow: "Технология яқинроқ", heroTitle: "Сизнинг ритмингизга мос техника", heroCopy: "Ҳар кунни қулай қиладиган қурилмаларни танланг. Ўзбекистон бўйлаб тез етказиб бериш.", shopNow: "Каталогни кўриш", explore: "Танлаш", categories: "Машҳур тоифалар", categorySub: "Керакли нарсаларнинг барчаси", picks: "NOVA танлови", picksSub: "Ҳар кун учун ишончли қурилмалар", latest: "Янги келганлар", benefits: "Ишонч билан харид қилинг", delivery: "Ўзбекистон бўйлаб етказиш", deliveryCopy: "Буюртмангиз шаҳарингизга эҳтиёткорлик билан етказилади", warranty: "Расмий кафолат", warrantyCopy: "Фақат оригинал техника", payment: "Қулай тўлов", paymentCopy: "Ўзингизга мос усулни танланг", support: "Ёрдам доим ёнингизда", supportCopy: "Танлов ва харидда ёрдам берамиз", reviews: "Мижозлар ишончи", reviewsSub: "NOVA харидорларининг фикрлари", footerAbout: "Ҳаётни осонлаштирадиган технологиялар. Оригинал қурилмаларни танлаймиз ва ҳар бир буюртмага эътибор берамиз.", contacts: "Алоқа", customerCare: "Харидорларга", deliveryInfo: "Етказиш ва тўлов", warrantyInfo: "Кафолат ва қайтариш", about: "Дўкон ҳақида", search: "Телефон, ноутбук ёки брендни қидиринг...", add: "Саватга", inStock: "Мавжуд", outStock: "Мавжуд эмас", all: "Барча маҳсулотлар", filters: "Филтрлар", brand: "Бренд", price: "Нарх", available: "Мавжуд", rating: "Рейтинг 4+", sort: "Саралаш", sortPopular: "Машҳурлиги бўйича", sortPriceAsc: "Аввал арзонлари", sortPriceDesc: "Аввал қимматлари", sortNew: "Аввал янгилари", sortDiscount: "Чегирма бўйича", products: "маҳсулот", clear: "Тозалаш", empty: "Маҳсулот топилмади", emptyCopy: "Қидирув ёки филтрларни ўзгартириб кўринг.", checkout: "Буюртма бериш", total: "Жами", remove: "Ўчириш", name: "Исм ва фамилия", phone: "Телефон", email: "Email", city: "Шаҳар", address: "Етказиш манзили", deliveryMethod: "Етказиш", paymentMethod: "Тўлов усули", comment: "Изоҳ", placeOrder: "Буюртмани тасдиқлаш", cash: "Нақд пул", card: "Картага ўтказма", upon: "Қабул қилганда тўлаш", toCart: "Саватга қўшилди", orderDone: "Буюртма расмийлаштирилди", emptyCart: "Саватингиз ҳозирча бўш", signIn: "Ҳисобга кириш", password: "Парол", demoAccess: "Демо кириш", signUp: "Ҳисоб яратиш", admin: "Бошқарув панели", logout: "Чиқиш", stock: "Захира", orders: "Буюртмалар", customers: "Мижозлар", inventory: "Омбор", finance: "Молия", overview: "Умумий", manageProducts: "Маҳсулотлар", promos: "Промо-кодлар", export: "JSON экспорт", import: "JSON импорт", reset: "Демо маълумотларни тиклаш", addProduct: "Маҳсулот қўшиш", edit: "Таҳрирлаш", save: "Сақлаш", cancel: "Бекор қилиш", status: "Ҳолат", allCategories: "Барча тоифалар", welcome: "Хуш келибсиз", role: "Рол", noOrders: "Буюртмалар йўқ", order: "Буюртма", productsLabel: "Маҳсулотлар", revenue: "Тушум", lowStock: "Кам қолдиқ", average: "Ўртача чек", user: "Мижоз", manager: "Менежер", warehouse: "Омбор", accountant: "Ҳисобчи", orderCreated: "Янги", confirmed: "Тасдиқланган", packing: "Йиғилмоқда", shipping: "Етказилмоқда", delivered: "Етказилди", cancelled: "Бекор қилинди", sold: "Сотилди", receive: "Кирим", writeoff: "Чиқим", quantity: "Миқдор", apply: "Қўллаш", promo: "Промо-код", useDemo: "Демо маълумотни тўлдириш", roleAccess: "Рухсатлар бошқарув панелида текширилади." }
  };
  const EXTRA_TEXT = {
    ru: { installment: "Рассрочка без переплаты", installmentNote: "Демо-условия: без процентов, банковской интеграции нет.", monthly: "в месяц", demoTitle: "Демо-аккаунты", demoLoginAs: "Войти", demoPassword: "Пароль", demoShort: "Демо", clearCart: "Очистить корзину", deliveryUntil: "До бесплатной доставки осталось", cartRecommendation: "Вам может понравиться", sales: "Продажи", recordSale: "Оформить продажу", retailCustomer: "Розничный покупатель", saleNote: "Продажа сразу создаст заказ и спишет товар со склада.", recentSales: "Последние продажи" },
    en: { installment: "Installments", installmentNote: "Demo terms: 0% interest; no bank integration.", monthly: "per month", demoTitle: "Demo accounts", demoLoginAs: "Sign in", demoPassword: "Password", demoShort: "Demo", clearCart: "Clear cart", deliveryUntil: "Left for free delivery", cartRecommendation: "You may also like", sales: "Sales", recordSale: "Record sale", retailCustomer: "Walk-in customer", saleNote: "Recording a sale creates an order and immediately reduces stock.", recentSales: "Recent sales" },
    uz: { installment: "Bo'lib to'lash", installmentNote: "Demo shartlari: foizsiz, bank integratsiyasi yo'q.", monthly: "oyiga", demoTitle: "Demo hisoblar", demoLoginAs: "Kirish", demoPassword: "Parol", demoShort: "Demo", clearCart: "Savatni tozalash", deliveryUntil: "Bepul yetkazishgacha", cartRecommendation: "Sizga yoqishi mumkin", sales: "Savdolar", recordSale: "Savdoni rasmiylashtirish", retailCustomer: "Chakana xaridor", saleNote: "Savdo buyurtma yaratadi va mahsulot qoldig'ini darhol kamaytiradi.", recentSales: "So'nggi savdolar" },
    uzc: { installment: "Бўлиб тўлаш", installmentNote: "Демо шартлари: фоизсиз, банк интеграцияси йўқ.", monthly: "ойига", demoTitle: "Демо ҳисоблар", demoLoginAs: "Кириш", demoPassword: "Парол", demoShort: "Демо", clearCart: "Саватни тозалаш", deliveryUntil: "Бепул етказишгача", cartRecommendation: "Сизга ёқиши мумкин", sales: "Савдолар", recordSale: "Савдони расмийлаштириш", retailCustomer: "Чакана харидор", saleNote: "Савдо буюртма яратади ва маҳсулот қолдиғини дарҳол камайтиради.", recentSales: "Сўнгги савдолар" }
  };
  const t = (key) => EXTRA_TEXT[state.lang]?.[key] || TEXT[state.lang]?.[key] || TEXT.ru[key] || key;
  const money = (amount) => {
    const value = Number(amount) || 0;
    return state.currency === "USD"
      ? `$${(value / 12500).toLocaleString("en-US", { maximumFractionDigits: 0 })}`
      : `${Math.round(value).toLocaleString("ru-RU")} сум`;
  };
  const PRODUCT_SEEDS = [
    ["phones","Apple","iPhone 17 Pro Max","1 TB · Cosmic Orange"],["phones","Apple","iPhone 17 Pro","256 GB · Deep Blue"],["phones","Apple","iPhone 17","256 GB · Black"],["phones","Samsung","Galaxy S26 Ultra","512 GB · Titanium Black"],["phones","Samsung","Galaxy S26+","256 GB · Silver"],["phones","Samsung","Galaxy S26","256 GB · Black"],["phones","Xiaomi","17 Pro","512 GB · Black"],["phones","Xiaomi","17","256 GB · Blue"],["phones","Google","Pixel 10 Pro","256 GB · Obsidian"],["phones","Google","Pixel 10","128 GB · Lemongrass"],
    ["laptops","Apple","MacBook Air M4 13″","16 GB · 512 GB SSD"],["laptops","Apple","MacBook Air M4 15″","16 GB · 512 GB SSD"],["laptops","Apple","MacBook Pro M4 14″","16 GB · 1 TB SSD"],["laptops","ASUS","Zenbook 14 OLED","Core Ultra 7 · 16/1 TB"],["laptops","ASUS","ROG Zephyrus G16","RTX 5070 · 32/1 TB"],["laptops","Lenovo","ThinkPad X1 Carbon Gen 13","Core Ultra 7 · 32/1 TB"],["laptops","Lenovo","Legion 5 16″","RTX 5060 · 16/1 TB"],["laptops","HP","Pavilion Plus 14","Core Ultra 5 · 16/512 GB"],["laptops","Acer","Nitro 16","RTX 5060 · 16/1 TB"],
    ["tablets","Apple","iPad Pro 11″ M5","256 GB · Wi-Fi"],["tablets","Apple","iPad Air 11″ M3","128 GB · Wi-Fi"],["tablets","Samsung","Galaxy Tab S11","256 GB · Wi-Fi"],["tablets","Samsung","Galaxy Tab S10 FE","128 GB · Wi-Fi"],["tablets","Xiaomi","Pad 7 Pro","256 GB · Wi-Fi"],["tablets","Lenovo","Tab P12","256 GB · Wi-Fi"],
    ["audio","Apple","AirPods Pro 3","USB-C · Active noise cancellation"],["audio","Apple","AirPods 4","USB-C · Spatial audio"],["audio","Sony","WH-1000XM6","Wireless · Noise cancelling"],["audio","Sony","WF-1000XM5","Wireless · Black"],["audio","JBL","Tune 770NC","Wireless · ANC"],["audio","JBL","Charge 6","Portable speaker · Waterproof"],["audio","Samsung","Galaxy Buds3 Pro","Wireless · Silver"],["audio","Marshall","Major V","Wireless · Black"],
    ["watches","Apple","Watch Ultra 3","49 mm · GPS + Cellular"],["watches","Apple","Watch Series 11","46 mm · GPS"],["watches","Samsung","Galaxy Watch8 Classic","46 mm · Bluetooth"],["watches","Huawei","Watch GT 5 Pro","46 mm · Titanium"],["watches","Xiaomi","Smart Band 10","AMOLED · Black"],
    ["tv","Samsung","OLED S95F 55″","4K · OLED · Smart TV"],["tv","LG","OLED C5 55″","4K · OLED evo · webOS"],["tv","Sony","BRAVIA 8 II 55″","4K · QD-OLED · Google TV"],["tv","Xiaomi","TV S Mini LED 55″","4K · Mini LED · Google TV"],
    ["gaming","Sony","PlayStation 5 Slim","1 TB · Disc edition"],["gaming","Sony","PlayStation 5 Pro","2 TB · Digital edition"],["gaming","Microsoft","Xbox Series X","1 TB · Black"],["gaming","Nintendo","Switch 2","256 GB · Handheld console"],["gaming","Sony","DualSense Wireless Controller","Midnight Black"],["gaming","ASUS","ROG Strix XG27ACS","27″ · 180 Hz · QHD"],["gaming","Logitech","G Pro X TKL Lightspeed","Wireless · Mechanical"],["gaming","Razer","DeathAdder V3 Pro","Wireless · 30K DPI"],
    ["accessories","Anker","Prime Power Bank 20K","20,000 mAh · 200 W"],["accessories","Apple","20W USB-C Power Adapter","USB-C · 20 W"],["accessories","Anker","USB-C to USB-C Cable","1.8 m · 240 W"],["accessories","Apple","Silicone Case for iPhone","MagSafe · Multiple colors"],["accessories","Belkin","UltraGlass 2 Screen Protector","iPhone · Tempered glass"],["accessories","Samsung","T7 Shield Portable SSD","1 TB · USB 3.2"],["accessories","SanDisk","Ultra Dual Drive USB-C","256 GB · USB-C"],["accessories","Logitech","MX Master 3S","Wireless · 8K DPI"],["accessories","Keychron","K3 Pro Mechanical Keyboard","Wireless · Low profile"],["accessories","Targus","CitySmart Advanced Backpack","15.6″ · Black"],
    ["cameras","Sony","Alpha 7C II","Full-frame · 33 MP"],["cameras","Canon","EOS R50","APS-C · 24.2 MP"],["cameras","Fujifilm","X100VI","APS-C · 40.2 MP"],["cameras","GoPro","HERO13 Black","5.3K · Waterproof"],["cameras","DJI","Osmo Pocket 3","4K · 3-axis gimbal"],
    ["home","Apple","HomePod mini","Smart speaker · White"],["home","Google","Nest Hub 2nd Gen","7″ display · Chalk"],["home","Philips","Hue Starter Kit","Smart lighting · 3 bulbs"],["home","Xiaomi","Robot Vacuum X20+","Wet & dry · Auto-empty"]
  ];
  const USERS = [
    { email: "superadmin@techstore.uz", password: "Super123", role: "superadmin", name: "NOVA Super Admin" },
    { email: "manager@techstore.uz", password: "Manager123", role: "manager", name: "Aziza Karimova" },
    { email: "warehouse@techstore.uz", password: "Ware123", role: "warehouse", name: "Warehouse Manager" },
    { email: "accountant@techstore.uz", password: "Acc123", role: "accountant", name: "Finance Admin" },
    { email: "customer@techstore.uz", password: "Client123", role: "customer", name: "Demo Customer" }
  ];
  const ROLE_LABEL = { superadmin: "Super Admin", manager: "Manager", warehouse: "Warehouse Manager", accountant: "Accountant", customer: "Customer" };
  const PERMISSIONS = { superadmin: ["overview","products","orders","sales","customers","inventory","promos","finance"], manager: ["products","orders","sales","customers"], warehouse: ["inventory","products","sales"], accountant: ["finance","orders"], customer: ["account"] };
  const SALES_ROLES = ["superadmin", "manager", "warehouse"];
  const STATUS_KEYS = ["orderCreated","confirmed","packing","shipping","delivered","cancelled"];
  const STATUS_VALUES = ["new","confirmed","packing","shipping","delivered","cancelled"];
  const IMAGE_SEARCH_VERSION = 3;

  const createProducts = () => PRODUCT_SEEDS.map(([category, brand, model, spec], i) => {
    const categoryIndex = CATEGORIES.findIndex((c) => c.id === category);
    const categoryOrdinal = PRODUCT_SEEDS.slice(0, i).filter((seed) => seed[0] === category).length;
    const pricesByCategory = {
      phones: [19900000,17900000,13900000,20900000,16900000,13900000,16900000,13900000,17900000,13900000],
      laptops: [15900000,18900000,27900000,17900000,35900000,28900000,22900000,12900000,21900000],
      tablets: [18900000,9900000,12900000,5900000,7900000,5400000],
      audio: [4900000,2100000,5900000,4900000,1300000,1800000,4900000,2200000],
      watches: [13900000,6900000,6500000,5900000,700000],
      tv: [21900000,19900000,23900000,7900000],
      gaming: [8900000,11900000,9900000,6900000,900000,6900000,2300000,1800000],
      accessories: [1500000,400000,250000,500000,300000,1800000,400000,1900000,1700000,800000],
      cameras: [28900000,9900000,24900000,7500000,6900000],
      home: [1800000,4500000,1500000,6900000]
    };
    const basePrice = pricesByCategory[category][categoryOrdinal];
    const discount = i % 4 === 1 ? 8 + (i % 3) * 3 : 0;
    return {
      id: `nova-${String(i + 1).padStart(3, "0")}`, sku: `NV-${String(1001 + i)}`,
      name: model.startsWith(brand) ? model : `${brand} ${model}`,
      brand, category, image: "", imageResolved: false, price: basePrice,
      oldPrice: discount ? Math.round(basePrice / (1 - discount / 100)) : null,
      rating: Number((4.3 + (i % 7) * 0.1).toFixed(1)), reviews: 16 + (i * 17) % 420,
      stock: [2, 4, 8, 13, 19, 26, 32, 45][i % 8], popular: (i * 13) % 100,
      created: Date.now() - (i * 86400000), published: true,
      shortSpec: spec, specs: { "Модель / Model": model, "Бренд / Brand": brand, "Категория": CATEGORIES[categoryIndex]?.name.ru || category, "Комплектация": spec }
    };
  });
  const makeSeedState = () => {
    const products = createProducts();
    const customers = Array.from({ length: 25 }, (_, i) => ({
      id: `customer-${i + 1}`, name: i === 0 ? "Demo Customer" : ["Dilshod Babakhanov","Aziza Karimova","Jasur Tursunov","Malika Rakhimova","Akmal Saidov"][i % 5] + (i > 4 ? ` ${i + 1}` : ""),
      email: i === 0 ? "customer@techstore.uz" : `customer${i + 1}@example.uz`, phone: `+998 9${String(10 + i).padStart(2, "0")} 123 45 67`, joined: Date.now() - i * 86400000 * 12, status: "active"
    }));
    const orders = Array.from({ length: 20 }, (_, i) => {
      const product = products[(i * 7) % products.length];
      const qty = i % 3 === 0 ? 2 : 1;
      return {
        id: `NV-${String(2400 + i)}`, customer: customers[i % customers.length].name, email: customers[i % customers.length].email,
        phone: customers[i % customers.length].phone, city: ["Tashkent","Samarkand","Bukhara","Fergana"][i % 4],
        address: `${["Amir Temur","Shota Rustaveli","Mustaqillik","Bobur"][i % 4]} ko'chasi, ${12 + i}`,
        items: [{ productId: product.id, name: product.name, price: product.price, qty }],
        total: product.price * qty, status: STATUS_VALUES[i % STATUS_VALUES.length], payment: ["Cash","Card transfer","Pay on delivery"][i % 3],
        created: Date.now() - (i + 1) * 86400000, managerNote: "", history: ["Демо-заказ создан"]
      };
    });
    const promos = ["NOVA10","WELCOME5","TECH15","FREESHIP","WEEKEND","SMART8","FIRST12","UZUM20","NIGHT7","VIP25"].map((code, i) => ({
      code, type: i % 3 === 0 ? "fixed" : "percent", value: i % 3 === 0 ? 50000 + i * 10000 : 5 + i * 2,
      minOrder: 200000, active: true, limit: 50 + i * 10, used: i * 2, ends: "2027-12-31"
    }));
    const reviews = Array.from({ length: 15 }, (_, i) => ({
      id: `review-${i + 1}`, name: customers[i].name, productId: products[i * 3].id,
      rating: 4 + (i % 2), text: ["Быстро оформили заказ и привезли в тот же день. Техника оригинальная, всё отлично.","Хорошая консультация и приятный сервис. Покупкой доволен.","Заказ пришёл аккуратно упакованным, рекомендую магазин."][i % 3],
      date: Date.now() - i * 86400000 * 4, published: true
    }));
    return { products, customers, orders, promos, reviews, cart: [], favorites: [], users: USERS, stockHistory: [], currency: "UZS", lang: "ru", currentUser: null, appliedPromo: null };
  };
  const STORAGE_KEY = "novaStoreData.v3";
  let state;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    state = saved && Array.isArray(saved.products) ? { ...makeSeedState(), ...saved } : makeSeedState();
  } catch (error) {
    console.error("Could not load NOVA data from localStorage", error);
    state = makeSeedState();
  }
  function imageCreditMarkup(product) {
    if (!product.imageCredit) return "";
    const credit = [product.imageTitle, product.imageArtist, product.imageLicense].filter(Boolean).join(" · ");
    return `<a class="photo-credit" href="${escapeHtml(product.imageCredit)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(credit)}">Photo source</a>`;
  }
  state.lang = LANGS.includes(state.lang) ? state.lang : "ru";
  state.currency = state.currency === "USD" ? "USD" : "UZS";
  state.users = [...USERS, ...(state.users || []).filter((user) => !USERS.some((demo) => demo.email === user.email))];
  state.products.forEach((product) => {
    if (product.imageSearchVersion === IMAGE_SEARCH_VERSION || product.image?.startsWith("idb:")) return;
    const userProvidedImage = product.image && !product.image.includes("images.unsplash.com") && !product.imageCredit;
    if (userProvidedImage) { product.imageResolved = true; return; }
    product.image = "";
    product.imageResolved = false;
    delete product.imageCredit;
    delete product.imageTitle;
    delete product.imageArtist;
    delete product.imageLicense;
  });
  let view = "home";
  let selectedCategory = "";
  let adminTab = "overview";
  let searchTerm = "";
  let sortMode = "popular";
  let filters = { brands: [], min: "", max: "", stock: false, rating: false };
  let currentProductId = "";
  let toastTimer;
  const imageObjectUrls = [];
  const app = document.getElementById("app");

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (error) { console.error("Could not save NOVA data", error); notify("Не удалось сохранить данные. Возможно, хранилище браузера заполнено."); }
  }
  function notify(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }
  function catName(id) { return CATEGORIES.find((c) => c.id === id)?.name[state.lang] || id; }
  function roleName(role) { return ROLE_LABEL[role] || role; }
  function statusName(value) {
    const index = STATUS_VALUES.indexOf(value);
    return index >= 0 ? t(STATUS_KEYS[index]) : value;
  }
  function imageMarkup(src, alt = "", productId = "") {
    src = String(src || "");
    const productAttribute = productId ? ` data-product-id="${escapeHtml(productId)}"` : "";
    if (src.startsWith("idb:")) {
      return `<img src="${fallbackImage(alt)}" data-image-key="${escapeHtml(src.slice(4))}"${productAttribute} alt="${escapeHtml(alt)}" loading="lazy">`;
    }
    return `<img src="${src || fallbackImage(alt)}"${productAttribute} alt="${escapeHtml(alt)}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImage(alt)}'">`;
  }
  function fallbackImage(label) {
    const safeLabel = escapeHtml(label).slice(0, 60);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="#f1f3f5"/><rect x="245" y="115" width="150" height="150" rx="34" fill="#d9e8ba"/><path d="M288 231V148h20l24 35 24-35h20v83h-21v-51l-23 32-23-32v51z" fill="#26321a"/><text x="320" y="320" text-anchor="middle" fill="#303744" font-family="Arial,sans-serif" font-size="21" font-weight="700">${safeLabel}</text><text x="320" y="355" text-anchor="middle" fill="#7b828d" font-family="Arial,sans-serif" font-size="14">NOVA TECH</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }
  function productCard(product) {
    const favorite = state.favorites.includes(product.id);
    return `<article class="product-card">
      <div class="product-photo" data-open-product="${product.id}">
        ${product.oldPrice ? `<span class="badge">−${Math.round((1 - product.price / product.oldPrice) * 100)}%</span>` : ""}
        ${imageMarkup(product.image, product.name, product.id)}
        ${imageCreditMarkup(product)}
        <button class="fav-button ${favorite ? "active" : ""}" data-favorite="${product.id}" aria-label="${t("favorites")}">${favorite ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <div class="product-brand">${escapeHtml(product.brand)}</div>
        <div class="product-title" data-open-product="${product.id}">${escapeHtml(product.name)}</div>
        <div class="product-meta"><span class="rating">★ ${product.rating}</span><span>${product.reviews} ${state.lang === "ru" ? "отзывов" : "reviews"}</span><span class="${product.stock ? "stock" : ""}">${product.stock ? t("inStock") : t("outStock")}</span></div>
        <div class="product-buy"><div>${product.oldPrice ? `<div class="old-price">${money(product.oldPrice)}</div>` : ""}<div class="price">${money(product.price)}</div></div><button class="add-cart" data-add="${product.id}" aria-label="${t("add")}" ${product.stock <= 0 ? "disabled" : ""}>+</button></div>
      </div>
    </article>`;
  }
  function header() {
    const cartQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    return `<div class="topline"><div class="shell"><span><strong>NOVA CARE</strong> &nbsp; ${state.lang === "ru" ? "Бесплатная доставка от 1 000 000 сум" : "Free delivery on orders over 1,000,000 UZS"}</span><div class="toplinks"><a href="#support">${t("customerCare")}</a><a href="#about">${t("about")}</a><a href="tel:+998712000770">+998 71 200 07 70</a></div></div></div>
      <header class="header"><div class="shell header-main">
        <a class="brand" href="#" data-view="home"><span class="brand-mark">N</span><span><span class="brand-word">NOVA</span><span class="brand-tag">TECH STORE</span></span></a>
        <form class="search" id="search-form"><input id="search-input" value="${escapeHtml(searchTerm)}" placeholder="${t("search")}" aria-label="${t("search")}"><button type="submit" aria-label="${t("search")}">⌕</button></form>
        <div class="header-actions">
          <button class="icon-button" data-view="favorites" aria-label="${t("favorites")}"><span class="symbol">♡</span><span class="action-label">${t("favorites")}</span><span class="count">${state.favorites.length}</span></button>
          <button class="icon-button" data-open-cart aria-label="${t("cart")}"><span class="symbol">▱</span><span class="action-label">${t("cart")}</span><span class="count">${cartQty}</span></button>
          <button class="icon-button account-button" data-account><span class="symbol">○</span><span class="action-label">${state.currentUser ? escapeHtml(state.currentUser.name.split(" ")[0]) : t("demoShort")}</span></button>
          <select class="language-switch" id="lang-select" aria-label="Language">${LANGS.map((lang) => `<option value="${lang}" ${state.lang === lang ? "selected" : ""}>${LANG_LABELS[lang]}</option>`).join("")}</select>
          <button class="language-switch" data-currency>${state.currency}</button>
        </div>
      </div><div class="nav-bar"><nav class="shell nav-inner">
        <button class="catalog-trigger" data-view="catalog">${t("catalog")} &nbsp; ☰</button>
        <a class="nav-link" href="#" data-view="catalog" data-category="phones">${catName("phones")}</a>
        <a class="nav-link" href="#" data-view="catalog" data-category="laptops">${catName("laptops")}</a>
        <a class="nav-link" href="#" data-view="catalog" data-category="audio">${catName("audio")}</a>
        <a class="nav-link" href="#" data-view="catalog" data-category="gaming">${catName("gaming")}</a>
        <a class="nav-link" href="#" data-view="catalog" data-category="accessories">${t("deals")}</a>
        <span class="nav-spacer"></span><a class="phone-link" href="tel:+998712000770">+998 71 200 07 70</a>
      </nav></div></header>`;
  }
  function footer() {
    return `<footer class="footer" id="about"><div class="shell"><div class="footer-grid">
      <div><a class="brand" href="#" data-view="home"><span class="brand-mark">N</span><span class="brand-word">NOVA</span></a><p>${t("footerAbout")}</p></div>
      <div><h3>${t("catalog")}</h3>${CATEGORIES.slice(0,5).map((c) => `<p><a href="#" data-view="catalog" data-category="${c.id}">${c.name[state.lang]}</a></p>`).join("")}</div>
      <div><h3>${t("customerCare")}</h3><p><a href="#delivery">${t("deliveryInfo")}</a></p><p><a href="#warranty">${t("warrantyInfo")}</a></p><p><a href="#about">${t("about")}</a></p></div>
      <div id="support"><h3>${t("contacts")}</h3><p>+998 71 200 07 70<br>hello@nova.uz<br>Tashkent, Uzbekistan</p><p>Mon–Sat · 09:00–20:00</p></div>
    </div><div class="footer-bottom">© 2026 NOVA TECH STORE · ${state.lang === "ru" ? "Демонстрационная версия" : "Demo storefront"} · UZS / USD</div></div></footer>`;
  }
  function homePage() {
    const popular = [...state.products].filter((p) => p.published).sort((a,b) => b.popular - a.popular).slice(0, 8);
    const newest = [...state.products].filter((p) => p.published).sort((a,b) => b.created - a.created).slice(0, 4);
    return `<main class="shell">
      <section class="hero"><div class="hero-copy"><div class="eyebrow">${t("heroEyebrow")} · NOVA</div><h1>${t("heroTitle")}</h1><p>${t("heroCopy")}</p><div class="hero-actions"><button class="button" data-view="catalog">${t("shopNow")}</button><button class="button ghost" data-view="catalog" data-category="phones">${t("explore")}</button></div></div><span class="hero-note">NOVA — TECH THAT MOVES WITH YOU</span></section>
      <section class="section"><div class="section-head"><div><h2>${t("categories")}</h2><p>${t("categorySub")}</p></div><a class="text-link" href="#" data-view="catalog">${t("all")}</a></div>
        <div class="category-grid">${CATEGORIES.slice(0, 10).map((c) => `<div class="category-card" data-view="catalog" data-category="${c.id}"><div><strong>${c.name[state.lang]}</strong><span>${state.products.filter((p) => p.category === c.id).length} ${t("products")}</span></div><span class="cat-icon">${c.icon}</span></div>`).join("")}</div>
      </section>
      <section class="section"><div class="section-head"><div><h2>${t("picks")}</h2><p>${t("picksSub")}</p></div><a class="text-link" href="#" data-view="catalog">${t("all")}</a></div><div class="product-grid">${popular.map(productCard).join("")}</div></section>
      <section class="section"><div class="section-head"><div><h2>${t("latest")}</h2><p>${t("picksSub")}</p></div></div><div class="product-grid">${newest.map(productCard).join("")}</div></section>
      <section class="section"><div class="section-head"><div><h2>${t("benefits")}</h2></div></div><div class="benefits">
        <div class="benefit"><span class="benefit-mark">01</span><strong>${t("delivery")}</strong><span>${t("deliveryCopy")}</span></div>
        <div class="benefit"><span class="benefit-mark">02</span><strong>${t("warranty")}</strong><span>${t("warrantyCopy")}</span></div>
        <div class="benefit"><span class="benefit-mark">03</span><strong>${t("payment")}</strong><span>${t("paymentCopy")}</span></div>
        <div class="benefit"><span class="benefit-mark">04</span><strong>${t("support")}</strong><span>${t("supportCopy")}</span></div>
      </div></section>
      <section class="section"><div class="section-head"><div><h2>${t("reviews")}</h2><p>${t("reviewsSub")}</p></div></div><div class="review-row">${state.reviews.filter((r) => r.published).slice(0,3).map((r) => `<article class="review-card"><div class="rating">${"★".repeat(r.rating)}</div><p>${escapeHtml(r.text)}</p><strong>${escapeHtml(r.name)}</strong><small>${escapeHtml(state.products.find((p) => p.id === r.productId)?.name || "NOVA")}</small></article>`).join("")}</div></section>
    </main>${footer()}`;
  }
  function filteredProducts() {
    const normalized = searchTerm.trim().toLocaleLowerCase();
    let list = state.products.filter((p) => p.published);
    if (view === "favorites") list = list.filter((p) => state.favorites.includes(p.id));
    if (selectedCategory) list = list.filter((p) => p.category === selectedCategory);
    if (normalized) list = list.filter((p) => `${p.name} ${p.brand} ${p.sku} ${p.shortSpec}`.toLocaleLowerCase().includes(normalized));
    if (filters.brands.length) list = list.filter((p) => filters.brands.includes(p.brand));
    if (filters.min) list = list.filter((p) => p.price >= Number(filters.min));
    if (filters.max) list = list.filter((p) => p.price <= Number(filters.max));
    if (filters.stock) list = list.filter((p) => p.stock > 0);
    if (filters.rating) list = list.filter((p) => p.rating >= 4);
    const sorters = {
      popular: (a,b) => b.popular - a.popular, priceAsc: (a,b) => a.price - b.price,
      priceDesc: (a,b) => b.price - a.price, new: (a,b) => b.created - a.created,
      discount: (a,b) => (b.oldPrice ? 1 - b.price / b.oldPrice : 0) - (a.oldPrice ? 1 - a.price / a.oldPrice : 0)
    };
    return list.sort(sorters[sortMode] || sorters.popular);
  }
  function catalogPage() {
    const list = filteredProducts();
    const brands = [...new Set(state.products.map((p) => p.brand))].sort();
    return `<main class="shell catalog-layout">
      <aside class="catalog-sidebar" id="catalog-sidebar">
        <div class="filter-group"><strong class="filter-title">${t("catalog")}</strong>
          <label class="filter-option"><input type="radio" name="category" value="" ${selectedCategory === "" ? "checked" : ""}>${t("allCategories")}</label>
          ${CATEGORIES.map((c) => `<label class="filter-option"><input type="radio" name="category" value="${c.id}" ${selectedCategory === c.id ? "checked" : ""}>${c.name[state.lang]}</label>`).join("")}
        </div>
        <div class="filter-group"><strong class="filter-title">${t("brand")}</strong>${brands.map((brand) => `<label class="filter-option"><input type="checkbox" name="brand" value="${escapeHtml(brand)}" ${filters.brands.includes(brand) ? "checked" : ""}>${escapeHtml(brand)}</label>`).join("")}</div>
        <div class="filter-group"><strong class="filter-title">${t("price")}, ${state.currency}</strong><div class="range-inputs"><input id="min-price" type="number" placeholder="min" value="${filters.min}" min="0"><input id="max-price" type="number" placeholder="max" value="${filters.max}" min="0"></div></div>
        <div class="filter-group"><label class="filter-option"><input type="checkbox" name="stock" ${filters.stock ? "checked" : ""}>${t("available")}</label><label class="filter-option"><input type="checkbox" name="rating" ${filters.rating ? "checked" : ""}>${t("rating")}</label></div>
        <button class="button ghost small" data-clear-filters>${t("clear")}</button>
      </aside>
      <section class="catalog-main"><div class="catalog-toolbar"><div><h1>${view === "favorites" ? t("favorites") : selectedCategory ? catName(selectedCategory) : t("catalog")}</h1><span>${list.length} ${t("products")}</span></div><div class="inline-control"><button class="button ghost small mobile-only" data-toggle-filters>${t("filters")}</button><label class="form-hint">${t("sort")}</label><select id="sort-select"><option value="popular" ${sortMode === "popular" ? "selected" : ""}>${t("sortPopular")}</option><option value="priceAsc" ${sortMode === "priceAsc" ? "selected" : ""}>${t("sortPriceAsc")}</option><option value="priceDesc" ${sortMode === "priceDesc" ? "selected" : ""}>${t("sortPriceDesc")}</option><option value="new" ${sortMode === "new" ? "selected" : ""}>${t("sortNew")}</option><option value="discount" ${sortMode === "discount" ? "selected" : ""}>${t("sortDiscount")}</option></select></div></div>
      ${list.length ? `<div class="product-grid">${list.map(productCard).join("")}</div>` : `<div class="empty-state"><strong>${t("empty")}</strong>${t("emptyCopy")}</div>`}
      </section></main>${footer()}`;
  }
  function modal(title, body, wide = false) {
    return `<div class="modal-backdrop" data-backdrop><section class="modal ${wide ? "wide" : ""}" role="dialog" aria-modal="true"><div class="modal-head"><h2>${title}</h2><button class="close-button" data-close aria-label="Close">×</button></div><div class="modal-body">${body}</div></section></div>`;
  }
  function productModal(product) {
    const specs = Object.entries(product.specs || {}).map(([key, value]) => `<li><span>${escapeHtml(key)}</span><strong>${escapeHtml(value)}</strong></li>`).join("");
    const reviews = state.reviews.filter((r) => r.productId === product.id && r.published);
    const related = state.products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 3);
    const credit = product.imageCredit ? `<p class="image-attribution"><a href="${escapeHtml(product.imageCredit)}" target="_blank" rel="noopener noreferrer">${escapeHtml(product.imageTitle || "Wikimedia Commons")}</a><br>${escapeHtml(product.imageArtist || "")} · ${escapeHtml(product.imageLicense || "")}</p>` : "";
    const body = `<div class="product-detail">
      <div class="detail-image">${imageMarkup(product.image, product.name, product.id)}</div>
      <div class="detail-body">
        <div class="product-brand">${escapeHtml(product.brand)} · ${escapeHtml(product.sku)}</div>
        <h2>${escapeHtml(product.name)}</h2>
        <div class="product-meta"><span class="rating">★ ${product.rating}</span><span>${product.reviews} ${state.lang === "ru" ? "отзывов" : "reviews"}</span><span class="stock">${product.stock ? t("inStock") : t("outStock")}</span></div>
        <p>${escapeHtml(product.shortSpec)}. Оригинальная техника NOVA с официальной гарантией. Быстрая доставка и помощь с настройкой.</p>
        <div class="detail-price">${money(product.price)} ${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span>` : ""}</div>
        <p class="form-hint">${t("installment")}: ${money(product.price / 12)} ${t("monthly")} · 12 ${state.lang === "ru" ? "месяцев" : "months"}</p>
        <p class="form-hint">${t("installmentNote")}</p>${credit}
        <ul class="spec-list">${specs}</ul>
        <div class="field"><label>Цвет / Color</label><select><option>Black</option><option>Silver</option><option>Blue</option></select></div>
        <div class="detail-actions"><button class="button" data-add="${product.id}">${t("add")}</button><button class="button ghost" data-favorite="${product.id}">${state.favorites.includes(product.id) ? "♥" : "♡"} ${t("favorites")}</button></div>
        <p>${reviews.length ? `${reviews.length} ${state.lang === "ru" ? "отзывов покупателей" : "customer reviews"}` : "Отзывы покупателей появятся после покупки."}</p>
        <div class="admin-card"><strong>Похожие товары</strong><ul class="spec-list">${related.map((item) => `<li><button class="text-link" data-open-product="${item.id}">${escapeHtml(item.name)}</button><strong>${money(item.price)}</strong></li>`).join("")}</ul></div>
      </div>
    </div>`;
    return modal(product.name, body, true);
  }
  function cartModal() {
    const entries = state.cart.map((entry) => ({ ...entry, product: state.products.find((p) => p.id === entry.productId) })).filter((e) => e.product);
    const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0);
    const promo = state.promos.find((p) => p.code === state.appliedPromo && p.active);
    const discount = promo ? Math.min(subtotal, promo.type === "fixed" ? promo.value : subtotal * promo.value / 100) : 0;
    const rows = entries.map(({ product, qty }) => `<div class="cart-row">${imageMarkup(product.image, product.name, product.id)}<div><strong>${escapeHtml(product.name)}</strong><small>${money(product.price)} · ${t("stock")}: ${product.stock}</small><div class="quantity"><button data-qty="${product.id}" data-delta="-1">−</button><span>${qty}</span><button data-qty="${product.id}" data-delta="1">+</button><button class="button ghost small" data-remove="${product.id}">${t("remove")}</button></div></div><strong>${money(product.price * qty)}</strong></div>`).join("");
    const recommendations = state.products.filter((product) => product.published && !state.cart.some((item) => item.productId === product.id)).sort((a,b) => b.popular - a.popular).slice(0,3);
    const remaining = Math.max(0, 1000000 - subtotal);
    const content = entries.length
      ? `<div class="cart-progress">${remaining ? `${t("deliveryUntil")} <strong>${money(remaining)}</strong>` : `<strong>${t("delivery")}</strong>`}<div class="progress-track"><span style="width:${Math.min(100, subtotal / 1000000 * 100)}%"></span></div></div>
        <div class="cart-items">${rows}</div>
        <div class="promo-row"><input id="promo-input" value="${escapeHtml(state.appliedPromo || "")}" placeholder="${t("promo")}"><button class="button ghost small" data-apply-promo>${t("apply")}</button></div>
        <div class="cart-totals"><div><span>${t("productsLabel")}</span><strong>${money(subtotal)}</strong></div>${discount ? `<div><span>${t("promo")}</span><strong>−${money(discount)}</strong></div>` : ""}<div class="cart-grand-total"><span>${t("total")}</span><strong>${money(subtotal - discount)}</strong></div></div>
        <button class="button ghost small" data-clear-cart>${t("clearCart")}</button>
        <section class="cart-recommendations"><h3>${t("cartRecommendation")}</h3><div class="cart-recommendation-grid">${recommendations.map((product) => `<article>${imageMarkup(product.image, product.name, product.id)}<strong>${escapeHtml(product.name)}</strong><span>${money(product.price)}</span><button class="button ghost small" data-add="${product.id}">${t("add")}</button></article>`).join("")}</div></section>`
      : `<div class="empty-state"><strong>${t("emptyCart")}</strong><p>${t("deliveryCopy")}</p><button class="button" data-close>${t("shopNow")}</button></div>
        <section class="cart-recommendations"><h3>${t("cartRecommendation")}</h3><div class="cart-recommendation-grid">${recommendations.map((product) => `<article>${imageMarkup(product.image, product.name, product.id)}<strong>${escapeHtml(product.name)}</strong><span>${money(product.price)}</span><button class="button ghost small" data-add="${product.id}">${t("add")}</button></article>`).join("")}</div></section>`;
    return `<div class="modal-backdrop cart-backdrop" data-backdrop><section class="cart-drawer" role="dialog" aria-modal="true"><header class="cart-drawer-head"><div><h2>${t("cart")}</h2><span>${state.cart.reduce((sum,item) => sum + item.qty,0)} ${t("products")}</span></div><button class="close-button" data-close aria-label="Close">×</button></header><div class="cart-drawer-body">${content}</div>${entries.length ? `<footer class="cart-drawer-footer"><div><span>${t("total")}</span><strong>${money(subtotal - discount)}</strong></div><button class="button" data-checkout>${t("checkout")}</button></footer>` : ""}</section></div>`;
  }
  function checkoutModal() {
    const user = state.currentUser || {};
    return modal(t("checkout"), `<form id="checkout-form"><div class="field-grid">
      <div class="field"><label>${t("name")} *</label><input name="name" required value="${escapeHtml(user.name || "")}"></div>
      <div class="field"><label>${t("phone")} *</label><input name="phone" required type="tel" placeholder="+998 90 123 45 67"></div>
      <div class="field"><label>${t("email")}</label><input name="email" type="email" value="${escapeHtml(user.email || "")}"></div>
      <div class="field"><label>${t("city")} *</label><input name="city" required value="Tashkent"></div>
      <div class="field full"><label>${t("address")} *</label><input name="address" required></div>
      <div class="field"><label>${t("deliveryMethod")}</label><select name="delivery"><option>Courier — 1–2 days</option><option>Pickup point</option><option>Same-day delivery — Tashkent</option></select></div>
      <div class="field"><label>${t("paymentMethod")}</label><select name="payment"><option value="Cash">${t("cash")}</option><option value="Card transfer">${t("card")}</option><option value="Pay on delivery">${t("upon")}</option><option value="installment-3">${t("installment")} · 3 ${state.lang === "ru" ? "месяца" : "months"}</option><option value="installment-6">${t("installment")} · 6 ${state.lang === "ru" ? "месяцев" : "months"}</option><option value="installment-12">${t("installment")} · 12 ${state.lang === "ru" ? "месяцев" : "months"}</option></select><small class="form-hint">${t("installmentNote")}</small><small class="form-hint" data-installment-preview></small></div>
      <div class="field full"><label>${t("comment")}</label><textarea name="comment"></textarea></div>
      </div><div class="form-footer"><span class="form-hint">${t("total")}: <strong>${money(cartTotal())}</strong></span><button class="button" type="submit">${t("placeOrder")}</button></div></form>`);
  }
  function cartTotal() {
    const subtotal = state.cart.reduce((sum, entry) => sum + (state.products.find((p) => p.id === entry.productId)?.price || 0) * entry.qty, 0);
    const promo = state.promos.find((p) => p.code === state.appliedPromo && p.active);
    if (!promo) return subtotal;
    return Math.max(0, subtotal - Math.min(subtotal, promo.type === "fixed" ? promo.value : subtotal * promo.value / 100));
  }
  function accountModal() {
    if (state.currentUser) {
      const isCustomer = state.currentUser.role === "customer";
      const orders = state.orders.filter((order) => order.email === state.currentUser.email);
      return modal(`${t("welcome")}, ${escapeHtml(state.currentUser.name)}`, `<p class="form-hint">${t("role")}: <span class="role-pill">${escapeHtml(roleName(state.currentUser.role))}</span></p>${isCustomer ? `<h3>${t("orders")}</h3>${orders.length ? orders.map((o) => `<div class="cart-row"><div></div><div><strong>${escapeHtml(o.id)} · ${statusName(o.status)}</strong><small>${o.created ? new Date(o.created).toLocaleDateString() : ""}</small></div><strong>${money(o.total)}</strong></div>`).join("") : `<p>${t("noOrders")}</p>`}` : `<p>${t("roleAccess")}</p><button class="button" data-admin>${t("admin")}</button>`}<div class="form-footer"><button class="button ghost" data-logout>${t("logout")}</button>${!isCustomer ? `<button class="button" data-admin>${t("admin")}</button>` : ""}</div>`);
    }
    const demoAccounts = USERS.map((user) => `<div class="demo-account"><div><strong>${escapeHtml(roleName(user.role))}</strong><small>${escapeHtml(user.email)}</small><small>${t("demoPassword")}: <b>${escapeHtml(user.password)}</b></small></div><button class="button small" type="button" data-demo-login="${user.role}">${t("demoLoginAs")}</button></div>`).join("");
    return modal(t("signIn"), `<form id="login-form"><div class="field"><label>${t("email")}</label><input name="email" type="email" required value="customer@techstore.uz"></div><div class="field"><label>${t("password")}</label><input name="password" type="password" required value="Client123"></div><div class="form-footer"><button class="button" type="submit">${t("signIn")}</button><button class="button ghost" type="button" data-signup>${t("signUp")}</button></div></form><hr><h3>${t("demoTitle")}</h3><p class="form-hint">Нажмите кнопку у нужной роли — логин и пароль вводить не нужно.</p><div class="demo-account-list">${demoAccounts}</div><p class="form-hint">${t("roleAccess")} Demo data is stored in this browser only.</p>`);
  }
  function adminPage() {
    const role = state.currentUser?.role;
    const allowed = PERMISSIONS[role] || [];
    if (role === "customer" || !role) return `<main class="shell admin-page"><div class="empty-state"><strong>${t("signIn")}</strong><button class="button" data-account>${t("signIn")}</button></div></main>${footer()}`;
    if (!allowed.includes(adminTab)) adminTab = allowed[0] || "overview";
    const tabs = allowed.map((tab) => `<button class="tab ${adminTab === tab ? "active" : ""}" data-admin-tab="${tab}">${t(tab === "products" ? "manageProducts" : tab)}</button>`).join("");
    return `<main class="shell admin-page">
      <div class="admin-top"><div><h1>${t("admin")}</h1><p>${escapeHtml(state.currentUser.name)} · ${escapeHtml(roleName(role))}</p></div><div class="admin-tools"><button class="button ghost small" data-export-json>${t("export")}</button><button class="button ghost small" data-import-json>${t("import")}</button><button class="button ghost small" data-reset>${t("reset")}</button><button class="button small" data-logout>${t("logout")}</button></div></div>
      <div class="tabs">${tabs}</div>${adminContent(adminTab)}
    </main>${footer()}`;
  }
  function adminContent(tab) {
    if (tab === "overview") {
      const revenue = state.orders.filter((o) => !["new","cancelled"].includes(o.status)).reduce((sum,o) => sum + o.total, 0);
      const low = state.products.filter((p) => p.stock <= 5).length;
      const avg = state.orders.length ? state.orders.reduce((s,o) => s + o.total,0) / state.orders.length : 0;
      return `<div class="stat-grid"><div class="stat-card"><span>${t("revenue")}</span><strong>${money(revenue)}</strong></div><div class="stat-card"><span>${t("orders")}</span><strong>${state.orders.length}</strong></div><div class="stat-card"><span>${t("customers")}</span><strong>${state.customers.length}</strong></div><div class="stat-card"><span>${t("productsLabel")}</span><strong>${state.products.length}</strong></div><div class="stat-card"><span>${t("lowStock")}</span><strong>${low}</strong></div><div class="stat-card"><span>${t("average")}</span><strong>${money(avg)}</strong></div><div class="stat-card"><span>${t("orders")} · ${t("orderCreated")}</span><strong>${state.orders.filter((o) => o.status === "new").length}</strong></div><div class="stat-card"><span>${t("promos")}</span><strong>${state.promos.filter((p) => p.active).length}</strong></div></div>
      <div class="admin-card"><h3>${t("orders")} · ${state.lang === "ru" ? "последние заказы" : "recent orders"}</h3>${orderTable(state.orders.slice().sort((a,b) => b.created - a.created).slice(0,8))}</div>`;
    }
    if (tab === "products") return `<div class="admin-card"><div class="admin-top"><h3>${t("manageProducts")} (${state.products.length})</h3><button class="button small" data-add-product>${t("addProduct")}</button></div><div class="table-wrap"><table><thead><tr><th>SKU / ${t("productsLabel")}</th><th>${t("brand")}</th><th>${t("price")}</th><th>${t("stock")}</th><th>${t("status")}</th><th></th></tr></thead><tbody>${state.products.map((p) => `<tr><td><strong>${escapeHtml(p.name)}</strong><br><span class="form-hint">${p.sku} · ${catName(p.category)}</span></td><td>${escapeHtml(p.brand)}</td><td>${money(p.price)}</td><td>${p.stock}</td><td>${p.published ? "Published" : "Hidden"}</td><td><div class="row-actions"><button class="button ghost small" data-edit-product="${p.id}">${t("edit")}</button><button class="button danger small" data-delete-product="${p.id}">×</button></div></td></tr>`).join("")}</tbody></table></div></div>`;
    if (tab === "orders") return `<div class="admin-card"><h3>${t("orders")} (${state.orders.length})</h3><div class="inline-control" style="margin-bottom:12px"><input id="order-search" placeholder="${t("search")}" /><select id="order-status-filter"><option value="">${t("status")}: —</option>${STATUS_VALUES.map((v,i) => `<option value="${v}">${t(STATUS_KEYS[i])}</option>`).join("")}</select></div>${orderTable(state.orders.slice().sort((a,b) => b.created - a.created), true)}</div>`;
    if (tab === "customers") return `<div class="admin-card"><h3>${t("customers")} (${state.customers.length})</h3><div class="table-wrap"><table><thead><tr><th>${t("user")}</th><th>${t("email")}</th><th>${t("phone")}</th><th>${t("orders")}</th><th>${t("revenue")}</th><th>Joined</th></tr></thead><tbody>${state.customers.map((c) => { const orders = state.orders.filter((o) => o.email === c.email); return `<tr><td><strong>${escapeHtml(c.name)}</strong></td><td>${escapeHtml(c.email)}</td><td>${escapeHtml(c.phone)}</td><td>${orders.length}</td><td>${money(orders.reduce((s,o) => s + o.total,0))}</td><td>${new Date(c.joined).toLocaleDateString()}</td></tr>`; }).join("")}</tbody></table></div></div>`;
    if (tab === "inventory") return inventoryContent();
    if (tab === "sales") return salesContent();
    if (tab === "promos") return promosContent();
    if (tab === "finance") return financeContent();
    return `<div class="empty-state">${t("empty")}</div>`;
  }
  function orderTable(orders, full = false) {
    if (!orders.length) return `<div class="empty-state">${t("noOrders")}</div>`;
    return `<div class="table-wrap"><table><thead><tr><th>${t("order")}</th><th>${t("user")}</th><th>${t("city")}</th><th>${t("total")}</th><th>${t("status")}</th>${full ? `<th>${t("paymentMethod")}</th><th>${t("comment")}</th>` : ""}</tr></thead><tbody>${orders.map((o) => `<tr><td><strong>${escapeHtml(o.id)}</strong><br><span class="form-hint">${new Date(o.created).toLocaleDateString()}</span></td><td>${escapeHtml(o.customer)}<br><span class="form-hint">${escapeHtml(o.phone || o.email)}</span>${full ? `<br><button class="text-link" data-order-detail="${o.id}">Details</button>` : ""}</td><td>${escapeHtml(o.city || "—")}</td><td>${money(o.total)}</td><td><select data-order-status="${o.id}">${STATUS_VALUES.map((v,i) => `<option value="${v}" ${o.status === v ? "selected" : ""}>${t(STATUS_KEYS[i])}</option>`).join("")}</select></td>${full ? `<td>${escapeHtml(o.payment || "")}</td><td><input data-order-note="${o.id}" placeholder="Manager note" value="${escapeHtml(o.managerNote || "")}"></td>` : ""}</tr>`).join("")}</tbody></table></div>`;
  }
  function inventoryContent() {
    return `<div class="admin-card"><div class="admin-top"><h3>${t("inventory")}</h3><span class="form-hint">${t("lowStock")}: ${state.products.filter((p) => p.stock <= 5).length}</span></div><div class="inline-control" style="margin-bottom:14px"><select id="stock-product">${state.products.map((p) => `<option value="${p.id}">${escapeHtml(p.name)} (${p.stock})</option>`).join("")}</select><input id="stock-qty" type="number" min="1" value="1" style="width:80px"><button class="button small" data-stock-move="receive">${t("receive")}</button><button class="button danger small" data-stock-move="writeoff">${t("writeoff")}</button></div><div class="table-wrap"><table><thead><tr><th>${t("productsLabel")}</th><th>SKU</th><th>${t("stock")}</th><th>${t("status")}</th></tr></thead><tbody>${state.products.slice().sort((a,b) => a.stock-b.stock).map((p) => `<tr><td><strong>${escapeHtml(p.name)}</strong></td><td>${p.sku}</td><td>${p.stock}</td><td>${p.stock <= 5 ? `<span style="color:#c44">Low</span>` : `<span class="stock">OK</span>`}</td></tr>`).join("")}</tbody></table></div><h3 style="margin-top:20px">${state.lang === "ru" ? "История движения" : "Stock movement history"}</h3>${state.stockHistory.length ? `<div class="table-wrap"><table><thead><tr><th>Date</th><th>${t("productsLabel")}</th><th>Type</th><th>${t("quantity")}</th></tr></thead><tbody>${state.stockHistory.slice().reverse().slice(0,20).map((e) => `<tr><td>${new Date(e.date).toLocaleString()}</td><td>${escapeHtml(e.name)}</td><td>${e.type === "receive" ? t("receive") : t("writeoff")}</td><td>${e.qty}</td></tr>`).join("")}</tbody></table></div>` : `<p class="form-hint">No stock movements recorded yet.</p>`}</div>`;
  }
  function salesContent() {
    const products = state.products.filter((product) => product.published && product.stock > 0);
    const sales = state.orders.filter((order) => order.source === "pos").sort((a,b) => b.created - a.created).slice(0,10);
    return `<div class="admin-card"><h3>${t("recordSale")}</h3><p class="form-hint">${t("saleNote")}</p>
      <form id="sale-form"><div class="field-grid">
        <div class="field full"><label>${t("productsLabel")} *</label><select name="productId" required ${products.length ? "" : "disabled"}>${products.length ? products.map((product) => `<option value="${product.id}">${escapeHtml(product.name)} · ${money(product.price)} · ${t("stock")}: ${product.stock}</option>`).join("") : `<option value="">${t("outStock")}</option>`}</select></div>
        <div class="field"><label>${t("quantity")} *</label><input name="quantity" type="number" min="1" step="1" value="1" required></div>
        <div class="field"><label>${t("name")} *</label><input name="name" required value="${t("retailCustomer")}"></div>
        <div class="field"><label>${t("phone")}</label><input name="phone" type="tel"></div>
        <div class="field"><label>${t("email")}</label><input name="email" type="email"></div>
        <div class="field full"><label>${t("paymentMethod")}</label><select name="payment"><option value="Cash">${t("cash")}</option><option value="Card transfer">${t("card")}</option><option value="installment-3">${t("installment")} · 3 ${state.lang === "ru" ? "месяца" : "months"}</option><option value="installment-6">${t("installment")} · 6 ${state.lang === "ru" ? "месяцев" : "months"}</option><option value="installment-12">${t("installment")} · 12 ${state.lang === "ru" ? "месяцев" : "months"}</option></select></div>
      </div><div class="form-footer"><span class="form-hint">${t("saleNote")}</span><button class="button" type="submit" ${products.length ? "" : "disabled"}>${t("recordSale")}</button></div></form></div>
      <div class="admin-card"><h3>${t("recentSales")}</h3>${sales.length ? `<div class="table-wrap"><table><thead><tr><th>${t("order")}</th><th>${t("user")}</th><th>${t("productsLabel")}</th><th>${t("paymentMethod")}</th><th>${t("total")}</th></tr></thead><tbody>${sales.map((sale) => `<tr><td><strong>${escapeHtml(sale.id)}</strong><br><span class="form-hint">${new Date(sale.created).toLocaleString()}</span></td><td>${escapeHtml(sale.customer)}<br><span class="form-hint">${escapeHtml(sale.phone || "")}</span></td><td>${sale.items.map((item) => `${escapeHtml(item.name)} × ${item.qty}`).join("<br>")}</td><td>${escapeHtml(sale.payment)}</td><td>${money(sale.total)}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty-state">${t("noOrders")}</div>`}</div>`;
  }
  function promosContent() {
    return `<div class="admin-card"><div class="admin-top"><h3>${t("promos")} (${state.promos.length})</h3><button class="button small" data-add-promo>+ ${t("addProduct")}</button></div><div class="table-wrap"><table><thead><tr><th>Code</th><th>Type</th><th>Value</th><th>Min order</th><th>Usage</th><th>Ends</th><th>Active</th></tr></thead><tbody>${state.promos.map((p) => `<tr><td><strong>${escapeHtml(p.code)}</strong></td><td>${p.type}</td><td>${p.type === "percent" ? `${p.value}%` : money(p.value)}</td><td>${money(p.minOrder)}</td><td>${p.used}/${p.limit}</td><td>${p.ends}</td><td><input type="checkbox" data-promo-active="${escapeHtml(p.code)}" ${p.active ? "checked" : ""}></td></tr>`).join("")}</tbody></table></div></div>`;
  }
  function financeContent() {
    const completed = state.orders.filter((o) => ["delivered","shipping"].includes(o.status));
    const gross = completed.reduce((s,o) => s + o.total,0);
    const unitCost = completed.reduce((s,o) => s + o.items.reduce((x,item) => x + item.price * item.qty * .72,0),0);
    return `<div class="stat-grid"><div class="stat-card"><span>${t("revenue")}</span><strong>${money(gross)}</strong></div><div class="stat-card"><span>${t("sold")}</span><strong>${completed.reduce((s,o) => s + o.items.reduce((x,i) => x+i.qty,0),0)}</strong></div><div class="stat-card"><span>${state.lang === "ru" ? "Расчётная себестоимость" : "Estimated cost"}</span><strong>${money(unitCost)}</strong></div><div class="stat-card"><span>${state.lang === "ru" ? "Расчётная прибыль" : "Estimated margin"}</span><strong>${money(gross-unitCost)}</strong></div></div><div class="admin-card"><div class="admin-top"><h3>${t("finance")} · ${t("orders")}</h3><button class="button ghost small" data-export-csv>Export CSV</button></div>${orderTable(completed,true)}<p class="form-hint">* Cost and margin are demo estimates (72% of item price), not accounting records.</p></div>`;
  }
  function render() {
    document.documentElement.lang = state.lang === "uzc" ? "uz-Cyrl" : state.lang;
    const content = view === "admin" ? adminPage() : view === "catalog" || view === "favorites" ? catalogPage() : homePage();
    app.innerHTML = `${header()}${content}`;
    hydrateImages();
    bindGlobalListeners();
  }
  function cleanMetadata(value) {
    return String(value || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim().slice(0, 180);
  }
  async function findProductImage(product) {
    const params = new URLSearchParams({
      action: "query", generator: "search", gsrsearch: product.name, gsrnamespace: "6",
      gsrlimit: "10", prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "720",
      format: "json", origin: "*"
    });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { signal: controller.signal });
      if (!response.ok) throw new Error(`Wikimedia Commons returned HTTP ${response.status}`);
      const data = await response.json();
      const modelName = product.name.toLowerCase().replace(/\d+(?:\.\d+)?\s*[″"]/g, "").replace(/\+/g, " plus ");
      const terms = modelName.replace(product.brand.toLowerCase(), "").match(/[a-z0-9]+/g)
        ?.filter((term) => term.length >= 2 && !["the","series","gen","inch","wireless","edition","black","silver","blue","white","gb","tb"].includes(term)) || [];
      const modelNumbers = terms.filter((term) => /\d/.test(term));
      const variants = ["plus","pro","max","ultra","fe","mini","air","classic","slim","fold","flip","lite"];
      const candidates = Object.values(data.query?.pages || []).map((page) => {
        const title = String(page.title || "");
        const titleTokens = title.toLowerCase().replace(/\+/g, " plus ").match(/[a-z0-9]+/g) || [];
        const score = terms.filter((term) => titleTokens.includes(term)).length;
        const wrongVariant = variants.some((variant) => titleTokens.includes(variant) && !terms.includes(variant));
        const wrongModelNumber = modelNumbers.some((number) => !titleTokens.includes(number));
        const info = page.imageinfo?.[0];
        return { title, score, wrongVariant, wrongModelNumber, info };
      }).filter((candidate) => {
        const title = candidate.title.toLowerCase();
        return candidate.info?.thumburl && candidate.score >= Math.min(2, terms.length) && !candidate.wrongVariant && !candidate.wrongModelNumber &&
          !/(logo|icon|wallpaper|diagram|map|poster)/.test(title);
      }).sort((a, b) => b.score - a.score);
      const selected = candidates[0];
      if (!selected) {
        product.imageResolved = true;
        product.imageSearchVersion = IMAGE_SEARCH_VERSION;
        product.image = "";
        return false;
      }
      const metadata = selected.info.extmetadata || {};
      product.image = selected.info.thumburl;
      product.imageResolved = true;
      product.imageSearchVersion = IMAGE_SEARCH_VERSION;
      product.imageTitle = selected.title.replace(/^File:/, "");
      product.imageCredit = selected.info.descriptionurl || selected.info.url;
      product.imageArtist = cleanMetadata(metadata.Artist?.value || metadata.Credit?.value);
      product.imageLicense = cleanMetadata(metadata.LicenseShortName?.value);
      document.querySelectorAll("img[data-product-id]").forEach((img) => {
        if (img.dataset.productId === product.id) img.src = product.image;
      });
      return true;
    } finally {
      clearTimeout(timeout);
    }
  }
  async function resolveProductImages() {
    const pending = state.products.filter((product) => !product.imageResolved);
    let cursor = 0;
    let changed = false;
    const worker = async () => {
      while (cursor < pending.length) {
        const product = pending[cursor++];
        try {
          await findProductImage(product);
          changed = true;
        } catch (error) {
          console.warn(`Could not find a Commons photo for ${product.name}`, error);
        }
      }
    };
    await Promise.all(Array.from({ length: 4 }, worker));
    if (changed) save();
  }
  async function hydrateImages() {
    const images = [...app.querySelectorAll("img[data-image-key]")];
    if (!images.length) return;
    try {
      const db = await openDB();
      await Promise.all(images.map((img) => new Promise((resolve, reject) => {
        const request = db.transaction("images", "readonly").objectStore("images").get(img.dataset.imageKey);
        request.onsuccess = () => {
          if (request.result) {
            const url = URL.createObjectURL(request.result);
            imageObjectUrls.push(url);
            img.src = url;
          } else {
            console.error(`Uploaded image ${img.dataset.imageKey} is missing from IndexedDB.`);
          }
          resolve();
        };
        request.onerror = () => reject(request.error);
      })));
      db.close();
    } catch (error) {
      console.error("Could not load uploaded product images from IndexedDB", error);
    }
  }
  function openModal(html) {
    document.querySelectorAll(".modal-backdrop").forEach((el) => el.remove());
    document.body.insertAdjacentHTML("beforeend", html);
    const backdrop = document.body.lastElementChild;
    backdrop?.addEventListener("click", (event) => {
      const target = event.target.closest("button");
      if (!target || !backdrop.contains(target)) {
        if (event.target === backdrop) backdrop.remove();
        return;
      }
      if (target.matches("[data-close]")) { backdrop.remove(); return; }
      if (target.dataset.add) { event.stopPropagation(); addToCart(target.dataset.add); return; }
      if (target.dataset.favorite) { event.stopPropagation(); toggleFavorite(target.dataset.favorite); return; }
      if (target.dataset.openProduct) { showProduct(target.dataset.openProduct); return; }
      if (target.matches("[data-fill-demo]")) {
        const user = state.users.find((item) => item.role === backdrop.querySelector("#demo-role")?.value);
        if (user) {
          backdrop.querySelector('#login-form [name="email"]').value = user.email;
          backdrop.querySelector('#login-form [name="password"]').value = user.password;
        }
        return;
      }
      if (target.dataset.demoLogin) {
        const user = state.users.find((item) => item.role === target.dataset.demoLogin);
        if (!user) return notify("Демо-роль не найдена.");
        state.currentUser = { email: user.email, name: user.name, role: user.role };
        save(); backdrop.remove();
        if (user.role !== "customer") { view = "admin"; adminTab = PERMISSIONS[user.role][0]; }
        render(); return;
      }
      if (target.matches("[data-signup]")) { openModal(signupModal()); return; }
      if (target.matches("[data-logout]")) {
        state.currentUser = null; view = "home"; save(); backdrop.remove(); render(); return;
      }
      if (target.matches("[data-admin]")) {
        backdrop.remove(); view = "admin"; adminTab = "overview"; render(); return;
      }
      if (target.dataset.qty) {
        const entry = state.cart.find((item) => item.productId === target.dataset.qty);
        const product = state.products.find((item) => item.id === target.dataset.qty);
        if (!entry || !product) return;
        entry.qty = Math.max(0, Math.min(product.stock, entry.qty + Number(target.dataset.delta)));
        state.cart = state.cart.filter((item) => item.qty > 0);
        save(); backdrop.remove(); render(); openModal(cartModal()); return;
      }
      if (target.dataset.remove) {
        state.cart = state.cart.filter((item) => item.productId !== target.dataset.remove);
        save(); backdrop.remove(); render(); openModal(cartModal()); return;
      }
      if (target.matches("[data-clear-cart]")) {
        state.cart = []; state.appliedPromo = null; save(); backdrop.remove(); render(); openModal(cartModal()); return;
      }
      if (target.matches("[data-apply-promo]")) {
        const code = backdrop.querySelector("#promo-input").value.trim().toUpperCase();
        const promo = state.promos.find((item) => item.code === code && item.active && item.used < item.limit && item.ends >= new Date().toISOString().slice(0,10));
        if (!promo) return notify("Промокод недействителен или завершил действие.");
        if (cartSubtotal() < promo.minOrder) return notify(`Минимальная сумма заказа: ${money(promo.minOrder)}`);
        state.appliedPromo = code; save(); backdrop.remove(); openModal(cartModal()); notify("Промокод применён."); return;
      }
      if (target.matches("[data-checkout]")) { backdrop.remove(); openModal(checkoutModal()); return; }
    });
    backdrop?.querySelector("#login-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const email = String(data.get("email")).trim().toLowerCase();
      const user = state.users.find((item) => item.email.toLowerCase() === email && item.password === data.get("password"));
      if (!user) return notify("Неверный email или пароль.");
      state.currentUser = { email: user.email, name: user.name, role: user.role };
      save(); backdrop.remove();
      if (user.role !== "customer") { view = "admin"; adminTab = PERMISSIONS[user.role][0]; }
      render();
    });
    backdrop?.querySelector("#checkout-form")?.addEventListener("submit", submitOrder);
    backdrop?.querySelector("#signup-form")?.addEventListener("submit", submitSignup);
    backdrop?.querySelector('#checkout-form [name="payment"]')?.addEventListener("change", (event) => {
      const months = Number(event.target.value.split("-")[1]) || 0;
      const preview = backdrop.querySelector("[data-installment-preview]");
      if (preview) preview.textContent = months ? `${money(cartTotal() / months)} ${t("monthly")} · ${t("installmentNote")}` : "";
    });
  }
  function showProduct(id) {
    const product = state.products.find((p) => p.id === id);
    if (!product) return;
    currentProductId = id;
    const html = productModal(product);
    openModal(html);
  }
  function addToCart(id) {
    const product = state.products.find((p) => p.id === id);
    if (!product || product.stock < 1) return notify(t("outStock"));
    const item = state.cart.find((entry) => entry.productId === id);
    if (item) {
      if (item.qty >= product.stock) return notify(t("outStock"));
      item.qty += 1;
    } else state.cart.push({ productId: id, qty: 1 });
    document.querySelectorAll(".modal-backdrop").forEach((el) => el.remove());
    save(); render(); notify(t("toCart"));
  }
  function toggleFavorite(id) {
    state.favorites = state.favorites.includes(id) ? state.favorites.filter((item) => item !== id) : [...state.favorites, id];
    const openProductId = currentProductId;
    document.querySelectorAll(".modal-backdrop").forEach((el) => el.remove());
    save(); render();
    if (openProductId) { currentProductId = ""; showProduct(openProductId); }
  }
  function bindGlobalListeners() {
    document.getElementById("search-form")?.addEventListener("submit", (event) => {
      event.preventDefault(); searchTerm = document.getElementById("search-input").value; view = "catalog"; selectedCategory = ""; render();
    });
    document.getElementById("lang-select")?.addEventListener("change", (event) => { state.lang = event.target.value; save(); render(); });
    document.querySelector("[data-currency]")?.addEventListener("click", () => { state.currency = state.currency === "UZS" ? "USD" : "UZS"; save(); render(); });
    document.querySelectorAll("[data-view]").forEach((el) => el.addEventListener("click", (event) => {
      event.preventDefault(); view = el.dataset.view;
      if (el.dataset.category !== undefined) selectedCategory = el.dataset.category;
      else if (view === "home") selectedCategory = "";
      render(); window.scrollTo({ top: 0, behavior: "smooth" });
    }));
    document.querySelectorAll("[data-open-product]").forEach((el) => el.addEventListener("click", () => showProduct(el.dataset.openProduct)));
    document.querySelectorAll("[data-add]").forEach((el) => el.addEventListener("click", (event) => { event.stopPropagation(); addToCart(el.dataset.add); }));
    document.querySelectorAll("[data-favorite]").forEach((el) => el.addEventListener("click", (event) => { event.stopPropagation(); toggleFavorite(el.dataset.favorite); }));
    document.querySelector("[data-open-cart]")?.addEventListener("click", () => openModal(cartModal()));
    document.querySelectorAll("[data-account]").forEach((el) => el.addEventListener("click", () => openModal(accountModal())));
    document.querySelectorAll("[data-toggle-filters]").forEach((el) => el.addEventListener("click", () => document.getElementById("catalog-sidebar")?.classList.toggle("mobile-open")));
    document.getElementById("sort-select")?.addEventListener("change", (event) => { sortMode = event.target.value; render(); });
    document.querySelectorAll('input[name="category"]').forEach((el) => el.addEventListener("change", () => { selectedCategory = el.value; render(); }));
    document.querySelectorAll('input[name="brand"]').forEach((el) => el.addEventListener("change", () => { filters.brands = [...document.querySelectorAll('input[name="brand"]:checked')].map((item) => item.value); render(); }));
    document.querySelectorAll('input[name="stock"], input[name="rating"]').forEach((el) => el.addEventListener("change", () => { filters[el.name] = el.checked; render(); }));
    ["min-price","max-price"].forEach((id) => document.getElementById(id)?.addEventListener("change", () => {
      filters.min = document.getElementById("min-price").value; filters.max = document.getElementById("max-price").value; render();
    }));
    document.querySelector("[data-clear-filters]")?.addEventListener("click", () => { filters = { brands: [], min: "", max: "", stock: false, rating: false }; selectedCategory = ""; searchTerm = ""; render(); });
    document.querySelectorAll("[data-admin-tab]").forEach((el) => el.addEventListener("click", () => { adminTab = el.dataset.adminTab; render(); }));
    document.querySelectorAll("[data-order-status]").forEach((el) => el.addEventListener("change", () => changeOrderStatus(el.dataset.orderStatus, el.value)));
    document.querySelectorAll("[data-order-note]").forEach((el) => el.addEventListener("change", () => {
      const order = state.orders.find((o) => o.id === el.dataset.orderNote);
      if (order) { order.managerNote = el.value; order.history.push(`Manager note updated · ${new Date().toLocaleString()}`); save(); }
    }));
    document.querySelectorAll("[data-order-detail]").forEach((el) => el.addEventListener("click", () => {
      const order = state.orders.find((o) => o.id === el.dataset.orderDetail);
      if (order) openModal(modal(`${t("order")} ${order.id}`, `<p><strong>${escapeHtml(order.customer)}</strong><br>${escapeHtml(order.email)} · ${escapeHtml(order.phone || "")}</p><p>${escapeHtml(order.address || "")}, ${escapeHtml(order.city || "")}</p><h3>${t("productsLabel")}</h3>${order.items.map((item) => `<p>${escapeHtml(item.name)} × ${item.qty} — ${money(item.price * item.qty)}</p>`).join("")}<p><strong>${t("total")}: ${money(order.total)}</strong></p><h3>History</h3><ul>${(order.history || []).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`));
    }));
    document.querySelectorAll("[data-edit-product]").forEach((el) => el.addEventListener("click", () => openProductForm(el.dataset.editProduct)));
    document.querySelector("[data-add-product]")?.addEventListener("click", () => openProductForm(""));
    document.querySelectorAll("[data-delete-product]").forEach((el) => el.addEventListener("click", () => {
      const product = state.products.find((p) => p.id === el.dataset.deleteProduct);
      if (product && confirm(`Удалить «${product.name}»?`)) { state.products = state.products.filter((p) => p.id !== product.id); save(); render(); }
    }));
    document.querySelectorAll("[data-stock-move]").forEach((el) => el.addEventListener("click", () => moveStock(el.dataset.stockMove)));
    document.querySelectorAll("[data-promo-active]").forEach((el) => el.addEventListener("change", () => { const promo = state.promos.find((p) => p.code === el.dataset.promoActive); if (promo) { promo.active = el.checked; save(); } }));
    document.querySelector("[data-add-promo]")?.addEventListener("click", addPromo);
    document.querySelector("[data-export-json]")?.addEventListener("click", exportJSON);
    document.querySelector("[data-import-json]")?.addEventListener("click", importJSON);
    document.querySelector("[data-export-csv]")?.addEventListener("click", exportCSV);
    document.querySelector("[data-reset]")?.addEventListener("click", () => {
      if (confirm("Восстановить исходные демонстрационные данные? Текущие изменения будут заменены.")) {
        const user = state.currentUser; state = makeSeedState(); state.currentUser = user; save(); render(); notify("Демо-данные восстановлены.");
      }
    });
    document.getElementById("order-search")?.addEventListener("input", filterOrderRows);
    document.getElementById("order-status-filter")?.addEventListener("change", filterOrderRows);
    document.getElementById("sale-form")?.addEventListener("submit", recordSale);
  }
  function cartSubtotal() {
    return state.cart.reduce((sum, entry) => sum + (state.products.find((p) => p.id === entry.productId)?.price || 0) * entry.qty, 0);
  }
  function submitOrder(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!state.cart.length) return notify(t("emptyCart"));
    for (const entry of state.cart) {
      const product = state.products.find((p) => p.id === entry.productId);
      if (!product || product.stock < entry.qty) return notify(`Недостаточно товара: ${product?.name || entry.productId}`);
    }
    const email = data.email || `guest-${Date.now()}@nova.uz`;
    const installmentMonths = /^installment-(3|6|12)$/.test(data.payment) ? Number(data.payment.split("-")[1]) : 0;
    const payment = installmentMonths ? `${t("installment")} · ${installmentMonths} ${state.lang === "ru" ? "месяцев" : "months"}` : data.payment;
    const order = {
      id: `NV-${Date.now().toString().slice(-7)}`, customer: data.name, email, phone: data.phone, city: data.city, address: data.address,
      items: state.cart.map((entry) => { const p = state.products.find((x) => x.id === entry.productId); return { productId: p.id, name: p.name, price: p.price, qty: entry.qty }; }),
      total: cartTotal(), status: "new", stockReserved: false, payment, installmentMonths,
      monthlyPayment: installmentMonths ? Math.ceil(cartTotal() / installmentMonths) : null,
      delivery: data.delivery, comment: data.comment, created: Date.now(), managerNote: "", history: ["Заказ оформлен · " + new Date().toLocaleString()]
    };
    state.orders.unshift(order);
    if (!state.customers.some((c) => c.email === email)) state.customers.push({ id: `customer-${Date.now()}`, name: data.name, email, phone: data.phone, joined: Date.now(), status: "active" });
    if (state.appliedPromo) { const promo = state.promos.find((p) => p.code === state.appliedPromo); if (promo) promo.used += 1; }
    state.cart = []; state.appliedPromo = null;
    save(); document.querySelector(".modal-backdrop")?.remove(); render(); notify(`${t("orderDone")} · ${order.id}`);
  }
  function recordSale(event) {
    event.preventDefault();
    if (!SALES_ROLES.includes(state.currentUser?.role)) return notify("У этой роли нет доступа к оформлению продаж.");
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const product = state.products.find((item) => item.id === data.productId && item.published);
    const qty = Number(data.quantity);
    if (!product || !Number.isInteger(qty) || qty < 1) return notify("Выберите товар и укажите целое количество больше нуля.");
    if (product.stock < qty) return notify(`Недостаточно товара: ${product.name}. На складе: ${product.stock}.`);
    const id = `NV-${Date.now().toString().slice(-7)}`;
    const total = product.price * qty;
    const installmentMonths = /^installment-(3|6|12)$/.test(data.payment) ? Number(data.payment.split("-")[1]) : 0;
    const payment = installmentMonths ? `${t("installment")} · ${installmentMonths} ${state.lang === "ru" ? "месяцев" : "months"}` : data.payment;
    const email = String(data.email || "").trim().toLowerCase() || `sale-${id.toLowerCase()}@nova.uz`;
    const customer = String(data.name || "").trim();
    const sale = {
      id, customer, email, phone: String(data.phone || "").trim(), city: "Tashkent", address: "In-store sale",
      items: [{ productId: product.id, name: product.name, price: product.price, qty }],
      total, status: "delivered", stockReserved: true, payment, installmentMonths,
      monthlyPayment: installmentMonths ? Math.ceil(total / installmentMonths) : null,
      delivery: "In-store", comment: "", source: "pos", seller: state.currentUser.name,
      created: Date.now(), managerNote: "", history: [`Продажа оформлена: ${state.currentUser.name} · ${new Date().toLocaleString()}`]
    };
    product.stock -= qty;
    state.stockHistory.push({ date: Date.now(), productId: product.id, name: product.name, type: "writeoff", qty, orderId: id });
    state.orders.unshift(sale);
    if (data.email && !state.customers.some((item) => item.email.toLowerCase() === email)) {
      state.customers.push({ id: `customer-${Date.now()}`, name: customer, email, phone: sale.phone, joined: Date.now(), status: "active" });
    }
    save(); render(); notify(`${t("recordSale")} · ${id}`);
  }
  function changeOrderStatus(id, nextStatus) {
    const order = state.orders.find((o) => o.id === id);
    if (!order || order.status === nextStatus) return;
    if (nextStatus === "confirmed" && !order.stockReserved) {
      for (const item of order.items) {
        const product = state.products.find((p) => p.id === item.productId);
        if (product && product.stock < item.qty) { notify(`Недостаточно остатка: ${product.name}`); render(); return; }
      }
      for (const item of order.items) {
        const product = state.products.find((p) => p.id === item.productId);
        if (product) { product.stock -= item.qty; state.stockHistory.push({ date: Date.now(), productId: product.id, name: product.name, type: "writeoff", qty: item.qty, orderId: id }); }
      }
      order.stockReserved = true;
    } else if (nextStatus === "cancelled" && order.stockReserved) {
      for (const item of order.items) {
        const product = state.products.find((p) => p.id === item.productId);
        if (product) { product.stock += item.qty; state.stockHistory.push({ date: Date.now(), productId: product.id, name: product.name, type: "receive", qty: item.qty, orderId: id }); }
      }
      order.stockReserved = false;
    }
    order.status = nextStatus; order.history.push(`${statusName(nextStatus)} · ${new Date().toLocaleString()}`);
    save(); render();
  }
  function moveStock(type) {
    const product = state.products.find((p) => p.id === document.getElementById("stock-product")?.value);
    const qty = Number(document.getElementById("stock-qty")?.value);
    if (!product || !Number.isInteger(qty) || qty <= 0) return notify("Укажите товар и положительное целое количество.");
    if (type === "writeoff" && product.stock < qty) return notify("Нельзя списать больше остатка.");
    product.stock += type === "receive" ? qty : -qty;
    state.stockHistory.push({ date: Date.now(), productId: product.id, name: product.name, type, qty });
    save(); render();
  }
  function openProductForm(id) {
    const existing = state.products.find((p) => p.id === id);
    const p = existing || { name: "", brand: "", sku: "", category: "phones", price: "", oldPrice: "", stock: 0, shortSpec: "", image: "", rating: 4.5, reviews: 0, published: true, specs: {} };
    openModal(modal(existing ? t("edit") : t("addProduct"), `<form id="product-form" data-id="${existing?.id || ""}"><div class="field-grid">
      <div class="field full"><label>Name / Название *</label><input name="name" required value="${escapeHtml(p.name)}"></div>
      <div class="field"><label>${t("brand")} *</label><input name="brand" required value="${escapeHtml(p.brand)}"></div><div class="field"><label>SKU</label><input name="sku" value="${escapeHtml(p.sku)}" required></div>
      <div class="field"><label>${t("catalog")}</label><select name="category">${CATEGORIES.map((c) => `<option value="${c.id}" ${p.category === c.id ? "selected" : ""}>${c.name[state.lang]}</option>`).join("")}</select></div>
      <div class="field"><label>${t("price")} (UZS)</label><input name="price" type="number" min="0" required value="${p.price}"></div>
      <div class="field"><label>Old price (UZS)</label><input name="oldPrice" type="number" min="0" value="${p.oldPrice || ""}"></div><div class="field"><label>${t("stock")}</label><input name="stock" type="number" min="0" required value="${p.stock}"></div>
      <div class="field full"><label>Image URL</label><input name="image" type="text" value="${escapeHtml(p.image)}" placeholder="https://..."></div>
      <div class="field full"><label>${t("productsLabel")} · specs</label><input name="shortSpec" value="${escapeHtml(p.shortSpec)}"></div>
      <div class="field"><label>Rating</label><input name="rating" type="number" min="0" max="5" step=".1" value="${p.rating}"></div><div class="field"><label>Published</label><select name="published"><option value="true" ${p.published ? "selected" : ""}>Published</option><option value="false" ${!p.published ? "selected" : ""}>Hidden</option></select></div>
      <div class="field full"><label>Product photo from device</label><input name="photo" type="file" accept="image/*"></div>
      </div><div class="form-footer"><span class="form-hint">Photos are stored in this browser. Use an image URL or select a local image.</span><button class="button" type="submit">${t("save")}</button></div></form>`));
    document.getElementById("product-form")?.addEventListener("submit", saveProductForm);
  }
  async function saveProductForm(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const id = form.dataset.id;
    const existing = state.products.find((p) => p.id === id);
    let photo = data.image || existing?.image || "";
    const file = form.elements.photo.files[0];
    if (file) {
      try { photo = await storeImage(file); }
      catch (error) { console.error("Could not save product photo", error); return notify(`Не удалось сохранить фотографию: ${error.message}`); }
    }
    const product = {
      ...(existing || {}), id: existing?.id || `nova-${Date.now()}`, sku: data.sku, name: data.name.trim(), brand: data.brand.trim(),
      category: data.category, price: Number(data.price), oldPrice: data.oldPrice ? Number(data.oldPrice) : null,
      stock: Number(data.stock), image: photo, imageResolved: Boolean(photo), shortSpec: data.shortSpec,
      rating: Number(data.rating) || 0, reviews: existing?.reviews || 0, popular: existing?.popular || 0,
      created: existing?.created || Date.now(), published: data.published === "true",
      specs: { "Модель / Model": data.name.trim(), "Бренд / Brand": data.brand.trim(), "Комплектация": data.shortSpec }
    };
    if (existing) Object.assign(existing, product); else state.products.unshift(product);
    save(); document.querySelector(".modal-backdrop")?.remove(); render(); void resolveProductImages(); notify(t("save"));
  }
  function openDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("novaStoreImages", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("images");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function storeImage(file) {
    if (!("indexedDB" in window)) throw new Error("IndexedDB is not available in this browser.");
    const db = await openDB();
    const key = `image-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    await new Promise((resolve, reject) => {
      const transaction = db.transaction("images", "readwrite");
      transaction.objectStore("images").put(file, key);
      transaction.oncomplete = resolve; transaction.onerror = () => reject(transaction.error);
    });
    db.close();
    return `idb:${key}`;
  }
  function signupModal() {
    return modal(t("signUp"), `<form id="signup-form"><div class="field"><label>${t("name")}</label><input name="name" required></div><div class="field"><label>${t("email")}</label><input name="email" type="email" required></div><div class="field"><label>${t("phone")}</label><input name="phone" type="tel"></div><div class="field"><label>${t("password")}</label><input name="password" type="password" minlength="6" required></div><button class="button" type="submit">${t("signUp")}</button></form>`);
  }
  function submitSignup(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (state.users.some((user) => user.email.toLowerCase() === data.email.toLowerCase())) return notify("Аккаунт с таким email уже существует.");
    const user = { email: data.email, password: data.password, role: "customer", name: data.name };
    state.users.push(user);
    state.customers.push({ id: `customer-${Date.now()}`, name: data.name, email: data.email, phone: data.phone, joined: Date.now(), status: "active" });
    state.currentUser = { email: user.email, name: user.name, role: user.role };
    save(); document.querySelector(".modal-backdrop")?.remove(); render(); notify(t("welcome"));
  }
  function addPromo() {
    openModal(modal(t("promos"), `<form id="promo-form"><div class="field"><label>Code</label><input name="code" required></div><div class="field"><label>Type</label><select name="type"><option value="percent">Percent</option><option value="fixed">Fixed UZS</option></select></div><div class="field"><label>Value</label><input name="value" type="number" min="1" required></div><div class="field"><label>Minimum order (UZS)</label><input name="minOrder" type="number" min="0" value="0"></div><div class="field"><label>Usage limit</label><input name="limit" type="number" min="1" value="100"></div><div class="field"><label>End date</label><input name="ends" type="date" value="2027-12-31"></div><button class="button">${t("save")}</button></form>`));
    document.getElementById("promo-form")?.addEventListener("submit", (event) => {
      event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget).entries()); const code = data.code.toUpperCase();
      if (state.promos.some((p) => p.code === code)) return notify("Такой промокод уже существует.");
      state.promos.push({ code, type: data.type, value: Number(data.value), minOrder: Number(data.minOrder), limit: Number(data.limit), used: 0, active: true, ends: data.ends });
      save(); document.querySelector(".modal-backdrop")?.remove(); render();
    });
  }
  function exportJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    download(blob, `nova-store-${new Date().toISOString().slice(0,10)}.json`);
  }
  function importJSON() {
    const input = document.createElement("input"); input.type = "file"; input.accept = "application/json";
    input.addEventListener("change", async () => {
      if (!input.files[0]) return;
      try {
        const imported = JSON.parse(await input.files[0].text());
        if (!Array.isArray(imported.products) || !Array.isArray(imported.orders)) throw new Error("JSON must contain products and orders arrays.");
        state = { ...makeSeedState(), ...imported }; save(); render(); notify("Данные импортированы.");
      } catch (error) { console.error("Import failed", error); notify(`Не удалось импортировать JSON: ${error.message}`); }
    });
    input.click();
  }
  function exportCSV() {
    const rows = [["Order ID","Customer","Email","Phone","City","Status","Payment","Total UZS","Date"], ...state.orders.map((o) => [o.id,o.customer,o.email,o.phone,o.city,o.status,o.payment,o.total,new Date(o.created).toISOString()])];
    const csv = rows.map((row) => row.map((value) => `"${String(value ?? "").replaceAll('"','""')}"`).join(",")).join("\r\n");
    download(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }), "nova-orders.csv");
  }
  function download(blob, filename) {
    const url = URL.createObjectURL(blob); const link = document.createElement("a");
    link.href = url; link.download = filename; link.click(); URL.revokeObjectURL(url);
  }
  function filterOrderRows() {
    const query = document.getElementById("order-search")?.value.toLowerCase() || "";
    const status = document.getElementById("order-status-filter")?.value || "";
    document.querySelectorAll("[data-order-status]").forEach((select) => {
      const row = select.closest("tr"); const order = state.orders.find((o) => o.id === select.dataset.orderStatus);
      row.hidden = !(order && (!status || order.status === status) && `${order.id} ${order.customer} ${order.email} ${order.city}`.toLowerCase().includes(query));
    });
  }
  function loadInitial() {
    render();
    void resolveProductImages();
  }
  loadInitial();
})();
