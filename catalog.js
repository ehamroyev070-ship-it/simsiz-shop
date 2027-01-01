// Katalog paneli: bo'lim -> model (yoki tur) -> tovarlar.
// Bo'lim va model tovar nomidan aniqlanadi, chunki BITO kategoriyalarining ko'pi bo'sh yoki brend nomi.

const CATALOG_TEXTS = {
    uz: {
        back: "Orqaga", chooseModel: "Telefon modelini tanlang", chooseBrand: "Brendni tanlang", chooseType: "Turini tanlang",
        all: "Hamma modellar uchun", none: "Modeli ko‘rsatilmagan", anyModel: "modeli yozilmagan", airpods: "AirPods uchun", other: "Boshqa", kids: "Bolalar planshetlari",
        hint: "Bu tovarlarda telefon modeli yozilmagan. Buyurtmadan oldin modelingizga mosligini sotuvchidan so‘rang.",
        car: "Avtomobil uchun", set: "Kabeli bilan", adapter: "Adapter"
    },
    ru: {
        back: "Назад", chooseModel: "Выберите модель телефона", chooseBrand: "Выберите бренд", chooseType: "Выберите тип",
        all: "Для всех моделей", none: "Модель не указана", anyModel: "модель не указана", airpods: "Для AirPods", other: "Другое", kids: "Детские планшеты",
        hint: "У этих товаров не указана модель телефона. Перед заказом уточните у продавца, подойдёт ли товар.",
        car: "Для автомобиля", set: "С кабелем", adapter: "Адаптер"
    }
};

// id, nomlar, qaysi turlar kiradi (product-art.js), ichida nima bo'yicha ajratiladi
const CATALOG_SECTIONS = [
    ["case", "Chexollar", "Чехлы", ["case"], "model"],
    ["phone", "Telefonlar", "Телефоны", ["phone"], "phone"],
    ["glass", "Himoya oynalari", "Защитные стёкла", ["glass"], "model"],
    ["lens", "Kamera himoyasi", "Защита камеры", ["lens"], "model"],
    ["strap", "Soat remeshoklari", "Ремешки для часов", ["strap"], null],
    ["watch", "Soatlar", "Часы", ["watch"], null],
    ["watchcable", "Soat kabellari", "Кабели для часов", ["watchcable"], null],
    ["audio", "Quloqchinlar", "Наушники", ["earbuds", "earphone", "headphone"], "type"],
    ["cable", "Kabellar", "Кабели", ["cable"], "connector"],
    ["charger", "Zaryadlovchilar", "Зарядные устройства", ["charger"], "charger"],
    ["powerbank", "Powerbanklar", "Пауэрбанки", ["powerbank"], null],
    ["holder", "Telefon ushlagichlar", "Держатели", ["holder", "disc"], null],
    ["memory", "Fleshka va xotira", "Флешки и память", ["flash", "memory"], "type"],
    ["keyphone", "Knopkali telefonlar", "Кнопочные телефоны", ["keyphone", "radio"], "brand"],
    ["tablet", "Planshetlar", "Планшеты", ["tablet"], "brand"],
    ["selfie", "Selfi va shtativlar", "Селфи-палки и штативы", ["selfie"], null],
    ["lamp", "Lampalar", "Лампы", ["lamp"], null],
    ["mic", "Mikrofonlar", "Микрофоны", ["mic"], null],
    ["adapter", "Adapter va hublar", "Адаптеры и хабы", ["hub", "dongle"], null],
    ["router", "Routerlar", "Роутеры", ["router"], null],
    ["cooler", "Kulerlar", "Кулеры", ["cooler"], null],
    ["other", "Boshqa tovarlar", "Другие товары", null, null]
].map(([id, uz, ru, types, groupBy]) => ({ id, uz, ru, types, groupBy }));

const TYPE_NAMES = {
    earbuds: ["AirPods", "AirPods"], earphone: ["Simli quloqchinlar", "Проводные наушники"], headphone: ["Katta quloqchinlar", "Накладные наушники"],
    flash: ["USB fleshkalar", "USB-флешки"], memory: ["Xotira kartalari", "Карты памяти"]
};

const PHONE_BRANDS = [
    ["iPhone", /^i ?phone\b/i], ["Samsung", /^(samsung|galaxy)\b/i], ["Poco", /^poco\b/i], ["Redmi", /^(xiaomi )?redmi\b/i], ["Xiaomi", /^(xiaomi|mi)\b/i],
    ["Honor", /^honor\b/i], ["Huawei", /^huawei\b/i], ["Infinix", /^(infinix\b|(?=hot\b))/i], ["Tecno", /^(tecno\b|(?=(spark|camon|pop)\b))/i],
    ["Vivo", /^vivo\b/i], ["ZTE", /^zte\b/i], ["7tech", /^7tech\b/i]
];

const DEVICE_BRANDS = [
    ["Max", /^(texno )?max/i], ["Novey", /^novey/i], ["Zeffo", /zeffo/i], ["Corn", /^corn/i], ["Oteeto", /^oteeto/i], ["Nodizz", /^(nodizz|npad)/i],
    ["Honor", /^honor/i], ["Redmi", /^redmi/i], ["Huawei", /^huawei/i], ["Samsung", /^(samsung|galaxy)/i], ["Haidiko", /^haidiko/i], ["JIAENOVA", /^jiaenova/i],
    ["Infinix", /^infinix/i], ["CCIT", /ccit/i]
];

const catalogTexts = () => CATALOG_TEXTS[currentLang];
const sectionName = section => section[currentLang];

// "Redmi Note14pro 5g (8/256) blue" -> { brand: "Redmi", model: "Redmi Note 14 Pro 5G" }
function phoneModel(name) {
    const text = name.replace(/\(.*$/, "").replace(/^soark/i, "Spark").trim();
    const [brand, pattern] = PHONE_BRANDS.find(([, regex]) => regex.test(text)) || [];
    if (!brand) return null;
    const words = text.replace(pattern, " ")
        .replace(/\b(x\d{4}\w?|[ck]m\d+)\b/gi, " ")           // zavod kodlari: X6728, KM7
        .replace(/([a-z]{3,})(\d)/gi, "$1 $2")                 // Note14 -> Note 14
        .replace(/(\d[a-z]?)(pro|plus|lite)/gi, "$1 $2")        // 14pro -> 14 pro
        .replace(/\bpro plus\b/gi, "Pro+").replace(/\bplus\b/gi, "+").replace(/\s+\+/g, "+")
        .trim().split(/\s+/).filter(Boolean)
        .map(word => /^\d+g$/i.test(word) ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1).toLowerCase());
    return { brand, model: [brand, ...words].join(" ").replace(/\bGt(?=\s?\d|$|\s)/g, "GT") };
}

// Chexol, oyna va kamera himoyasi nomidan telefon modellari: "ip17/18", "S25U/S26U", "a16/a17"
function accessoryModels(name, knownPhones) {
    const models = new Set();
    for (const [, list, kind] of name.matchAll(/\b(?:i ?phone|ip|i) ?(\d{1,2}(?:\/\d{1,2})*) ?(pro max|pro|plus|air|mini)?\b/gi)) {
        list.split("/").filter(number => number >= 6 && number <= 30)
            .forEach(number => models.add(`iPhone ${number}${kind ? " " + kind.replace(/\b\w/g, c => c.toUpperCase()) : ""}`));
    }
    const isOtherBrand = PHONE_BRANDS.some(([brand]) => brand !== "Samsung" && brand !== "iPhone" && new RegExp(`\\b${brand}\\b`, "i").test(name));
    if (!isOtherBrand) {
        for (const [, series, number, ultra] of name.matchAll(/\b([as])(\d{2}) ?(u|ultra)?\b/gi)) {
            models.add(`Samsung ${series.toUpperCase()}${number}${ultra ? " Ultra" : ""}`);
        }
    }
    // Do'konda sotiladigan telefon nomi to'liq yozilgan bo'lsa: "Case Redmi A5 ..."
    const text = ` ${name.toLowerCase()} `;
    const matches = knownPhones.filter(model => text.includes(` ${model.toLowerCase()} `));
    matches.filter(model => !matches.some(longer => longer !== model && longer.startsWith(model + " "))).forEach(model => models.add(model));
    return [...models];
}

function connectorOf(rawName) {
    const name = rawName.replace(/[Сс]/g, "C"); // kirillcha "С" ham uchraydi
    if (/\baux\b/i.test(name)) return "AUX";
    if (/\b(3|4) ?in ?1\b/i.test(name)) return "3in1 / 4in1";
    if (/\bC ?- ?iP\b/i.test(name)) return "Type-C → iPhone";
    if (/\bC ?- ?C\b/i.test(name)) return "Type-C → Type-C";
    if (/\b(USB ?- ?iP)\b/i.test(name)) return "USB → iPhone";
    if (/\b(V8|micro)\b/i.test(name)) return "USB → Micro (V8)";
    if (/\b(USB ?- ?C|type ?- ?c)\b/i.test(name)) return "USB → Type-C";
    return null;
}

// Tovar qaysi guruh(lar)ga tushadi. last: ro'yxat oxirida turadi, hint: ogohlantirish chiqadi.
function productGroups(product, groupBy, knownPhones) {
    const texts = catalogTexts();
    const { name } = product;
    const other = [{ label: texts.other, last: 1 }];
    switch (groupBy) {
        case "model": {
            const models = accessoryModels(name, knownPhones);
            if (models.length) return models.map(label => ({ label }));
            if (/airpods/i.test(name)) return [{ label: texts.airpods, last: 1 }];
            if (/\ball\b/i.test(name)) return [{ label: texts.all, last: 2 }];
            if (/\b(i ?phone|ip)\b/i.test(name)) return [{ label: `iPhone (${texts.anyModel})`, last: 3, hint: true }];
            if (/\bsam(sung)?\b/i.test(name)) return [{ label: `Samsung (${texts.anyModel})`, last: 3, hint: true }];
            return [{ label: texts.none, last: 4, hint: true }];
        }
        case "phone": {
            const phone = phoneModel(name);
            return phone ? [{ label: phone.brand }] : other;
        }
        case "phoneModel": return [{ label: phoneModel(name).model }];
        case "brand": {
            if (/\bbaby\b|minions|stitch/i.test(name)) return [{ label: texts.kids, last: 0 }];
            const brand = DEVICE_BRANDS.find(([, pattern]) => pattern.test(name));
            return brand ? [{ label: brand[0] }] : other;
        }
        case "type": return [{ label: TYPE_NAMES[productArtType(product)][currentLang === "ru" ? 1 : 0] }];
        case "connector": { const label = connectorOf(name); return label ? [{ label }] : other; }
        case "charger": return [{ label: /\b(car|avto)\b/i.test(name) ? texts.car : /\bset\b/i.test(name) ? texts.set : texts.adapter }];
        default: return [];
    }
}

function groupProducts(products, groupBy) {
    const knownPhones = groupBy === "model"
        ? [...new Set(allProducts.filter(item => productArtType(item) === "phone").map(item => phoneModel(item.name)?.model).filter(Boolean))] : [];
    const groups = new Map();
    for (const product of products) {
        for (const group of productGroups(product, groupBy, knownPhones)) {
            if (!groups.has(group.label)) groups.set(group.label, { ...group, products: [] });
            groups.get(group.label).products.push(product);
        }
    }
    const byModel = groupBy === "model" || groupBy === "phoneModel";
    return [...groups.values()].sort((a, b) => (a.last || 0) - (b.last || 0)
        || (byModel ? a.label.localeCompare(b.label, "en", { numeric: true }) : b.products.length - a.products.length));
}

function productSection(product) {
    const type = productArtType(product);
    return CATALOG_SECTIONS.find(section => section.types?.includes(type)) || CATALOG_SECTIONS[CATALOG_SECTIONS.length - 1];
}

function catalogSections() {
    return CATALOG_SECTIONS
        .map(section => ({ ...section, products: allProducts.filter(product => productSection(product).id === section.id) }))
        .filter(section => section.products.length);
}

// --- Ko'rsatish ---
let catalogPath = []; // ochilgan qadamlar: har biri { title, render }

function catalogRow(title, count, icon, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = icon ? "catalog-tile" : "catalog-row";
    button.innerHTML = `${icon}<span class="catalog-name">${escapeHtml(title)}</span><span class="catalog-count">${count}</span>`;
    button.addEventListener("click", onClick);
    return button;
}

function openCatalogStep(title, render) {
    catalogPath.push({ title, render });
    renderCatalogDrawer();
}

function renderCatalogProducts(box, products, hint) {
    if (hint) box.insertAdjacentHTML("beforeend", `<p class="catalog-hint">${catalogTexts().hint}</p>`);
    const grid = document.createElement("div");
    grid.className = "products catalog-products";
    const more = document.createElement("button");
    more.type = "button";
    more.className = "products-more";
    more.textContent = productTexts().more;
    let shown = 0;
    const showMore = () => {
        grid.insertAdjacentHTML("beforeend", products.slice(shown, shown + PRODUCTS_PER_PAGE).map(productCard).join(""));
        shown += PRODUCTS_PER_PAGE;
        more.hidden = shown >= products.length;
    };
    more.addEventListener("click", showMore);
    showMore();
    box.append(grid, more);
}

function renderCatalogGroups(box, products, groupBy) {
    const groups = groupProducts(products, groupBy);
    // Ajratadigan narsa bo'lmasa (masalan, bitta model), ortiqcha qadam chiqmaydi
    if (groups.filter(group => !group.hint).length < 2) { renderCatalogProducts(box, products); return; }
    const texts = catalogTexts();
    const ask = { model: texts.chooseModel, phoneModel: texts.chooseModel, phone: texts.chooseBrand, brand: texts.chooseBrand }[groupBy] || texts.chooseType;
    box.insertAdjacentHTML("beforeend", `<p class="cat-hint">${ask}:</p>`);
    const list = document.createElement("div");
    list.className = "catalog-list";
    list.append(...groups.map(group => catalogRow(group.label, group.products.length, "", () =>
        openCatalogStep(group.label, next => groupBy === "phone" && !group.last
            ? renderCatalogGroups(next, group.products, "phoneModel")
            : renderCatalogProducts(next, group.products, group.hint)))));
    box.append(list);
}

function renderCatalogDrawer() {
    const body = document.getElementById("catalog-drawer-body");
    if (!body) return;
    if (productsState !== "ready") {
        body.innerHTML = `<p class="empty-message">${productTexts()[productsState]}</p>`;
        return;
    }
    const box = document.createElement("div");
    const step = catalogPath[catalogPath.length - 1];
    if (step) {
        const nav = document.createElement("div");
        nav.className = "catalog-nav";
        nav.innerHTML = `<button type="button" class="catalog-back">← ${catalogTexts().back}</button><strong>${catalogPath.map(item => escapeHtml(item.title)).join(" › ")}</strong>`;
        nav.querySelector("button").addEventListener("click", () => { catalogPath.pop(); renderCatalogDrawer(); });
        box.append(nav);
        step.render(box);
    } else {
        const grid = document.createElement("div");
        grid.className = "catalog-tiles";
        grid.append(...catalogSections().map(section => catalogRow(sectionName(section), section.products.length,
            `<span class="catalog-icon">${productArt({ name: "" }, section.types?.[0] || "box")}</span>`,
            () => openCatalogStep(sectionName(section), next => section.groupBy
                ? renderCatalogGroups(next, section.products, section.groupBy)
                : renderCatalogProducts(next, section.products)))));
        box.append(grid);
    }
    body.replaceChildren(box);
    body.scrollTop = 0;
}

function openCatalogDrawer(e) {
    if (e) e.preventDefault();
    document.getElementById("catalog-drawer-overlay")?.classList.add("open");
    catalogPath = [];
    renderCatalogDrawer();
    if (productsState === "failed") loadProducts();
}
function hideCatalogDrawer() { document.getElementById("catalog-drawer-overlay")?.classList.remove("open"); }
function closeCatalogDrawer(e) { if (e.target.id === "catalog-drawer-overlay") hideCatalogDrawer(); }
