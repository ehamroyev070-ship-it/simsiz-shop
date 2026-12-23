// Backend server manzili (ngrok)
const API_URL = "https://bakeshop-silent-tusk.ngrok-free.dev";

// 1. Telegram Mini App ni ishga tushirish va to'liq ekranga yoyish
const tg = window.Telegram?.WebApp;
if (tg) {
    tg.ready();
    tg.expand();
}

// 2. O'zbekcha - Ruscha lug'at
const translations = {
    uz: {
        nav_home: "Bosh sahifa",
        nav_catalog: "Katalog",
        nav_discount: "Aksiyalar",
        nav_faq: "Savollar",
        nav_about: "Biz haqimizda",
        nav_contact: "Bog‘lanish",
        btn_login: "Kirish",
        btn_register: "Ro‘yxatdan o‘tish",
        default_user: "Foydalanuvchi",
        hero_tag: "SIMSIZ MOBIL QURILMALAR MARKAZI",
        hero_title: "Texnologiya <span>siz uchun!</span>",
        hero_desc: "Eng zamonaviy smartfonlar, noutbuklar va aksessuarlar. Sifat, ishonch va qulay xarid — barchasi bir joyda!",
        hero_btn_catalog: "Katalogni ko‘rish →",
        hero_btn_faq: "Savollar (FAQ)",
        stat_products: "Mahsulotlar",
        stat_trust: "Ishonch",
        stat_support: "Yordam",
        floating_text: "Premium texnologiyalar",
        srv1_title: "Tez yetkazib berish",
        srv1_desc: "Buyurtmangiz tez yetkaziladi",
        srv2_title: "Rasmiy kafolat",
        srv2_desc: "Ishonchli xizmat",
        srv3_title: "Doimiy yordam",
        srv3_desc: "Mijozlar uchun qo‘llab-quvvatlash",
        srv4_title: "Qulay to‘lov",
        srv4_desc: "Qulay to‘lov imkoniyatlari",
        cat_tag: "BIZNING KATALOG",
        cat_title: "Mashhur mahsulotlar",
        cat_desc: "O‘zingizga kerakli qurilmani tanlang",
        search_placeholder: "Mahsulot qidirish...",
        cat_all: "Barchasi",
        cat_phones: "Smartfonlar",
        cat_acc: "Aksessuarlar",
        cat_laptops: "Noutbuklar",
        btn_add_cart: "🛒 Savatchaga qo‘shish",
        empty_msg: "Mahsulot topilmadi.",
        disc_tag: "MAXSUS TAKLIF",
        disc_title: "Texnologiya olamida<br>yangi imkoniyatlar!",
        disc_desc: "SIMSIZ bilan xarid qilish yanada qulay.",
        disc_btn: "Xarid qilish →",
        about_title: "SIMSIZ — ishonchli tanlov!",
        about_desc: "2012-yildan beri mijozlarga zamonaviy mobil qurilmalar, sifatli aksessuarlar va ishonchli xizmatni taqdim etib kelmoqdamiz. Ish vaqtimiz: <strong>Har kuni 08:00 – 22:00</strong>.",
        work_hours: "Har kuni: 08:00 – 22:00",
        about_more: "Biz haqimizda batafsil →",
        footer_sub: "Mobil Qurilmalar Markazi • Since 2012",
        copyright: "© 2026 SIMSIZ. Barcha huquqlar himoyalangan.",
        cart_title: "Savatcha",
        cart_total_label: "Jami:",
        btn_order: "Buyurtma berish",
        btn_remove: "O‘chirish",
        currency: "so‘m"
    },
    ru: {
        nav_home: "Главная",
        nav_catalog: "Каталог",
        nav_discount: "Акции",
        nav_faq: "Вопросы",
        nav_about: "О нас",
        nav_contact: "Контакты",
        btn_login: "Войти",
        btn_register: "Регистрация",
        default_user: "Пользователь",
        hero_tag: "ЦЕНТР МОБИЛЬНЫХ УСТРОЙСТВ SIMSIZ",
        hero_title: "Технологии <span>для вас!</span>",
        hero_desc: "Самые современные смартфоны, ноутбуки и аксессуары. Качество, надежность и удобная покупка — всё в одном месте!",
        hero_btn_catalog: "Смотреть каталог →",
        hero_btn_faq: "Вопросы (FAQ)",
        stat_products: "Товаров",
        stat_trust: "Надежность",
        stat_support: "Поддержка",
        floating_text: "Премиум технологии",
        srv1_title: "Быстрая доставка",
        srv1_desc: "Ваш заказ доставят быстро",
        srv2_title: "Официальная гарантия",
        srv2_desc: "Надежный сервис",
        srv3_title: "Постоянная помощь",
        srv3_desc: "Поддержка клиентов",
        srv4_title: "Удобная оплата",
        srv4_desc: "Удобные способы оплаты",
        cat_tag: "НАШ КАТАЛОГ",
        cat_title: "Популярные товары",
        cat_desc: "Выберите нужное устройство",
        search_placeholder: "Поиск товара...",
        cat_all: "Все",
        cat_phones: "Смартфоны",
        cat_acc: "Аксессуары",
        cat_laptops: "Ноутбуки",
        btn_add_cart: "🛒 В корзину",
        empty_msg: "Товар не найден.",
        disc_tag: "СПЕЦПРЕДЛОЖЕНИЕ",
        disc_title: "Новые возможности<br>в мире технологий!",
        disc_desc: "Покупать с SIMSIZ ещё удобнее.",
        disc_btn: "Купить →",
        about_title: "SIMSIZ — надежный выбор!",
        about_desc: "С 2012 года мы предлагаем клиентам современные мобильные устройства, качественные аксессуары и надежный сервис. Время работы: <strong>Ежедневно 08:00 – 22:00</strong>.",
        work_hours: "Ежедневно: 08:00 – 22:00",
        about_more: "Подробнее о нас →",
        footer_sub: "Центр мобильных устройств • Since 2012",
        copyright: "© 2026 SIMSIZ. Все права защищены.",
        cart_title: "Корзина",
        cart_total_label: "Итого:",
        btn_order: "Оформить заказ",
        btn_remove: "Удалить",
        currency: "сум"
    }
};

let currentLang = localStorage.getItem("simsiz_lang") || "uz";

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("simsiz_lang", lang);
    const dict = translations[lang];

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(el => {
        const key = el.getAttribute("data-i18n-html");
        if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key]) el.placeholder = dict[key];
    });

    const langBtn = document.getElementById("lang-btn");
    if (langBtn) {
        langBtn.textContent = lang === "uz" ? "RU" : "UZ";
    }

    updateCart();
    loadUserProfile();
}

function toggleLang() {
    applyLanguage(currentLang === "uz" ? "ru" : "uz");
}

// 3. Savatcha
let cart = [];

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countEl = document.getElementById("cart-count");
    if (countEl) countEl.textContent = count;

    const container = document.getElementById("cart-items");
    if (!container) return;

    const dict = translations[currentLang];
    container.innerHTML = "";

    cart.forEach((item, index) => {
        container.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <small>
                        ${item.price.toLocaleString("uz-UZ")} ${dict.currency} × ${item.quantity}
                    </small>
                </div>

                <button onclick="removeFromCart(${index})">
                    ${dict.btn_remove}
                </button>
            </div>
        `;
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalEl = document.getElementById("cart-total");
    if (totalEl) {
        totalEl.textContent = total.toLocaleString("uz-UZ") + " " + dict.currency;
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    document.getElementById("cart-overlay")?.classList.add("open");
}

function hideCart() {
    document.getElementById("cart-overlay")?.classList.remove("open");
}

function closeCart(event) {
    if (event.target.id === "cart-overlay") {
        hideCart();
    }
}

// 4. Buyurtmani Telegram botga yuborish
function sendOrderToBot() {
    if (cart.length === 0) {
        const msg = currentLang === "ru"
            ? "Корзина пуста! Сначала выберите товар."
            : "Savatcha bo‘sh! Avval mahsulot tanlang.";
        if (tg) tg.showAlert(msg);
        else alert(msg);
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderData = { items: cart, total: total };

    if (tg) {
        tg.sendData(JSON.stringify(orderData));
    } else {
        alert((currentLang === "ru" ? "Итого: " : "Jami: ") + total.toLocaleString("uz-UZ") + " " + translations[currentLang].currency);
    }
}

// 5. Qidiruv
function searchProducts() {
    const searchInput = document.getElementById("search");
    if (!searchInput) return;

    const search = searchInput.value.toLowerCase().trim();
    const products = document.querySelectorAll(".product-card");
    let found = 0;

    products.forEach(product => {
        const name = product.textContent.toLowerCase();
        const matches = name.includes(search);
        product.style.display = matches ? "" : "none";
        if (matches) found++;
    });

    const emptyMsg = document.getElementById("empty-message");
    if (emptyMsg) emptyMsg.hidden = found !== 0;
}

// 6. Kategoriya bo'yicha filtrlash
function filterProducts(category, button) {
    document.querySelectorAll(".category").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    const products = document.querySelectorAll(".product-card");
    let found = 0;

    products.forEach(product => {
        const matches =
            category === "all" ||
            product.dataset.category === category;

        product.style.display = matches ? "" : "none";
        if (matches) found++;
    });

    const emptyMsg = document.getElementById("empty-message");
    if (emptyMsg) emptyMsg.hidden = found !== 0;
}

const searchInput = document.getElementById("search");
if (searchInput) {
    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchProducts();
        }
    });
}

// 7. Foydalanuvchi profilini yuklash (Telegram yoki sinov rejimidan)
function loadUserProfile() {
    const userNameEl = document.querySelector(".user-name");
    if (!userNameEl) return;

    const dict = translations[currentLang];

    // 1. Agar Telegram ichida ochilgan bo'lsa
    const tgUser = tg?.initDataUnsafe?.user;
    if (tgUser) {
        const fullName = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ");
        userNameEl.textContent = fullName || tgUser.username || dict.default_user;
        return;
    }

    // 2. Agar brauzerda (sinov rejimida) bo'lsa, localStorage dan oladi
    const savedName = localStorage.getItem("simsiz_user_name");
    userNameEl.textContent = savedName || dict.default_user;
}

// Sahifa ochilganda tilni va profilni ishga tushirish
applyLanguage(currentLang);