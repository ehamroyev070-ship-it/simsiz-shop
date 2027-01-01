// Rasmi yo'q tovarlar uchun VAQTINCHALIK rasm: turi va rangi tovar nomidan olinadi.
// BITO'da (keyin admin panelda) haqiqiy rasm qo'yilsa, bu rasm o'z-o'zidan yo'qoladi.

// Tartib muhim: birinchi mos kelgani olinadi
const ART_TYPES = [
    ["strap", /remesh|ремеш|^(watch )?(strap|band)\b/],
    ["watchcable", /^cable.*\b(i?watch)\b/],
    ["cable", /^(usb )?([cс]able|kabel)|^aux.*(cable|perexod)/],
    ["case", /^(case|chexol|air case)/],
    ["glass", /^glass|steklo/],
    ["lens", /^(cam|lens)\b/],
    ["memory", /^fd (micro|sd)\b/],
    ["flash", /^fd\b/],
    ["hub", /^(hub|otg)/],
    ["headphone", /^bt ?head/],
    ["earbuds", /\bbuds\b|^(air ?pods|airclips|earbuds|ultrapods|air\b)/],
    ["earphone", /^bluetooth|^(bt )?(earphone|earpods)/],
    ["powerbank", /^(pb|pbank|power ?bank)\b/],
    ["charger", /^(charg|carge|cahrge|pilot)/],
    ["watch", /^(watch|smart ?watch|bro?celet)/],
    ["holder", /^holder/],
    ["mic", /^mic/],
    ["lamp", /^lamp/],
    ["selfie", /^(selfi|tripod|monopod)/],
    ["router", /^(router|antena)/],
    ["cooler", /^cooler/],
    ["wallet", /^wallet/],
    ["gloves", /^perchatki/],
    ["disc", /^tanga/],
    ["battery", /^bat\b/],
    ["dongle", /^(bt|aux)\b|modulyator/],
    ["radio", /^ratsiya/],
    ["phone", /^poco [cfmx]\d/],
    ["tablet", /planshet|\b(tab|x?pad|npad|matepad|haidiko|ccit|oteeto|nodizz)\s?\d*\b|\bpad\d/],
    ["keyphone", /^(novey|tel|max|texno max|ajib)\b|knopka|texnomax/],
    ["phone", /sensor|phone|zte|huawei|vivo|redmi|xiaomi|poco|honor|samsung|galaxy|tecno|spark|infinix|7tech/]
];

const ART_COLORS = [
    [/\b(black|qora|dark|ink)\b/, "#2a2f38"], [/\b(white|oq|starlight)\b/, "#f7f8fa"], [/\b(navy|blue|sky|ocean)\b/, "#4f7fc4"],
    [/\b(green|mint|olive)\b/, "#4f9a72"], [/\b(teal|cyan|aqua)\b/, "#4aa7a8"], [/\b(gold|yellow|sariq|sand|desert|beige)\b/, "#dcc08a"],
    [/\b(silver|gray|grey|titan|tutanium)\b/, "#a9b0ba"], [/\b(purple|violet|lavender)\b/, "#9a86c8"], [/\b(orange)\b/, "#e98a45"],
    [/\b(pink|rose)\b/, "#e6a3b6"], [/\b(red|qizil)\b/, "#cf4c4c"], [/\b(brown|coffee)\b/, "#8a6750"]
];

// c - tovar rangi, k - quyuq detal, g - do'kon yashili
const ART_SHAPES = {
    strap: c => `<path d="M62 54l4-42h28l4 42zM62 106l4 42h28l4-42z" fill="${c}"/><rect x="50" y="50" width="60" height="60" rx="16" fill="none" stroke="#a9b0ba" stroke-width="7"/><path d="M80 120v16" stroke="#fff" stroke-width="4" stroke-dasharray="1 7"/>`,
    watchcable: c => `<path d="M80 92v14c0 22 34 12 34 38" fill="none" stroke="${c}" stroke-width="7"/><circle cx="80" cy="54" r="40" fill="${c}"/><circle cx="80" cy="54" r="27" fill="#eef0f3"/><path d="M84 38L70 58h10l-3 13 14-20H81z" fill="#1b8f3c" stroke="none"/>`,
    phone: c => `<rect x="38" y="16" width="62" height="128" rx="12" fill="${c}"/><rect x="45" y="23" width="26" height="34" rx="8" fill="#0002"/><circle cx="54" cy="33" r="5" fill="#1b2029"/><circle cx="54" cy="47" r="5" fill="#1b2029"/><rect x="66" y="22" width="60" height="124" rx="12" fill="#1b2029"/><rect x="70" y="26" width="52" height="116" rx="9" fill="#dfeee5"/><path d="M70 104c18-22 34 8 52-18v47a9 9 0 0 1-9 9H79a9 9 0 0 1-9-9z" fill="#1b8f3c" stroke="none"/><circle cx="96" cy="33" r="2.6" fill="#1b2029"/>`,
    keyphone: c => `<rect x="50" y="12" width="60" height="136" rx="13" fill="${c}"/><rect x="58" y="24" width="44" height="42" rx="4" fill="#dfeee5"/><rect x="70" y="73" width="20" height="13" rx="6" fill="#1b8f3c"/>${[0, 1, 2, 3].map(r => [0, 1, 2].map(i => `<rect x="${58 + i * 16}" y="${92 + r * 12}" width="12" height="8" rx="3" fill="#fff"/>`).join("")).join("")}`,
    tablet: c => `<rect x="26" y="18" width="108" height="124" rx="12" fill="${c}"/><rect x="33" y="25" width="94" height="110" rx="6" fill="#dfeee5"/><path d="M33 100c30-30 60 12 94-26v55a6 6 0 0 1-6 6H39a6 6 0 0 1-6-6z" fill="#1b8f3c" stroke="none"/>`,
    case: c => `<rect x="44" y="14" width="72" height="132" rx="17" fill="${c}"/><rect x="51" y="21" width="34" height="36" rx="11" fill="#e9ecf0"/><circle cx="80" cy="98" r="19" fill="none" stroke="#fff" stroke-width="4"/><path d="M80 122v12" stroke="#fff" stroke-width="4"/>`,
    glass: () => `<rect x="36" y="22" width="66" height="122" rx="11" fill="#1b2029"/><rect x="58" y="14" width="66" height="122" rx="11" fill="#cfe6f3" fill-opacity=".82"/><path d="M70 66l34-34M70 88l44-44" stroke="#fff" stroke-width="5"/><rect x="82" y="20" width="18" height="5" rx="2.5" fill="#fff"/>`,
    lens: c => `<rect x="30" y="30" width="100" height="100" rx="26" fill="${c}"/>${[[58, 58], [58, 102], [102, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="18" fill="#e9ecf0"/><circle cx="${x}" cy="${y}" r="12" fill="#1b2029"/><circle cx="${x - 4}" cy="${y - 4}" r="3" fill="#7fa8d8" stroke="none"/>`).join("")}`,
    cable: c => `<path d="M52 52v36a28 28 0 0 0 56 0V72" fill="none" stroke="#0003" stroke-width="11"/><path d="M52 52v36a28 28 0 0 0 56 0V72" fill="none" stroke="${c}" stroke-width="8"/><rect x="41" y="34" width="22" height="30" rx="5" fill="${c}"/><rect x="45" y="16" width="14" height="18" rx="2" fill="#cdd2d9"/><rect x="98" y="50" width="20" height="28" rx="5" fill="${c}"/><rect x="102" y="38" width="12" height="12" rx="4" fill="#cdd2d9"/>`,
    charger: c => `<path d="M80 112v14a14 14 0 0 0 14 14h32" fill="none" stroke="#a9b0ba" stroke-width="6"/><path d="M64 20v22M96 20v22" stroke="#a9b0ba" stroke-width="8"/><rect x="42" y="40" width="76" height="74" rx="15" fill="${c}"/><rect x="69" y="98" width="22" height="8" rx="4" fill="#1b2029"/><path d="M84 52L68 76h11l-3 16 16-24H81z" fill="#1b8f3c" stroke="none"/>`,
    powerbank: c => `<rect x="42" y="18" width="76" height="124" rx="14" fill="${c}"/><rect x="66" y="26" width="28" height="8" rx="3" fill="#1b2029"/>${[0, 1, 2, 3].map(i => `<circle cx="${62 + i * 12}" cy="126" r="3.4" fill="#5fd08a" stroke="none"/>`).join("")}<path d="M86 52L64 86h14l-4 22 22-34H82z" fill="#1b8f3c" stroke="none"/>`,
    earbuds: c => `<path d="M46 20a15 15 0 0 1 15 15v32a6 6 0 0 1-12 0V50a15 15 0 1 1-3-30z" fill="${c}"/><path d="M114 20a15 15 0 0 0-15 15v32a6 6 0 0 0 12 0V50a15 15 0 1 0 3-30z" fill="${c}"/><rect x="36" y="82" width="88" height="60" rx="26" fill="${c}"/><path d="M36 104h88" stroke="#0003"/><circle cx="80" cy="118" r="3.4" fill="#1b8f3c" stroke="none"/>`,
    earphone: c => `<path d="M48 48c0 46 32 34 32 62v34M112 48c0 46-32 34-32 62" fill="none" stroke="#0003" stroke-width="7"/><path d="M48 48c0 46 32 34 32 62v34M112 48c0 46-32 34-32 62" fill="none" stroke="${c}" stroke-width="4.5"/><circle cx="48" cy="34" r="16" fill="${c}"/><circle cx="112" cy="34" r="16" fill="${c}"/><circle cx="48" cy="34" r="7" fill="#1b2029"/><circle cx="112" cy="34" r="7" fill="#1b2029"/><rect x="74" y="104" width="12" height="22" rx="5" fill="#1b8f3c"/>`,
    headphone: c => `<path d="M34 94V78a46 46 0 0 1 92 0v16" fill="none" stroke="#0003" stroke-width="15"/><path d="M34 94V78a46 46 0 0 1 92 0v16" fill="none" stroke="${c}" stroke-width="12"/><rect x="22" y="84" width="30" height="50" rx="14" fill="${c}"/><rect x="108" y="84" width="30" height="50" rx="14" fill="${c}"/><rect x="46" y="90" width="9" height="38" rx="4.5" fill="#1b2029"/><rect x="105" y="90" width="9" height="38" rx="4.5" fill="#1b2029"/>`,
    watch: c => `<path d="M60 50l5-36h30l5 36zM60 110l5 36h30l5-36z" fill="${c}"/><rect x="46" y="42" width="68" height="76" rx="19" fill="#a9b0ba"/><rect x="52" y="48" width="56" height="64" rx="14" fill="#1b2029"/><path d="M80 62v20l13 8" fill="none" stroke="#fff" stroke-width="4"/><rect x="114" y="68" width="5" height="16" rx="2.5" fill="#a9b0ba"/>`,
    holder: c => `<rect x="54" y="14" width="52" height="86" rx="10" fill="#1b2029"/><rect x="59" y="19" width="42" height="76" rx="6" fill="#dfeee5"/><path d="M44 48h10v30H44zM106 48h10v30h-10z" fill="${c}"/><path d="M50 92h60v13H50zM74 105h12v24H74z" fill="${c}"/><rect x="46" y="127" width="68" height="15" rx="7.5" fill="${c}"/>`,
    flash: c => `<rect x="60" y="16" width="40" height="34" rx="3" fill="#cdd2d9"/><path d="M68 26h8v9h-8zM84 26h8v9h-8z" fill="#5d6571"/><rect x="50" y="48" width="60" height="96" rx="12" fill="${c}"/><circle cx="80" cy="128" r="6" fill="#eef0f3"/><rect x="62" y="64" width="36" height="40" rx="5" fill="#1b8f3c"/>`,
    memory: c => `<path d="M44 20h54l20 22v98a6 6 0 0 1-6 6H48a6 6 0 0 1-6-6V26a6 6 0 0 1 2-6z" fill="${c}"/>${[0, 1, 2, 3].map(i => `<rect x="${52 + i * 12}" y="28" width="7" height="22" rx="2" fill="#dcc08a"/>`).join("")}<rect x="52" y="74" width="56" height="50" rx="5" fill="#1b8f3c"/>`,
    hub: c => `<path d="M80 60V42a14 14 0 0 1 14-14h12" fill="none" stroke="#5d6571" stroke-width="7"/><rect x="104" y="20" width="22" height="15" rx="4" fill="#cdd2d9"/><rect x="24" y="60" width="112" height="56" rx="12" fill="${c}"/>${[0, 1, 2].map(i => `<rect x="${36 + i * 31}" y="80" width="25" height="15" rx="3" fill="#cdd2d9"/><rect x="${40 + i * 31}" y="87" width="17" height="4" fill="#1b8f3c" stroke="none"/>`).join("")}`,
    dongle: c => `<rect x="62" y="14" width="36" height="32" rx="3" fill="#cdd2d9"/><rect x="50" y="44" width="60" height="100" rx="14" fill="${c}"/><circle cx="80" cy="94" r="22" fill="#fff"/><path d="M71 84l18 19-9 8V77l9 8-18 19" fill="none" stroke="#1b8f3c" stroke-width="4"/>`,
    mic: c => `<rect x="60" y="14" width="40" height="72" rx="20" fill="${c}"/><path d="M62 38h36M62 50h36M62 62h36" stroke="#fff6" stroke-width="3"/><path d="M46 66a34 34 0 0 0 68 0M80 100v32" fill="none" stroke="#5d6571" stroke-width="7"/><rect x="54" y="130" width="52" height="13" rx="6.5" fill="#1b8f3c"/>`,
    lamp: c => `<circle cx="80" cy="56" r="34" fill="none" stroke="#0003" stroke-width="17"/><circle cx="80" cy="56" r="34" fill="none" stroke="#fff3c4" stroke-width="14"/><rect x="72" y="42" width="16" height="28" rx="3" fill="#1b2029"/><path d="M80 98v26M80 118l-26 26M80 118l26 26" stroke="${c}" stroke-width="7"/>`,
    selfie: c => `<rect x="50" y="12" width="60" height="34" rx="7" fill="#1b2029"/><rect x="55" y="17" width="50" height="24" rx="4" fill="#dfeee5"/><path d="M80 46v66" stroke="${c}" stroke-width="10"/><path d="M80 106l-32 38M80 106l32 38M80 106v38" stroke="${c}" stroke-width="7"/><circle cx="80" cy="82" r="5" fill="#1b8f3c"/>`,
    router: c => `<path d="M42 92V26M118 92V26" stroke="#5d6571" stroke-width="8"/><rect x="24" y="90" width="112" height="40" rx="11" fill="${c}"/>${[0, 1, 2].map(i => `<circle cx="${42 + i * 14}" cy="110" r="4" fill="#5fd08a" stroke="none"/>`).join("")}<path d="M62 62a26 26 0 0 1 36 0M70 74a14 14 0 0 1 20 0" fill="none" stroke="#1b8f3c" stroke-width="6"/>`,
    cooler: c => `<rect x="26" y="26" width="108" height="108" rx="24" fill="${c}"/><circle cx="80" cy="80" r="42" fill="#1b2029"/>${[0, 72, 144, 216, 288].map(a => `<path d="M80 80c-4-18 6-32 20-32 2 14-4 26-20 32z" fill="#7fc79a" stroke="none" transform="rotate(${a} 80 80)"/>`).join("")}<circle cx="80" cy="80" r="8" fill="#eef0f3"/>`,
    wallet: c => `<rect x="54" y="18" width="62" height="44" rx="6" fill="#1b8f3c"/><rect x="32" y="38" width="96" height="98" rx="13" fill="${c}"/><path d="M42 48h76v78H42z" fill="none" stroke="#fff8" stroke-width="2" stroke-dasharray="5 5"/><circle cx="80" cy="88" r="15" fill="none" stroke="#fff" stroke-width="4"/>`,
    gloves: c => `<path d="M50 144V98L34 78a8 8 0 0 1 12-10l12 12V32a8 8 0 0 1 16 0v-6a8 8 0 0 1 16 0v6a8 8 0 0 1 16 0v10a8 8 0 0 1 14 4v52l-10 24v22z" fill="${c}"/><path d="M50 128h62" stroke="#1b8f3c" stroke-width="7"/><path d="M74 34v36M90 34v36M106 44v28" stroke="#0003" stroke-width="3"/>`,
    disc: c => `<circle cx="80" cy="80" r="58" fill="${c}"/><circle cx="80" cy="80" r="46" fill="none" stroke="#fff6" stroke-width="3"/><path d="M62 98V76a18 18 0 0 1 36 0v22" fill="none" stroke="#1b8f3c" stroke-width="12"/><path d="M62 90v10M98 90v10" stroke="#eef0f3" stroke-width="12" stroke-linecap="butt"/>`,
    battery: c => `<rect x="66" y="14" width="28" height="14" rx="4" fill="#a9b0ba"/><rect x="46" y="26" width="68" height="118" rx="11" fill="${c}"/><rect x="54" y="74" width="52" height="62" rx="5" fill="#1b8f3c"/><path d="M80 42v18M71 51h18" stroke="#fff" stroke-width="5"/>`,
    radio: c => `<path d="M58 46V12" stroke="#5d6571" stroke-width="8"/><rect x="46" y="42" width="68" height="104" rx="12" fill="${c}"/><rect x="56" y="54" width="48" height="24" rx="4" fill="#dfeee5"/><path d="M60 94h40M60 106h40M60 118h40M60 130h40" stroke="#fff8" stroke-width="4"/>`,
    box: c => `<path d="M80 18l56 28v62l-56 34-56-34V46z" fill="#dcc08a"/><path d="M24 46l56 30 56-30M80 76v66" fill="none" stroke="#0003" stroke-width="3"/><path d="M52 32l56 29v20" fill="none" stroke="#1b8f3c" stroke-width="8"/>`
};

function productArtType(product) {
    const text = `${product.name} ${product.category}`.toLowerCase().trim();
    return ART_TYPES.find(([, pattern]) => pattern.test(text))?.[0] || "box";
}

function productArt(product, type = productArtType(product)) {
    // Oxirgi rang so'zi olinadi: "midnight black" -> black
    const name = product.name.toLowerCase();
    let color = "#4a5463", last = -1;
    for (const [pattern, value] of ART_COLORS) {
        const at = name.search(pattern);
        if (at > last) { last = at; color = value; }
    }
    return `<svg class="product-art" viewBox="0 0 160 160" aria-hidden="true" stroke="#10182833" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ART_SHAPES[type](color)}</svg>`;
}
