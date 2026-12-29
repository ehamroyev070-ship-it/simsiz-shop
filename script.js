// 1. Telegram Mini App ni ishga tushirish va to'liq ekranga yoyish
const tg = window.Telegram?.WebApp;
if (tg) {
    tg.ready();
    tg.expand();
}

// 2. Sahifa tilini FAQAT fayl nomi bo'yicha aniq tekshirish
const fileName = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
const isRuPage = fileName.includes("ru.html");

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
        guest_name: "Mehmon (hisobga kirilmagan)",
        guest_phone: "Hisobga kirilmagan",
        panel_title: "Shaxsiy kabinet",
        edit_title: "Profilni tahrirlash",
        faq_title: "Ko‘p beriladigan savollar",
        auth_cta: "Hisobga kirish yoki ro‘yxatdan o‘tish",
        logout_cta: "Hisobdan chiqish",
        login_url: "login.html",
        register_url: "register.html",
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
        btn_add_cart: "Savatchaga",
        empty_msg: "Mahsulot topilmadi.",
        disc_tag: "JUMA AKSIYASI",
        disc_title: "Juma kuni chexol va stekloga<br>50% chegirma!",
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
        currency: "so‘m",
        unit: "dona",
        remove_item: "O‘chirish",
        empty_cart: "Savatcha bo‘sh! Avval mahsulot tanlang.",
        total_prefix: "Jami: ",
        show_password: "Parolni ko‘rsatish",
        hide_password: "Parolni yashirish"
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
        guest_name: "Гость (вход не выполнен)",
        guest_phone: "Вход не выполнен",
        panel_title: "Личный кабинет",
        edit_title: "Редактировать профиль",
        faq_title: "Частые вопросы (FAQ)",
        auth_cta: "Войти или зарегистрироваться",
        logout_cta: "Выйти из аккаунта",
        login_url: "loginru.html",
        register_url: "registarru.html",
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
        btn_add_cart: "В корзину",
        empty_msg: "Товар не найден.",
        disc_tag: "ПЯТНИЧНАЯ АКЦИЯ",
        disc_title: "В пятницу скидка 50%<br>на чехлы и стёкла!",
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
        currency: "сум",
        unit: "шт.",
        remove_item: "Удалить",
        empty_cart: "Корзина пуста! Сначала выберите товар.",
        total_prefix: "Итого: ",
        show_password: "Показать пароль",
        hide_password: "Скрыть пароль"
    }
};

let currentLang = isRuPage ? "ru" : "uz";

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

    const langBtn = document.getElementById("lang-btn") || document.querySelector(".lang-btn");
    if (langBtn) langBtn.textContent = lang === "uz" ? "RU" : "UZ";

    updateCart();
    syncProfileData();
    syncPasswordToggleLabels();
    fixStaticTextsByLang();
    ensureFeatureCards();
}

function toggleLang() {
    const nextLang = currentLang === "uz" ? "ru" : "uz";
    localStorage.setItem("simsiz_lang", nextLang);

    const file = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

    const pagePairs = {
        "about.html": "aboutru.html",
        "aboutru.html": "about.html",
        "index.html": "indexru.html",
        "indexru.html": "index.html",
        "contact.html": "contactru.html",
        "contactru.html": "contact.html",
        "details.html": "detailsru.html",
        "detailsru.html": "details.html",
        "login.html": "loginru.html",
        "loginru.html": "login.html",
        "register.html": "registarru.html",
        "registarru.html": "register.html"
    };

    if (pagePairs[file]) {
        const target = pagePairs[file];
        const isTargetRu = target.includes("ru.html");
        if ((nextLang === "ru" && isTargetRu) || (nextLang === "uz" && !isTargetRu)) {
            window.location.href = target;
            return;
        }
    }

    applyLanguage(nextLang);
}

// 3. Savatcha
let cart = [];

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity++;
    else cart.push({ name, price, quantity: 1 });
    updateCart();
}

function removeFromCart(index) {
    if (!cart[index]) return;
    cart.splice(index, 1);
    updateCart();
}

function changeQuantity(index, delta) {
    if (!cart[index]) return;
    const newQty = cart[index].quantity + delta;
    if (newQty <= 0) removeFromCart(index);
    else {
        cart[index].quantity = newQty;
        updateCart();
    }
}

const CART_EMPTY_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="9" cy="20" r="1.4"></circle>
        <circle cx="18" cy="20" r="1.4"></circle>
        <path d="M2.5 3h2.6l2.4 11.6a1.8 1.8 0 0 0 1.8 1.4h8.6a1.8 1.8 0 0 0 1.8-1.4L21.5 7H6"></path>
    </svg>
`;

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countEl = document.getElementById("cart-count");
    if (countEl) {
        countEl.textContent = count;
        countEl.classList.toggle("is-empty", count === 0);
    }
    document.querySelectorAll("[data-cart-count]").forEach(el => {
        el.textContent = count;
        el.hidden = count === 0;
    });

    const container = document.getElementById("cart-items");
    if (!container) return;

    const dict = translations[currentLang];

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <span class="cart-empty-icon">${CART_EMPTY_SVG}</span>
                <p>${dict.empty_cart}</p>
            </div>
        `;
    } else {
        container.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <strong class="cart-item-name">${item.name}</strong>
                    <small class="cart-item-meta">${item.price.toLocaleString("uz-UZ")} ${dict.currency} × ${item.quantity} ${dict.unit}</small>
                </div>
                <div class="qty-controls">
                    <button type="button" class="qty-btn" onclick="changeQuantity(${index}, -1)" aria-label="−">−</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button type="button" class="qty-btn plus" onclick="changeQuantity(${index}, 1)" aria-label="+">+</button>
                    <button type="button" class="remove-btn" onclick="removeFromCart(${index})" title="${dict.remove_item}" aria-label="${dict.remove_item}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                            <path d="M10 11v6"></path>
                            <path d="M14 11v6"></path>
                            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `).join("");
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalEl = document.getElementById("cart-total");
    if (totalEl) totalEl.textContent = total.toLocaleString("uz-UZ") + " " + dict.currency;
}

function showCart() { document.getElementById("cart-overlay")?.classList.add("open"); }
function hideCart() { document.getElementById("cart-overlay")?.classList.remove("open"); }
function closeCart(e) { if (e.target.id === "cart-overlay") hideCart(); }

function sendOrderToBot() {
    const dict = translations[currentLang];
    if (cart.length === 0) {
        if (tg) tg.showAlert(dict.empty_cart);
        else alert(dict.empty_cart);
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if (tg) tg.sendData(JSON.stringify({ items: cart, total }));
    else alert(dict.total_prefix + total.toLocaleString("uz-UZ") + " " + dict.currency);
}

// 4. Qidiruv va kategoriya filtri
function searchProducts() {
    const input = document.getElementById("search");
    if (!input) return;
    const query = input.value.toLowerCase().trim();
    let found = 0;
    document.querySelectorAll(".product-card").forEach(card => {
        const match = card.textContent.toLowerCase().includes(query);
        card.style.display = match ? "" : "none";
        if (match) found++;
    });
    const empty = document.getElementById("empty-message");
    if (empty) empty.hidden = found !== 0;
}

function filterProducts(category, button) {
    document.querySelectorAll(".category").forEach(item => item.classList.remove("active"));
    button?.classList.add("active");
    let found = 0;
    document.querySelectorAll(".product-card").forEach(card => {
        const match = category === "all" || card.dataset.category === category;
        card.style.display = match ? "" : "none";
        if (match) found++;
    });
    const empty = document.getElementById("empty-message");
    if (empty) empty.hidden = found !== 0;
}

document.getElementById("search")?.addEventListener("keydown", e => {
    if (e.key === "Enter") searchProducts();
});

// 5. Katalog drawer
const casesData = {
    "Samsung A17": [
        { name: "Silicone Case", desc: "TPU", price: 35000 },
        { name: "Clear Case", desc: "TPU", price: 25000 },
        { name: "Armor Shockproof", desc: "Case", price: 55000 }
    ],
    "iPhone 16 Pro": [
        { name: "MagSafe Silicone", desc: "MagSafe", price: 65000 },
        { name: "Carbon Slim Case", desc: "Slim", price: 90000 }
    ],
    "Xiaomi 15": [
        { name: "Matte Soft Touch", desc: "Matte", price: 30000 },
        { name: "Leather Case", desc: "Leather", price: 50000 }
    ],
    "Honor X8d": [
        { name: "Silicone Pastel", desc: "Case", price: 35000 },
        { name: "Ring Stand Case", desc: "Stand", price: 45000 }
    ]
};

function openCatalogDrawer(e) {
    if (e) e.preventDefault();
    document.getElementById("catalog-drawer-overlay")?.classList.add("open");
    renderCases("Samsung A17");
}
function hideCatalogDrawer() { document.getElementById("catalog-drawer-overlay")?.classList.remove("open"); }
function closeCatalogDrawer(e) { if (e.target.id === "catalog-drawer-overlay") hideCatalogDrawer(); }
function toggleAccordion(id) { document.getElementById(id)?.classList.toggle("active"); }
function selectPhoneModel(model, btn) {
    document.querySelectorAll(".model-chip").forEach(c => c.classList.remove("active"));
    btn?.classList.add("active");
    renderCases(model);
}
function renderCases(model) {
    const grid = document.getElementById("cases-grid");
    if (!grid) return;
    const dict = translations[currentLang];
    grid.innerHTML = (casesData[model] || []).map(item => `
        <div class="cat-item-card">
            <div><h4>${model} — ${item.name}</h4><p>${item.desc}</p></div>
            <div class="cat-item-price">${item.price.toLocaleString("uz-UZ")} ${dict.currency}</div>
            <button class="cat-item-btn" type="button" onclick="addToCart('${model} ${item.name}', ${item.price})">${dict.btn_add_cart}</button>
        </div>
    `).join("");
}

// 6. Profil paneli va Header Auth tugmalari
function isUserLoggedIn() {
    if (localStorage.getItem("simsiz_logged_out") === "1") return false;
    const tgUser = tg?.initDataUnsafe?.user;
    const savedName = localStorage.getItem("simsiz_user_name");
    return Boolean(tgUser || (savedName && savedName.trim()));
}

function goToLoginPage() {
    window.location.href = translations[currentLang].login_url;
}

function ensureHeaderAuthButtons() {
    const actions = document.querySelector(".header-actions");
    if (!actions) return null;

    let wrap = document.getElementById("header-auth-buttons");
    if (!wrap) {
        wrap = document.createElement("div");
        wrap.id = "header-auth-buttons";
        wrap.style.display = "inline-flex";
        wrap.style.alignItems = "center";
        wrap.style.gap = "8px";

        const loginLink = document.createElement("a");
        loginLink.id = "header-login-btn";
        loginLink.className = "login-btn";

        const regLink = document.createElement("a");
        regLink.id = "header-register-btn";
        regLink.className = "register-btn";

        wrap.appendChild(loginLink);
        wrap.appendChild(regLink);

        const profileBtn = actions.querySelector(".profile-btn");
        if (profileBtn) {
            actions.insertBefore(wrap, profileBtn);
        } else {
            actions.appendChild(wrap);
        }
    }
    return wrap;
}

function ensureAccountActionButton() {
    const viewMain = document.getElementById("view-main");
    if (!viewMain) return null;

    let btn = document.getElementById("profile-account-action-btn");
    if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.id = "profile-account-action-btn";
        btn.className = "profile-menu-btn";

        const oldLogoutBtn = viewMain.querySelector(".profile-menu-btn.danger");
        if (oldLogoutBtn) oldLogoutBtn.replaceWith(btn);
        else viewMain.appendChild(btn);
    }
    return btn;
}

function syncProfileData() {
    const dict = translations[currentLang];
    const loggedIn = isUserLoggedIn();
    const tgUser = tg?.initDataUnsafe?.user;

    const name = tgUser
        ? [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ") || tgUser.username || dict.default_user
        : (localStorage.getItem("simsiz_user_name") || dict.default_user);
    const phone = localStorage.getItem("simsiz_user_phone") || "+998 -- --- -- --";

    const headerBtn = document.querySelector(".profile-btn");
    const authWrap = ensureHeaderAuthButtons();

    if (authWrap) {
        const loginLink = document.getElementById("header-login-btn");
        const regLink = document.getElementById("header-register-btn");
        if (loginLink) {
            loginLink.textContent = dict.btn_login;
            loginLink.href = dict.login_url;
        }
        if (regLink) {
            regLink.textContent = dict.btn_register;
            regLink.href = dict.register_url;
        }
        authWrap.style.display = loggedIn ? "none" : "inline-flex";
    }

    if (headerBtn) {
        headerBtn.style.display = loggedIn ? "inline-flex" : "none";
    }

    const headerNameEl = document.getElementById("header-user-name") || document.querySelector(".user-name");
    if (headerNameEl) {
        headerNameEl.textContent = loggedIn ? name : dict.default_user;
    }

    const fullNameEl = document.getElementById("profile-full-name");
    const phoneTextEl = document.getElementById("profile-phone-text");
    const avatarEl = document.getElementById("profile-avatar-letter");
    const editNameEl = document.getElementById("edit-name");
    const editPhoneEl = document.getElementById("edit-phone");

    if (fullNameEl) fullNameEl.textContent = loggedIn ? name : dict.guest_name;
    if (phoneTextEl) phoneTextEl.textContent = loggedIn ? phone : dict.guest_phone;
    if (avatarEl) avatarEl.textContent = loggedIn ? name.charAt(0).toUpperCase() : "👤";
    if (editNameEl) editNameEl.value = loggedIn ? name : "";
    if (editPhoneEl) editPhoneEl.value = loggedIn ? (localStorage.getItem("simsiz_user_phone") || "") : "";

    const actionBtn = ensureAccountActionButton();
    if (actionBtn) {
        if (loggedIn) {
            actionBtn.textContent = dict.logout_cta;
            actionBtn.className = "profile-menu-btn danger";
            actionBtn.onclick = logoutUser;
        } else {
            actionBtn.textContent = dict.auth_cta;
            actionBtn.className = "profile-menu-btn";
            actionBtn.onclick = goToLoginPage;
        }
    }
}

function loadUserProfile() {
    syncProfileData();
}

function openProfileDrawer() {
    syncProfileData();
    switchProfileView("view-main", translations[currentLang].panel_title);
    document.getElementById("profile-overlay")?.classList.add("open");
}

function hideProfileDrawer() {
    document.getElementById("profile-overlay")?.classList.remove("open");
}

function closeProfileOverlay(e) {
    if (e.target.id === "profile-overlay") hideProfileDrawer();
}

function switchProfileView(viewId, title) {
    document.querySelectorAll(".profile-view").forEach(v => v.classList.remove("active"));
    document.getElementById(viewId)?.classList.add("active");
    const titleEl = document.getElementById("profile-panel-title");
    if (titleEl) titleEl.textContent = title;
}

function saveProfileChanges() {
    const newName = document.getElementById("edit-name")?.value.trim();
    const newPhone = document.getElementById("edit-phone")?.value.trim() || "";
    if (newName) {
        localStorage.setItem("simsiz_user_name", newName);
        localStorage.removeItem("simsiz_logged_out");
    }
    localStorage.setItem("simsiz_user_phone", newPhone);
    syncProfileData();
    switchProfileView("view-main", translations[currentLang].panel_title);
}

function logoutUser() {
    localStorage.removeItem("simsiz_user_name");
    localStorage.removeItem("simsiz_user_phone");
    localStorage.removeItem("simsiz_user_email");
    localStorage.setItem("simsiz_logged_out", "1");
    syncProfileData();
    switchProfileView("view-main", translations[currentLang].panel_title);
}

// Foydalanuvchini tizimga kiritish va profil panelini darhol yoqish
function completeUserAuth(name, phone = "", email = "") {
    const cleanName = (name || "").trim()
        || localStorage.getItem("simsiz_user_name")
        || translations[currentLang].default_user;

    localStorage.setItem("simsiz_user_name", cleanName);
    if (phone) localStorage.setItem("simsiz_user_phone", phone.trim());
    if (email) localStorage.setItem("simsiz_user_email", email.trim());
    localStorage.removeItem("simsiz_logged_out");

    syncProfileData();
}

// Kirish va Ro'yxatdan o'tish formalarini avtomatik tutish (registarru.html ham qo'shildi)
function initAuthForms() {
    const isAuthPage =
        fileName.includes("login") ||
        fileName.includes("register") ||
        fileName.includes("registar");
    if (!isAuthPage) return;

    const authForms = document.querySelectorAll("form");
    if (!authForms.length) return;

    authForms.forEach(form => {
        if (form.dataset.authBound === "1") return;
        form.dataset.authBound = "1";

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const nameInput = form.querySelector(
                'input[name*="name" i], input[id*="name" i], input[type="text"]'
            );
            const phoneInput = form.querySelector(
                'input[name*="phone" i], input[id*="phone" i], input[type="tel"]'
            );
            const emailInput = form.querySelector(
                'input[name*="email" i], input[id*="email" i], input[type="email"]'
            );

            const existingName = localStorage.getItem("simsiz_user_name");
            const name = nameInput?.value.trim()
                || existingName
                || emailInput?.value.split("@")[0]
                || phoneInput?.value.trim()
                || translations[currentLang].default_user;
            const phone = phoneInput?.value.trim() || localStorage.getItem("simsiz_user_phone") || "";
            const email = emailInput?.value.trim() || localStorage.getItem("simsiz_user_email") || "";

            completeUserAuth(name, phone, email);

            // Asosiy sahifaga qaytish
            window.location.href = isRuPage ? "indexru.html" : "index.html";
        });
    });
}

// 7. Login / Registratsiya: parol maydoniga ko'zcha tugmasi
const EYE_OPEN_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
`;

const EYE_OFF_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>
`;

function getPasswordInputForButton(btn) {
    const targetId = btn.getAttribute("data-target");
    if (targetId) return document.getElementById(targetId);
    const wrapper = btn.closest(".password-wrapper, .input-group, .field");
    return wrapper?.querySelector('input[type="password"], input[type="text"]') || null;
}

function updateToggleButtonState(btn, isVisible) {
    const dict = translations[currentLang];
    const label = isVisible ? dict.hide_password : dict.show_password;
    btn.innerHTML = isVisible ? EYE_OFF_SVG : EYE_OPEN_SVG;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.setAttribute("aria-pressed", String(isVisible));
}

function dockToggleButtonInsideInput(btn, input) {
    if (!input) return;
    let wrapper = input.closest(".password-wrapper");
    if (!wrapper) {
        wrapper = document.createElement("div");
        wrapper.className = "password-wrapper";
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);
    }
    wrapper.style.position = "relative";
    wrapper.style.display = "flex";
    wrapper.style.alignItems = "center";
    wrapper.style.width = "100%";

    input.style.width = "100%";
    input.style.paddingRight = "46px";
    input.style.boxSizing = "border-box";

    if (btn.parentNode !== wrapper) {
        wrapper.appendChild(btn);
    }

    btn.type = "button";
    btn.classList.add("toggle-password-btn");
    btn.style.position = "absolute";
    btn.style.right = "10px";
    btn.style.top = "50%";
    btn.style.transform = "translateY(-50%)";
    btn.style.width = "34px";
    btn.style.height = "34px";
    btn.style.padding = "0";
    btn.style.margin = "0";
    btn.style.border = "none";
    btn.style.borderRadius = "8px";
    btn.style.background = "transparent";
    btn.style.color = "#1a8f3c";
    btn.style.display = "inline-flex";
    btn.style.alignItems = "center";
    btn.style.justifyContent = "center";
    btn.style.cursor = "pointer";

    const svg = btn.querySelector("svg");
    if (svg) {
        svg.style.width = "20px";
        svg.style.height = "20px";
    }
}

function initPasswordVisibilityToggles() {
    const buttons = document.querySelectorAll(
        ".toggle-password-btn, [data-toggle-password], button[aria-controls*='password'], button[id*='toggle-pass'], button[id*='show-pass']"
    );

    buttons.forEach(btn => {
        if (btn.dataset.passwordToggleBound === "1") return;
        const input = getPasswordInputForButton(btn);
        if (!input) return;

        btn.dataset.passwordToggleBound = "1";
        dockToggleButtonInsideInput(btn, input);
        updateToggleButtonState(btn, input.type === "text");

        btn.addEventListener("click", () => {
            const nextVisible = input.type === "password";
            input.type = nextVisible ? "text" : "password";
            updateToggleButtonState(btn, nextVisible);
        });
    });
}

function syncPasswordToggleLabels() {
    document.querySelectorAll("[data-password-toggle-bound='1']").forEach(btn => {
        const input = getPasswordInputForButton(btn);
        if (!input) return;
        updateToggleButtonState(btn, input.type === "text");
    });
}

// 8. Navbar aktiv havolasini bosilganda yangilash
function initActiveNavLinks() {
    document.querySelectorAll(".navbar a").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".navbar a").forEach(a => a.classList.remove("active"));
            link.classList.add("active");
        });
    });
}

// 9. Til almashtirish tugmasini (UZ / RU) avtomatik ulash
function initLangButton() {
    const langBtn = document.getElementById("lang-btn") || document.querySelector(".lang-btn");
    if (!langBtn || langBtn.dataset.langBound === "1") return;
    langBtn.dataset.langBound = "1";
    langBtn.addEventListener("click", (e) => {
        e.preventDefault();
        toggleLang();
    });
}

// 10. Logotip va uning atrofidagi quti fonini hamma joyda oq qilish
function fixLogoBackground() {
    const selectors = [
        ".logo",
        ".logo-box",
        ".brand-logo",
        ".navbar-brand",
        ".header-logo",
        ".footer-logo",
        ".auth-logo"
    ];

    document.querySelectorAll(selectors.join(", ")).forEach(box => {
        box.style.setProperty("background", "#ffffff", "important");
        box.style.setProperty("background-color", "#ffffff", "important");
    });

    document.querySelectorAll("img").forEach(img => {
        const src = (img.getAttribute("src") || "").toLowerCase();
        const alt = (img.getAttribute("alt") || "").toLowerCase();

        if (src.includes("logo") || src.includes("simsiz") || alt.includes("simsiz") || alt.includes("logo")) {
            img.style.setProperty("background", "#ffffff", "important");
            img.style.setProperty("mix-blend-mode", "multiply");

            if (img.parentElement) {
                img.parentElement.style.setProperty("background", "#ffffff", "important");
                img.parentElement.style.setProperty("background-color", "#ffffff", "important");
            }
        }
    });
}

// 11. Skrinshotdagi statistika va 4 ta karta yozuvlarini UZ va RU da to'g'ri chiqarish
function fixStaticTextsByLang() {
    const pairs = [
        ["Mahsulotlar", "Товаров"],
        ["Ishonch", "Надежность"],
        ["Yordam", "Поддержка"],
        ["Tez yetkazib berish", "Быстрая доставка"],
        ["Buyurtmangiz tez yetkaziladi", "Ваш заказ доставят быстро"],
        ["Rasmiy kafolat", "Официальная гарантия"],
        ["Ishonchli xizmat", "Надежный сервис"],
        ["Doimiy yordam", "Постоянная помощь"],
        ["Mijozlar uchun qo‘llab-quvvatlash", "Поддержка клиентов"],
        ["Mijozlar uchun qo'llab-quvvatlash", "Поддержка клиентов"],
        ["Qulay to‘lov", "Удобная оплата"],
        ["Qulay to'lov", "Удобная оплата"],
        ["Qulay to‘lov imkoniyatlari", "Удобные способы оплаты"],
        ["Qulay to'lov imkoniyatlari", "Удобные способы оплаты"]
    ];

    const map = {};
    pairs.forEach(([uz, ru]) => {
        if (currentLang === "ru") map[uz] = ru;
        else map[ru] = uz;
    });

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        const text = node.nodeValue.trim();
        if (text && map[text]) {
            node.nodeValue = node.nodeValue.replace(text, map[text]);
        }
    }
}

const FEATURE_ICONS = [
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20a3 3 0 0 1-3 2h-2"/></svg>',
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/></svg>'
];

// 12. 4 ta xizmat kartasi (Tez yetkazib berish va b.) agar yo'q bo'lsa avtomatik yaratadi va tarjima qiladi
function ensureFeatureCards() {
    const isRu = currentLang === "ru";

    const cardsData = isRu ? [
        { icon: "🚚", title: "Быстрая доставка", desc: "Ваш заказ доставят быстро" },
        { icon: "🛡️", title: "Официальная гарантия", desc: "Надежный сервис" },
        { icon: "🎧", title: "Постоянная помощь", desc: "Поддержка клиентов" },
        { icon: "💳", title: "Удобная оплата", desc: "Удобные способы оплаты" }
    ] : [
        { icon: "🚚", title: "Tez yetkazib berish", desc: "Buyurtmangiz tez yetkaziladi" },
        { icon: "🛡️", title: "Rasmiy kafolat", desc: "Ishonchli xizmat" },
        { icon: "🎧", title: "Doimiy yordam", desc: "Mijozlar uchun qo‘llab-quvvatlash" },
        { icon: "💳", title: "Qulay to‘lov", desc: "Qulay to‘lov imkoniyatlari" }
    ];

    let container = document.getElementById("simsiz-features-auto") ||
                    document.querySelector(".services-grid, .features-grid, .services, .features");

    if (!container) {
        const hero = document.querySelector(".hero, section, main");
        if (!hero) return;

        container = document.createElement("div");
        container.id = "simsiz-features-auto";
        container.style.cssText = `
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
            max-width: 1200px;
            margin: 24px auto;
            padding: 0 20px;
            box-sizing: border-box;
        `;
        hero.insertAdjacentElement("afterend", container);
    }

    if (container.id === "simsiz-features-auto") {
        container.className = "services-auto";
        container.style.cssText = "";
        container.innerHTML = cardsData.map((item, i) => `
            <div class="service-card">
                <span>${FEATURE_ICONS[i] || item.icon}</span>
                <div>
                    <h3>${item.title}</h3>
                    <p>${item.desc}</p>
                </div>
            </div>
        `).join("");
    }
}

// Sahifa ochilganda ishga tushirish
document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);
    initPasswordVisibilityToggles();
    initActiveNavLinks();
    initLangButton();
    initAuthForms();
    fixLogoBackground();
    fixStaticTextsByLang();
    ensureFeatureCards();
});

applyLanguage(currentLang);
initPasswordVisibilityToggles();
initActiveNavLinks();
initLangButton();
initAuthForms();
fixLogoBackground();
fixStaticTextsByLang();
ensureFeatureCards();