// BITO ERP'dan kelgan tovarlarni saytda ko'rsatish.
// Ro'yxatni GitHub'dagi robot tayyorlaydi (scripts/bito-sync.mjs), bu yerda kalit yo'q.
// Ikkinchi manzil zaxira: ayrim telefon tarmoqlarida birinchisi ochilmaydi.
const PRODUCTS_URLS = [
    "https://raw.githubusercontent.com/ehamroyev070-ship-it/simsiz-shop/bito-data/products.json",
    "https://cdn.jsdelivr.net/gh/ehamroyev070-ship-it/simsiz-shop@bito-data/products.json"
];
const BACKUP_DELAY = 2500;
const FETCH_TIMEOUT = 20000;
const RETRY_DELAYS = [0, 2000, 5000];
const CACHE_KEY = "simsiz_products";
const CACHE_MAX_AGE = 24 * 60 * 60 * 1000;
const PRODUCTS_PER_PAGE = 24;

const PRODUCT_TEXTS = {
    uz: { loading: "Tovarlar yuklanmoqda...", failed: "Tovarlarni yuklab bo‘lmadi. Birozdan keyin qayta urinib ko‘ring.", soldOut: "Tugagan", more: "Yana ko‘rsatish", retry: "Qayta urinish" },
    ru: { loading: "Товары загружаются...", failed: "Не удалось загрузить товары. Попробуйте чуть позже.", soldOut: "Нет в наличии", more: "Показать ещё", retry: "Повторить" }
};

let allProducts = [];
let productsState = "loading";
let activeCategory = null;
let visibleCount = PRODUCTS_PER_PAGE;

const productTexts = () => PRODUCT_TEXTS[currentLang];
const categoryName = product => product.category || sectionName(productSection(product));
const formatPrice = price => String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " " + translations[currentLang].currency;

function addProductToCart(id) {
    const product = allProducts.find(item => item.id === id);
    if (product?.inStock) addToCart(product.name, product.price, product.id);
}

function buyButton(product) {
    const label = product.inStock ? translations[currentLang].btn_add_cart : productTexts().soldOut;
    return `<button type="button" data-product-id="${escapeHtml(product.id)}" ${product.inStock ? "" : "disabled"}>${label}</button>`;
}

function productCard(product) {
    const image = product.image
        ? `<img class="product-photo" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">`
        : productArt(product);
    return `
        <article class="product-card">
            <div class="product-image">${image}</div>
            <div class="product-info">
                <span class="product-category">${escapeHtml(categoryName(product))}</span>
                <h3>${escapeHtml(product.name)}</h3>
                <div class="product-bottom"><strong>${formatPrice(product.price)}</strong></div>
                ${buyButton(product)}
            </div>
        </article>`;
}

function renderProducts() {
    const grid = document.getElementById("products");
    const message = document.getElementById("empty-message");
    const more = document.getElementById("products-more");
    if (!grid || !message || !more) return;

    const query = (document.getElementById("search")?.value || "").toLowerCase().trim();
    const found = allProducts.filter(product =>
        (activeCategory === null || productSection(product).id === activeCategory)
        && `${product.name} ${product.category} ${productSection(product).uz} ${productSection(product).ru}`.toLowerCase().includes(query));

    grid.innerHTML = found.slice(0, visibleCount).map(productCard).join("");
    const isFailed = productsState === "failed";
    more.hidden = !isFailed && found.length <= visibleCount;
    more.textContent = isFailed ? productTexts().retry : productTexts().more;
    message.hidden = found.length > 0;
    message.textContent = productsState === "ready" ? translations[currentLang].empty_msg : productTexts()[productsState];
}

function renderCategories() {
    const list = document.querySelector(".category-list");
    if (!list) return;
    list.replaceChildren(...[null, ...catalogSections()].map(section => {
        const category = section && section.id;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "category" + (category === activeCategory ? " active" : "");
        button.textContent = section ? sectionName(section) : translations[currentLang].cat_all;
        button.addEventListener("click", () => {
            activeCategory = category;
            visibleCount = PRODUCTS_PER_PAGE;
            renderCategories();
            renderProducts();
        });
        return button;
    }));
}

function searchProducts() {
    visibleCount = PRODUCTS_PER_PAGE;
    // Qidiruv hamma kategoriya bo'yicha ishlaydi
    activeCategory = null;
    renderCategories();
    renderProducts();
}

function renderAll() {
    renderCategories();
    renderProducts();
    renderCatalogDrawer();
}

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function fetchProducts(url) {
    // AbortSignal.timeout eski telefonlardagi Telegram brauzerida yo'q
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT);
    try {
        const res = await fetch(url, { signal: controller.signal, cache: "no-cache" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        if (!Array.isArray(data.products) || !data.products.length) throw new Error("products.json noto'g'ri");
        return data.products;
    } finally {
        clearTimeout(timer);
    }
}

// Asosiy manzil xato bersa yoki kechiksa, zaxirasi ishga tushadi; birinchi kelgan javob olinadi
function fetchFromAny([main, backup]) {
    return new Promise((resolve, reject) => {
        let failures = 0;
        let backupStarted = false;
        const onError = error => {
            failures++;
            if (failures === 2) reject(error);
            else startBackup();
        };
        const startBackup = () => {
            if (backupStarted) return;
            backupStarted = true;
            fetchProducts(backup).then(resolve, onError);
        };
        const timer = setTimeout(startBackup, BACKUP_DELAY);
        fetchProducts(main).then(products => { clearTimeout(timer); resolve(products); }, onError);
    });
}

function saveCache(products) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), products })); } catch { /* joy yo'q */ }
}

function readCache() {
    try {
        const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
        return Date.now() - cached.time < CACHE_MAX_AGE ? cached.products : null;
    } catch { return null; }
}

async function loadProducts() {
    productsState = "loading";
    renderAll();
    // Kompyuterda sinaganda skript yaratgan mahalliy fayl o'qiladi
    const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);
    let products = null;
    for (const delay of RETRY_DELAYS) {
        await wait(delay);
        try {
            products = await (isLocal ? fetchProducts("products.json") : fetchFromAny(PRODUCTS_URLS));
            saveCache(products);
            break;
        } catch (error) {
            console.error("Tovarlar yuklanmadi:", error);
        }
    }
    products = products || readCache();
    if (products) allProducts = products;
    productsState = products ? "ready" : "failed";
    renderAll();
}

document.addEventListener("click", e => {
    const button = e.target.closest("[data-product-id]");
    if (button) addProductToCart(button.dataset.productId);
});
document.getElementById("search")?.addEventListener("keydown", e => {
    if (e.key === "Enter") searchProducts();
});
document.getElementById("products-more")?.addEventListener("click", () => {
    if (productsState === "failed") { loadProducts(); return; }
    visibleCount += PRODUCTS_PER_PAGE;
    renderProducts();
});
// Rasm ochilmasa, o'rniga vaqtinchalik rasm chiqadi
document.addEventListener("error", e => {
    if (!e.target.matches?.(".product-photo")) return;
    const id = e.target.closest(".product-card").querySelector("[data-product-id]").dataset.productId;
    e.target.outerHTML = productArt(allProducts.find(item => item.id === id));
}, true);

loadProducts();
