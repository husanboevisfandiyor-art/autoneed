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
const HEV = { ru: "гибрид", uz: "gibrid" }, DIESEL = { ru: "дизель", uz: "dizel" }, LPG = { ru: "газ", uz: "gaz" }, ROBOT = { ru: "робот", uz: "robot" };
// cars — как машина называется в cars.js; engines — [объём, коробка]; auto — бывает ли автомат; cabin: "ask" — салонный есть не у всех, trans: "ask" — фильтр есть не на каждой коробке
// truck — грузовик: сроки в километрах не пишем, они зависят от нагрузки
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
  { slug: "chevrolet-captiva", cars: ["Chevrolet Captiva"], name: "Chevrolet Captiva", short: "Captiva", auto: true, trans: "ask", book: ["fuel"],
    engines: [["1.5", CVT, TURBO], ["2.4", AT], ["2.4", MT], ["3.0", AT], ["2.2", null, DIESEL], ["2.0", null, DIESEL]],
    tip: { ru: "Новая Captiva с двигателем 1.5 турбо и прежняя с 2.4 или 3.0 — разные машины под одним именем. Фильтры у них разные, поэтому укажите год.",
      uz: "1.5 turbo dvigatelli yangi Captiva va 2.4 yoki 3.0 dvigatelli avvalgisi — bir nomdagi ikki xil mashina. Filtrlari har xil, shuning uchun yilini ko'rsating." } },
  { slug: "chevrolet-malibu", cars: ["Chevrolet Malibu"], name: "Chevrolet Malibu", short: "Malibu", auto: true, book: ["fuel"],
    engines: [["1.5", null, TURBO], ["2.0", AT, TURBO], ["2.4", AT]],
    tip: { ru: "У Malibu до 2015 года чаще стоит мотор 2.4, у следующего поколения — 1.5 или 2.0 с турбиной. Год и объём сразу подскажут, какие фильтры нужны.",
      uz: "2015-yilgacha chiqqan Malibuda ko'proq 2.4 motor, keyingi avlodda turbinali 1.5 yoki 2.0 turadi. Yili va hajmi qaysi filtrlar kerakligini darhol ko'rsatadi." } },
  { slug: "chevrolet-equinox", cars: ["Chevrolet Equinox"], name: "Chevrolet Equinox", short: "Equinox", auto: true, book: ["fuel"],
    engines: [["1.5", HEV], ["1.5", AT, TURBO], ["2.0", AT, TURBO], ["2.4", AT]],
    tip: { ru: "Новый Equinox PHEV — гибрид, который заряжают от розетки. Бензиновый мотор 1.5 у него тоже есть, и ему нужны масляный и воздушный фильтры. У обычных Equinox моторы 1.5, 2.0 или 2.4.",
      uz: "Yangi Equinox PHEV — rozetkadan quvvatlanadigan gibrid. Unda 1.5 benzin motori ham bor, unga moy va havo filtrlari kerak. Oddiy Equinoxlarda 1.5, 2.0 yoki 2.4 motor." } },
  { slug: "chevrolet-trailblazer", cars: ["Chevrolet Trailblazer"], name: "Chevrolet Trailblazer", short: "Trailblazer", auto: true, book: ["fuel"],
    engines: [["1.3", null, TURBO], ["1.2", null, TURBO], ["2.8", null, DIESEL], ["3.6", AT]],
    tip: { ru: "Под именем Trailblazer выпускали две разные машины: небольшой кроссовер с турбомотором 1.2 или 1.3 и большой внедорожник с 2.8 или 3.6. Напишите, какая у вас.",
      uz: "Trailblazer nomi bilan ikki xil mashina chiqqan: 1.2 yoki 1.3 turbo motorli kichik krossover va 2.8 yoki 3.6 motorli katta yo'ltanlamas. Qaysi biri sizda ekanini yozing." } },
  { slug: "chevrolet-traverse", cars: ["Chevrolet Traverse"], name: "Chevrolet Traverse", short: "Traverse", auto: true, book: ["fuel"],
    engines: [["2.5", AT, TURBO], ["3.6", AT]],
    tip: { ru: "У нового Traverse двигатель 2.5 с турбиной, у прежнего — 3.6. Это совсем разные моторы, поэтому проверьте объём в техпаспорте.",
      uz: "Yangi Traverseda turbinali 2.5 dvigatel, avvalgisida 3.6. Bular butunlay boshqa motorlar, shuning uchun hajmini texpasportdan tekshiring." } },
  { slug: "chevrolet-tahoe", cars: ["Chevrolet Tahoe"], name: "Chevrolet Tahoe", short: "Tahoe", auto: true, book: ["fuel"],
    engines: [["5.3", AT], ["6.2", AT], ["3.0", AT, DIESEL]],
    tip: { ru: "Tahoe продают с двигателями V8 объёмом 5.3 и 6.2. У машин, привезённых из других стран, бывает и дизель 3.0. Объём обычно есть в названии комплектации.",
      uz: "Tahoe 5.3 va 6.2 hajmli V8 dvigatellar bilan sotiladi. Boshqa davlatlardan keltirilgan mashinalarda 3.0 dizel ham bo'ladi. Hajmi odatda komplektatsiya nomida yozilgan." } },
  { slug: "chevrolet-orlando", cars: ["Chevrolet Orlando"], name: "Chevrolet Orlando", short: "Orlando", auto: true, book: ["fuel"],
    engines: [["1.8", AT], ["1.8", MT], ["2.0", null, DIESEL]],
    tip: { ru: "Orlando чаще всего встречается с двигателем 1.8, с механикой или автоматом. У машин из Кореи бывает дизель 2.0. Фильтр коробки нужен только автомату.",
      uz: "Orlando ko'pincha 1.8 dvigatel bilan, mexanika yoki avtomatda uchraydi. Koreyadan kelgan mashinalarda 2.0 dizel bo'ladi. Quti filtri faqat avtomatga kerak." } },
  { slug: "chevrolet-cruze", cars: ["Chevrolet Cruze"], name: "Chevrolet Cruze", short: "Cruze", auto: true, book: ["fuel"],
    engines: [["1.6", MT], ["1.6", AT], ["1.8", MT], ["1.8", AT], ["1.4", null, TURBO], ["2.0", null, DIESEL]],
    tip: { ru: "Cruze чаще всего встречается с двигателями 1.6 и 1.8, реже с 1.4 турбо и дизелем 2.0. Объём написан в техпаспорте, выберите его перед запросом.",
      uz: "Cruze ko'pincha 1.6 va 1.8 dvigatel bilan, kamroq 1.4 turbo va 2.0 dizel bilan uchraydi. Hajmi texpasportda yozilgan, so'rovdan oldin uni tanlang." } },
  { slug: "chevrolet-epica", cars: ["Chevrolet Epica"], name: "Chevrolet Epica", short: "Epica", auto: true, book: ["fuel"],
    engines: [["2.0", MT], ["2.0", AT], ["2.5", AT], ["2.0", null, DIESEL]],
    tip: { ru: "У Epica два бензиновых двигателя: 2.0 и 2.5. Машины из Кореи бывают и с дизелем 2.0. Фильтры у них разные, поэтому укажите объём и топливо.",
      uz: "Epicada ikki xil benzin dvigateli bor: 2.0 va 2.5. Koreyadan kelgan mashinalarda 2.0 dizel ham bo'ladi. Filtrlari har xil, shuning uchun hajmini va yoqilg'isini ko'rsating." } },
  { slug: "chevrolet-aveo", cars: ["Chevrolet Aveo"], name: "Chevrolet Aveo", short: "Aveo", auto: true, book: ["fuel"],
    engines: [["1.4", MT], ["1.4", AT], ["1.6", MT], ["1.6", AT], ["1.2", MT]],
    tip: { ru: "У Aveo до 2012 года обычно мотор 1.2 или 1.4, у следующего поколения — 1.6. Поэтому важны и год, и объём двигателя.",
      uz: "2012-yilgacha chiqqan Aveoda odatda 1.2 yoki 1.4 motor, keyingi avlodda 1.6. Shuning uchun yili ham, dvigatel hajmi ham muhim." } },
  { slug: "chevrolet-monza", cars: ["Chevrolet Monza"], name: "Chevrolet Monza", short: "Monza", auto: true, trans: "ask", book: ["fuel"],
    engines: [["1.5", ROBOT], ["1.5", AT], ["1.3", AT, TURBO], ["1.0", null, TURBO]],
    tip: { ru: "У Monza разных лет моторы разные: 1.5 без турбины, 1.3 и 1.0 с турбиной. Машину привозят из Китая, поэтому надёжнее всего прислать VIN.",
      uz: "Turli yildagi Monzalarda motor har xil: turbinasiz 1.5, turbinali 1.3 va 1.0. Mashina Xitoydan keltiriladi, shuning uchun VIN yuborgan ma'qul." } },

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
  { slug: "byd-song-pro", cars: ["BYD Song Pro DM-i"], name: "BYD Song Pro", short: "Song Pro", auto: false, book: ["fuel"],
    engines: [["1.5", HYBRID]],
    tip: { ru: "Song Pro DM-i — гибрид с бензиновым двигателем 1.5. Его легко спутать с Song Plus: это другая машина, поэтому проверьте название в техпаспорте.",
      uz: "Song Pro DM-i — 1.5 benzin dvigatelli gibrid. Uni Song Plus bilan adashtirish oson: bu boshqa mashina, shuning uchun nomini texpasportdan tekshiring." } },
  { slug: "byd-qin-plus", cars: ["BYD Qin Plus DM-i"], name: "BYD Qin Plus", short: "Qin Plus", auto: false, book: ["fuel"],
    engines: [["1.5", HYBRID]],
    tip: { ru: "Qin Plus DM-i — гибрид с бензиновым двигателем 1.5, ему нужны масляный и воздушный фильтры. Есть и электрический Qin Plus EV: ему нужен только салонный.",
      uz: "Qin Plus DM-i — 1.5 benzin dvigatelli gibrid, unga moy va havo filtrlari kerak. Elektr Qin Plus EV ham bor: unga faqat salon filtri kerak." } },
  { slug: "byd-han", cars: ["BYD Han DM-i"], name: "BYD Han", short: "Han", auto: false, book: ["fuel"],
    engines: [["1.5", HYBRID]],
    tip: { ru: "Han бывает гибридом DM-i и электромобилем. У гибрида есть бензиновый двигатель 1.5, и ему нужны все фильтры. Электрическому Han нужен только салонный.",
      uz: "Han DM-i gibrid va elektromobil bo'ladi. Gibridda 1.5 benzin dvigateli bor, unga hamma filtrlar kerak. Elektr Hanga faqat salon filtri kerak." } },
  { slug: "byd-tang", cars: ["BYD Tang DM-i"], name: "BYD Tang", short: "Tang", auto: false, book: ["fuel"],
    engines: [["1.5", HYBRID], ["2.0", HEV]],
    tip: { ru: "У Tang DM-i бензиновый двигатель 1.5, а у гибридов прежних лет — 2.0. Это разные моторы, поэтому укажите год. Электрическому Tang нужен только салонный фильтр.",
      uz: "Tang DM-ida 1.5 benzin dvigateli, avvalgi yillardagi gibridlarda esa 2.0. Bular boshqa-boshqa motorlar, shuning uchun yilini ko'rsating. Elektr Tangga faqat salon filtri kerak." } },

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
  { slug: "kia-cerato", cars: ["Kia Cerato"], name: "Kia Cerato", short: "Cerato", auto: true, book: ["fuel"],
    engines: [["1.6", AT], ["1.6", MT], ["2.0", AT], ["2.0", MT]],
    tip: { ru: "У Cerato два основных двигателя: 1.6 и 2.0. Модель выпускают с 2004 года, поколений несколько, поэтому вместе с объёмом укажите год.",
      uz: "Ceratoda ikkita asosiy dvigatel bor: 1.6 va 2.0. Model 2004-yildan chiqadi, avlodlari bir nechta, shuning uchun hajmi bilan birga yilini ham ko'rsating." } },
  { slug: "kia-rio", cars: ["Kia Rio"], name: "Kia Rio", short: "Rio", auto: true, book: ["fuel"],
    engines: [["1.6", AT], ["1.6", MT], ["1.4", AT], ["1.4", MT]],
    tip: { ru: "Rio бывает с двигателем 1.4 или 1.6, с механикой или автоматом. Фильтр коробки нужен только автомату.",
      uz: "Rio 1.4 yoki 1.6 dvigatel bilan, mexanika yoki avtomatda bo'ladi. Quti filtri faqat avtomatga kerak." } },
  { slug: "kia-k8", cars: ["Kia K8"], name: "Kia K8", short: "K8", auto: true, book: ["fuel"],
    engines: [["2.5", AT], ["3.5", AT], ["1.6", HEV], ["3.5", AT, LPG]],
    tip: { ru: "K8 бывает с двигателями 2.5 и 3.5, а ещё гибридом с мотором 1.6. Машины из Кореи ездят и на газе. Укажите объём и топливо.",
      uz: "K8 2.5 va 3.5 dvigatel bilan, 1.6 motorli gibrid holida ham bo'ladi. Koreyadan kelgan mashinalar gazda ham yuradi. Hajmini va yoqilg'isini ko'rsating." } },
  { slug: "kia-bongo", cars: ["Kia Bongo"], name: "Kia Bongo", short: "Bongo", auto: true, cabin: "ask", book: ["fuel"],
    engines: [["2.5", MT, DIESEL], ["2.5", AT, DIESEL], ["2.9", null, DIESEL], ["2.5", null, LPG], ["2.4", MT, LPG]],
    tip: { ru: "Bongo чаще всего дизельный: 2.5, а у прежних лет 2.9. Есть и газовые, 2.4 и 2.5, мотор у них другой. Напишите год и топливо.",
      uz: "Bongo ko'pincha dizel: 2.5, avvalgi yillarda 2.9. Gazda yuradigan 2.4 va 2.5 ham bor, ularning motori boshqa. Yilini va yoqilg'isini yozing." } },

  { slug: "hyundai-elantra", cars: ["Hyundai Elantra"], name: "Hyundai Elantra", short: "Elantra", auto: true,
    engines: [["1.6", AT], ["2.0"]],
    tip: { ru: "Elantra у официальных дилеров продаётся с двигателем 1.6 и автоматом. У машин прошлых лет встречается и 2.0. Это разные моторы, поэтому выберите свой объём.",
      uz: "Elantra rasmiy dilerlarda 1.6 dvigatel va avtomat bilan sotiladi. Oldingi yillardagi mashinalarda 2.0 ham uchraydi. Bular boshqa-boshqa motorlar, shuning uchun o'z hajmingizni tanlang." } },
  { slug: "hyundai-sonata", cars: ["Hyundai Sonata"], name: "Hyundai Sonata", short: "Sonata", auto: true,
    engines: [["2.5", AT], ["2.0"]],
    tip: { ru: "У нынешней Sonata двигатель 2.5 и автомат. У прежних поколений чаще стоит 2.0. Модель выпускают давно, поэтому обязательно укажите год.",
      uz: "Hozirgi Sonatada 2.5 dvigatel va avtomat. Avvalgi avlodlarda ko'proq 2.0 turadi. Model anchadan beri chiqadi, shuning uchun yilini albatta ko'rsating." } },
  { slug: "hyundai-tucson", cars: ["Hyundai Tucson"], name: "Hyundai Tucson", short: "Tucson", auto: true,
    engines: [["2.0", AT], ["1.6", null, TURBO], ["2.0", null, DIESEL]],
    tip: { ru: "У Tucson от официальных дилеров двигатель 2.0 и автомат. У машин, привезённых из других стран, бывают 1.6 с турбиной и дизель 2.0. Фильтры у них свои.",
      uz: "Rasmiy dilerlardagi Tucsonda 2.0 dvigatel va avtomat. Boshqa davlatlardan keltirilgan mashinalarda turbinali 1.6 va 2.0 dizel ham bo'ladi. Ularning filtrlari boshqa." } },
  { slug: "hyundai-santa-fe", cars: ["Hyundai Santa Fe"], name: "Hyundai Santa Fe", short: "Santa Fe", auto: true,
    engines: [["2.5", AT], ["2.5", null, TURBO], ["3.5", AT], ["2.2", null, DIESEL]],
    tip: { ru: "Нынешний Santa Fe бывает с обычным мотором 2.5 и с 2.5 с турбиной. Объём одинаковый, а двигатели разные. У машин прошлых лет бывает 3.5 и дизель 2.2.",
      uz: "Hozirgi Santa Fe oddiy 2.5 va turbinali 2.5 motor bilan bo'ladi. Hajmi bir xil, dvigatellari esa har xil. Oldingi yillarda 3.5 va 2.2 dizel ham bor." } },
  { slug: "hyundai-creta", cars: ["Hyundai Creta"], name: "Hyundai Creta", short: "Creta", auto: true,
    engines: [["1.6"], ["2.0", AT], ["1.5"]],
    tip: { ru: "Creta в разных странах продавали с двигателями 1.5, 1.6 и 2.0, с механикой, автоматом и вариатором. Если не уверены, какая у вас, лучше сразу пришлите VIN.",
      uz: "Creta turli davlatlarda 1.5, 1.6 va 2.0 dvigatel, mexanika, avtomat va variator bilan sotilgan. Qaysi biri sizda ekaniga ishonchingiz komil bo'lmasa, darhol VIN yuborgan ma'qul." } },
  { slug: "hyundai-mufasa", cars: ["Hyundai Mufasa"], name: "Hyundai Mufasa", short: "Mufasa", auto: true,
    engines: [["2.0", AT]],
    tip: { ru: "У Mufasa один двигатель, 2.0, и автомат. Эту модель делают в Китае, и в каталогах запчастей для других стран её может не быть. Надёжнее подбирать по VIN.",
      uz: "Mufasada bitta dvigatel, 2.0, va avtomat quti. Bu model Xitoyda ishlab chiqariladi, boshqa davlatlar uchun ehtiyot qismlar kataloglarida bo'lmasligi mumkin. VIN bo'yicha tanlash ishonchliroq." } },
  { slug: "hyundai-palisade", cars: ["Hyundai Palisade"], name: "Hyundai Palisade", short: "Palisade", auto: true,
    engines: [["2.5", null, TURBO], ["3.8", AT], ["2.2", AT, DIESEL]],
    tip: { ru: "У нового Palisade двигатель 2.5 с турбиной. У машин прошлого поколения стоят 3.8 или дизель 2.2. Укажите год и тип топлива, чтобы не перепутать.",
      uz: "Yangi Palisadeda turbinali 2.5 dvigatel. Avvalgi avlod mashinalarida 3.8 yoki 2.2 dizel turadi. Adashmaslik uchun yilini va yoqilg'i turini ko'rsating." } },
  { slug: "hyundai-staria", cars: ["Hyundai Staria"], name: "Hyundai Staria", short: "Staria", auto: true,
    engines: [["3.5", AT], ["2.2", null, DIESEL]],
    tip: { ru: "Staria от официальных дилеров бензиновая: 3.5 и автомат. Машины, привезённые из Кореи, часто дизельные, 2.2. Фильтры у бензиновой и дизельной разные.",
      uz: "Rasmiy dilerlardagi Staria benzinli: 3.5 va avtomat. Koreyadan keltirilgan mashinalar ko'pincha dizel, 2.2. Benzinli va dizel mashinaning filtrlari har xil." } },
  { slug: "hyundai-accent", cars: ["Hyundai Accent"], name: "Hyundai Accent", short: "Accent", auto: true,
    engines: [["1.6", AT], ["1.6", MT], ["1.4", AT], ["1.4", MT], ["1.5"]],
    tip: { ru: "У Accent прошлых поколений двигатель 1.4 или 1.6, у новых — 1.5. Модель выпускают с девяностых, поэтому вместе с объёмом укажите год.",
      uz: "Avvalgi avlod Accentlarda 1.4 yoki 1.6 dvigatel, yangilarida esa 1.5. Model to'qsoninchi yillardan beri chiqadi, shuning uchun hajmi bilan birga yilini ham ko'rsating." } },
  { slug: "hyundai-porter", cars: ["Hyundai Porter"], name: "Hyundai Porter", short: "Porter", auto: true, cabin: "ask", book: ["fuel"],
    engines: [["2.5", MT, DIESEL], ["2.5", AT, DIESEL], ["2.5", MT, LPG]],
    tip: { ru: "Porter чаще всего дизельный, 2.5. Самые новые корейские Porter ездят на газе, и мотор у них другой. Напишите год и топливо. Если машина каждый день возит груз по пыльным дорогам, проверяйте воздушный фильтр чаще.",
      uz: "Porter ko'pincha dizel, 2.5. Eng yangi koreys Porterlari gazda yuradi, ularning motori boshqa. Yilini va yoqilg'isini yozing. Mashina har kuni changli yo'lda yuk tashisa, havo filtrini tez-tez tekshiring." } },
  { slug: "hyundai-h-1", cars: ["Hyundai H-1"], name: "Hyundai H-1", short: "H-1", auto: true, book: ["fuel"],
    engines: [["2.5", AT, DIESEL], ["2.5", MT, DIESEL], ["2.4", AT], ["2.4", null, LPG]],
    tip: { ru: "H-1 и Grand Starex — одна и та же машина под разными именами. Чаще всего у неё дизель 2.5, реже бензиновый или газовый мотор 2.4. Фильтры у них разные.",
      uz: "H-1 va Grand Starex — turli nomdagi bitta mashina. Ko'pincha unda 2.5 dizel, kamroq 2.4 benzin yoki gaz motori bo'ladi. Ularning filtrlari har xil." } },

  { slug: "toyota-camry", cars: ["Toyota Camry"], name: "Toyota Camry", short: "Camry", auto: true, book: ["fuel"],
    engines: [["2.5", HEV], ["2.5", AT], ["3.5", AT], ["2.0"]],
    tip: { ru: "Новая Camry у официальных дилеров — гибрид. У машин прошлых лет чаще обычные 2.5 и 3.5 с автоматом. Гибриду тоже нужны масляный и воздушный фильтры.",
      uz: "Rasmiy dilerlardagi yangi Camry — gibrid. Oldingi yillardagi mashinalarda ko'proq oddiy 2.5 va 3.5 avtomat bilan. Gibridga ham moy va havo filtrlari kerak." } },
  { slug: "toyota-corolla", cars: ["Toyota Corolla"], name: "Toyota Corolla", short: "Corolla", auto: true, book: ["fuel"], cvt: true,
    engines: [["1.6", CVT], ["1.6", MT], ["1.8", HEV], ["1.8"], ["1.2"]],
    tip: { ru: "Corolla выпускают для многих стран, и моторы у неё разные: 1.2, 1.6, 1.8 и гибрид. Год и объём обязательны, а если машину привезли, лучше пришлите VIN.",
      uz: "Corolla ko'p davlatlar uchun chiqariladi, motorlari ham har xil: 1.2, 1.6, 1.8 va gibrid. Yili va hajmi shart, mashina chetdan keltirilgan bo'lsa, VIN yuborgan ma'qul." } },
  { slug: "toyota-rav4", cars: ["Toyota RAV4"], name: "Toyota RAV4", short: "RAV4", auto: true, book: ["fuel"],
    engines: [["2.5", HEV], ["2.5"], ["2.0"]],
    tip: { ru: "Новый RAV4 у официальных дилеров — гибрид с бензиновым мотором 2.5. У обычных RAV4 двигатель 2.0 или 2.5. Напишите, гибрид у вас или нет.",
      uz: "Rasmiy dilerlardagi yangi RAV4 — 2.5 benzin motorli gibrid. Oddiy RAV4larda dvigatel 2.0 yoki 2.5. Mashinangiz gibridmi yoki yo'qmi, yozib yuboring." } },
  { slug: "toyota-land-cruiser", cars: ["Toyota Land Cruiser"], name: "Toyota Land Cruiser", short: "Land Cruiser", auto: true, book: ["fuel"],
    engines: [["4.0", AT], ["3.5", AT, TURBO], ["3.5", HEV], ["4.6", AT], ["4.5", null, DIESEL]],
    tip: { ru: "Land Cruiser 300 бывает с 4.0, с 3.5 турбо и гибридом. У Land Cruiser 200 другие моторы, в том числе 4.6 и дизель 4.5. Напишите, 200 или 300 у вас.",
      uz: "Land Cruiser 300 4.0, 3.5 turbo va gibrid bo'ladi. Land Cruiser 200da motorlar boshqa, jumladan 4.6 va 4.5 dizel. Sizniki 200 yoki 300 ekanini yozing." } },
  { slug: "toyota-land-cruiser-prado", cars: ["Toyota Land Cruiser Prado"], name: "Toyota Land Cruiser Prado", short: "Prado", auto: true, book: ["fuel"],
    engines: [["2.4", AT, TURBO], ["2.7"], ["4.0"], ["2.8", null, DIESEL]],
    tip: { ru: "У нового Prado 250 двигатель 2.4 с турбиной. У Prado 150 чаще 2.7 или 4.0, есть и дизель 2.8. Год выпуска сразу подскажет, какой у вас Prado.",
      uz: "Yangi Prado 250da turbinali 2.4 dvigatel. Prado 150da ko'proq 2.7 yoki 4.0, 2.8 dizel ham bor. Ishlab chiqarilgan yili qaysi Prado ekanini darhol ko'rsatadi." } },
  { slug: "toyota-highlander", cars: ["Toyota Highlander"], name: "Toyota Highlander", short: "Highlander", auto: true, book: ["fuel"],
    engines: [["3.5", AT], ["2.5", HEV], ["2.4", null, TURBO], ["2.7"]],
    tip: { ru: "Highlander бывает с обычным мотором 3.5, гибридом 2.5 и 2.4 с турбиной. У машин постарше встречается 2.7. Напишите, гибрид у вас или нет, и укажите год.",
      uz: "Highlander oddiy 3.5 motor, 2.5 gibrid va turbinali 2.4 bilan bo'ladi. Eskiroq mashinalarda 2.7 uchraydi. Mashinangiz gibridmi yoki yo'qmi, yozing va yilini ko'rsating." } },
  { slug: "toyota-hilux", cars: ["Toyota Hilux"], name: "Toyota Hilux", short: "Hilux", auto: true, book: ["fuel"],
    engines: [["2.7"], ["2.4", null, DIESEL], ["2.8", null, DIESEL], ["4.0"]],
    tip: { ru: "Hilux бывает бензиновым, 2.7 или 4.0, и дизельным, 2.4 или 2.8. Фильтры у них разные. Если часто ездите по пыли и бездорожью, проверяйте воздушный фильтр чаще.",
      uz: "Hilux benzinli, 2.7 yoki 4.0, va dizel, 2.4 yoki 2.8, bo'ladi. Ularning filtrlari har xil. Chang va yo'lsiz joylarda ko'p yursangiz, havo filtrini tez-tez tekshiring." } },
  { slug: "toyota-fortuner", cars: ["Toyota Fortuner"], name: "Toyota Fortuner", short: "Fortuner", auto: true, book: ["fuel"],
    engines: [["2.7"], ["2.8", AT, DIESEL], ["2.4", AT, DIESEL], ["4.0"], ["3.0", null, DIESEL]],
    tip: { ru: "Fortuner бывает бензиновым, 2.7 или 4.0, и дизельным, 2.4, 2.8 или 3.0. Фильтры у них разные, поэтому укажите объём и топливо.",
      uz: "Fortuner benzinli, 2.7 yoki 4.0, va dizel, 2.4, 2.8 yoki 3.0, bo'ladi. Ularning filtrlari har xil, shuning uchun hajmini va yoqilg'isini ko'rsating." } },

  { slug: "daewoo-matiz", cars: ["Daewoo Matiz"], name: "Daewoo Matiz", short: "Matiz", auto: true, cabin: "ask",
    engines: [["0.8", MT], ["0.8", AT], ["1.0", MT]],
    tip: { ru: "У Matiz два двигателя: 0.8 и 1.0. Это разные моторы. Объём написан в техпаспорте, выберите его перед запросом.",
      uz: "Matizda ikki xil dvigatel bo'ladi: 0.8 va 1.0. Bular boshqa-boshqa motorlar. Hajmi texpasportda yozilgan, so'rovdan oldin uni tanlang." } },
  { slug: "daewoo-nexia", cars: ["Daewoo Nexia"], name: "Daewoo Nexia", short: "Nexia", auto: false, cabin: "ask",
    engines: [["1.5", MT], ["1.6", MT]],
    tip: { ru: "Это прежняя Daewoo Nexia, её выпускали до 2016 года с двигателями 1.5 и 1.6. Chevrolet Nexia 3 — другая машина, для неё есть отдельная страница.",
      uz: "Bu avvalgi Daewoo Nexia, u 2016-yilgacha 1.5 va 1.6 dvigatellar bilan chiqarilgan. Chevrolet Nexia 3 — boshqa mashina, uning alohida sahifasi bor." } },
  { slug: "daewoo-tico", cars: ["Daewoo Tico"], name: "Daewoo Tico", short: "Tico", auto: false, cabin: "ask",
    engines: [["0.8", MT]],
    tip: { ru: "У Tico двигатель 0.8 и механика. Машины уже в возрасте, и мотор могли менять. Если его меняли, напишите об этом менеджеру.",
      uz: "Ticoda 0.8 dvigatel va mexanika. Mashinalar ancha eski, motori almashtirilgan bo'lishi mumkin. Almashtirilgan bo'lsa, menejerga yozing." } },
  { slug: "daewoo-damas", cars: ["Daewoo Damas", "Chevrolet Damas"], name: "Daewoo Damas", short: "Damas", auto: false, cabin: "ask",
    engines: [["0.8", MT]],
    tip: { ru: "Daewoo Damas и Chevrolet Damas с двигателем 0.8 — одна и та же машина, сменилась только марка. У новых Damas Move и Max моторы другие, для них смотрите страницу Chevrolet Damas.",
      uz: "Daewoo Damas va 0.8 dvigatelli Chevrolet Damas — bitta mashina, faqat markasi o'zgargan. Yangi Damas Move va Maxda motor boshqa, ular uchun Chevrolet Damas sahifasiga qarang." } },
  { slug: "daewoo-labo", cars: ["Daewoo Labo", "Chevrolet Labo"], name: "Daewoo Labo", short: "Labo", auto: false, cabin: "ask",
    engines: [["0.8", MT]],
    tip: { ru: "Daewoo Labo и Chevrolet Labo — одна и та же машина с двигателем 0.8 и механикой. Если вы возите груз по пыльным дорогам, проверяйте воздушный фильтр чаще.",
      uz: "Daewoo Labo va Chevrolet Labo — 0.8 dvigatel va mexanikali bitta mashina. Changli yo'lda yuk tashisangiz, havo filtrini tez-tez tekshiring." } },
  { slug: "daewoo-lacetti", cars: ["Daewoo Lacetti", "Chevrolet Lacetti"], name: "Daewoo Lacetti", short: "Lacetti", auto: true,
    engines: [["1.6"], ["1.8"], ["1.4"], ["1.5", MT], ["1.5", AT]],
    tip: { ru: "Lacetti выпускали под марками Daewoo и Chevrolet, моторы бывают от 1.4 до 1.8. Марка на выбор фильтра не влияет, а объём двигателя влияет.",
      uz: "Lacetti Daewoo va Chevrolet markasi bilan chiqqan, motorlari 1.4 dan 1.8 gacha. Filtr tanlashda markaning ahamiyati yo'q, dvigatel hajmi esa muhim." } },
  { slug: "daewoo-gentra", cars: ["Daewoo Gentra", "Chevrolet Gentra"], name: "Daewoo Gentra", short: "Gentra", auto: true,
    engines: [["1.5", MT], ["1.5", AT]],
    tip: { ru: "Gentra местной сборки выпускали с двигателем 1.5, с механикой или автоматом. В Узбекистане её знают и как Chevrolet Lacetti. Фильтр коробки нужен только автомату.",
      uz: "Mahalliy yig'ilgan Gentra 1.5 dvigatel bilan, mexanika yoki avtomatda chiqqan. O'zbekistonda uni Chevrolet Lacetti deb ham bilishadi. Quti filtri faqat avtomatga kerak." } },

  { slug: "volkswagen-polo", cars: ["Volkswagen Polo"], name: "Volkswagen Polo", short: "Polo", auto: true, trans: "ask", book: ["fuel"],
    engines: [["1.6", MT], ["1.6", AT], ["1.4", ROBOT], ["1.4", MT], ["1.2"]],
    tip: { ru: "Polo чаще всего встречается с двигателем 1.6, реже с 1.4 и 1.2. У разных лет моторы 1.6 отличаются, поэтому обязательно укажите год.",
      uz: "Polo ko'proq 1.6 dvigatel bilan uchraydi, kamroq 1.4 va 1.2 bilan. Turli yillarda 1.6 motorlar har xil, shuning uchun yilini albatta ko'rsating." } },
  { slug: "volkswagen-jetta", cars: ["Volkswagen Jetta"], name: "Volkswagen Jetta", short: "Jetta", auto: true, trans: "ask", book: ["fuel"],
    engines: [["1.4"], ["1.6", MT], ["1.6", AT], ["1.5"], ["2.0"]],
    tip: { ru: "Jetta бывает с двигателями 1.4, 1.5, 1.6 и 2.0. Если машина под маркой Jetta куплена недавно и собрана в Китае, лучше сразу пришлите VIN.",
      uz: "Jetta 1.4, 1.5, 1.6 va 2.0 dvigatellar bilan bo'ladi. Jetta markali mashina yaqinda olingan va Xitoyda yig'ilgan bo'lsa, darhol VIN yuborgan ma'qul." } },
  { slug: "volkswagen-passat", cars: ["Volkswagen Passat"], name: "Volkswagen Passat", short: "Passat", auto: true, trans: "ask", book: ["fuel"],
    engines: [["1.8"], ["2.0"], ["1.4"], ["1.5"], ["2.0", null, DIESEL]],
    tip: { ru: "Passat выпускают много лет, и двигателей у него больше десятка. С 2026 года в Узбекистане продают ещё и Passat Pro из Китая. Год и объём обязательны.",
      uz: "Passat ko'p yildan beri chiqadi, dvigatellari o'ndan ortiq. 2026-yildan O'zbekistonda Xitoyda yig'ilgan Passat Pro ham sotiladi. Yili va hajmi shart." } },
  { slug: "volkswagen-golf", cars: ["Volkswagen Golf"], name: "Volkswagen Golf", short: "Golf", auto: true, trans: "ask", book: ["fuel"],
    engines: [["1.4"], ["1.6"], ["1.2"], ["1.5"], ["2.0"], ["2.0", null, DIESEL]],
    tip: { ru: "У Golf одного и того же года могут стоять разные моторы: 1.2, 1.4, 1.6 или 2.0. Посмотрите объём в техпаспорте или пришлите VIN.",
      uz: "Bir yilning o'zidagi Golflarda turli motor turishi mumkin: 1.2, 1.4, 1.6 yoki 2.0. Hajmini texpasportdan qarang yoki VIN yuboring." } },
  { slug: "volkswagen-tiguan", cars: ["Volkswagen Tiguan"], name: "Volkswagen Tiguan", short: "Tiguan", auto: true, trans: "ask", book: ["fuel"],
    engines: [["2.0"], ["1.4"], ["1.5"], ["2.0", null, DIESEL]],
    tip: { ru: "Tiguan бывает с двигателями 1.4, 1.5 и 2.0. С 2026 года в Узбекистане официально продают Tiguan L Pro из Китая. Если у вас он, так и напишите.",
      uz: "Tiguan 1.4, 1.5 va 2.0 dvigatellar bilan bo'ladi. 2026-yildan O'zbekistonda Xitoyda yig'ilgan Tiguan L Pro rasman sotiladi. Sizda o'sha bo'lsa, shunday yozing." } },
  { slug: "volkswagen-teramont", cars: ["Volkswagen Teramont"], name: "Volkswagen Teramont", short: "Teramont", auto: true, book: ["fuel"],
    engines: [["2.0", AT], ["3.6", AT], ["2.5"]],
    tip: { ru: "У Teramont двигатель 2.0 с турбиной, 3.6 или 2.5. С 2026 года в Узбекистане официально продают Teramont Pro из Китая. Для него лучше сразу прислать VIN.",
      uz: "Teramontda turbinali 2.0, 3.6 yoki 2.5 dvigatel. 2026-yildan O'zbekistonda Xitoyda yig'ilgan Teramont Pro rasman sotiladi. Uning uchun darhol VIN yuborgan ma'qul." } },
  { slug: "volkswagen-touareg", cars: ["Volkswagen Touareg"], name: "Volkswagen Touareg", short: "Touareg", auto: true, book: ["fuel"],
    engines: [["3.0", AT, DIESEL], ["3.0", AT], ["3.6", AT], ["2.0", AT], ["4.2", AT], ["2.5", null, DIESEL]],
    tip: { ru: "Двигатель 3.0 у Touareg бывает и бензиновым, и дизельным, а фильтры у них разные. Обязательно напишите тип топлива и год.",
      uz: "Touaregning 3.0 dvigateli benzinli ham, dizel ham bo'ladi, filtrlari esa har xil. Yoqilg'i turini va yilini albatta yozing." } },
  { slug: "volkswagen-caddy", cars: ["Volkswagen Caddy"], name: "Volkswagen Caddy", short: "Caddy", auto: true, trans: "ask", book: ["fuel"], cabin: "ask",
    engines: [["1.6", MT], ["1.4"], ["1.2"], ["1.6", null, DIESEL], ["2.0", null, DIESEL]],
    tip: { ru: "Caddy с 2020 года собирали в Джизаке. У привезённых машин чаще встречается дизель. Напишите, бензин у вас или дизель, и укажите год.",
      uz: "Caddy 2020-yildan Jizzaxda yig'ilgan. Chetdan keltirilgan mashinalarda dizel ko'proq uchraydi. Mashinangiz benzinlimi yoki dizelmi, yozing va yilini ko'rsating." } },
  { slug: "volkswagen-transporter", cars: ["Volkswagen Transporter"], name: "Volkswagen Transporter", short: "Transporter", auto: true, trans: "ask", book: ["fuel"], cabin: "ask",
    engines: [["2.0", null, DIESEL], ["1.9", null, DIESEL], ["2.5", null, DIESEL], ["2.0"]],
    tip: { ru: "Transporter чаще всего дизельный: 1.9, 2.0 или 2.5. Поколения называют T4, T5 и T6. Если знаете своё, напишите его вместе с годом.",
      uz: "Transporter ko'pincha dizel: 1.9, 2.0 yoki 2.5. Avlodlari T4, T5 va T6 deb ataladi. O'zingiznikini bilsangiz, yili bilan birga yozing." } },

  { slug: "mercedes-c-class", cars: ["Mercedes-Benz C-Class"], name: "Mercedes-Benz C-Class", short: "C-Class", auto: true, book: ["fuel"],
    engines: [["1.5"], ["1.6"], ["1.8"], ["2.0"], ["3.0"], ["2.1", null, DIESEL]],
    tip: { ru: "Цифры на крышке багажника не всегда совпадают с объёмом мотора. Смотрите объём в техпаспорте или сразу пришлите VIN: для Mercedes это надёжнее всего.",
      uz: "Yukxona qopqog'idagi raqamlar motor hajmiga har doim ham mos kelmaydi. Hajmini texpasportdan qarang yoki darhol VIN yuboring: Mercedes uchun bu eng ishonchlisi." } },
  { slug: "mercedes-e-class", cars: ["Mercedes-Benz E-Class"], name: "Mercedes-Benz E-Class", short: "E-Class", auto: true, book: ["fuel"],
    engines: [["2.0"], ["1.8"], ["3.0"], ["3.5"], ["2.0", null, DIESEL], ["2.1", null, DIESEL], ["3.0", null, DIESEL]],
    tip: { ru: "У E-Class много двигателей, бензиновых и дизельных. Если знаете кузов, например W211, W212 или W213, напишите его: так подбор пройдёт быстрее.",
      uz: "E-Classda benzinli va dizel dvigatellar ko'p. Kuzovini bilsangiz, masalan W211, W212 yoki W213, yozib yuboring: shunda tanlash tezroq bo'ladi." } },
  { slug: "mercedes-s-class", cars: ["Mercedes-Benz S-Class"], name: "Mercedes-Benz S-Class", short: "S-Class", auto: true, book: ["fuel"],
    engines: [["3.0"], ["3.5"], ["4.0"], ["4.7"], ["3.0", null, DIESEL]],
    tip: { ru: "У S-Class стоят моторы от 3.0 и больше, и на одной модели они менялись по годам. Пришлите VIN: по нему менеджер точно определит двигатель.",
      uz: "S-Classda 3.0 va undan katta motorlar turadi, bir modelning o'zida ular yillar bo'yicha almashgan. VIN yuboring: menejer u orqali dvigatelni aniq biladi." } },
  { slug: "mercedes-glc", cars: ["Mercedes-Benz GLC"], name: "Mercedes-Benz GLC", short: "GLC", auto: true, book: ["fuel"],
    engines: [["2.0"], ["2.0", null, DIESEL], ["2.1", null, DIESEL], ["3.0"]],
    tip: { ru: "Чаще всего у GLC двигатель 2.0, бензиновый или дизельный. Объём одинаковый, а фильтры разные, поэтому напишите тип топлива.",
      uz: "GLCda ko'pincha 2.0 dvigatel, benzinli yoki dizel. Hajmi bir xil, filtrlari esa har xil, shuning uchun yoqilg'i turini yozing." } },
  { slug: "mercedes-gle", cars: ["Mercedes-Benz GLE"], name: "Mercedes-Benz GLE", short: "GLE", auto: true, book: ["fuel"],
    engines: [["3.0"], ["3.5"], ["3.0", null, DIESEL], ["2.0", null, DIESEL], ["2.1", null, DIESEL]],
    tip: { ru: "GLE выпускают с 2015 года, до этого модель называлась ML. Двигатель 3.0 бывает бензиновым и дизельным, поэтому укажите топливо и год.",
      uz: "GLE 2015-yildan chiqadi, undan oldin model ML deb atalgan. 3.0 dvigatel benzinli va dizel bo'ladi, shuning uchun yoqilg'isini va yilini ko'rsating." } },
  { slug: "mercedes-vito", cars: ["Mercedes-Benz Vito"], name: "Mercedes-Benz Vito", short: "Vito", auto: true, book: ["fuel"], cabin: "ask",
    engines: [["2.1", null, DIESEL], ["1.6", null, DIESEL], ["2.0"], ["3.0", null, DIESEL]],
    tip: { ru: "Vito чаще всего дизельный, 2.1. Его ещё пишут как 2.2: это один и тот же объём. Укажите год и кузов, если знаете: W638, W639 или W447.",
      uz: "Vito ko'pincha dizel, 2.1. Uni 2.2 deb ham yozishadi: bu bir xil hajm. Yilini va bilsangiz kuzovini ko'rsating: W638, W639 yoki W447." } },
  { slug: "mercedes-sprinter", cars: ["Mercedes-Benz Sprinter"], name: "Mercedes-Benz Sprinter", short: "Sprinter", auto: true, book: ["fuel"], cabin: "ask",
    engines: [["2.1", null, DIESEL], ["3.0", null, DIESEL], ["2.7", null, DIESEL], ["1.8"]],
    tip: { ru: "Sprinter обычно дизельный: 2.1, 2.7 или 3.0. Объём 2.1 часто пишут как 2.2. Если машина каждый день в рейсах, проверяйте воздушный фильтр чаще.",
      uz: "Sprinter odatda dizel: 2.1, 2.7 yoki 3.0. 2.1 hajmni ko'pincha 2.2 deb yozishadi. Mashina har kuni qatnovda bo'lsa, havo filtrini tez-tez tekshiring." } },
  { slug: "mercedes-actros", cars: ["Mercedes-Benz Actros"], name: "Mercedes-Benz Actros", short: "Actros", auto: true, truck: true,
    engines: [["12.8"], ["11.9"], ["10.7"], ["7.7"], ["15.6"]],
    tip: { ru: "У Actros с 2011 года моторы 7.7, 10.7, 12.8 и 15.6. У более ранних машин чаще стоит V6 объёмом 11.9. Год выпуска здесь важен не меньше объёма.",
      uz: "2011-yildan chiqqan Actroslarda 7.7, 10.7, 12.8 va 15.6 motorlar. Avvalgi mashinalarda ko'proq 11.9 hajmli V6 turadi. Bu yerda yili ham hajmi kabi muhim." } },
  { slug: "mercedes-axor", cars: ["Mercedes-Benz Axor"], name: "Mercedes-Benz Axor", short: "Axor", auto: true, truck: true,
    engines: [["12.0"], ["7.2"], ["6.4"]],
    tip: { ru: "У тягачей Axor обычно двигатель 12.0, у машин полегче 6.4 или 7.2. Объём указан в техпаспорте. Если сомневаетесь, пришлите VIN.",
      uz: "Axor shatakchilarida odatda 12.0 dvigatel, yengilroq mashinalarda 6.4 yoki 7.2. Hajmi texpasportda yozilgan. Ikkilansangiz, VIN yuboring." } },

  { slug: "lexus-rx", cars: ["Lexus RX"], name: "Lexus RX", short: "Lexus RX", auto: true, book: ["fuel"],
    engines: [["3.5", null, "RX 350"], ["2.0", null, "RX 200t / 300"], ["2.4", null, "RX 350 / 500h"], ["2.5", HEV, "RX 350h"], ["3.0", null, "RX 300"]],
    tip: { ru: "RX 350 до 2022 года ездит с мотором 3.5, а новый RX 350 — с 2.4 и турбиной. Название одно, а фильтры разные, поэтому укажите год.",
      uz: "2022-yilgacha chiqqan RX 350da 3.5 motor, yangi RX 350da esa turbinali 2.4. Nomi bir xil, filtrlari har xil, shuning uchun yilini ko'rsating." } },
  { slug: "lexus-lx", cars: ["Lexus LX"], name: "Lexus LX", short: "Lexus LX", auto: true, book: ["fuel"],
    engines: [["5.7", null, "LX 570"], ["3.4", null, "LX 600"], ["4.5", DIESEL, "LX 450d"], ["3.3", DIESEL, "LX 500d"]],
    tip: { ru: "По названию легко понять мотор: LX 570 — это 5.7, LX 600 — 3.4 с двумя турбинами, LX 450d и LX 500d — дизели. Выберите своё обозначение.",
      uz: "Motorni nomidan bilish oson: LX 570 — 5.7, LX 600 — ikki turbinali 3.4, LX 450d va LX 500d — dizel. O'z belgingizni tanlang." } },
  { slug: "lexus-gx", cars: ["Lexus GX"], name: "Lexus GX", short: "Lexus GX", auto: true, book: ["fuel"],
    engines: [["4.6", null, "GX 460"], ["3.4", null, "GX 550"], ["4.7", null, "GX 470"]],
    tip: { ru: "У GX 460 двигатель 4.6, у нового GX 550 — 3.4 с турбинами, у старого GX 470 — 4.7. Обозначение есть на задней двери.",
      uz: "GX 460da 4.6 dvigatel, yangi GX 550da turbinali 3.4, eski GX 470da 4.7. Belgisi orqa eshikda yozilgan." } },
  { slug: "lexus-nx", cars: ["Lexus NX"], name: "Lexus NX", short: "Lexus NX", auto: true, book: ["fuel"],
    engines: [["2.0", null, "NX 200 / 200t / 300"], ["2.5", null, "NX 250"], ["2.5", HEV, "NX 350h"], ["2.4", null, "NX 350"]],
    tip: { ru: "Двигатель 2.0 у NX бывает с турбиной, это NX 200t и NX 300, и без неё, это NX 200. Моторы разные, поэтому напишите полное обозначение.",
      uz: "NXning 2.0 dvigateli turbinali bo'ladi, bu NX 200t va NX 300, va turbinasiz, bu NX 200. Motorlar har xil, shuning uchun to'liq belgisini yozing." } },
  { slug: "lexus-es", cars: ["Lexus ES"], name: "Lexus ES", short: "Lexus ES", auto: true, book: ["fuel"],
    engines: [["2.5", null, "ES 250"], ["3.5", null, "ES 350"], ["2.5", HEV, "ES 300h"], ["2.0", null, "ES 200"]],
    tip: { ru: "У ES 250 обычный мотор 2.5, а у ES 300h — гибрид с другим мотором 2.5. Буква h в названии важна, не пропустите её в запросе.",
      uz: "ES 250da oddiy 2.5 motor, ES 300hda esa boshqa 2.5 motorli gibrid. Nomidagi h harfi muhim, so'rovda uni tushirib qoldirmang." } },
  { slug: "lexus-ls", cars: ["Lexus LS"], name: "Lexus LS", short: "Lexus LS", auto: true, book: ["fuel"],
    engines: [["4.6", null, "LS 460"], ["3.4", null, "LS 500"], ["4.3", null, "LS 430"]],
    tip: { ru: "У LS 430 двигатель 4.3, у LS 460 — 4.6, у LS 500 — 3.4 с турбинами. Модель редкая, поэтому перед заказом лучше прислать VIN.",
      uz: "LS 430da 4.3 dvigatel, LS 460da 4.6, LS 500da turbinali 3.4. Model kam uchraydi, shuning uchun buyurtmadan oldin VIN yuborgan ma'qul." } },
  { slug: "lexus-is", cars: ["Lexus IS"], name: "Lexus IS", short: "Lexus IS", auto: true, book: ["fuel"],
    engines: [["2.5", null, "IS 250"], ["2.0", null, "IS 200t / 300"], ["3.5", null, "IS 350"], ["3.0", null, "IS 300"]],
    tip: { ru: "IS 250 чаще всего с двигателем 2.5. А вот IS 300 бывает разным: у старых мотор 3.0, у новых 2.0 с турбиной или 3.5. Укажите год.",
      uz: "IS 250da ko'pincha 2.5 dvigatel. IS 300 esa har xil bo'ladi: eskilarida 3.0 motor, yangilarida turbinali 2.0 yoki 3.5. Yilini ko'rsating." } },

  { slug: "isuzu-nmr", cars: ["Isuzu NMR"], name: "Isuzu NMR", short: "Isuzu NMR", auto: true, truck: true,
    engines: [["3.0"]],
    tip: { ru: "NMR — младший грузовик серии N, обычно с дизелем 3.0. Полное обозначение, например NMR 85, есть в техпаспорте. Напишите его менеджеру.",
      uz: "NMR — N seriyasining kichik yuk mashinasi, odatda 3.0 dizel bilan. To'liq belgisi, masalan NMR 85, texpasportda bor. Uni menejerga yozing." } },
  { slug: "isuzu-npr", cars: ["Isuzu NPR"], name: "Isuzu NPR", short: "Isuzu NPR", auto: true, truck: true,
    engines: [["5.2"], ["4.6"], ["3.0"], ["4.6", null, LPG]],
    tip: { ru: "NPR бывает дизельным и газовым. У разных лет стоят моторы 3.0, 4.6 и 5.2. Напишите полное обозначение, например NPR 75 или NPR 82.",
      uz: "NPR dizel va gazli bo'ladi. Turli yillarda 3.0, 4.6 va 5.2 motorlar turadi. To'liq belgisini yozing, masalan NPR 75 yoki NPR 82." } },
  { slug: "isuzu-nqr", cars: ["Isuzu NQR"], name: "Isuzu NQR", short: "Isuzu NQR", auto: true, truck: true,
    engines: [["5.2"], ["4.6"]],
    tip: { ru: "У NQR 71 обычно двигатель 4.6, у NQR 75 и NQR 90 — 5.2. Цифры после букв важны: напишите обозначение полностью.",
      uz: "NQR 71da odatda 4.6 dvigatel, NQR 75 va NQR 90da 5.2. Harflardan keyingi raqamlar muhim: belgisini to'liq yozing." } },
  { slug: "isuzu-fvr", cars: ["Isuzu FVR"], name: "Isuzu FVR", short: "Isuzu FVR", auto: true, truck: true,
    engines: [["7.8"], ["8.2"]],
    tip: { ru: "FVR — тяжёлый грузовик с шестицилиндровым дизелем. У FVR 33 и FVR 34 моторы разные, поэтому пришлите обозначение полностью или VIN.",
      uz: "FVR — olti silindrli dizelli og'ir yuk mashinasi. FVR 33 va FVR 34da motorlar har xil, shuning uchun belgisini to'liq yoki VIN yuboring." } },
  { slug: "isuzu-d-max", cars: ["Isuzu D-Max"], name: "Isuzu D-Max", short: "D-Max", auto: true, book: ["fuel"],
    engines: [["3.0", null, DIESEL], ["2.5", null, DIESEL], ["1.9", null, DIESEL]],
    tip: { ru: "Пикап D-Max дизельный: 1.9, 2.5 или 3.0. Если часто ездите по пыли и бездорожью, проверяйте воздушный фильтр чаще.",
      uz: "D-Max pikapi dizel: 1.9, 2.5 yoki 3.0. Chang va yo'lsiz joylarda ko'p yursangiz, havo filtrini tez-tez tekshiring." } },

  { slug: "man-tgx", cars: ["MAN TGX"], name: "MAN TGX", short: "MAN TGX", auto: true, truck: true,
    engines: [["12.4"], ["10.5"], ["15.2"]],
    tip: { ru: "TGX — магистральный тягач, чаще всего с двигателем 12.4. У машин постарше бывает 10.5. Год и мощность есть в техпаспорте, напишите их.",
      uz: "TGX — uzoq yo'l shatakchisi, ko'pincha 12.4 dvigatel bilan. Eskiroq mashinalarda 10.5 bo'ladi. Yili va quvvati texpasportda bor, ularni yozing." } },
  { slug: "man-tgs", cars: ["MAN TGS"], name: "MAN TGS", short: "MAN TGS", auto: true, truck: true,
    engines: [["12.4"], ["10.5"], ["9.0"]],
    tip: { ru: "TGS бывает тягачом, самосвалом и миксером. Двигатели 12.4, 10.5, а у новых и 9.0. На стройке воздушный фильтр забивается быстрее, проверяйте его чаще.",
      uz: "TGS shatakchi, samosval va mikser bo'ladi. Dvigatellari 12.4, 10.5, yangilarida 9.0 ham. Qurilishda havo filtri tezroq to'ladi, uni tez-tez tekshiring." } },
  { slug: "man-tgm", cars: ["MAN TGM"], name: "MAN TGM", short: "MAN TGM", auto: true, truck: true,
    engines: [["6.9"]],
    tip: { ru: "У TGM шестицилиндровый двигатель 6.9. По годам он менялся под разные экологические классы, и фильтры могут отличаться. Напишите год или VIN.",
      uz: "TGMda olti silindrli 6.9 dvigatel. U yillar davomida turli ekologik sinflarga moslab o'zgargan, filtrlari farq qilishi mumkin. Yilini yoki VIN yozing." } },
  { slug: "man-tgl", cars: ["MAN TGL"], name: "MAN TGL", short: "MAN TGL", auto: true, truck: true,
    engines: [["4.6"], ["6.9"]],
    tip: { ru: "У TGL четырёхцилиндровый двигатель 4.6 или шестицилиндровый 6.9. Фильтры у них разные. Объём указан в техпаспорте.",
      uz: "TGLda to'rt silindrli 4.6 yoki olti silindrli 6.9 dvigatel. Ularning filtrlari har xil. Hajmi texpasportda yozilgan." } },
  { slug: "man-tga", cars: ["MAN TGA"], name: "MAN TGA", short: "MAN TGA", auto: true, truck: true,
    engines: [["10.5"], ["12.4"]],
    tip: { ru: "TGA — предшественник TGX и TGS, его уже не выпускают. У последних машин моторы 10.5 и 12.4, у ранних бывают другие. Надёжнее прислать VIN.",
      uz: "TGA — TGX va TGSdan oldingi model, u endi chiqarilmaydi. Oxirgi mashinalarda 10.5 va 12.4 motorlar, dastlabkilarida boshqasi ham bo'ladi. VIN yuborgan ishonchliroq." } },

  { slug: "kamaz-5490", cars: ["КАМАЗ 5490"], name: "КАМАЗ 5490", short: "КАМАЗ 5490", auto: true, truck: true,
    engines: [["12.0", null, "Mercedes-Benz"], ["11.8", null, "V8"]],
    tip: { ru: "У тягача 5490 чаще всего стоит двигатель Mercedes-Benz объёмом 12.0, но бывает и камазовский V8. Фильтры у них разные: уточните, какой у вас.",
      uz: "5490 shatakchisida ko'pincha 12.0 hajmli Mercedes-Benz dvigateli turadi, KAMAZning V8 motori ham uchraydi. Filtrlari har xil: qaysi biri sizda ekanini aniqlang." } },
  { slug: "kamaz-65115", cars: ["КАМАЗ 65115"], name: "КАМАЗ 65115", short: "КАМАЗ 65115", auto: false, truck: true,
    engines: [["11.8"], ["10.8"], ["6.7", null, "Cummins"], ["11.8", null, LPG]],
    tip: { ru: "Самосвал 65115 бывает с камазовским V8 и с Cummins 6.7, есть и газовые версии. Если работаете на стройке или в карьере, проверяйте воздушный фильтр чаще.",
      uz: "65115 samosvali KAMAZ V8 va Cummins 6.7 bilan bo'ladi, gazli turlari ham bor. Qurilish yoki karyerda ishlasangiz, havo filtrini tez-tez tekshiring." } },
  { slug: "kamaz-65116", cars: ["КАМАЗ 65116"], name: "КАМАЗ 65116", short: "КАМАЗ 65116", auto: false, truck: true,
    engines: [["6.7", null, "Cummins"], ["11.8"], ["10.8"], ["11.8", null, LPG]],
    tip: { ru: "У тягача 65116 встречаются Cummins 6.7 и камазовские V8 объёмом 10.8 и 11.8. Марка двигателя есть на табличке мотора, напишите её менеджеру.",
      uz: "65116 shatakchisida Cummins 6.7 va 10.8 hamda 11.8 hajmli KAMAZ V8 motorlari uchraydi. Dvigatel markasi motor yorlig'ida bor, uni menejerga yozing." } },
  { slug: "kamaz-6520", cars: ["КАМАЗ 6520"], name: "КАМАЗ 6520", short: "КАМАЗ 6520", auto: false, truck: true,
    engines: [["11.8"], ["8.9", null, "Cummins"], ["11.6", null, LPG]],
    tip: { ru: "Самосвал 6520 чаще всего с камазовским V8 объёмом 11.8, но бывает и 8.9. Пыль в карьере быстро забивает воздушный фильтр, держите запасной.",
      uz: "6520 samosvali ko'pincha 11.8 hajmli KAMAZ V8 bilan, 8.9 ham uchraydi. Karyerdagi chang havo filtrini tez to'ldiradi, zaxirasini olib yuring." } },
  { slug: "kamaz-43118", cars: ["КАМАЗ 43118"], name: "КАМАЗ 43118", short: "КАМАЗ 43118", auto: false, truck: true,
    engines: [["10.8"], ["11.8"], ["11.8", null, LPG]],
    tip: { ru: "Вездеход 43118 выпускают с девяностых, двигатели 10.8 и 11.8. На бездорожье фильтры служат меньше, проверяйте воздушный чаще.",
      uz: "43118 yo'l tanlamasi to'qsoninchi yillardan beri chiqadi, dvigatellari 10.8 va 11.8. Yo'lsiz joylarda filtrlar kamroq xizmat qiladi, havo filtrini tez-tez tekshiring." } },
  { slug: "kamaz-4308", cars: ["КАМАЗ 4308"], name: "КАМАЗ 4308", short: "КАМАЗ 4308", auto: false, truck: true,
    engines: [["4.5", null, "Cummins"], ["6.7", null, "Cummins"], ["5.9", null, "Cummins"]],
    tip: { ru: "У 4308 двигатели Cummins: 4.5, 5.9 или 6.7. Они отличаются от камазовских V8, и фильтры от других КАМАЗов сюда не подходят. Укажите объём.",
      uz: "4308da Cummins dvigatellari: 4.5, 5.9 yoki 6.7. Ular KAMAZ V8 motorlaridan farq qiladi, boshqa KAMAZ filtrlari bu yerga to'g'ri kelmaydi. Hajmini ko'rsating." } },
  { slug: "kamaz-5320", cars: ["КАМАЗ 5320"], name: "КАМАЗ 5320", short: "КАМАЗ 5320", auto: false, truck: true,
    engines: [["10.8"], ["14.9"]],
    tip: { ru: "У 5320 с завода стоял камазовский V8 объёмом 10.8. Машины старые, и мотор могли заменить, например на ЯМЗ 14.9. Напишите, что стоит у вас.",
      uz: "5320da zavoddan 10.8 hajmli KAMAZ V8 turgan. Mashinalar eski, motori almashtirilgan bo'lishi mumkin, masalan YAMZ 14.9ga. Sizda nima turganini yozing." } },
];

const L = {
  ru: {
    dir: "filtry", up: "../../", home: "../../", other: (s) => `../../uz/filtrlar/${s}/`, and: "и",
    title: (n) => `Фильтры для ${n} — масляный, воздушный, салонный | AutoNeed`,
    desc: (n) => `Фильтры для ${n}: масляный, воздушный, салонный, топливный. Подбор по двигателю и VIN в Telegram, доставка в течение дня, бесплатно от 1 млн сум.`,
    h1: (n) => `Фильтры для <span class="accent">${n}</span>`,
    lead: "Выберите двигатель, отметьте фильтры и спросите цену. Менеджер проверит, что они подходят, и привезём в течение дня.",
    back: "Все машины", pick: "Какие фильтры нужны?", year: "Год", anyYear: "Любой", engine: "Двигатель и коробка", anyEngine: "Не знаю",
    ask: "Спросить цену в Telegram", note: "Наличие и цену уточним в Telegram", factory: "Номера заводские. Наличие, цену и аналоги уточним в Telegram", unknown: "Уточним в Telegram", msg: (n) => `Здравствуйте! Нужны фильтры для ${n}. Какие: все.`,
    names: { oil: "Масляный", air: "Воздушный", cabin: "Салонный", fuel: "Топливный", trans: "Для трансмиссии", diff: "Для дифференциала" },
    when: (n) => `Когда менять фильтры на ${n}`, km: "км",
    rows: { oil: "Вместе с маслом", air: "На пыльных дорогах чаще", cabin: "Или раз в год", cabinAsk: "Есть не в каждой комплектации, уточним", fuel: "Защищает форсунки и насос", trans: "Нужен машинам с автоматом", transCvt: "Нужен машинам с вариатором", transAsk: "Есть не на каждой коробке, уточним" }, book: "по сервисной книжке",
    whenTruck: (n) => `Какие фильтры нужны ${n}`, approxTruck: "Когда менять фильтры, зависит от нагрузки и дорог. Точные сроки указаны в сервисной книжке машины.",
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
    ask: "Telegramda narxini so'rash", note: "Mavjudligi va narxini Telegramda aniqlaymiz", factory: "Raqamlar zavodniki. Mavjudligi, narxi va o'xshashlarini Telegramda aniqlaymiz", unknown: "Telegramda aniqlaymiz", msg: (n) => `Assalomu alaykum! ${n} uchun filtrlar kerak. Qaysilari: barchasi.`,
    names: { oil: "Moy filtri", air: "Havo filtri", cabin: "Salon filtri", fuel: "Yoqilg'i filtri", trans: "Transmissiya filtri", diff: "Differensial filtri" },
    when: (n) => `${n} filtrlarini qachon almashtirish kerak`, km: "km",
    rows: { oil: "Moy bilan birga", air: "Changli yo'llarda tez-tez", cabin: "Yoki yiliga bir marta", cabinAsk: "Har bir komplektatsiyada bo'lmaydi, aniqlaymiz", fuel: "Forsunka va nasosni himoya qiladi", trans: "Avtomat qutili mashinalarga kerak", transCvt: "Variatorli mashinalarga kerak", transAsk: "Har bir qutida bo'lmaydi, aniqlaymiz" }, book: "servis daftarchasi bo'yicha",
    whenTruck: (n) => `${n} uchun qaysi filtrlar kerak`, approxTruck: "Filtrlarni qachon almashtirish yuk va yo'lga bog'liq. Aniq muddatlar mashinaning servis daftarchasida yozilgan.",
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

const loc = (s, l) => (l === "uz" ? s.replace(/КАМАЗ/g, "KAMAZ") : s);
const fullName = (m, l) => loc(m.also ? `${m.name} ${L[l].and} ${m.also}` : m.name, l);
const url = (m, l) => `${SITE}${L[l].dir}/${m.slug}/`;
const engineText = (engine, l) => {
  if (engine === EV) return EV[l];
  const [size, box, extra] = engine;
  if (size === HYBRID) return HYBRID[l][0].toUpperCase() + HYBRID[l].slice(1);
  const e = extra && (extra[l] || extra);
  return [`${size}${e === TURBO[l] ? " " + e : ""}`, box && box[l], e && e !== TURBO[l] ? e : ""].filter(Boolean).join(", ");
};

function page(m, l) {
  const T = L[l], n = fullName(m, l), short = loc(m.cars[0], l) + (m.also ? ` / ${m.also}` : ''), parts = PARTS.filter((p) => m.cars.includes(p.car));
  const types = ["oil", "air", "cabin", "fuel", ...(m.auto || parts.some((p) => p.type === "trans") ? ["trans"] : []), ...(parts.some((p) => p.type === "diff") ? ["diff"] : [])];
  const pic = (t) => SVG[t === "diff" ? "trans" : t]();
  const codes = (t) => win.AN_LINES(win.AN_CODES(m.cars, t).map((p) => win.AN_LABEL(p, "", "", l === "uz"))) || (parts.length ? T.unknown : "");
  const has = (t) => parts.some((p) => p.type === t);
  const row = (t) => `            <button type="button" class="frow${has(t) ? " has-code" : ""}" data-type="${t}" aria-pressed="false"><span class="frow__i">${pic(t)}</span><span class="frow__t"><b>${T.names[t]}</b><span class="frow__s">${codes(t)}</span></span><span class="frow__c" aria-hidden="true"></span></button>`;
  const when = types.filter((t) => KM[t]).map((t) => `          <li><span class="mwhen__i">${pic(t)}</span><div><b>${T.names[t]}</b><span>${T.rows[t === "cabin" && (m.truck || m.cabin === "ask") ? "cabinAsk" : t === "trans" && (m.truck || m.trans === "ask") ? "transAsk" : t === "trans" && m.cvt ? "transCvt" : t]}</span></div>${m.truck ? "" : `<strong>${(m.book || []).includes(t) ? T.book : `${KM[t].replace(/ /g, "&nbsp;")}&nbsp;${T.km}`}</strong>`}</li>`).join("\n");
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
            <p class="fcard__note" id="fNote">${parts.length ? T.factory : T.note}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mwhen">
      <div class="container mwhen__grid">
        <div>
          <h2>${(m.truck ? T.whenTruck : T.when)(loc(m.short, l))}</h2>
          <ul class="mwhen__list">
${when}
          </ul>
          <p class="mwhen__note">${m.truck ? T.approxTruck : T.approx}</p>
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
        <h2>${T.more(loc(m.name.split(" ")[0], l))}</h2>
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
    if (l === "uz" && /[А-Яа-яЁё]{3,}/.test(html.replace(/<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, "").replace("Til / Язык", "").replace(/data-cars="[^"]*"/, ""))) warn.push(`${m.slug}: остался русский текст на узбекской странице`);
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
