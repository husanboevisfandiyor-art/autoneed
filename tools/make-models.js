/* =========================================================
   Страницы популярных моделей: «Фильтры для Chevrolet Cobalt» и т. д.
   filtry/<модель>/index.html (русский) и uz/filtrlar/<модель>/index.html (узбекский),
   а также sitemap.xml со всеми страницами сайта.

   Запускается сам вместе с узбекской версией:  node tools/make-uz.js
   Добавить модель: допишите блок в MODELS ниже и ссылку в index.html (раздел «Выберите машину»).
   Артикулы берутся из cars.js, здесь их писать не нужно.
   Готовые файлы в filtry/ и uz/filtrlar/ руками не правьте: они перезапишутся.
   ========================================================= */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const SITE = "https://husanboevisfandiyor-art.github.io/autoneed/";

const MT = { ru: "механика", uz: "mexanika" }, AT = { ru: "автомат", uz: "avtomat" }, TURBO = { ru: "турбо", uz: "turbo" };
const CVT = { ru: "вариатор", uz: "variator" }, HYBRID = { ru: "гибрид DM-i", uz: "gibrid DM-i" }, EV = { ru: "Электромобиль", uz: "Elektromobil" };
// cars — как машина называется в cars.js; engines — [объём, коробка]; auto — бывает ли автомат; cabin: "ask" — салонный есть не у всех
// book — фильтры, по которым срок не пишем, а отправляем к сервисной книжке; EV вместо двигателя — электромобиль, ему нужен только салонный
const MODELS = [
  { slug: "chevrolet-cobalt", cars: ["Chevrolet Cobalt"], name: "Chevrolet Cobalt", short: "Cobalt", auto: true,
    engines: [["1.5", MT], ["1.5", AT]],
    tip: { ru: "У Cobalt один двигатель, 1.5, но две коробки: механика и автомат. Это важно для фильтра коробки: он нужен автомату.",
      uz: "Cobaltda dvigatel bitta, 1.5, lekin quti ikki xil: mexanika va avtomat. Bu quti filtri uchun muhim: u avtomatga kerak." } },
  { slug: "chevrolet-lacetti-gentra", cars: ["Chevrolet Lacetti", "Chevrolet Gentra"], name: "Chevrolet Lacetti", also: "Gentra", short: "Lacetti", auto: true,
    engines: [["1.5", MT], ["1.5", AT], ["1.4"], ["1.6"], ["1.8"]],
    tip: { ru: "Gentra и Lacetti с двигателем 1.5 — одна и та же машина под разными именами. У ранних Lacetti стоят моторы 1.4, 1.6 или 1.8, поэтому укажите свой объём.",
      uz: "Gentra va 1.5 dvigatelli Lacetti — turli nomdagi bitta mashina. Avvalgi Lacettilarda 1.4, 1.6 yoki 1.8 motor turadi, shuning uchun hajmini ko'rsating." } },
  { slug: "chevrolet-nexia-3", cars: ["Chevrolet Nexia 3"], name: "Chevrolet Nexia 3", short: "Nexia 3", auto: true,
    engines: [["1.5", MT], ["1.5", AT]],
    tip: { ru: "Nexia 3 выпускали с 2016 года с двигателем 1.5. Прежняя Daewoo Nexia — другая машина. Если у вас она, напишите об этом менеджеру.",
      uz: "Nexia 3 2016-yildan 1.5 dvigatel bilan ishlab chiqarilgan. Avvalgi Daewoo Nexia — boshqa mashina. Sizda o'sha bo'lsa, menejerga yozing." } },
  { slug: "chevrolet-spark", cars: ["Chevrolet Spark"], name: "Chevrolet Spark", short: "Spark", auto: true,
    engines: [["1.25", AT], ["1.25", MT], ["1.0"], ["0.8"]],
    tip: { ru: "У Spark разных лет разные двигатели: 0.8, 1.0 и 1.25. Объём написан в техпаспорте, выберите его перед запросом.",
      uz: "Turli yildagi Sparklarda dvigatel har xil: 0.8, 1.0 va 1.25. Hajmi texpasportda yozilgan, so'rovdan oldin uni tanlang." } },
  { slug: "chevrolet-damas", cars: ["Chevrolet Damas"], name: "Chevrolet Damas", short: "Damas", auto: false, cabin: "ask",
    engines: [["0.8", MT], ["1.2", MT, "Move / Max"], ["1.5", MT, "Move / Max"]],
    tip: { ru: "У привычного Damas двигатель 0.8, а у новых Damas Move и Damas Max — 1.2 или 1.5. Это разные моторы, поэтому выберите свой вариант.",
      uz: "Odatdagi Damasda dvigatel 0.8, yangi Damas Move va Damas Maxda esa 1.2 yoki 1.5. Bular boshqa-boshqa motorlar, shuning uchun o'zingiznikini tanlang." } },
  { slug: "chevrolet-labo", cars: ["Chevrolet Labo"], name: "Chevrolet Labo", short: "Labo", auto: false, cabin: "ask",
    engines: [["0.8", MT]],
    tip: { ru: "У Labo двигатель 0.8 и механика, как у обычного Damas. Если машина каждый день возит груз по пыльным дорогам, проверяйте воздушный фильтр чаще.",
      uz: "Laboda odatdagi Damas kabi 0.8 dvigatel va mexanika. Mashina har kuni changli yo'lda yuk tashisa, havo filtrini tez-tez tekshiring." } },
  { slug: "chevrolet-tracker", cars: ["Chevrolet Tracker"], name: "Chevrolet Tracker", short: "Tracker", auto: true,
    engines: [["1.2", AT, TURBO]],
    tip: { ru: "У Tracker местной сборки двигатель 1.2 с турбиной и автомат. У Tracker прошлого поколения моторы другие, поэтому укажите год выпуска.",
      uz: "Mahalliy yig'ilgan Trackerda turbinali 1.2 dvigatel va avtomat quti. Avvalgi avlod Trackerlarda motor boshqa, shuning uchun yilini ko'rsating." } },
  { slug: "chevrolet-onix", cars: ["Chevrolet Onix"], name: "Chevrolet Onix", short: "Onix", auto: true,
    engines: [["1.2", MT], ["1.2", AT, TURBO]],
    tip: { ru: "Onix бывает двух видов: 1.2 без турбины с механикой и 1.2 турбо с автоматом. Это разные моторы, поэтому выберите свой вариант.",
      uz: "Onix ikki xil bo'ladi: turbinasiz 1.2 mexanika bilan va 1.2 turbo avtomat bilan. Bular boshqa-boshqa motorlar, shuning uchun o'zingiznikini tanlang." } },

  { slug: "byd-song-plus", cars: ["BYD Song Plus DM-i"], name: "BYD Song Plus", short: "Song Plus", auto: false, book: ["fuel"],
    engines: [["1.5", HYBRID]],
    tip: { ru: "Song Plus DM-i — гибрид: кроме электромотора у него есть бензиновый двигатель 1.5. Ему тоже нужны масляный и воздушный фильтры. Модель обновляли, поэтому укажите год выпуска.",
      uz: "Song Plus DM-i — gibrid: elektromotordan tashqari unda 1.5 benzin dvigateli bor. Unga ham moy va havo filtrlari kerak. Model yangilangan, shuning uchun yilini ko'rsating." } },
  { slug: "byd-chazor", cars: ["BYD Chazor"], name: "BYD Chazor", short: "Chazor", auto: false, book: ["fuel"],
    engines: [["1.5", HYBRID]],
    tip: { ru: "Chazor — гибрид с бензиновым двигателем 1.5. В других странах эта же машина называется BYD Destroyer 05: под таким именем её можно встретить в каталогах запчастей.",
      uz: "Chazor — 1.5 benzin dvigatelli gibrid. Boshqa davlatlarda shu mashina BYD Destroyer 05 deb ataladi: ehtiyot qismlar kataloglarida shu nom bilan uchrashi mumkin." } },
  { slug: "byd-yuan-up", cars: ["BYD Yuan Up"], name: "BYD Yuan Up", short: "Yuan Up", auto: false, book: ["fuel"],
    engines: [EV, [HYBRID]],
    tip: { ru: "Yuan Up бывает электромобилем и гибридом DM-i. Электромобилю нужен только салонный фильтр: масла и топлива в нём нет. Гибриду нужны фильтры и для бензинового мотора.",
      uz: "Yuan Up elektromobil va DM-i gibrid bo'ladi. Elektromobilga faqat salon filtri kerak: unda motor moyi va yoqilg'i yo'q. Gibridga benzin motori uchun ham filtrlar kerak." } },

  { slug: "kia-sonet", cars: ["Kia Sonet"], name: "Kia Sonet", short: "Sonet", auto: true, cvt: true,
    engines: [["1.5", CVT], ["1.5", MT]],
    tip: { ru: "Sonet бывает с вариатором и с механикой, а ещё есть обновлённый Sonet Prime. Напишите менеджеру, какой у вас: так подбор пройдёт быстрее.",
      uz: "Sonet variatorli va mexanikali bo'ladi, yangilangan Sonet Prime ham bor. Menejerga qaysi biri sizda ekanini yozing: shunda tanlash tezroq bo'ladi." } },
  { slug: "kia-k5", cars: ["Kia K5"], name: "Kia K5", short: "K5", auto: true,
    engines: [["2.0", AT], ["2.5", AT]],
    tip: { ru: "K5 чаще всего встречается с двигателями 2.0 и 2.5. Это разные моторы. Объём написан в техпаспорте, выберите его перед запросом.",
      uz: "K5 ko'proq 2.0 va 2.5 dvigatel bilan uchraydi. Bular boshqa-boshqa motorlar. Hajmi texpasportda yozilgan, so'rovdan oldin uni tanlang." } },
  { slug: "kia-sportage", cars: ["Kia Sportage"], name: "Kia Sportage", short: "Sportage", auto: true,
    engines: [["2.0", AT], ["2.5", AT]],
    tip: { ru: "У нынешнего Sportage двигатель 2.0 или 2.5. Модель выпускают с девяностых, и у прежних поколений моторы другие, поэтому год выпуска здесь особенно важен.",
      uz: "Hozirgi Sportageda dvigatel 2.0 yoki 2.5. Model to'qsoninchi yillardan beri chiqadi, avvalgi avlodlarda motorlar boshqa, shuning uchun yili juda muhim." } },
  { slug: "kia-k3", cars: ["Kia K3"], name: "Kia K3", short: "K3", auto: true,
    engines: [["1.6", AT], ["1.4", MT]],
    tip: { ru: "K3 местной сборки бывает с двигателем 1.4 и механикой или с 1.6 и автоматом. Если вашу K3 привезли из другой страны, лучше сразу пришлите VIN.",
      uz: "Mahalliy yig'ilgan K3 1.4 dvigatel va mexanika yoki 1.6 va avtomat bilan bo'ladi. K3 boshqa davlatdan keltirilgan bo'lsa, darhol VIN yuborgan ma'qul." } },
  { slug: "kia-seltos", cars: ["Kia Seltos"], name: "Kia Seltos", short: "Seltos", auto: true,
    engines: [["1.5", AT, TURBO], ["2.0", CVT], ["1.6"]],
    tip: { ru: "У нового Seltos двигатель 1.5 с турбиной. У машин прошлых лет чаще встречаются 2.0 и 1.6. Выберите свой объём и укажите год.",
      uz: "Yangi Seltosda turbinali 1.5 dvigatel. Oldingi yillardagi mashinalarda ko'proq 2.0 va 1.6 uchraydi. O'z hajmingizni tanlang va yilini ko'rsating." } },
  { slug: "kia-sorento", cars: ["Kia Sorento"], name: "Kia Sorento", short: "Sorento", auto: true,
    engines: [["2.5", AT], ["3.5", AT]],
    tip: { ru: "Нынешний Sorento продают с двигателями 2.5 и 3.5. У прежних поколений есть и другие моторы, в том числе дизельные. Если ваш из них, напишите об этом.",
      uz: "Hozirgi Sorento 2.5 va 3.5 dvigatellar bilan sotiladi. Avvalgi avlodlarda boshqa motorlar ham bor, jumladan dizel. Sizniki shulardan bo'lsa, yozib yuboring." } },
  { slug: "kia-carnival", cars: ["Kia Carnival"], name: "Kia Carnival", short: "Carnival", auto: true,
    engines: [["3.5", AT]],
    tip: { ru: "У нынешнего Carnival бензиновый двигатель 3.5 и автомат. Прежние поколения часто дизельные, и фильтры у них свои. Укажите год и тип топлива.",
      uz: "Hozirgi Carnivalda 3.5 benzin dvigateli va avtomat. Avvalgi avlodlar ko'pincha dizel, ularning filtrlari boshqa. Yilini va yoqilg'i turini ko'rsating." } },
];

const L = {
  ru: {
    dir: "filtry", up: "../../", home: "../../", other: (s) => `../../uz/filtrlar/${s}/`, and: "и",
    title: (n) => `Фильтры для ${n} — масляный, воздушный, салонный | AutoNeed`,
    desc: (n) => `Фильтры для ${n}: масляный, воздушный, салонный, топливный. Подбор по двигателю и VIN в Telegram, доставка в течение дня, бесплатно от 1 млн сум.`,
    h1: (n) => `Фильтры для <span class="accent">${n}</span>`,
    lead: "Выберите двигатель, отметьте фильтры и спросите цену. Менеджер проверит, что они подходят, и привезём в течение дня.",
    back: "Все машины", pick: "Какие фильтры нужны?", year: "Год", anyYear: "Любой", engine: "Двигатель и коробка", anyEngine: "Не знаю",
    ask: "Спросить цену в Telegram", note: "Наличие и цену уточним в Telegram", msg: (n) => `Здравствуйте! Нужны фильтры для ${n}. Какие: все.`,
    names: { oil: "Масляный", air: "Воздушный", cabin: "Салонный", fuel: "Топливный", trans: "Для трансмиссии", diff: "Для дифференциала" },
    when: (n) => `Когда менять фильтры на ${n}`, km: "км",
    rows: { oil: "Вместе с маслом", air: "На пыльных дорогах чаще", cabin: "Или раз в год", cabinAsk: "Есть не в каждой комплектации, уточним", fuel: "Защищает форсунки и насос", trans: "Нужен машинам с автоматом", transCvt: "Нужен машинам с вариатором" }, book: "по сервисной книжке",
    approx: "Сроки примерные. Точные указаны в сервисной книжке вашей машины.",
    sure: "Чтобы фильтр точно подошёл", vin: "Не уверены в двигателе? Пришлите VIN-номер: он есть в техпаспорте. По нему менеджер определит вашу комплектацию.", vinBtn: "Подобрать по VIN",
    more: (b) => `Другие модели ${b}`, foot: "Автомобильные фильтры AUTONEED", lang: "Язык / Til", nav: "Путь по сайту",
  },
  uz: {
    dir: "uz/filtrlar", up: "../../../", home: "../../", other: (s) => `../../../filtry/${s}/`, and: "va",
    title: (n) => `${n} uchun filtrlar — moy, havo, salon | AutoNeed`,
    desc: (n) => `${n} uchun filtrlar: moy, havo, salon, yoqilg'i. Telegramda dvigatel va VIN bo'yicha tanlash, bir kun ichida yetkazish, 1 mln so'mdan bepul.`,
    h1: (n) => `${n} uchun <span class="accent">filtrlar</span>`,
    lead: "Dvigatelni tanlang, filtrlarni belgilang va narxini so'rang. Menejer mos kelishini tekshiradi, bir kun ichida yetkazamiz.",
    back: "Barcha mashinalar", pick: "Qaysi filtrlar kerak?", year: "Yil", anyYear: "Istalgan", engine: "Dvigatel va quti", anyEngine: "Bilmayman",
    ask: "Telegramda narxini so'rash", note: "Mavjudligi va narxini Telegramda aniqlaymiz", msg: (n) => `Assalomu alaykum! ${n} uchun filtrlar kerak. Qaysilari: barchasi.`,
    names: { oil: "Moy filtri", air: "Havo filtri", cabin: "Salon filtri", fuel: "Yoqilg'i filtri", trans: "Transmissiya filtri", diff: "Differensial filtri" },
    when: (n) => `${n} filtrlarini qachon almashtirish kerak`, km: "km",
    rows: { oil: "Moy bilan birga", air: "Changli yo'llarda tez-tez", cabin: "Yoki yiliga bir marta", cabinAsk: "Har bir komplektatsiyada bo'lmaydi, aniqlaymiz", fuel: "Forsunka va nasosni himoya qiladi", trans: "Avtomat qutili mashinalarga kerak", transCvt: "Variatorli mashinalarga kerak" }, book: "servis daftarchasi bo'yicha",
    approx: "Muddatlar taxminiy. Aniq muddatlar mashinangizning servis daftarchasida yozilgan.",
    sure: "Filtr aniq mos kelishi uchun", vin: "Dvigatelga ishonchingiz komil emasmi? VIN raqamini yuboring: u texpasportda bor. Menejer u orqali komplektatsiyani aniqlaydi.", vinBtn: "VIN bo'yicha tanlash",
    more: (b) => `${b}ning boshqa modellari`, foot: "AUTONEED avtomobil filtrlari", lang: "Til / Язык", nav: "Sayt bo'ylab yo'l",
  },
};
// сроки те же, что в разделе «Когда менять» на главной
const KM = { oil: "7 000–10 000", air: "15 000–30 000", cabin: "10 000–15 000", fuel: "30 000–40 000", trans: "40 000–60 000" };

/* ---------- берём рисунки, ссылки и артикулы из файлов сайта ---------- */
const app = read("app.js").replace(/\r\n/g, "\n");
const SVG = new Function(app.slice(app.indexOf("let uid = 0;"), app.indexOf('$$("[data-svg]")')) + "\nreturn SVG;")();
const BOT = app.match(/telegram: "([^"]+)"/)[1], PHONE = app.match(/phone: "([^"]+)"/)[1], PHONE_LABEL = app.match(/phoneLabel: "([^"]+)"/)[1];
const win = {};
new Function("window", read("cars.js"))(win);
const PARTS = win.AN_PARTS || [];
const index = read("index.html").replace(/\r\n/g, "\n");
const V = index.match(/styles\.css\?v=(\w+)/)[1];
const GA = index.match(/  <!-- Google tag[\s\S]*?<\/script>\n  <script>[\s\S]*?<\/script>\n/)[0];
const FONTS = index.match(/  <link rel="preconnect"[\s\S]*?rel="stylesheet" \/>\n/)[0];
const TG = index.match(/<svg class="tg-ico"[\s\S]*?<\/svg>/)[0];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const names = Object.values(win.AN_CARS ? Object.entries(win.AN_CARS).flatMap(([b, m]) => m.map((x) => `${b} ${x}`)) : []);

const fullName = (m, l) => (m.also ? `${m.name} ${L[l].and} ${m.also}` : m.name);
const url = (m, l) => `${SITE}${L[l].dir}/${m.slug}/`;
const engineText = (engine, l) => {
  if (engine === EV) return EV[l];
  const [size, box, extra] = engine;
  if (size === HYBRID) return HYBRID[l][0].toUpperCase() + HYBRID[l].slice(1);
  const e = extra && (extra[l] || extra);
  return [`${size}${e === TURBO[l] ? " " + e : ""}`, box && box[l], e && e !== TURBO[l] ? e : ""].filter(Boolean).join(", ");
};

function page(m, l) {
  const T = L[l], n = fullName(m, l), short = m.cars[0] + (m.also ? ` / ${m.also}` : ''), parts = PARTS.filter((p) => m.cars.includes(p.car));
  const types = ["oil", "air", "cabin", "fuel", ...(m.auto || parts.some((p) => p.type === "trans") ? ["trans"] : []), ...(parts.some((p) => p.type === "diff") ? ["diff"] : [])];
  const pic = (t) => SVG[t === "diff" ? "trans" : t]();
  const codes = (t) => esc(parts.filter((p) => p.type === t).map((p) => [p.code, p.price].filter(Boolean).join(" · ")).join(", "));
  const row = (t) => `            <button type="button" class="frow${codes(t) ? " has-code" : ""}" data-type="${t}" aria-pressed="false"><span class="frow__i">${pic(t)}</span><span class="frow__t"><b>${T.names[t]}</b><span class="frow__s">${codes(t)}</span></span><span class="frow__c" aria-hidden="true"></span></button>`;
  const when = types.filter((t) => KM[t]).map((t) => `          <li><span class="mwhen__i">${pic(t)}</span><div><b>${T.names[t]}</b><span>${T.rows[t === "cabin" && m.cabin === "ask" ? "cabinAsk" : t === "trans" && m.cvt ? "transCvt" : t]}</span></div><strong>${(m.book || []).includes(t) ? T.book : `${KM[t].replace(/ /g, "&nbsp;")}&nbsp;${T.km}`}</strong></li>`).join("\n");
  const years = Array.from({ length: new Date().getFullYear() - 1989 }, (_, k) => new Date().getFullYear() - k).map((y) => `<option>${y}</option>`).join("");
  const engines = m.engines.map((e) => `<option${e === EV ? ' data-only="cabin"' : ""}>${engineText(e, l)}</option>`).join("");
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "AutoNeed", item: l === "uz" ? SITE + "uz/" : SITE },
    { "@type": "ListItem", position: 2, name: T.h1(n).replace(/<[^>]+>/g, ""), item: url(m, l) }] };
  const langs = l === "ru"
    ? `<a class="lang__opt is-active" href="./" data-lang-switch="ru" hreflang="ru" aria-current="true">RU</a><a class="lang__opt" href="${T.other(m.slug)}" data-lang-switch="uz" hreflang="uz">UZ</a>`
    : `<a class="lang__opt" href="${T.other(m.slug)}" data-lang-switch="ru" hreflang="ru">RU</a><a class="lang__opt is-active" href="./" data-lang-switch="uz" hreflang="uz" aria-current="true">UZ</a>`;
  return `<!DOCTYPE html>
<!-- Собрано автоматически: tools/make-models.js. Руками не править. -->
<html lang="${l}" translate="no">
<head>
  <meta charset="UTF-8" />
${GA}  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="google" content="notranslate" />
  <title>${T.title(n)}</title>
  <meta name="description" content="${esc(T.desc(n))}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content="#111111" />
  <link rel="canonical" href="${url(m, l)}" />
  <link rel="alternate" hreflang="ru" href="${url(m, "ru")}" />
  <link rel="alternate" hreflang="uz" href="${url(m, "uz")}" />
  <link rel="alternate" hreflang="x-default" href="${url(m, "ru")}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="AutoNeed" />
  <meta property="og:locale" content="${l === "ru" ? "ru_RU" : "uz_UZ"}" />
  <meta property="og:url" content="${url(m, l)}" />
  <meta property="og:title" content="${esc(T.h1(n).replace(/<[^>]+>/g, ""))}" />
  <meta property="og:description" content="${esc(T.desc(n))}" />
  <meta property="og:image" content="${SITE}assets/og-${l}.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">${JSON.stringify(crumbs)}</script>
${FONTS}  <link rel="icon" href="${T.up}favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="${T.up}assets/apple-touch-icon.png" />
  <link rel="stylesheet" href="${T.up}styles.css?v=${V}" />
</head>
<body class="mpage">
  <header class="header is-dark">
    <div class="container header__inner">
      <a href="${T.home}" class="logo" aria-label="AutoNeed">${SVG.wordmark()}</a>
      <div class="lang" role="group" aria-label="${T.lang}">${langs}</div>
      <a class="btn btn--accent btn--sm js-tg" href="${BOT}" target="_blank" rel="noopener">${TG}<span>Telegram</span></a>
    </div>
  </header>

  <main>
    <section class="finder" id="finder" data-cars="${esc(m.cars.join("|"))}" data-name="${esc(short)}">
      <div class="container finder__grid">
        <div class="mpage__intro">
          <nav aria-label="${T.nav}"><a class="mpage__back" href="${T.home}#finder"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>${T.back}</a></nav>
          <h1>${T.h1(n)}</h1>
          <p class="mpage__lead">${T.lead}</p>
        </div>
        <div class="finder__more">
          <div class="fcard">
            <h2 class="fcard__car">${T.pick}</h2>
            <div class="fcard__opt">
              <label class="ffield"><span>${T.engine}</span><select id="fEngine"><option value="">${T.anyEngine}</option>${engines}</select></label>
              <label class="ffield"><span>${T.year}</span><select id="fYear"><option value="">${T.anyYear}</option>${years}</select></label>
            </div>
            <div class="fcard__rows">
${types.map(row).join("\n")}
            </div>
            <a class="btn btn--accent btn--lg js-tg" id="fSend" href="${BOT}?text=${encodeURIComponent(T.msg(short))}" target="_blank" rel="noopener">${TG}<span>${T.ask}</span></a>
            <p class="fcard__note" id="fNote">${T.note}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mwhen">
      <div class="container mwhen__grid">
        <div>
          <h2>${T.when(m.short)}</h2>
          <ul class="mwhen__list">
${when}
          </ul>
          <p class="mwhen__note">${T.approx}</p>
        </div>
        <div class="mtip">
          <h2>${T.sure}</h2>
          <p>${m.tip[l]}</p>
          <p>${T.vin}</p>
          <div class="mtip__btns">
            <a class="btn btn--accent btn--lg js-tg" href="${BOT}" target="_blank" rel="noopener">${TG}${T.vinBtn}</a>
            <a class="btn btn--line btn--lg js-phone" href="tel:${PHONE}">${PHONE_LABEL}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="mmore">
      <div class="container">
        <h2>${T.more(m.name.split(" ")[0])}</h2>
        <div class="fchips">
${MODELS.filter((x) => x !== m && x.name.split(" ")[0] === m.name.split(" ")[0]).map((x) => `          <a class="fchip" href="../${x.slug}/">${fullName(x, l)}</a>`).join("\n")}
          <a class="fchip" href="${T.home}#finder">${T.back}</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer__inner">
      <a class="footer__logo" href="${T.home}" aria-label="AutoNeed">${SVG.wordmark()}</a>
      <span>${T.foot}</span>
    </div>
  </footer>

  <script src="${T.up}cars.js?v=${V}"></script>
  <script src="${T.up}finder.js?v=${V}"></script>
  <script src="${T.up}lang-hint.js?v=${V}"></script>
  <script src="${T.up}analytics.js?v=${V}"></script>
</body>
</html>
`;
}

/* ---------- запись страниц и проверки ---------- */
const warn = [];
for (const m of MODELS) {
  m.cars.forEach((c) => names.includes(c) || warn.push(`${c}: нет в cars.js`));
  if (!index.includes(`href="filtry/${m.slug}/"`)) warn.push(`${m.slug}: нет ссылки в index.html`);
  for (const l of ["ru", "uz"]) {
    const dir = path.join(root, L[l].dir, m.slug), html = page(m, l);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
    if (l === "uz" && /[А-Яа-яЁё]{3,}/.test(html.replace(/<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, "").replace("Til / Язык", ""))) warn.push(`${m.slug}: остался русский текст на узбекской странице`);
  }
}
PARTS.forEach((p) => names.includes(p.car) || warn.push(`артикул ${p.code}: машины «${p.car}» нет в списке`));

/* ---------- карта сайта ---------- */
const today = new Date().toISOString().slice(0, 10);
const entry = (loc, ru, uz) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="ru" href="${ru}" />
    <xhtml:link rel="alternate" hreflang="uz" href="${uz}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${ru}" />
  </url>`;
const pairs = [[SITE, SITE + "uz/"], ...MODELS.map((m) => [url(m, "ru"), url(m, "uz")])];
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pairs.flatMap(([ru, uz]) => [entry(ru, ru, uz), entry(uz, ru, uz)]).join("\n")}
</urlset>
`);
console.log(warn.length ? "⚠ Страницы моделей:\n - " + warn.join("\n - ") : `✓ страницы моделей: ${MODELS.length} на русском, ${MODELS.length} на узбекском, карта сайта обновлена`);
