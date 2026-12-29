// BITO ERP'dan kelgan tovarlarni saytda ko'rsatish.
// Ro'yxatni GitHub'dagi robot tayyorlaydi (scripts/bito-sync.mjs), bu yerda kalit yo'q.
const PRODUCTS_URL = "https://raw.githubusercontent.com/ehamroyev070-ship-it/simsiz-shop/bito-data/products.json";
const PRODUCTS_PER_PAGE = 24;

const PRODUCT_TEXTS = {
    uz: { loading: "Tovarlar yuklanmoqda...", failed: "Tovarlarni yuklab bo‘lmadi. Birozdan keyin qayta urinib ko‘ring.", soldOut: "Tugagan", more: "Yana ko‘rsatish", other: "Boshqa" },
    ru: { loading: "Товары загружаются...", failed: "Не удалось загрузить товары. Попробуйте чуть позже.", soldOut: "Нет в наличии", more: "Показать ещё", other: "Другое" }
};

const PRODUCT_PLACEHOLDER = `
    <svg class="product-art product-art-empty" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="6" y="2.5" width="12" height="19" rx="3"></rect><path d="M11 18.5h2"></path>
    </svg>`;

let allProducts = [];
let productsState = "loading";
let activeCategory = null;
let visibleCount = PRODUCTS_PER_PAGE;

const productTexts = () => PRODUCT_TEXTS[currentLang];
const categoryName = product => product.category || productTexts().other;
// Ko'p tovarli kategoriya oldinda, kategoriyasizlar oxirida
function sortedCategories() {
    const counts = new Map();
    allProducts.forEach(({ category }) => counts.set(category, (counts.get(category) || 0) + 1));
    return [...counts.keys()].sort((a, b) => !a - !b || counts.get(b) - counts.get(a));
}
const formatPrice = price => String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " " + translations[currentLang].currency;

function addProductToCart(id) {
    const product = allProducts.find(item => item.id === id);
    if (product?.inStock) addToCart(product.name, product.price, product.id);
}

function buyButton(product, className = "") {
    const label = product.inStock ? translations[currentLang].btn_add_cart : productTexts().soldOut;
    return `<button type="button" class="${className}" data-product-id="${escapeHtml(product.id)}" ${product.inStock ? "" : "disabled"}>${label}</button>`;
}

function productCard(product) {
    const image = product.image
        ? `<img class="product-photo" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">`
        : PRODUCT_PLACEHOLDER;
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
        (activeCategory === null || product.category === activeCategory)
        && `${product.name} ${product.category}`.toLowerCase().includes(query));

    grid.innerHTML = found.slice(0, visibleCount).map(productCard).join("");
    more.hidden = found.length <= visibleCount;
    more.textContent = productTexts().more;
    message.hidden = found.length > 0;
    message.textContent = productsState === "ready" ? translations[currentLang].empty_msg : productTexts()[productsState];
}

function renderCategories() {
    const list = document.querySelector(".category-list");
    if (!list) return;
    const categories = [null, ...sortedCategories()];
    list.replaceChildren(...categories.map(category => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "category" + (category === activeCategory ? " active" : "");
        button.textContent = category === null ? translations[currentLang].cat_all : category || productTexts().other;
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

// Katalog paneli: har bir kategoriya alohida ochiladigan bo'lim
function renderCatalogDrawer() {
    const body = document.getElementById("catalog-drawer-body");
    if (!body) return;
    if (productsState !== "ready") {
        body.innerHTML = `<p class="empty-message">${productTexts()[productsState]}</p>`;
        return;
    }
    const groups = new Map(sortedCategories().map(category => [category || productTexts().other, []]));
    allProducts.forEach(product => {
        groups.get(categoryName(product)).push(product);
    });
    body.replaceChildren(...[...groups].map(([name, products], index) => {
        const section = document.createElement("div");
        section.className = "cat-accordion";
        section.innerHTML = `
            <button class="cat-accordion-btn" type="button">
                <span>${escapeHtml(name)} (${products.length})</span>
                <span class="arrow"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>
            </button>
            <div class="cat-accordion-content"><div class="cat-items-grid"></div></div>`;
        const toggle = () => {
            const grid = section.querySelector(".cat-items-grid");
            if (!grid.childElementCount) {
                grid.innerHTML = products.map(product => `
                    <div class="cat-item-card">
                        <h4>${escapeHtml(product.name)}</h4>
                        <div class="cat-item-price">${formatPrice(product.price)}</div>
                        ${buyButton(product, "cat-item-btn")}
                    </div>`).join("");
            }
            section.classList.toggle("active");
        };
        section.querySelector(".cat-accordion-btn").addEventListener("click", toggle);
        if (index === 0) toggle();
        return section;
    }));
}

function openCatalogDrawer(e) {
    if (e) e.preventDefault();
    document.getElementById("catalog-drawer-overlay")?.classList.add("open");
}
function hideCatalogDrawer() { document.getElementById("catalog-drawer-overlay")?.classList.remove("open"); }
function closeCatalogDrawer(e) { if (e.target.id === "catalog-drawer-overlay") hideCatalogDrawer(); }

function renderAll() {
    renderCategories();
    renderProducts();
    renderCatalogDrawer();
}

async function fetchProducts(url) {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!Array.isArray(data.products)) throw new Error("products.json noto'g'ri");
    return data.products;
}

async function loadProducts() {
    renderAll();
    // Kompyuterda sinaganda skript yaratgan mahalliy fayl o'qiladi
    const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);
    try {
        allProducts = await fetchProducts(isLocal ? "products.json" : PRODUCTS_URL);
        productsState = "ready";
    } catch (error) {
        console.error("Tovarlar yuklanmadi:", error);
        productsState = "failed";
    }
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
    visibleCount += PRODUCTS_PER_PAGE;
    renderProducts();
});
// Rasm ochilmasa, o'rniga belgi chiqadi
document.getElementById("products")?.addEventListener("error", e => {
    if (e.target.matches?.(".product-photo")) e.target.outerHTML = PRODUCT_PLACEHOLDER;
}, true);

loadProducts();
