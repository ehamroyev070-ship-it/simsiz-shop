// BITO ERP'dan tovarlarni olib, products.json yaratadi.
// Ishga tushirish: node scripts/bito-sync.mjs
// Faqat o'qiydi: BITO'dagi hech narsani o'zgartirmaydi.
import { writeFile, rename } from "node:fs/promises";
import { existsSync } from "node:fs";

if (existsSync(".env")) process.loadEnvFile(".env");

const env = name => (process.env[name] || "").trim();
const API_URL = env("BITO_API_URL") || "https://api.bito.uz/integration-api/integration/api/v2/";
const API_KEY = env("BITO_API_KEY");
// Bular maxfiy emas. .env yoki GitHub Secrets'da boshqa qiymat bo'lsa, o'sha ishlatiladi.
const PRICE_ID = env("BITO_PRICE_ID") || "685fe1f4355939fcc91d8d90"; // Chakana (som)
const IMAGE_BASE_URL = env("BITO_IMAGE_BASE_URL") || "https://api.bito.uz/upload-api/public";
const OUT_FILE = "products.json";
const PAGE_SIZE = 200;
// BITO ayrim metodlarga sekundiga bitta so'rovga ruxsat beradi
const PAUSE_MS = 1100;
// Savatdagi sonni cheklash uchun. Fayl ochiq, shuning uchun bundan katta qoldiq "100" deb yoziladi.
const MAX_IN_CART = 100;
const MAX_TRIES = 4;
const RETRY_CODES = new Set([10021, 10030, 10032]);
// GitHub loglari ochiq repoda hammaga ko'rinadi, u yerda ichki ma'lumot chiqarmaymiz
const isPublicLog = env("GITHUB_ACTIONS") === "true";

const HINTS = {
    10003: "Integratsiyaga ruxsat yetishmayapti. Kerakli ruxsatlar: product, price, product_stock, currency.",
    10004: "Kalit yuborilmadi yoki yaroqsiz. BITO_API_KEY ni tekshiring.",
    10024: "BITO bu IP manzilni bloklagan. Integratsiyadagi IP whitelist maydonini bo'sh qoldiring.",
    11000: "Kalit noto'g'ri. BITO_API_KEY ni to'liq (ikki nuqtadan oldingi qismi bilan) ko'chiring.",
    115004: "Integratsiya o'rnatilmagan. BITO panelida uni ochib, «O'rnatish» tugmasini bosing.",
    115006: "Kalit noto'g'ri. BITO_API_KEY ni to'liq (ikki nuqtadan oldingi qismi bilan) ko'chiring."
};

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const idOf = item => item?._id || item?.id || "";

async function request(method, path, body) {
    let lastError;
    for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
        await sleep(attempt === 1 ? PAUSE_MS : PAUSE_MS * 2 ** attempt);
        let res, json;
        try {
            res = await fetch(new URL(path, API_URL), {
                method,
                headers: { "api-key": API_KEY, "Content-Type": "application/json", "Accept-Language": "uz" },
                body: body ? JSON.stringify(body) : undefined,
                signal: AbortSignal.timeout(30000)
            });
            json = await res.json();
        } catch (e) {
            lastError = new Error(`BITO bilan aloqa bo'lmadi (${path}): ${e.name}`);
            continue;
        }
        if (res.ok && json.code === 0) return json.data;
        lastError = new Error(`BITO xatosi (${path}): kod ${json.code}. ${HINTS[json.code] || json.message || ""}`);
        if (!RETRY_CODES.has(json.code) && res.status < 500) break;
    }
    throw lastError;
}

async function getAllPages(path, filters) {
    const rows = new Map();
    for (let page = 1; ; page++) {
        const data = await request("POST", path, { page, limit: PAGE_SIZE, ...filters });
        if (!Array.isArray(data?.data)) throw new Error(`BITO kutilmagan javob berdi (${path}).`);
        data.data.forEach(row => rows.set(idOf(row), row));
        if (data.data.length === 0 || page * PAGE_SIZE >= data.total) return [...rows.values()];
    }
}

// Aniq ID berilgan bo'lsa o'shani, bo'lmasa asosiysini tanlaydi. Taxmin qilmaydi.
function choose(list, envName, label, wanted = env(envName)) {
    if (!Array.isArray(list)) throw new Error(`BITO kutilmagan javob berdi (${label}).`);
    if (wanted) {
        const found = list.find(item => idOf(item) === wanted);
        if (!found) throw new Error(`${envName} dagi ${label} BITO'da topilmadi.`);
        return found;
    }
    if (list.length === 1) return list[0];
    const defaults = list.filter(item => item.is_default);
    if (defaults.length === 1) return defaults[0];
    if (list.length === 0) throw new Error(`BITO'da ${label} topilmadi.`);
    const options = isPublicLog
        ? "Ro'yxatni ko'rish uchun skriptni kompyuteringizda ishga tushiring."
        : list.map(item => `\n  ${idOf(item)}  ${item.name}`).join("");
    throw new Error(`Bir nechta ${label} bor. Keraklisining ID'sini ${envName} ga yozing: ${options}`);
}

function imageUrl(path) {
    if (!path || typeof path !== "string") return "";
    if (/^https:\/\//i.test(path)) return path;
    if (!/^https:\/\//i.test(IMAGE_BASE_URL) || /^[a-z]+:/i.test(path)) return "";
    return IMAGE_BASE_URL.replace(/\/+$/, "") + "/" + path.replace(/^\/+/, "");
}

// BITO'dagi nomlarda ichki narxlar bor: "Tovar nomi (k3|2|1)". Saytga ular chiqmasin.
// Raqamli qavslardan faqat xotira hajmi qoladi: (8/256), (24x256). Boshqa sonlar narx deb olinadi.
const MEMORY = /^\(\s*(?:1|2|3|4|6|8|12|16|18|24)\s*[/x]\s*(?:32|64|128|256|512|1024)\s*\)$/i;
function publicName(name) {
    return String(name || "")
        .replace(/\((?:[^()]|\([^()]*\))*(?:\)|$)/g, group =>
            !/\d/.test(group) || MEMORY.test(group) ? group : " ")
        .replace(/\S*\|\S*/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

// Nomdagi narx kodi: "(k3|2|1)" yoki "(3|2|1)" -> birinchi son mingtalikda, ya'ni 3 000 so'm.
// price = null: kod bor, lekin uni ishonchli o'qib bo'lmadi.
const CODE_LIMIT = 20;
function codePrice(name, bitoPrice) {
    const code = (String(name || "").match(/\((?:[^()]|\([^()]*\))*(?:\)|$)/g) || []).find(group => group.includes("|"));
    if (!code) return { hasCode: false, price: null };
    const number = code.match(/^\(\s*[kк]?\s*(\d+(?:[.,]\d+)?)\s*\|/i)?.[1];
    const price = number ? Math.round(parseFloat(number.replace(",", ".")) * 1000) : 0;
    // BITO narxidan 20 baravardan katta bo'lsa, kod xato terilgan ("3|2" o'rniga "32")
    const isTypo = bitoPrice > 0 && price > bitoPrice * CODE_LIMIT;
    return { hasCode: true, price: price > 0 && !isTypo ? price : null };
}

async function main() {
    if (!API_KEY) throw new Error("BITO_API_KEY topilmadi. Kompyuterda .env fayliga, GitHub'da Actions secrets bo'limiga qo'ying.");

    const organization = choose(await request("GET", "organization/get-all"), "BITO_ORGANIZATION_ID", "tashkilot");
    const price = choose(await request("GET", "price/get-all?type=sale&status=active"), "BITO_PRICE_ID", "sotuv narxlari ro'yxati", PRICE_ID);

    // Sayt narxni so'mda ko'rsatadi: boshqa valyutani "so'm" deb chiqarib yubormaymiz
    const currencies = await request("GET", "currency/get-all");
    const currency = Array.isArray(currencies) ? currencies.find(item => idOf(item) === price.currency_id) : null;
    if (String(currency?.code || "").toUpperCase() !== "UZS") {
        throw new Error(`Narxlar ro'yxatining valyutasi UZS emas yoki aniqlanmadi (${currency?.code || "noma'lum"}). BITO_PRICE_ID orqali so'mdagi ro'yxatni tanlang.`);
    }

    const organization_id = idOf(organization);
    // Chegara har bir metodga alohida, shuning uchun uchalasi bir vaqtda olinadi
    const [products, priceRows, stockRows] = await Promise.all([
        getAllPages("product/get-paging", { organization_id, is_archived: false }),
        getAllPages("price/items/get-paging", { organization_id, price_id: idOf(price) }),
        getAllPages("product-warehouse/get-paging", { organization_id })
    ]);

    const prices = new Map(priceRows.map(row => [idOf(row.product) || row.product_id, Number(row.amount)]));
    const warehouses = env("BITO_WAREHOUSE_IDS").split(",").map(id => id.trim()).filter(Boolean);
    const stock = new Map();
    for (const row of stockRows) {
        if (warehouses.length && !warehouses.includes(row.warehouse_id)) continue;
        stock.set(row.product_id, (stock.get(row.product_id) || 0) + Number(row.amount || 0));
    }

    let noPrice = 0;
    let inThousands = 0;
    let fromCode = 0;
    const badCodes = [];
    const items = [];
    for (const product of products) {
        const id = idOf(product);
        const own = product.organizations?.find(org => org.organization_id === organization_id);
        if (own?.is_available_for_sale === false || own?.is_available === false) continue;
        if (product.is_material && !product.is_product) continue;
        if (!publicName(product.name)) continue;
        let amount = prices.get(id);
        // Ayrim narxlar mingtalikda yozilgan: 6 = 6 000 so'm
        if (amount < 1000) { amount *= 1000; inThousands++; }
        const code = codePrice(product.name, amount);
        if (code.price) { amount = code.price; fromCode++; }
        else if (code.hasCode) badCodes.push(`${product.name} -> ${amount} (BITO narxi qoldi)`);
        if (!(amount > 0)) { noPrice++; continue; }
        const left = Math.floor(stock.get(id) || 0);
        // Fayl hammaga ochiq: faqat saytga kerakli maydonlar yoziladi
        items.push({
            id,
            name: publicName(product.name),
            category: String(product.category?.name || "").trim(),
            price: amount,
            image: imageUrl(product.image),
            inStock: left > 0,
            max: Math.max(0, Math.min(left, MAX_IN_CART))
        });
    }
    // Bo'sh javob saytdagi butun ro'yxatni o'chirib yubormasin
    if (items.length === 0) throw new Error(`Saytga chiqadigan tovar topilmadi (BITO'da: ${products.length}, narxsiz: ${noPrice}).`);

    // Avval sotuvda bori, ular ichida rasmlisi
    items.sort((a, b) => b.inStock - a.inStock || !!b.image - !!a.image || a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
    await writeFile(OUT_FILE + ".tmp", JSON.stringify({ products: items }, null, 1) + "\n");
    await rename(OUT_FILE + ".tmp", OUT_FILE);

    console.log(`Tayyor: ${items.length} ta tovar ${OUT_FILE} ga yozildi.`);
    console.log(`Narxi yo'qligi uchun o'tkazib yuborildi: ${noPrice}`);
    console.log(`Mingtalikda yozilgani uchun 1000 ga ko'paytirildi: ${inThousands}`);
    console.log(`Narxi nomdagi koddan olindi: ${fromCode}, kodi noto'g'ri yozilgan: ${badCodes.length}`);
    if (!isPublicLog) badCodes.forEach(line => console.log("  " + line));
    const withPath = products.filter(product => product.image);
    const withUrl = items.filter(item => item.image).length;
    console.log(`Rasmi bor: ${withUrl}`);
    if (withPath.length && !withUrl) {
        console.log("Diqqat: BITO rasmning to'liq manzilini bermadi, BITO_IMAGE_BASE_URL kerak.");
        if (!isPublicLog) console.log(`Rasm yo'li namunasi: ${withPath[0].image}`);
    }
}

main().catch(error => {
    console.error("XATO: " + error.message);
    process.exitCode = 1;
});
