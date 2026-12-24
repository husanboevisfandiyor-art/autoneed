/* =========================================================
   Машины и фильтры для блока «Выберите машину».

   1) CARS — марки и модели, которые можно выбрать на сайте.
      Добавить модель: допишите её название в кавычках через запятую.

   2) PARTS — номера фильтров. Сейчас здесь заводские номера, найденные
      в каталогах и магазинах (не склад AutoNeed). Чего нет в списке, сайт
      показывает как «Уточним в Telegram». Одна строка — один фильтр:

      { car: "Chevrolet Cobalt", years: "2013-2024", engine: "1.5", type: "oil", code: "АРТИКУЛ", price: "" },

      car    — марка и модель точно как в списке CARS
      years  — годы выпуска: "2013-2024", "2020-" (с 2020), "2020" или "" (любой год)
      engine — "1.5", несколько "1.6/1.8", "3.0 дизель" или "" (любой).
               Без слова «дизель», «гибрид» или «газ» — обычный бензиновый
      type   — oil (масляный), air (воздушный), cabin (салонный), fuel (топливный),
               trans (трансмиссия), diff (дифференциал)
      code   — артикул
      price  — цена текстом, например "85 000 сум", или "" (не показывать)

      Фильтр дифференциала (diff) виден на сайте только у машин,
      для которых он есть в этом списке.
   ========================================================= */
window.AN_CARS = {
  "Chevrolet": ["Cobalt", "Gentra", "Nexia 3", "Spark", "Damas", "Labo", "Lacetti", "Onix", "Tracker", "Captiva", "Malibu", "Equinox", "Trailblazer", "Traverse", "Tahoe", "Orlando", "Cruze", "Epica", "Aveo", "Monza"],
  "BYD": ["Song Plus DM-i", "Yuan Up", "Song Pro DM-i", "Chazor", "Qin Plus DM-i", "Han DM-i", "Tang DM-i"],
  "Kia": ["K5", "K3", "Sportage", "Sorento", "Seltos", "Sonet", "Carnival", "Cerato", "Rio", "K8", "Bongo"],
  "Hyundai": ["Sonata", "Elantra", "Tucson", "Santa Fe", "Creta", "Mufasa", "Accent", "Palisade", "Staria", "Porter", "H-1"],
  "Toyota": ["Camry", "Corolla", "RAV4", "Land Cruiser", "Land Cruiser Prado", "Highlander", "Hilux", "Fortuner"],
  "Daewoo": ["Matiz", "Nexia", "Tico", "Damas", "Labo", "Lacetti", "Gentra"],
  "Volkswagen": ["Polo", "Jetta", "Passat", "Golf", "Tiguan", "Teramont", "Touareg", "Caddy", "Transporter"],
  "Mercedes-Benz": ["C-Class", "E-Class", "S-Class", "GLC", "GLE", "Vito", "Sprinter", "Actros", "Axor"],
  "Lexus": ["RX", "LX", "GX", "NX", "ES", "LS", "IS"],
  "Isuzu": ["NMR", "NPR", "NQR", "FVR", "D-Max"],
  "MAN": ["TGX", "TGS", "TGM", "TGL", "TGA"],
  "КАМАЗ": ["4308", "43118", "5320", "5490", "6520", "65115", "65116"],
};

window.AN_PARTS = [
  { car: "Chevrolet Cobalt", years: "", engine: "1.5", type: "oil", code: "96985730", price: "" },
  { car: "Chevrolet Cobalt", years: "", engine: "1.5", type: "air", code: "96950990", price: "" },
  { car: "Chevrolet Cobalt", years: "", engine: "1.5", type: "cabin", code: "13271190", price: "" },

  { car: "Chevrolet Gentra", years: "", engine: "1.5", type: "oil", code: "96985730", price: "" },
  { car: "Chevrolet Gentra", years: "", engine: "1.5", type: "air", code: "96553450", price: "" },
  { car: "Chevrolet Gentra", years: "", engine: "1.5", type: "cabin", code: "96554378", price: "" },
  { car: "Chevrolet Gentra", years: "", engine: "1.5", type: "fuel", code: "96444649", price: "" },

  { car: "Daewoo Gentra", years: "", engine: "1.5", type: "oil", code: "96985730", price: "" },
  { car: "Daewoo Gentra", years: "", engine: "1.5", type: "air", code: "96553450", price: "" },
  { car: "Daewoo Gentra", years: "", engine: "1.5", type: "cabin", code: "96554378", price: "" },
  { car: "Daewoo Gentra", years: "", engine: "1.5", type: "fuel", code: "96444649", price: "" },

  { car: "Chevrolet Nexia 3", years: "", engine: "1.5", type: "oil", code: "96985730", price: "" },
  { car: "Chevrolet Nexia 3", years: "", engine: "1.5", type: "air", code: "42386928", price: "" },

  { car: "Chevrolet Spark", years: "2010-", engine: "1.2/1.25", type: "oil", code: "96985730", price: "" },
  { car: "Chevrolet Spark", years: "2010-", engine: "1.2/1.25", type: "air", code: "96827723", price: "" },
  { car: "Chevrolet Spark", years: "2005-2010", engine: "0.8/1.0", type: "fuel", code: "96444649", price: "" },

  { car: "Chevrolet Damas", years: "", engine: "0.8", type: "oil", code: "94599006", price: "" },
  { car: "Chevrolet Damas", years: "", engine: "0.8", type: "air", code: "94581621", price: "" },

  { car: "Chevrolet Labo", years: "", engine: "0.8", type: "oil", code: "94599006", price: "" },
  { car: "Chevrolet Labo", years: "", engine: "0.8", type: "air", code: "94581621", price: "" },

  { car: "Daewoo Damas", years: "", engine: "0.8", type: "oil", code: "94599006", price: "" },
  { car: "Daewoo Damas", years: "", engine: "0.8", type: "air", code: "94581621", price: "" },

  { car: "Daewoo Labo", years: "", engine: "0.8", type: "oil", code: "94599006", price: "" },
  { car: "Daewoo Labo", years: "", engine: "0.8", type: "air", code: "94581621", price: "" },

  { car: "Chevrolet Lacetti", years: "", engine: "1.4/1.6", type: "oil", code: "96879797", price: "" },

  { car: "Daewoo Lacetti", years: "", engine: "1.4/1.6", type: "oil", code: "96879797", price: "" },

  { car: "Chevrolet Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "air", code: "96553450", price: "" },
  { car: "Chevrolet Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "cabin", code: "96554378", price: "" },
  { car: "Chevrolet Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "fuel", code: "96444649", price: "" },

  { car: "Daewoo Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "air", code: "96553450", price: "" },
  { car: "Daewoo Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "cabin", code: "96554378", price: "" },
  { car: "Daewoo Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "fuel", code: "96444649", price: "" },

  { car: "Chevrolet Onix", years: "2020-", engine: "1.2", type: "oil", code: "12706595", price: "" },
  { car: "Chevrolet Onix", years: "2020-", engine: "1.2", type: "air", code: "26241944", price: "" },
  { car: "Chevrolet Onix", years: "2020-", engine: "1.2", type: "cabin", code: "13508023", price: "" },

  { car: "Chevrolet Tracker", years: "2020-", engine: "1.2", type: "oil", code: "12706595", price: "" },
  { car: "Chevrolet Tracker", years: "2020-", engine: "1.2", type: "air", code: "26241944", price: "" },
  { car: "Chevrolet Tracker", years: "2020-", engine: "1.2", type: "cabin", code: "13508023", price: "" },

  { car: "Chevrolet Captiva", years: "2011-2018", engine: "2.4", type: "oil", code: "12605566", price: "" },
  { car: "Chevrolet Captiva", years: "2006-2011", engine: "2.4", type: "air", code: "96628890", price: "" },

  { car: "Chevrolet Malibu", years: "2016-", engine: "1.5", type: "oil", code: "12706595", price: "" },
  { car: "Chevrolet Malibu", years: "2016-", engine: "1.5", type: "air", code: "23430312", price: "" },
  { car: "Chevrolet Malibu", years: "2016-", engine: "1.5/2.0", type: "cabin", code: "13508023", price: "" },
  { car: "Chevrolet Malibu", years: "2012-2016", engine: "2.4", type: "oil", code: "12605566", price: "" },

  { car: "Chevrolet Equinox", years: "2018-2024", engine: "1.5", type: "oil", code: "12706595", price: "" },
  { car: "Chevrolet Equinox", years: "2018-2024", engine: "1.5/2.0", type: "air", code: "23279657", price: "" },
  { car: "Chevrolet Equinox", years: "2018-2024", engine: "1.5/2.0", type: "cabin", code: "13508023", price: "" },

  { car: "Chevrolet Trailblazer", years: "2021-", engine: "1.3", type: "oil", code: "55495105", price: "" },

  { car: "Chevrolet Traverse", years: "2011-2024", engine: "3.6", type: "oil", code: "12735811", price: "" },

  { car: "Chevrolet Tahoe", years: "2014-2024", engine: "5.3/6.2", type: "oil", code: "12735811", price: "" },

  { car: "Chevrolet Orlando", years: "2011-2018", engine: "1.8", type: "oil", code: "93185674", price: "" },
  { car: "Chevrolet Orlando", years: "2011-2018", engine: "1.8", type: "air", code: "13272717", price: "" },
  { car: "Chevrolet Orlando", years: "2011-2018", engine: "1.8", type: "cabin", code: "13271190", price: "" },

  { car: "Chevrolet Cruze", years: "2009-2015", engine: "1.8", type: "oil", code: "93185674", price: "" },
  { car: "Chevrolet Cruze", years: "2009-2015", engine: "1.6/1.8", type: "air", code: "13272717", price: "" },
  { car: "Chevrolet Cruze", years: "2009-2015", engine: "1.6/1.8", type: "cabin", code: "13271190", price: "" },

  { car: "Chevrolet Epica", years: "2005-2011", engine: "2.0/2.5", type: "fuel", code: "96444649", price: "" },

  { car: "Chevrolet Aveo", years: "2005-2011", engine: "1.4", type: "oil", code: "96879797", price: "" },
  { car: "Chevrolet Aveo", years: "2005-2011", engine: "1.2/1.4", type: "fuel", code: "96537170", price: "" },

  { car: "Kia K5", years: "2020-", engine: "2.5", type: "oil", code: "26350-2S000", price: "" },
  { car: "Kia K5", years: "2020-", engine: "2.0/2.5", type: "air", code: "28113-L1000", price: "" },
  { car: "Kia K5", years: "2020-", engine: "2.0/2.5", type: "cabin", code: "97133-L1000", price: "" },

  { car: "Kia Sportage", years: "2022-", engine: "2.0/2.5", type: "air", code: "28113-N9000", price: "" },
  { car: "Kia Sportage", years: "2016-2021", engine: "2.0", type: "air", code: "28113-D3300", price: "" },

  { car: "Kia Seltos", years: "2020-", engine: "1.6/2.0", type: "oil", code: "26300-35505", price: "" },

  { car: "Kia Carnival", years: "2021-", engine: "3.5", type: "oil", code: "26320-3N000", price: "" },

  { car: "Kia Cerato", years: "2019-2023", engine: "1.6/2.0", type: "oil", code: "26300-35505", price: "" },
  { car: "Kia Cerato", years: "2019-2023", engine: "1.6/2.0", type: "air", code: "28113-F2000", price: "" },

  { car: "Kia Rio", years: "2011-2023", engine: "1.4/1.6", type: "oil", code: "26300-35505", price: "" },

  { car: "Hyundai Sonata", years: "2020-", engine: "2.5", type: "oil", code: "26350-2S000", price: "" },
  { car: "Hyundai Sonata", years: "2020-", engine: "2.0/2.5", type: "air", code: "28113-L1000", price: "" },
  { car: "Hyundai Sonata", years: "2020-", engine: "2.0/2.5", type: "cabin", code: "97133-L1000", price: "" },

  { car: "Hyundai Elantra", years: "2017-2024", engine: "1.6/2.0", type: "oil", code: "26300-35505", price: "" },
  { car: "Hyundai Elantra", years: "2017-2020", engine: "1.6/2.0", type: "air", code: "28113-F2000", price: "" },

  { car: "Hyundai Tucson", years: "2022-", engine: "2.0", type: "air", code: "28113-N9000", price: "" },
  { car: "Hyundai Tucson", years: "2016-2020", engine: "2.0", type: "air", code: "28113-D3300", price: "" },

  { car: "Hyundai Santa Fe", years: "2021-2023", engine: "2.5", type: "oil", code: "26350-2S000", price: "" },
  { car: "Hyundai Santa Fe", years: "2021-2023", engine: "2.5", type: "cabin", code: "97133-L1000", price: "" },

  { car: "Hyundai Creta", years: "2016-2021", engine: "1.6/2.0", type: "oil", code: "26300-35505", price: "" },

  { car: "Toyota Camry", years: "2018-2024", engine: "2.5", type: "oil", code: "90915-YZZN1", price: "" },
  { car: "Toyota Camry", years: "2018-2024", engine: "2.5", type: "air", code: "17801-F0050", price: "" },
  { car: "Toyota Camry", years: "2018-2024", engine: "2.5", type: "cabin", code: "87139-0E040", price: "" },

  { car: "Toyota RAV4", years: "2019-2024", engine: "2.5", type: "air", code: "17801-F0050", price: "" },

  { car: "Toyota Corolla", years: "2009-2018", engine: "1.8", type: "oil", code: "04152-YZZA6", price: "" },
  { car: "Toyota Corolla", years: "2009-2018", engine: "1.8", type: "air", code: "17801-21050", price: "" },

  { car: "Toyota Land Cruiser", years: "2012-2021", engine: "4.6", type: "oil", code: "04152-YZZA4", price: "" },

  { car: "Lexus LX", years: "2008-2021", engine: "5.7", type: "oil", code: "04152-YZZA4", price: "" },

  { car: "Daewoo Matiz", years: "", engine: "0.8/1.0", type: "oil", code: "25183779", price: "" },
  { car: "Daewoo Matiz", years: "", engine: "0.8/1.0", type: "air", code: "96591485", price: "" },
  { car: "Daewoo Matiz", years: "", engine: "0.8/1.0", type: "fuel", code: "96444649", price: "" },

  { car: "Daewoo Nexia", years: "", engine: "1.5/1.6", type: "oil", code: "96395221", price: "" },
  { car: "Daewoo Nexia", years: "", engine: "1.5/1.6", type: "air", code: "96182220", price: "" },
  { car: "Daewoo Nexia", years: "", engine: "1.5", type: "fuel", code: "96130396", price: "" },
  { car: "Daewoo Nexia", years: "2008-2016", engine: "1.6", type: "fuel", code: "96444649", price: "" },

  { car: "Volkswagen Polo", years: "2010-2015", engine: "1.6", type: "oil", code: "03C115561H", price: "" },

  { car: "Mercedes-Benz E-Class", years: "2006-2018", engine: "3.0 дизель", type: "oil", code: "642 180 00 09", price: "" },

  { car: "Mercedes-Benz Sprinter", years: "2006-2018", engine: "3.0 дизель", type: "oil", code: "642 180 00 09", price: "" },
];

/* ---------- ниже код, менять не нужно ----------
   Что показать для фильтра: номера, подходящие к двигателю и году.
   Пока двигатель или год не выбраны, рядом с номером пишем, для каких он. */
window.AN_CODES = (cars, type, engine, year) => {
  const e = String(engine || "").toLowerCase().replace(",", "."), size = (e.match(/\d\.\d+/) || [""])[0];
  const kind = (s) => (/диз|diz|dies/.test(s) ? "d" : /гибр|gibr|hybr/.test(s) ? "h" : /газ|\bgaz|lpg/.test(s) ? "g" : "");
  const span = (r) => { const [a, b = a] = r.split("-"); return [+a, b ? +b : 9999]; };
  const seen = new Set();
  return window.AN_PARTS.filter((p) => {
    if (p.type !== type || !cars.includes(p.car)) return false;
    if (p.engine && size && !p.engine.split(/[^\d.]+/).includes(size)) return false;
    if (p.engine && e && kind(e) !== kind(p.engine)) return false;
    if (p.years && +year) { const [a, b] = span(p.years); if (+year < a || +year > b) return false; }
    const key = [p.code, p.engine, p.years].join("|"); // у двойных страниц одна строка на оба имени машины
    return !seen.has(key) && seen.add(key);
  });
};
window.AN_LABEL = (p, engine, year, uz) => {
  const from = p.years.endsWith("-") ? (uz ? p.years.slice(0, 4) + " yildan" : "с " + p.years.slice(0, 4)) : p.years.replace("-", "–");
  const who = [!engine && p.engine.replace(/\//g, " / ").replace("дизель", uz ? "dizel" : "дизель"), !+year && from].filter(Boolean).join(", ");
  return p.code + (who ? ` (${who})` : "") + (p.price ? " · " + p.price : "");
};
// несколько номеров идут с новой строки, скобки внутри себя не переносятся
window.AN_LINES = (labels) => labels.join("\n").replace(/ (?=[^(\n]*\))/g, "\u00a0").replace(/–/g, "\u2060–\u2060");
