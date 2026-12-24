/* =========================================================
   Сборка узбекской версии сайта: uz/index.html из index.html.
   Запуск (из папки сайта):   node tools/make-uz.js
   Запускайте после ЛЮБОЙ правки русской страницы, чтобы
   узбекская версия обновилась тоже. Если какой-то русский текст
   изменился и перевода для него нет — скрипт об этом скажет.
   Перевод — узбекский язык, латиница.
   ========================================================= */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
let h = fs.readFileSync(path.join(root, "index.html"), "utf8");
const missing = [];
const t = (ru, uz, all = false) => {
  if (!h.includes(ru)) { missing.push(ru); return; }
  h = all ? h.split(ru).join(uz) : h.replace(ru, () => uz);
};

/* ---------- язык, адреса, пути к файлам ---------- */
t('<html lang="ru" translate="no">', '<html lang="uz" translate="no">');
/* ---------- заголовок, описание, превью для Telegram, SEO ---------- */
const SITE = "https://husanboevisfandiyor-art.github.io/autoneed/";
t("<title>AutoNeed — автомобильные фильтры с доставкой за день</title>", "<title>AutoNeed — avtomobil filtrlari, bir kunda yetkazib berish</title>");
t('content="Масляные, воздушные, салонные, топливные фильтры и фильтры трансмиссии AUTONEED для легковых и грузовых авто. Подбор по VIN, доставка в течение дня, бесплатно от 1 млн сум."',
  `content="AUTONEED moy, havo, salon, yoqilg'i va transmissiya filtrlari — yengil va yuk mashinalari uchun. VIN bo'yicha tanlash, bir kun ichida yetkazish, 1 mln so'mdan bepul."`);
t(`<link rel="canonical" href="${SITE}" />`, `<link rel="canonical" href="${SITE}uz/" />`);
t('<meta property="og:locale" content="ru_RU" />\n  <meta property="og:locale:alternate" content="uz_UZ" />', '<meta property="og:locale" content="uz_UZ" />\n  <meta property="og:locale:alternate" content="ru_RU" />');
t(`<meta property="og:url" content="${SITE}" />`, `<meta property="og:url" content="${SITE}uz/" />`);
t('<meta property="og:title" content="AutoNeed — автомобильные фильтры с доставкой за день" />', `<meta property="og:title" content="AutoNeed — avtomobil filtrlari, bir kunda yetkazib berish" />`);
t('<meta property="og:description" content="Масляные, воздушные, салонные, топливные фильтры и фильтры трансмиссии. Подбор по VIN в Telegram, доставка в течение дня." />',
  `<meta property="og:description" content="Moy, havo, salon, yoqilg'i va transmissiya filtrlari. Telegramda VIN bo'yicha tanlash, bir kun ichida yetkazish." />`);
t(`${SITE}assets/og-ru.png`, `${SITE}assets/og-uz.png`, true);
t('<meta property="og:image:alt" content="AutoNeed — автомобильные фильтры" />', '<meta property="og:image:alt" content="AutoNeed — avtomobil filtrlari" />');
t('"description": "Автомобильные фильтры AUTONEED: масляные, воздушные, салонные, топливные и фильтры трансмиссии для легковых и грузовых авто. Подбор по VIN, доставка в течение дня."',
  `"description": "AUTONEED avtomobil filtrlari: moy, havo, salon, yoqilg'i va transmissiya filtrlari — yengil va yuk mashinalari uchun. VIN bo'yicha tanlash, bir kun ichida yetkazish."`);
t(`"url": "${SITE}",`, `"url": "${SITE}uz/",`);
// относительные пути к файлам сайта: на узбекской странице они на уровень выше
h = h.replace(/(href|src)="(?!https?:|#|\.\.\/|data:|tel:|uz\/|\.\/)([^"]+\.(css|js|svg|png|jpg|webp)(\?[^"]*)?)"/g, '$1="../$2"');
t('<a class="lang__opt is-active" href="./" data-lang-switch="ru" hreflang="ru" aria-current="true">RU</a>', '<a class="lang__opt" href="../" data-lang-switch="ru" hreflang="ru">RU</a>');
t('<a class="lang__opt" href="uz/" data-lang-switch="uz" hreflang="uz">UZ</a>', '<a class="lang__opt is-active" href="./" data-lang-switch="uz" hreflang="uz" aria-current="true">UZ</a>');
t('aria-label="Язык / Til"', 'aria-label="Til / Язык"');

/* ---------- заставка, шапка, меню ---------- */
t('<span class="intro__tag">Автомобильные фильтры</span>', '<span class="intro__tag">Avtomobil filtrlari</span>');
t('<span class="nav__long">Как работает</span><span class="nav__short">Принцип</span>', '<span class="nav__long">Qanday ishlaydi</span><span class="nav__short">Ishlashi</span>');
t("<span>Фильтры</span></a>", "<span>Filtrlar</span></a>");
t("<span>Почему мы</span></a>", "<span>Nega biz</span></a>");
t("<span>Вопросы</span></a>", "<span>Savollar</span></a>");
t("<span>Контакты</span></a>", "<span>Aloqa</span></a>");

/* ---------- 1. первый экран ---------- */
t("Работаем с 09:00 до 21:00", "09:00 dan 21:00 gacha ishlaymiz");
t("<h1>Фильтры для легковых и&nbsp;грузовых авто</h1>", "<h1>Yengil va yuk mashinalari uchun&nbsp;filtrlar</h1>");
t("<p>Масляные, воздушные, салонные, топливные и для АКПП. Доставка в течение дня</p>", "<p>Moy, havo, salon, yoqilg'i va avtomat quti filtrlari. Bir kun ichida yetkazamiz</p>");
t(">Выбрать машину</a>", ">Mashinani tanlash</a>");
t("По VIN</a>", "VIN orqali</a>");

/* ---------- подбор по машине ---------- */
t('Фильтры <span class="accent">на вашу машину</span>', 'Mashinangiz uchun <span class="accent">filtrlar</span>');
t('<h3 id="fL1">Марка</h3>', '<h3 id="fL1">Marka</h3>');
t('<h3 id="fL2">Модель</h3>', '<h3 id="fL2">Model</h3>');
t("<span>Напишите модель</span>", "<span>Modelni yozing</span>");
t('aria-live="polite">Выберите машину</h3>', 'aria-live="polite">Mashinangizni tanlang</h3>');
t("<span>Год</span>", "<span>Yil</span>");
t('<option value="">Любой</option>', '<option value="">Istalgan</option>');
t("<span>Двигатель</span>", "<span>Dvigatel</span>");
t("<b>Масляный</b>", "<b>Moy filtri</b>");
t("<b>Воздушный</b>", "<b>Havo filtri</b>");
t("<b>Салонный</b>", "<b>Salon filtri</b>");
t("<b>Топливный</b>", "<b>Yoqilg'i filtri</b>");
t("<b>Для трансмиссии</b>", "<b>Transmissiya filtri</b>");
t("<b>Для дифференциала</b>", "<b>Differensial filtri</b>");
t("<span>Подобрать по VIN</span>", "<span>VIN bo'yicha tanlash</span>");
t("Отметьте нужные фильтры. Наличие и цену уточним в Telegram", "Kerakli filtrlarni belgilang. Mavjudligi va narxini Telegramda aniqlaymiz");
t('<h2>Чистое масло<br /><span class="accent">Чистый воздух</span><br />Долгая жизнь мотора</h2>', '<h2>Toza moy<br /><span class="accent">Toza havo</span><br />Motorning uzoq umri</h2>');
t("Листайте вниз", "Pastga suring");

/* ---------- 01 зачем нужен фильтр ---------- */
t("01 — Зачем нужен фильтр", "01 — Filtr nima uchun kerak");
t('data-hl="двигатель.,чистое."', 'data-hl="dvigatelni.,toza"');
t("Фильтр — самая маленькая деталь под капотом, которая защищает самое дорогое в машине: двигатель. Пыль, песок и металлическая стружка остаются в фильтре, а мотор получает только чистое.",
  "Filtr — kapot ostidagi eng kichik detal, lekin u mashinadagi eng qimmat narsani himoya qiladi: dvigatelni. Chang, qum va metall qirindilari filtrda qoladi, motorga esa faqat toza oqim boradi.");

/* ---------- 02 частицы ---------- */
t("02 — Каждая частица на счету", "02 — Har bir zarra hisobda");
t('Пыль, песок, стружка&nbsp;—<br /><span class="accent">фильтр соберёт всё</span>', 'Chang, qum, qirindi&nbsp;—<br /><span class="accent">filtr hammasini ushlaydi</span>');
t("Тысячи частиц каждый день летят в мотор. Хороший фильтр ловит их и держит при себе — как это колесо из золотой пыли.",
  "Har kuni motorga minglab zarralar uchadi. Yaxshi filtr ularni tutib, o'zida saqlab qoladi — xuddi oltin changdan yasalgan mana bu g'ildirak kabi.");
t("Наведите — частицы разлетятся · Потяните — колесо закрутится", "Kursorni yaqinlashtiring — zarralar tarqaladi · Torting — g'ildirak aylanadi");
t("Коснитесь и потяните колесо", "G'ildirakka tegib, torting");

/* ---------- 03 как работает ---------- */
t("<span>Грязное</span>", "<span>Iflos</span>");
t('<span class="accent">Чистое</span>', '<span class="accent">Toza</span>');
t("03 — Как это работает", "03 — Bu qanday ishlaydi");
t("<h3>Поток с грязью</h3>", "<h3>Iflos oqim</h3>");
t("В масло, воздух и топливо постоянно попадают пыль, сажа и мелкие частицы металла.", "Moy, havo va yoqilg'iga doimo chang, qurum va mayda metall zarralari tushadi.");
t("<h3>Фильтрующий слой</h3>", "<h3>Filtrlovchi qatlam</h3>");
t("Гофрированная бумага и синтетика задерживают частицы размером в десятки микрон.", "Gofrirlangan qog'oz va sintetika o'nlab mikron kattalikdagi zarralarni ushlab qoladi.");
t("<h3>Мотор дышит чисто</h3>", "<h3>Motor toza nafas oladi</h3>");
t("Дальше проходит только чистый поток — меньше износа, ровная работа и экономия топлива.", "Keyin faqat toza oqim o'tadi — kamroq yeyilish, bir maromdagi ish va yoqilg'i tejaladi.");

/* ---------- 04 ассортимент ---------- */
t("04 — Ассортимент", "04 — Assortiment");
t('Пять видов фильтров.<br /><span class="muted">Для легковых и грузовых.</span>', 'Filtrlarning besh turi.<br /><span class="muted">Yengil va yuk mashinalari uchun.</span>');
t("<h3>Масляные фильтры</h3>", "<h3>Moy filtrlari</h3>");
t("Очищают моторное масло от продуктов износа и сажи. Меняются вместе с маслом.", "Motor moyini yeyilish mahsulotlari va qurumdan tozalaydi. Moy bilan birga almashtiriladi.");
t("<h3>Воздушные фильтры</h3>", "<h3>Havo filtrlari</h3>");
t("Не пускают пыль и песок в цилиндры. Особенно важны на пыльных дорогах.", "Silindrlarga chang va qum kirishiga yo'l qo'ymaydi. Changli yo'llarda ayniqsa muhim.");
t("<h3>Салонные фильтры</h3>", "<h3>Salon filtrlari</h3>");
t("Чистый воздух в салоне: задерживают пыль, пыльцу и запахи с дороги.", "Salonda toza havo: yo'ldagi chang, gul changi va hidlarni ushlab qoladi.");
t("<h3>Топливные фильтры</h3>", "<h3>Yoqilg'i filtrlari</h3>");
t("Защищают форсунки и насос от грязи и воды в топливе.", "Forsunkalar va nasosni yoqilg'idagi kir va suvdan himoya qiladi.");
t("<h3>Фильтры трансмиссии</h3>", "<h3>Transmissiya filtrlari</h3>");
t("Продлевают жизнь АКПП: держат масло коробки чистым.", "Avtomat uzatmalar qutisi umrini uzaytiradi: quti moyini toza saqlaydi.");

/* ---------- 05 тоннель ---------- */
t("05 — Подбираем для любой машины", "05 — Har qanday mashina uchun tanlaymiz");
t("Легковые и грузовые · Пришлите VIN — найдём нужный фильтр", "Yengil va yuk mashinalari · VIN yuboring — kerakli filtrni topamiz");

/* ---------- 06 когда менять ---------- */
t("06 — Когда менять", "06 — Qachon almashtirish kerak");
t("Вовремя заменённый фильтр&nbsp;—<br /><span>самый дешёвый ремонт</span>", "O'z vaqtida almashtirilgan filtr&nbsp;—<br /><span>eng arzon ta'mir</span>");
t("Забитый фильтр не ломается сразу: мотор просто начинает работать хуже, расходует больше топлива и быстрее изнашивается. Вот примерные сроки замены.",
  "Tiqilib qolgan filtr birdaniga buzilmaydi: motor shunchaki yomonroq ishlay boshlaydi, ko'proq yoqilg'i sarflaydi va tezroq yeyiladi. Mana almashtirishning taxminiy muddatlari.");
t("Масляный<small>вместе с заменой масла</small>", "Moy filtri<small>moy almashtirilganda birga</small>");
t("Салонный<small>или раз в год</small>", "Salon filtri<small>yoki yiliga bir marta</small>");
t("Воздушный<small>на пыльных дорогах — чаще</small>", "Havo filtri<small>changli yo'llarda — tez-tez</small>");
t("Топливный<small>защищает форсунки</small>", "Yoqilg'i filtri<small>forsunkalarni himoya qiladi</small>");
t("Трансмиссии<small>для АКПП</small>", "Transmissiya filtri<small>avtomat quti uchun</small>");
t(" км</div>", " km</div>", true);
t("Сроки ориентировочные. Точный интервал смотрите в регламенте обслуживания вашего авто — или спросите менеджера.",
  "Muddatlar taxminiy. Aniq oraliqni avtomobilingizga texnik xizmat ko'rsatish reglamentidan qarang — yoki menejerdan so'rang.");

/* ---------- марки ---------- */
t("Подбираем для популярных марок", "Mashhur markalar uchun tanlaymiz");

/* ---------- 07 почему мы ---------- */
t("07 — Почему AutoNeed", "07 — Nega AutoNeed");
t('Быстро, выгодно<br />и <span class="accent">без лишних вопросов</span>', 'Tez, foydali<br />va <span class="accent">ortiqcha savollarsiz</span>');
t("<small>день</small>", "<small>kun</small>");
t("<h3>Доставка в течение дня</h3>", "<h3>Bir kun ichida yetkazish</h3>");
t("Заказали утром — фильтр у вас уже вечером.", "Ertalab buyurtma bering — kechqurun filtr sizda.");
t("<small>млн сум</small>", "<small>mln so'm</small>");
t("<h3>Бесплатная доставка</h3>", "<h3>Bepul yetkazish</h3>");
t("При заказе от 1 миллиона сум доставка за наш счёт.", "1 million so'mdan buyurtma berilsa, yetkazish bizning hisobimizdan.");
t("<h3>Скидка за самовывоз</h3>", "<h3>Olib ketganda chegirma</h3>");
t("Заберите заказ сами и сэкономьте 5%.", "Buyurtmani o'zingiz olib keting va 5% tejang.");
t("<small>часов</small>", "<small>soat</small>");
t("<h3>На связи с 9 до 21</h3>", "<h3>9 dan 21 gacha aloqadamiz</h3>");
t("Отвечаем в Telegram и по телефону.", "Telegram va telefon orqali javob beramiz.");

/* ---------- 08 как заказать ---------- */
t("08 — Как заказать", "08 — Qanday buyurtma berish");
t('Три шага<br />до <span class="accent">чистого мотора</span>', 'Toza motorgacha<br /><span class="accent">uch qadam</span>');
t("<h3>Напишите в Telegram</h3>", "<h3>Telegramga yozing</h3>");
t("Пришлите VIN-номер или марку, модель и год вашего авто.", "VIN raqamini yoki avtomobilingiz markasi, modeli va yilini yuboring.");
t("<h3>Получите подбор</h3>", "<h3>Tanlovni oling</h3>");
t("Менеджер подберёт подходящие фильтры и назовёт цену.", "Menejer mos filtrlarni tanlab, narxini aytadi.");
t("<h3>Доставка или самовывоз</h3>", "<h3>Yetkazish yoki olib ketish</h3>");
t("Привезём в течение дня. От 1 млн сум — бесплатно, при самовывозе — скидка 5%.", "Bir kun ichida yetkazamiz. 1 mln so'mdan — bepul, olib ketganda — 5% chegirma.");
t("Перейти в Telegram</a>", "Telegramga o'tish</a>", true);

/* ---------- 09 вопросы ---------- */
t("09 — Вопросы", "09 — Savollar");
t("Частые<br /><span>вопросы</span>", "Ko'p beriladigan<br /><span>savollar</span>");
t("Как подобрать фильтр под мою машину?", "Mashinamga filtrni qanday tanlayman?");
t('Выберите марку и модель <a href="#finder">в начале страницы</a> или пришлите нам в Telegram VIN-номер. Менеджер проверит и подберёт подходящие фильтры.',
  '<a href="#finder">Sahifa boshida</a> marka va modelni tanlang yoki Telegramda bizga VIN raqamini yuboring. Menejer tekshirib, mos filtrlarni tanlab beradi.');
t("Как быстро вы доставляете?", "Qancha tez yetkazib berasiz?");
t("Доставляем в течение дня. При заказе от 1 млн сум доставка бесплатная.", "Bir kun ichida yetkazamiz. 1 mln so'mdan buyurtma berilsa, yetkazish bepul.");
t("Можно забрать заказ самому?", "Buyurtmani o'zim olib ketsam bo'ladimi?");
t("Да. При самовывозе действует скидка 5%.", "Ha. Olib ketganda 5% chegirma amal qiladi.");
t("Есть фильтры для грузовых машин?", "Yuk mashinalari uchun filtrlar bormi?");
t("Да, у нас есть фильтры и для легковых, и для грузовых автомобилей. Напишите модель — проверим наличие.", "Ha, bizda yengil va yuk avtomobillari uchun filtrlar bor. Modelni yozing — mavjudligini tekshiramiz.");
t("Когда с вами можно связаться?", "Siz bilan qachon bog'lanish mumkin?");
t("Мы работаем с 09:00 до 21:00. Напишите в Telegram — ответим в рабочее время.", "Biz 09:00 dan 21:00 gacha ishlaymiz. Telegramga yozing — ish vaqtida javob beramiz.");

/* ---------- финальный блок, подвал ---------- */
t("Не знаете,<br />что подойдёт?", "Qaysi biri mos<br />kelishini bilmaysizmi?");
t("Пришлите VIN или модель авто — менеджер подберёт фильтр за пару минут.", "VIN yoki avtomobil modelini yuboring — menejer bir necha daqiqada filtr tanlab beradi.");
t("<span>Автомобильные фильтры AUTONEED</span>", "<span>AUTONEED avtomobil filtrlari</span>");
t('aria-label="Наверх"', 'aria-label="Yuqoriga"');

/* ---------- страницы моделей ---------- */
t('<h3 id="fL3">Фильтры по моделям</h3>', '<h3 id="fL3">Modellar bo\'yicha filtrlar</h3>');
t("<b>КАМАЗ</b>", "<b>KAMAZ</b>");
t("Lacetti и Gentra</a>", "Lacetti va Gentra</a>");
t('href="filtry/', 'href="filtrlar/', true);

/* ---------- проверка: не осталось ли русского текста ---------- */
const visible = h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ");
const leftovers = (visible.match(/[А-Яа-яЁё][А-Яа-яЁё\s,.—-]{2,}/g) || []).map((s) => s.trim()).filter((s) => !/^(Язык)$/.test(s));
fs.mkdirSync(path.join(root, "uz"), { recursive: true });
fs.writeFileSync(path.join(root, "uz", "index.html"), h);

if (missing.length) console.log("⚠ Не найдено в index.html (текст изменился? обновите перевод):\n - " + missing.join("\n - "));
if (leftovers.length) console.log("⚠ Остался русский текст:\n - " + [...new Set(leftovers)].join("\n - "));
if (!missing.length && !leftovers.length) console.log("✓ uz/index.html собран, всё переведено");

// страницы популярных моделей и карта сайта
require("./make-models");
