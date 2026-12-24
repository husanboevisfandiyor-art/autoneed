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
  { car: "Chevrolet Cobalt", years: "", engine: "1.5", type: "fuel", code: "13586776", price: "" },
  { car: "Chevrolet Cobalt", years: "2013-", engine: "1.5", type: "trans", code: "24237508", price: "", gear: "автомат" },

  { car: "Chevrolet Gentra", years: "", engine: "1.5", type: "oil", code: "96985730", price: "" },
  { car: "Chevrolet Gentra", years: "", engine: "1.5", type: "air", code: "96553450", price: "" },
  { car: "Chevrolet Gentra", years: "", engine: "1.5", type: "cabin", code: "96554378", price: "" },
  { car: "Chevrolet Gentra", years: "", engine: "1.5", type: "fuel", code: "96444649", price: "" },
  { car: "Chevrolet Gentra", years: "2013-", engine: "1.5", type: "trans", code: "24237508", price: "", gear: "автомат" },

  { car: "Daewoo Gentra", years: "", engine: "1.5", type: "oil", code: "96985730", price: "" },
  { car: "Daewoo Gentra", years: "", engine: "1.5", type: "air", code: "96553450", price: "" },
  { car: "Daewoo Gentra", years: "", engine: "1.5", type: "cabin", code: "96554378", price: "" },
  { car: "Daewoo Gentra", years: "", engine: "1.5", type: "fuel", code: "96444649", price: "" },
  { car: "Daewoo Gentra", years: "2013-", engine: "1.5", type: "trans", code: "24237508", price: "", gear: "автомат" },

  { car: "Chevrolet Nexia 3", years: "", engine: "1.5", type: "oil", code: "96985730", price: "" },
  { car: "Chevrolet Nexia 3", years: "", engine: "1.5", type: "air", code: "42386928", price: "" },
  { car: "Chevrolet Nexia 3", years: "", engine: "", type: "cabin", code: "96539649", price: "" },
  { car: "Chevrolet Nexia 3", years: "", engine: "1.5", type: "fuel", code: "96537170", price: "" },

  { car: "Chevrolet Spark", years: "2010-", engine: "1.2/1.25", type: "oil", code: "96985730", price: "" },
  { car: "Chevrolet Spark", years: "2010-", engine: "1.2/1.25", type: "air", code: "96827723", price: "" },
  { car: "Chevrolet Spark", years: "2005-2010", engine: "0.8/1.0", type: "fuel", code: "96444649", price: "" },
  { car: "Chevrolet Spark", years: "2010-", engine: "1.0/1.2/1.25", type: "cabin", code: "95947238", price: "" },
  { car: "Chevrolet Spark", years: "2010-", engine: "1.0/1.2/1.25", type: "trans", code: "96567688", price: "", gear: "автомат" },

  { car: "Chevrolet Damas", years: "", engine: "0.8", type: "oil", code: "94599006", price: "" },
  { car: "Chevrolet Damas", years: "", engine: "0.8", type: "air", code: "94581621", price: "" },
  { car: "Chevrolet Damas", years: "", engine: "0.8", type: "fuel", code: "94581791", price: "" },

  { car: "Chevrolet Labo", years: "", engine: "0.8", type: "oil", code: "94599006", price: "" },
  { car: "Chevrolet Labo", years: "", engine: "0.8", type: "air", code: "94581621", price: "" },
  { car: "Chevrolet Labo", years: "", engine: "0.8", type: "fuel", code: "94581791", price: "" },

  { car: "Daewoo Damas", years: "", engine: "0.8", type: "oil", code: "94599006", price: "" },
  { car: "Daewoo Damas", years: "", engine: "0.8", type: "air", code: "94581621", price: "" },
  { car: "Daewoo Damas", years: "", engine: "0.8", type: "fuel", code: "94581791", price: "" },

  { car: "Daewoo Labo", years: "", engine: "0.8", type: "oil", code: "94599006", price: "" },
  { car: "Daewoo Labo", years: "", engine: "0.8", type: "air", code: "94581621", price: "" },
  { car: "Daewoo Labo", years: "", engine: "0.8", type: "fuel", code: "94581791", price: "" },

  { car: "Chevrolet Lacetti", years: "", engine: "1.4/1.6", type: "oil", code: "96879797", price: "" },

  { car: "Daewoo Lacetti", years: "", engine: "1.4/1.6", type: "oil", code: "96879797", price: "" },

  { car: "Chevrolet Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "air", code: "96553450", price: "" },
  { car: "Chevrolet Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "cabin", code: "96554378", price: "" },
  { car: "Chevrolet Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "fuel", code: "96444649", price: "" },
  { car: "Chevrolet Lacetti", years: "2013-", engine: "1.5", type: "trans", code: "24237508", price: "", gear: "автомат" },
  { car: "Chevrolet Lacetti", years: "2004-2013", engine: "1.4/1.6", type: "trans", code: "93741509", price: "", gear: "автомат" },

  { car: "Daewoo Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "air", code: "96553450", price: "" },
  { car: "Daewoo Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "cabin", code: "96554378", price: "" },
  { car: "Daewoo Lacetti", years: "", engine: "1.4/1.5/1.6/1.8", type: "fuel", code: "96444649", price: "" },
  { car: "Daewoo Lacetti", years: "2004-2013", engine: "1.4/1.6", type: "trans", code: "93741509", price: "", gear: "автомат" },

  { car: "Chevrolet Onix", years: "2020-", engine: "1.2", type: "oil", code: "12706595", price: "" },
  { car: "Chevrolet Onix", years: "2020-", engine: "1.2", type: "air", code: "26241944", price: "" },
  { car: "Chevrolet Onix", years: "2020-", engine: "1.2", type: "cabin", code: "13508023", price: "" },

  { car: "Chevrolet Tracker", years: "2020-", engine: "1.2", type: "oil", code: "12706595", price: "" },
  { car: "Chevrolet Tracker", years: "2020-", engine: "1.2", type: "air", code: "26241944", price: "" },
  { car: "Chevrolet Tracker", years: "2020-", engine: "1.2", type: "cabin", code: "13508023", price: "" },
  { car: "Chevrolet Tracker", years: "2020-", engine: "1.2", type: "trans", code: "24268086", price: "", gear: "автомат" },

  { car: "Chevrolet Captiva", years: "2011-2018", engine: "2.4", type: "oil", code: "12605566", price: "" },
  { car: "Chevrolet Captiva", years: "2006-2011", engine: "2.4", type: "air", code: "96628890", price: "" },
  { car: "Chevrolet Captiva", years: "2019-", engine: "1.5", type: "air", code: "23909020", price: "" },
  { car: "Chevrolet Captiva", years: "2019-", engine: "1.5", type: "cabin", code: "23889973", price: "" },
  { car: "Chevrolet Captiva", years: "2011-2018", engine: "2.4/3.0", type: "trans", code: "24230708", price: "", gear: "автомат" },
  { car: "Chevrolet Captiva", years: "2006-2010", engine: "2.0 дизель", type: "fuel", code: "96629454", price: "" },
  { car: "Chevrolet Captiva", years: "2011-2012", engine: "2.2 дизель", type: "fuel", code: "95492920", price: "" },

  { car: "Chevrolet Malibu", years: "2016-", engine: "1.5", type: "oil", code: "12706595", price: "" },
  { car: "Chevrolet Malibu", years: "2016-", engine: "1.5", type: "air", code: "23430312", price: "" },
  { car: "Chevrolet Malibu", years: "2016-", engine: "1.5/2.0", type: "cabin", code: "13508023", price: "" },
  { car: "Chevrolet Malibu", years: "2012-2016", engine: "2.4", type: "oil", code: "12605566", price: "" },
  { car: "Chevrolet Malibu", years: "2017-2022", engine: "2.0", type: "trans", code: "24297793", price: "", gear: "автомат" },

  { car: "Chevrolet Equinox", years: "2018-2024", engine: "1.5", type: "oil", code: "12706595", price: "" },
  { car: "Chevrolet Equinox", years: "2018-2024", engine: "1.5/2.0", type: "air", code: "23279657", price: "" },
  { car: "Chevrolet Equinox", years: "2018-2024", engine: "1.5/2.0", type: "cabin", code: "13508023", price: "" },
  { car: "Chevrolet Equinox", years: "2018-2020", engine: "2.0", type: "trans", code: "24297793", price: "", gear: "автомат" },

  { car: "Chevrolet Trailblazer", years: "2021-", engine: "1.3", type: "oil", code: "55495105", price: "" },
  { car: "Chevrolet Trailblazer", years: "2021-", engine: "1.2/1.3", type: "air", code: "42712666", price: "" },
  { car: "Chevrolet Trailblazer", years: "2021-", engine: "1.2/1.3", type: "cabin", code: "13508023", price: "" },
  { car: "Chevrolet Trailblazer", years: "2012-2020", engine: "2.8 дизель", type: "fuel", code: "52100212", price: "" },
  { car: "Chevrolet Trailblazer", years: "2012-2020", engine: "3.6", type: "trans", code: "24236933", price: "", gear: "автомат" },
  { car: "Chevrolet Trailblazer", years: "2012-2020", engine: "2.8 дизель", type: "trans", code: "24236933", price: "", gear: "автомат" },

  { car: "Chevrolet Traverse", years: "2011-2024", engine: "3.6", type: "oil", code: "12735811", price: "" },
  { car: "Chevrolet Traverse", years: "2018-2023", engine: "3.6", type: "air", code: "23321606", price: "" },
  { car: "Chevrolet Traverse", years: "2018-2023", engine: "3.6", type: "cabin", code: "13508023", price: "" },
  { car: "Chevrolet Traverse", years: "2018-2023", engine: "3.6", type: "trans", code: "24297793", price: "", gear: "автомат" },
  { car: "Chevrolet Traverse", years: "2024-", engine: "2.5", type: "trans", code: "24297793", price: "", gear: "автомат" },

  { car: "Chevrolet Tahoe", years: "2014-2024", engine: "5.3/6.2", type: "oil", code: "12735811", price: "" },
  { car: "Chevrolet Tahoe", years: "2021-", engine: "5.3/6.2", type: "air", code: "84121219", price: "" },
  { car: "Chevrolet Tahoe", years: "2015-2020", engine: "5.3/6.2", type: "air", code: "22845992", price: "" },
  { car: "Chevrolet Tahoe", years: "2015-2020", engine: "", type: "cabin", code: "84977005", price: "" },
  { car: "Chevrolet Tahoe", years: "2021-", engine: "", type: "cabin", code: "13508023", price: "" },
  { car: "Chevrolet Tahoe", years: "2009-2020", engine: "5.3", type: "trans", code: "24236933", price: "", gear: "автомат" },
  { car: "Chevrolet Tahoe", years: "2018-2020", engine: "6.2", type: "trans", code: "24291343", price: "", gear: "автомат" },
  { car: "Chevrolet Tahoe", years: "2021-", engine: "5.3/6.2", type: "trans", code: "24294355", price: "", gear: "автомат" },
  { car: "Chevrolet Tahoe", years: "2021-", engine: "3.0 дизель", type: "trans", code: "24294355", price: "", gear: "автомат" },
  { car: "Chevrolet Tahoe", years: "2021-", engine: "3.0 дизель", type: "fuel", code: "13539108", price: "" },

  { car: "Chevrolet Orlando", years: "2011-2018", engine: "1.8", type: "oil", code: "93185674", price: "" },
  { car: "Chevrolet Orlando", years: "2011-2018", engine: "1.8", type: "air", code: "13272717", price: "" },
  { car: "Chevrolet Orlando", years: "2011-2018", engine: "1.8", type: "cabin", code: "13271190", price: "" },
  { car: "Chevrolet Orlando", years: "2011-2018", engine: "2.0 дизель", type: "fuel", code: "13263262", price: "" },
  { car: "Chevrolet Orlando", years: "2011-2018", engine: "1.8", type: "trans", code: "24237508", price: "", gear: "автомат", box: "6T30" },
  { car: "Chevrolet Orlando", years: "2011-2018", engine: "1.8", type: "trans", code: "24230708", price: "", gear: "автомат", box: "6T40" },

  { car: "Chevrolet Cruze", years: "2009-2015", engine: "1.8", type: "oil", code: "93185674", price: "" },
  { car: "Chevrolet Cruze", years: "2009-2015", engine: "1.6/1.8", type: "air", code: "13272717", price: "" },
  { car: "Chevrolet Cruze", years: "2009-2015", engine: "1.6/1.8", type: "cabin", code: "13271190", price: "" },
  { car: "Chevrolet Cruze", years: "2009-2015", engine: "2.0 дизель", type: "fuel", code: "13263262", price: "" },
  { car: "Chevrolet Cruze", years: "2009-2015", engine: "1.6/1.8", type: "trans", code: "24237508", price: "", gear: "автомат", box: "6T30" },
  { car: "Chevrolet Cruze", years: "2009-2015", engine: "1.6/1.8", type: "trans", code: "24230708", price: "", gear: "автомат", box: "6T40" },

  { car: "Chevrolet Epica", years: "2005-2011", engine: "2.0/2.5", type: "fuel", code: "96444649", price: "" },
  { car: "Chevrolet Epica", years: "", engine: "2.0/2.5", type: "air", code: "96328718", price: "" },
  { car: "Chevrolet Epica", years: "", engine: "", type: "cabin", code: "96327366", price: "" },
  { car: "Chevrolet Epica", years: "2006-2012", engine: "2.0/2.5", type: "trans", code: "93743025", price: "", gear: "автомат", box: "5" },
  { car: "Chevrolet Epica", years: "2006-2012", engine: "2.0/2.5", type: "trans", code: "24230708", price: "", gear: "автомат", box: "6" },

  { car: "Chevrolet Aveo", years: "2005-2011", engine: "1.4", type: "oil", code: "96879797", price: "" },
  { car: "Chevrolet Aveo", years: "2005-2011", engine: "1.2/1.4", type: "fuel", code: "96537170", price: "" },
  { car: "Chevrolet Aveo", years: "2006-2011", engine: "1.2/1.4/1.6", type: "air", code: "96536696", price: "" },
  { car: "Chevrolet Aveo", years: "2006-2011", engine: "", type: "cabin", code: "96539649", price: "" },
  { car: "Chevrolet Aveo", years: "2004-2011", engine: "1.6", type: "trans", code: "93741509", price: "", gear: "автомат" },
  { car: "Chevrolet Aveo", years: "2012-2015", engine: "1.6", type: "trans", code: "24237508", price: "", gear: "автомат" },

  { car: "Chevrolet Monza", years: "2019-", engine: "1.0/1.3", type: "oil", code: "24113717", price: "" },
  { car: "Chevrolet Monza", years: "2019-", engine: "1.0/1.3", type: "air", code: "26694183", price: "" },
  { car: "Chevrolet Monza", years: "2019-", engine: "1.0/1.3", type: "cabin", code: "13271191", price: "" },

  { car: "BYD Song Plus DM-i", years: "", engine: "1.5 гибрид", type: "oil", code: "473QA-1017010", price: "" },
  { car: "BYD Song Plus DM-i", years: "", engine: "1.5 гибрид", type: "air", code: "13011363-00", price: "" },
  { car: "BYD Song Plus DM-i", years: "", engine: "1.5 гибрид", type: "cabin", code: "SA2FC-8121211-E1", price: "" },

  { car: "BYD Yuan Up", years: "", engine: "", type: "cabin", code: "EM2E-8121211E", price: "" },

  { car: "BYD Song Pro DM-i", years: "", engine: "1.5 гибрид", type: "oil", code: "473QA-1017010", price: "" },
  { car: "BYD Song Pro DM-i", years: "", engine: "1.5 гибрид", type: "air", code: "13011363-00", price: "" },
  { car: "BYD Song Pro DM-i", years: "", engine: "1.5 гибрид", type: "cabin", code: "SA2FC-8121211-E1", price: "" },

  { car: "BYD Chazor", years: "", engine: "1.5 гибрид", type: "oil", code: "473QA-1017010", price: "" },
  { car: "BYD Chazor", years: "", engine: "1.5 гибрид", type: "cabin", code: "HAD-8121211", price: "" },
  { car: "BYD Chazor", years: "", engine: "1.5 гибрид", type: "air", code: "13011363-00", price: "" },

  { car: "BYD Qin Plus DM-i", years: "", engine: "1.5 гибрид", type: "oil", code: "473QA-1017010", price: "" },
  { car: "BYD Qin Plus DM-i", years: "", engine: "1.5 гибрид", type: "air", code: "13011363-00", price: "" },
  { car: "BYD Qin Plus DM-i", years: "", engine: "1.5 гибрид", type: "cabin", code: "HAD-8121211", price: "" },

  { car: "BYD Han DM-i", years: "", engine: "1.5 гибрид", type: "oil", code: "473QA-1017010", price: "" },
  { car: "BYD Han DM-i", years: "2022-", engine: "", type: "cabin", code: "HCE-8121211F-E1", price: "" },
  { car: "BYD Han DM-i", years: "2022-", engine: "1.5 гибрид", type: "air", code: "13708293-00", price: "" },

  { car: "BYD Tang DM-i", years: "", engine: "1.5 гибрид", type: "oil", code: "473QA-1017010", price: "" },
  { car: "BYD Tang DM-i", years: "", engine: "1.5 гибрид", type: "cabin", code: "ST-8121211E-E1", price: "" },
  { car: "BYD Tang DM-i", years: "2021-", engine: "1.5 гибрид", type: "air", code: "TA5-1109210", price: "" },

  { car: "Kia K5", years: "2020-", engine: "2.5", type: "oil", code: "26350-2S000", price: "" },
  { car: "Kia K5", years: "2020-", engine: "2.0/2.5", type: "air", code: "28113-L1000", price: "" },
  { car: "Kia K5", years: "2020-", engine: "2.0/2.5", type: "cabin", code: "97133-L1000", price: "" },
  { car: "Kia K5", years: "2020-", engine: "2.5", type: "fuel", code: "31112-L1000", price: "" },

  { car: "Kia K3", years: "2019-", engine: "1.6", type: "oil", code: "26300-35505", price: "" },
  { car: "Kia K3", years: "2019-2022", engine: "1.6", type: "air", code: "28113-F2000", price: "" },
  { car: "Kia K3", years: "2019-2022", engine: "", type: "cabin", code: "97133-F2000", price: "" },

  { car: "Kia Sportage", years: "2022-", engine: "2.0/2.5", type: "air", code: "28113-N9000", price: "" },
  { car: "Kia Sportage", years: "2016-2021", engine: "2.0", type: "air", code: "28113-D3300", price: "" },
  { car: "Kia Sportage", years: "2022-", engine: "2.5", type: "oil", code: "26350-2S000", price: "" },
  { car: "Kia Sportage", years: "2016-2021", engine: "2.0", type: "oil", code: "26300-35505", price: "" },
  { car: "Kia Sportage", years: "2022-", engine: "", type: "cabin", code: "97133-L1000", price: "" },
  { car: "Kia Sportage", years: "2016-2021", engine: "", type: "cabin", code: "97133-D3200", price: "" },
  { car: "Kia Sportage", years: "2022-", engine: "2.5", type: "fuel", code: "31112-L1000", price: "" },
  { car: "Kia Sportage", years: "2010-2015", engine: "2.0/2.4", type: "trans", code: "46321-26000", price: "", gear: "автомат" },
  { car: "Kia Sportage", years: "2023-", engine: "2.5", type: "trans", code: "46321-4G350", price: "", gear: "автомат", not: "турбо" },

  { car: "Kia Sorento", years: "2021-", engine: "2.5", type: "oil", code: "26350-2S000", price: "" },
  { car: "Kia Sorento", years: "2021-", engine: "2.5", type: "cabin", code: "97133-L1000", price: "" },
  { car: "Kia Sorento", years: "2021-", engine: "2.5", type: "fuel", code: "31112-L1000", price: "" },
  { car: "Kia Sorento", years: "2010-2018", engine: "2.4", type: "trans", code: "46321-26000", price: "", gear: "автомат" },
  { car: "Kia Sorento", years: "2021-", engine: "2.5", type: "trans", code: "46321-4G350", price: "", gear: "автомат", not: "турбо" },
  { car: "Kia Sorento", years: "2021-", engine: "2.5", type: "air", code: "28113-L1000", price: "" },

  { car: "Kia Seltos", years: "2020-", engine: "1.6/2.0", type: "oil", code: "26300-35505", price: "" },
  { car: "Kia Seltos", years: "2021-", engine: "2.0", type: "air", code: "28113-Q5000", price: "" },
  { car: "Kia Seltos", years: "2021-", engine: "", type: "cabin", code: "97133-J9000", price: "" },
  { car: "Kia Seltos", years: "2020-", engine: "1.6/2.0", type: "fuel", code: "31112-F9000", price: "" },
  { car: "Kia Seltos", years: "2021-", engine: "2.0", type: "trans", code: "48149-2H000", price: "", gear: "вариатор" },

  { car: "Kia Sonet", years: "2020-", engine: "1.5", type: "oil", code: "26350-2M000", price: "" },
  { car: "Kia Sonet", years: "2024-", engine: "1.5", type: "air", code: "28113-Q5000", price: "" },
  { car: "Kia Sonet", years: "2020-", engine: "1.5", type: "cabin", code: "97133-D1000", price: "" },

  { car: "Kia Carnival", years: "2021-", engine: "3.5", type: "oil", code: "26320-3N000", price: "" },
  { car: "Kia Carnival", years: "2021-", engine: "3.5", type: "air", code: "28113-L1000", price: "" },
  { car: "Kia Carnival", years: "2021-", engine: "3.5", type: "cabin", code: "97133-R0000", price: "" },
  { car: "Kia Carnival", years: "2021-", engine: "3.5", type: "fuel", code: "31112-L1000", price: "" },
  { car: "Kia Carnival", years: "2021-", engine: "3.5", type: "trans", code: "46321-4G100", price: "", gear: "автомат" },

  { car: "Kia Cerato", years: "2019-2023", engine: "1.6/2.0", type: "oil", code: "26300-35505", price: "" },
  { car: "Kia Cerato", years: "2019-2023", engine: "1.6/2.0", type: "air", code: "28113-F2000", price: "" },
  { car: "Kia Cerato", years: "2019-2023", engine: "1.6/2.0", type: "cabin", code: "97133-F2000", price: "" },
  { car: "Kia Cerato", years: "2019-2023", engine: "2.0", type: "fuel", code: "31112-C9000", price: "" },
  { car: "Kia Cerato", years: "2011-2016", engine: "1.6/2.0", type: "trans", code: "46321-26000", price: "", gear: "автомат" },
  { car: "Kia Cerato", years: "2017-2018", engine: "2.0", type: "trans", code: "46321-2F000", price: "", gear: "автомат" },

  { car: "Kia Rio", years: "2011-2023", engine: "1.4/1.6", type: "oil", code: "26300-35505", price: "" },
  { car: "Kia Rio", years: "2011-2017", engine: "1.4/1.6", type: "air", code: "28113-1R100", price: "" },
  { car: "Kia Rio", years: "2011-2017", engine: "1.4/1.6", type: "cabin", code: "97133-4L000", price: "" },
  { car: "Kia Rio", years: "2011-2016", engine: "1.4/1.6", type: "fuel", code: "31112-1R000", price: "" },
  { car: "Kia Rio", years: "2018-2023", engine: "1.4/1.6", type: "fuel", code: "31112-F9000", price: "" },
  { car: "Kia Rio", years: "2012-2017", engine: "1.6", type: "trans", code: "46321-26000", price: "", gear: "автомат" },

  { car: "Kia K8", years: "2021-", engine: "2.5", type: "oil", code: "26350-2S000", price: "" },
  { car: "Kia K8", years: "2021-", engine: "3.5", type: "oil", code: "26320-3N000", price: "" },
  { car: "Kia K8", years: "2021-", engine: "1.6 гибрид", type: "oil", code: "26350-2M000", price: "" },
  { car: "Kia K8", years: "2021-", engine: "2.5/3.5", type: "air", code: "28113-L1000", price: "" },
  { car: "Kia K8", years: "2021-", engine: "1.6 гибрид", type: "air", code: "28113-L5100", price: "" },
  { car: "Kia K8", years: "2021-", engine: "", type: "cabin", code: "97133-L1100", price: "" },
  { car: "Kia K8", years: "2021-", engine: "3.5", type: "trans", code: "46321-4G100", price: "", gear: "автомат" },
  { car: "Kia K8", years: "2021-", engine: "3.5", type: "fuel", code: "31112-L1000", price: "" },

  { car: "Kia Bongo", years: "2012-", engine: "2.5 дизель", type: "oil", code: "26330-4X000", price: "" },
  { car: "Kia Bongo", years: "2012-", engine: "2.5 дизель", type: "fuel", code: "31922-4H001", price: "" },
  { car: "Kia Bongo", years: "2004-", engine: "", type: "cabin", code: "97619-4E000", price: "" },
  { car: "Kia Bongo", years: "2008-", engine: "2.5/2.9 дизель", type: "air", code: "28113-4E500", price: "" },

  { car: "Hyundai Sonata", years: "2020-", engine: "2.5", type: "oil", code: "26350-2S000", price: "" },
  { car: "Hyundai Sonata", years: "2020-", engine: "2.0/2.5", type: "air", code: "28113-L1000", price: "" },
  { car: "Hyundai Sonata", years: "2020-", engine: "2.0/2.5", type: "cabin", code: "97133-L1000", price: "" },
  { car: "Hyundai Sonata", years: "2020-", engine: "2.0/2.5", type: "fuel", code: "31112-L1000", price: "" },
  { car: "Hyundai Sonata", years: "2011-2019", engine: "2.4", type: "trans", code: "46321-26000", price: "", gear: "автомат" },

  { car: "Hyundai Elantra", years: "2017-2024", engine: "1.6/2.0", type: "oil", code: "26300-35505", price: "" },
  { car: "Hyundai Elantra", years: "2017-2020", engine: "1.6/2.0", type: "air", code: "28113-F2000", price: "" },
  { car: "Hyundai Elantra", years: "2021-2023", engine: "2.0", type: "air", code: "28113-AA100", price: "" },
  { car: "Hyundai Elantra", years: "2017-2020", engine: "1.6/2.0", type: "cabin", code: "97133-F2000", price: "" },
  { car: "Hyundai Elantra", years: "2021-2024", engine: "1.6/2.0", type: "cabin", code: "97133-L1000", price: "" },
  { car: "Hyundai Elantra", years: "2017-2020", engine: "2.0", type: "fuel", code: "31112-C9000", price: "" },
  { car: "Hyundai Elantra", years: "2021-2024", engine: "2.0", type: "fuel", code: "31112-L1000", price: "" },
  { car: "Hyundai Elantra", years: "2011-2015", engine: "1.6/2.0", type: "trans", code: "46321-26000", price: "", gear: "автомат" },
  { car: "Hyundai Elantra", years: "2016-2020", engine: "1.6/2.0", type: "trans", code: "46321-2F000", price: "", gear: "автомат" },

  { car: "Hyundai Tucson", years: "2022-", engine: "2.0", type: "air", code: "28113-N9000", price: "" },
  { car: "Hyundai Tucson", years: "2016-2020", engine: "2.0", type: "air", code: "28113-D3300", price: "" },
  { car: "Hyundai Tucson", years: "2016-2020", engine: "2.0", type: "oil", code: "26300-35505", price: "" },
  { car: "Hyundai Tucson", years: "2022-", engine: "", type: "cabin", code: "97133-L1000", price: "" },
  { car: "Hyundai Tucson", years: "2016-2020", engine: "", type: "cabin", code: "97133-D3200", price: "" },
  { car: "Hyundai Tucson", years: "2016-2020", engine: "2.0 дизель", type: "fuel", code: "31922-D3900", price: "" },
  { car: "Hyundai Tucson", years: "2010-2015", engine: "2.0/2.4", type: "trans", code: "46321-26000", price: "", gear: "автомат" },

  { car: "Hyundai Santa Fe", years: "2021-2023", engine: "2.5", type: "oil", code: "26350-2S000", price: "" },
  { car: "Hyundai Santa Fe", years: "2021-2023", engine: "2.5", type: "cabin", code: "97133-L1000", price: "" },
  { car: "Hyundai Santa Fe", years: "2021-2023", engine: "2.5", type: "air", code: "28113-L1000", price: "" },
  { car: "Hyundai Santa Fe", years: "2021-2023", engine: "2.5", type: "fuel", code: "31112-L1000", price: "" },
  { car: "Hyundai Santa Fe", years: "2018-2020", engine: "2.2 дизель", type: "fuel", code: "31920-S1900", price: "" },
  { car: "Hyundai Santa Fe", years: "2021-2023", engine: "2.5", type: "trans", code: "46321-4G300", price: "", gear: "автомат", not: "турбо" },

  { car: "Hyundai Creta", years: "2016-2021", engine: "1.6/2.0", type: "oil", code: "26300-35505", price: "" },
  { car: "Hyundai Creta", years: "2016-2021", engine: "1.6/2.0", type: "air", code: "28113-M4000", price: "" },
  { car: "Hyundai Creta", years: "2016-2021", engine: "1.6/2.0", type: "cabin", code: "97133-D1000", price: "" },
  { car: "Hyundai Creta", years: "2016-2020", engine: "1.6/2.0", type: "fuel", code: "31112-C9100", price: "" },
  { car: "Hyundai Creta", years: "2022-", engine: "1.6/2.0", type: "fuel", code: "31112-F9000", price: "" },
  { car: "Hyundai Creta", years: "2016-2021", engine: "1.6/2.0", type: "trans", code: "46321-26000", price: "", gear: "автомат" },

  { car: "Hyundai Mufasa", years: "2023-", engine: "2.0", type: "oil", code: "26350-2J001", price: "" },
  { car: "Hyundai Mufasa", years: "2023-", engine: "2.0", type: "air", code: "28113-L4400", price: "" },

  { car: "Hyundai Accent", years: "2011-2017", engine: "1.4/1.6", type: "oil", code: "26300-35505", price: "" },
  { car: "Hyundai Accent", years: "2011-2017", engine: "1.4/1.6", type: "air", code: "28113-1R100", price: "" },
  { car: "Hyundai Accent", years: "2011-2017", engine: "1.4/1.6", type: "cabin", code: "97133-4L000", price: "" },
  { car: "Hyundai Accent", years: "2011-2017", engine: "1.4/1.6", type: "fuel", code: "31112-1R000", price: "" },
  { car: "Hyundai Accent", years: "2011-2017", engine: "1.6", type: "trans", code: "46321-26000", price: "", gear: "автомат" },

  { car: "Hyundai Palisade", years: "2019-2024", engine: "3.8", type: "air", code: "28113-A9100", price: "" },
  { car: "Hyundai Palisade", years: "2019-2024", engine: "3.8", type: "cabin", code: "97133-S8000", price: "" },
  { car: "Hyundai Palisade", years: "2019-2024", engine: "2.2 дизель", type: "fuel", code: "31920-S1900", price: "" },
  { car: "Hyundai Palisade", years: "2020-", engine: "3.8", type: "trans", code: "46321-4G300", price: "", gear: "автомат" },

  { car: "Hyundai Staria", years: "2021-", engine: "3.5", type: "air", code: "28113-N9000", price: "" },
  { car: "Hyundai Staria", years: "2021-", engine: "", type: "cabin", code: "97133-L1000", price: "" },
  { car: "Hyundai Staria", years: "2021-", engine: "2.2 дизель", type: "fuel", code: "31922-CG900", price: "" },
  { car: "Hyundai Staria", years: "2021-", engine: "3.5", type: "trans", code: "46321-4G100", price: "", gear: "автомат" },

  { car: "Hyundai Porter", years: "2012-", engine: "2.5 дизель", type: "oil", code: "26330-4X000", price: "" },
  { car: "Hyundai Porter", years: "2012-", engine: "2.5 дизель", type: "air", code: "28113-4F000", price: "" },
  { car: "Hyundai Porter", years: "2012-", engine: "2.5 дизель", type: "fuel", code: "31922-4H001", price: "" },
  { car: "Hyundai Porter", years: "2004-", engine: "", type: "cabin", code: "97133-4F000", price: "" },
  { car: "Hyundai Porter", years: "2012-", engine: "2.5 дизель", type: "trans", code: "46240-4C000", price: "", gear: "автомат" },

  { car: "Hyundai H-1", years: "2008-2021", engine: "2.5 дизель", type: "oil", code: "26330-4X000", price: "" },
  { car: "Hyundai H-1", years: "2008-2021", engine: "", type: "air", code: "28113-4H000", price: "" },
  { car: "Hyundai H-1", years: "2008-2021", engine: "", type: "cabin", code: "97133-4H000", price: "" },
  { car: "Hyundai H-1", years: "2008-2021", engine: "2.5 дизель", type: "fuel", code: "31922-4H001", price: "" },
  { car: "Hyundai H-1", years: "2007-", engine: "2.5 дизель", type: "trans", code: "46240-4C000", price: "", gear: "автомат" },

  { car: "Toyota Camry", years: "2018-2024", engine: "2.5", type: "oil", code: "90915-YZZN1", price: "" },
  { car: "Toyota Camry", years: "2018-2024", engine: "2.5", type: "air", code: "17801-F0050", price: "" },
  { car: "Toyota Camry", years: "2018-2024", engine: "2.5", type: "cabin", code: "87139-0E040", price: "" },
  { car: "Toyota Camry", years: "2010-2017", engine: "2.5", type: "trans", code: "35330-73010", price: "", gear: "автомат" },
  { car: "Toyota Camry", years: "2007-2017", engine: "3.5", type: "trans", code: "35330-48020", price: "", gear: "автомат" },
  { car: "Toyota Camry", years: "2018-2024", engine: "2.5/3.5", type: "trans", code: "35330-06020", price: "", gear: "автомат" },
  { car: "Toyota Camry", years: "2011-2017", engine: "2.0/2.5", type: "fuel", code: "77024-33090", price: "" },
  { car: "Toyota Camry", years: "2018-2024", engine: "2.5/3.5", type: "fuel", code: "77024-06300", price: "", box: "сборка США" },

  { car: "Toyota RAV4", years: "2019-2024", engine: "2.5", type: "air", code: "17801-F0050", price: "" },
  { car: "Toyota RAV4", years: "2019-2024", engine: "2.5", type: "oil", code: "90915-YZZN1", price: "" },
  { car: "Toyota RAV4", years: "2019-2024", engine: "", type: "cabin", code: "87139-58010", price: "" },
  { car: "Toyota RAV4", years: "2013-2018", engine: "2.5", type: "trans", code: "35330-73010", price: "", gear: "автомат" },
  { car: "Toyota RAV4", years: "2019-", engine: "2.5", type: "trans", code: "35330-06020", price: "", gear: "автомат" },
  { car: "Toyota RAV4", years: "2009-2018", engine: "2.5", type: "fuel", code: "77024-42070", price: "", box: "сборка Япония" },
  { car: "Toyota RAV4", years: "2009-2018", engine: "2.5", type: "fuel", code: "77024-0R010", price: "", box: "сборка Канада" },
  { car: "Toyota RAV4", years: "2019-2024", engine: "2.5", type: "fuel", code: "77024-0R040", price: "" },

  { car: "Toyota Corolla", years: "2009-2018", engine: "1.8", type: "oil", code: "04152-YZZA6", price: "" },
  { car: "Toyota Corolla", years: "2009-2018", engine: "1.8", type: "air", code: "17801-21050", price: "" },
  { car: "Toyota Corolla", years: "2009-2018", engine: "", type: "cabin", code: "87139-50100", price: "" },
  { car: "Toyota Corolla", years: "2020-", engine: "", type: "cabin", code: "87139-58010", price: "" },
  { car: "Toyota Corolla", years: "2013-2022", engine: "1.6", type: "trans", code: "35330-12050", price: "", gear: "вариатор" },
  { car: "Toyota Corolla", years: "2014-2018", engine: "1.8", type: "trans", code: "35330-12050", price: "", gear: "вариатор" },
  { car: "Toyota Corolla", years: "2014-2019", engine: "1.8", type: "fuel", code: "77024-02230", price: "" },

  { car: "Toyota Land Cruiser", years: "2012-2021", engine: "4.6", type: "oil", code: "04152-YZZA4", price: "" },
  { car: "Toyota Land Cruiser", years: "2008-2021", engine: "", type: "cabin", code: "87139-50100", price: "" },
  { car: "Toyota Land Cruiser", years: "2008-2021", engine: "4.5 дизель", type: "air", code: "17801-51020", price: "" },
  { car: "Toyota Land Cruiser", years: "2008-2021", engine: "4.5 дизель", type: "fuel", code: "23390-51070", price: "" },
  { car: "Toyota Land Cruiser", years: "2012-2014", engine: "4.6", type: "trans", code: "35330-60060", price: "", gear: "автомат" },
  { car: "Toyota Land Cruiser", years: "2008-2014", engine: "4.5 дизель", type: "trans", code: "35330-60060", price: "", gear: "автомат" },

  { car: "Toyota Land Cruiser Prado", years: "2010-2023", engine: "2.7", type: "oil", code: "90915-YZZD2", price: "" },
  { car: "Toyota Land Cruiser Prado", years: "2015-2023", engine: "2.8 дизель", type: "oil", code: "90915-YZZD2", price: "" },
  { car: "Toyota Land Cruiser Prado", years: "2010-2013", engine: "2.7", type: "air", code: "17801-30040", price: "" },
  { car: "Toyota Land Cruiser Prado", years: "2010-2023", engine: "", type: "cabin", code: "87139-50100", price: "" },
  { car: "Toyota Land Cruiser Prado", years: "2015-2023", engine: "2.8 дизель", type: "fuel", code: "23390-36760", price: "" },
  { car: "Toyota Land Cruiser Prado", years: "2010-2023", engine: "2.7/4.0", type: "fuel", code: "23300-31160", price: "" },
  { car: "Toyota Land Cruiser Prado", years: "2009-2014", engine: "2.7", type: "trans", code: "35330-60030", price: "", gear: "автомат" },
  { car: "Toyota Land Cruiser Prado", years: "2009-2014", engine: "4.0", type: "trans", code: "35330-60050", price: "", gear: "автомат" },
  { car: "Toyota Land Cruiser Prado", years: "2015-2023", engine: "2.7/4.0", type: "trans", code: "35330-71010", price: "", gear: "автомат" },
  { car: "Toyota Land Cruiser Prado", years: "2015-2023", engine: "2.8 дизель", type: "trans", code: "35330-71010", price: "", gear: "автомат" },

  { car: "Toyota Highlander", years: "2008-2023", engine: "3.5", type: "oil", code: "04152-YZZA1", price: "" },
  { car: "Toyota Highlander", years: "2020-2024", engine: "2.5 гибрид", type: "oil", code: "90915-YZZN1", price: "" },
  { car: "Toyota Highlander", years: "2014-2019", engine: "3.5", type: "air", code: "17801-0P051", price: "" },
  { car: "Toyota Highlander", years: "2008-2019", engine: "", type: "cabin", code: "87139-50100", price: "" },
  { car: "Toyota Highlander", years: "2020-", engine: "", type: "cabin", code: "87139-58010", price: "" },
  { car: "Toyota Highlander", years: "2021-", engine: "2.5 гибрид", type: "fuel", code: "77024-0R050", price: "" },
  { car: "Toyota Highlander", years: "2008-2013", engine: "3.5", type: "trans", code: "35330-08010", price: "", gear: "автомат" },
  { car: "Toyota Highlander", years: "2014-2015", engine: "3.5", type: "trans", code: "35330-48020", price: "", gear: "автомат" },
  { car: "Toyota Highlander", years: "2017-2022", engine: "3.5", type: "trans", code: "35330-06020", price: "", gear: "автомат" },
  { car: "Toyota Highlander", years: "2009-2019", engine: "2.7", type: "trans", code: "35330-73010", price: "", gear: "автомат" },
  { car: "Toyota Highlander", years: "2023-", engine: "2.4", type: "trans", code: "35330-06020", price: "", gear: "автомат" },

  { car: "Toyota Hilux", years: "2015-", engine: "2.7", type: "oil", code: "90915-YZZD2", price: "" },
  { car: "Toyota Hilux", years: "2015-", engine: "2.4/2.8 дизель", type: "oil", code: "90915-YZZD2", price: "" },
  { car: "Toyota Hilux", years: "2015-", engine: "2.4/2.8 дизель", type: "air", code: "17801-0L040", price: "" },
  { car: "Toyota Hilux", years: "2015-", engine: "", type: "cabin", code: "87139-0K070", price: "" },
  { car: "Toyota Hilux", years: "2015-", engine: "2.4/2.8 дизель", type: "fuel", code: "23390-0L070", price: "" },
  { car: "Toyota Hilux", years: "2015-", engine: "2.7/4.0", type: "trans", code: "35330-71010", price: "", gear: "автомат" },
  { car: "Toyota Hilux", years: "2015-", engine: "2.4/2.8 дизель", type: "trans", code: "35330-71010", price: "", gear: "автомат" },

  { car: "Toyota Fortuner", years: "2015-", engine: "2.7", type: "oil", code: "90915-YZZD2", price: "" },
  { car: "Toyota Fortuner", years: "2015-", engine: "2.4/2.8 дизель", type: "oil", code: "90915-YZZD2", price: "" },
  { car: "Toyota Fortuner", years: "2015-", engine: "", type: "air", code: "17801-0L040", price: "" },
  { car: "Toyota Fortuner", years: "2015-", engine: "", type: "cabin", code: "87139-0K070", price: "" },
  { car: "Toyota Fortuner", years: "2015-", engine: "2.4/2.8 дизель", type: "fuel", code: "23390-0L070", price: "" },
  { car: "Toyota Fortuner", years: "2015-", engine: "2.7/4.0", type: "trans", code: "35330-71010", price: "", gear: "автомат" },
  { car: "Toyota Fortuner", years: "2015-", engine: "2.4/2.8 дизель", type: "trans", code: "35330-71010", price: "", gear: "автомат" },

  { car: "Lexus LX", years: "2008-2021", engine: "5.7", type: "oil", code: "04152-YZZA4", price: "" },
  { car: "Lexus LX", years: "2008-2021", engine: "5.7", type: "air", code: "17801-38030", price: "" },
  { car: "Lexus LX", years: "2008-2021", engine: "", type: "cabin", code: "87139-50100", price: "" },
  { car: "Lexus LX", years: "2015-2021", engine: "4.5 дизель", type: "fuel", code: "23390-51070", price: "" },
  { car: "Lexus LX", years: "2008-2014", engine: "5.7", type: "trans", code: "35330-60060", price: "", gear: "автомат" },
  { car: "Lexus LX", years: "2017-2021", engine: "5.7", type: "trans", code: "35330-60080", price: "", gear: "автомат" },
  { car: "Lexus LX", years: "2022-", engine: "3.4", type: "trans", code: "35330-60110", price: "", gear: "автомат" },

  { car: "Lexus GX", years: "2010-2023", engine: "4.6", type: "cabin", code: "87139-50100", price: "" },
  { car: "Lexus GX", years: "2010-2023", engine: "4.6", type: "air", code: "17801-38051", price: "" },
  { car: "Lexus GX", years: "2010-2023", engine: "4.6", type: "fuel", code: "23300-31160", price: "" },
  { car: "Lexus GX", years: "2003-2009", engine: "4.7", type: "trans", code: "35330-60050", price: "", gear: "автомат" },
  { car: "Lexus GX", years: "2010-2014", engine: "4.6", type: "trans", code: "35330-60060", price: "", gear: "автомат" },
  { car: "Lexus GX", years: "2017-2023", engine: "4.6", type: "trans", code: "35330-60070", price: "", gear: "автомат" },
  { car: "Lexus GX", years: "2024-", engine: "3.4", type: "trans", code: "35330-60120", price: "", gear: "автомат" },

  { car: "Lexus NX", years: "2015-2017", engine: "2.0", type: "oil", code: "04152-YZZA1", price: "" },
  { car: "Lexus NX", years: "2015-2021", engine: "", type: "cabin", code: "87139-50100", price: "" },
  { car: "Lexus NX", years: "2015-2021", engine: "2.0", type: "trans", code: "35330-48020", price: "", gear: "автомат" },
  { car: "Lexus NX", years: "2015-2017", engine: "2.0", type: "fuel", code: "77024-78020", price: "", box: "NX 200t" },
  { car: "Lexus NX", years: "2018-2021", engine: "2.0", type: "fuel", code: "77024-78040", price: "", box: "NX 300" },
  { car: "Lexus NX", years: "2015-2017", engine: "2.5 гибрид", type: "fuel", code: "77024-78020", price: "", box: "NX 300h" },
  { car: "Lexus NX", years: "2018-2021", engine: "2.5 гибрид", type: "fuel", code: "77024-78040", price: "", box: "NX 300h" },
  { car: "Lexus NX", years: "2015-2017", engine: "2.0", type: "air", code: "17801-0P051", price: "", box: "NX 200t" },
  { car: "Lexus NX", years: "2018-2021", engine: "2.0", type: "air", code: "17801-0P051", price: "", box: "NX 300" },
  { car: "Lexus NX", years: "2015-2021", engine: "2.5 гибрид", type: "air", code: "17801-37021", price: "", box: "NX 300h" },
  { car: "Lexus NX", years: "2022-", engine: "2.4/2.5", type: "air", code: "17801-F0050", price: "" },
  { car: "Lexus NX", years: "2022-", engine: "2.5 гибрид", type: "air", code: "17801-77050", price: "", box: "NX 350h" },

  { car: "Lexus ES", years: "2007-", engine: "3.5", type: "oil", code: "04152-YZZA1", price: "" },
  { car: "Lexus ES", years: "2013-2018", engine: "3.5", type: "air", code: "17801-YZZ11", price: "" },
  { car: "Lexus ES", years: "2019-2024", engine: "2.5/3.5", type: "air", code: "17801-F0050", price: "" },
  { car: "Lexus ES", years: "2019-2022", engine: "2.5 гибрид", type: "air", code: "17801-77050", price: "" },
  { car: "Lexus ES", years: "2010-2018", engine: "", type: "cabin", code: "87139-50100", price: "" },
  { car: "Lexus ES", years: "2019-2024", engine: "", type: "cabin", code: "87139-58010", price: "" },
  { car: "Lexus ES", years: "2007-2018", engine: "3.5", type: "trans", code: "35330-48020", price: "", gear: "автомат" },
  { car: "Lexus ES", years: "2019-2024", engine: "3.5", type: "trans", code: "35330-06020", price: "", gear: "автомат" },
  { car: "Lexus ES", years: "2021-2024", engine: "2.5", type: "trans", code: "35330-06020", price: "", gear: "автомат" },
  { car: "Lexus ES", years: "2007-2012", engine: "3.5", type: "fuel", code: "23300-21010", price: "" },
  { car: "Lexus ES", years: "2019-2024", engine: "3.5", type: "fuel", code: "77024-33350", price: "" },
  { car: "Lexus ES", years: "2021-2024", engine: "2.5", type: "fuel", code: "77024-06320", price: "" },
  { car: "Lexus ES", years: "2022-2024", engine: "2.5 гибрид", type: "fuel", code: "77024-06330", price: "" },

  { car: "Lexus LS", years: "2007-2017", engine: "4.6", type: "oil", code: "04152-YZZA5", price: "" },
  { car: "Lexus LS", years: "2001-2006", engine: "4.3", type: "oil", code: "90915-YZZD3", price: "" },
  { car: "Lexus LS", years: "2007-2017", engine: "4.6", type: "cabin", code: "87139-50100", price: "" },
  { car: "Lexus LS", years: "2018-2024", engine: "3.4", type: "cabin", code: "87139-50110", price: "" },
  { car: "Lexus LS", years: "2007-2017", engine: "4.6", type: "air", code: "17801-0V020", price: "" },
  { car: "Lexus LS", years: "2007-2017", engine: "4.6", type: "trans", code: "35330-50030", price: "", gear: "автомат" },
  { car: "Lexus LS", years: "2001-2002", engine: "4.3", type: "trans", code: "35330-30070", price: "", gear: "автомат" },
  { car: "Lexus LS", years: "2005-2006", engine: "4.3", type: "trans", code: "35330-50020", price: "", gear: "автомат" },
  { car: "Lexus LS", years: "2001-2006", engine: "4.3", type: "fuel", code: "23300-21010", price: "" },
  { car: "Lexus LS", years: "2007-2017", engine: "4.6", type: "fuel", code: "77024-50021", price: "" },

  { car: "Lexus IS", years: "2006-2020", engine: "2.5/3.5", type: "oil", code: "04152-YZZA1", price: "" },
  { car: "Lexus IS", years: "2015-2020", engine: "2.0", type: "oil", code: "04152-YZZA1", price: "" },
  { car: "Lexus IS", years: "2006-2013", engine: "2.5/3.5", type: "air", code: "17801-31110", price: "" },
  { car: "Lexus IS", years: "2006-2013", engine: "", type: "cabin", code: "87139-50100", price: "" },
  { car: "Lexus IS", years: "2006-2013", engine: "2.5/3.5", type: "fuel", code: "23300-31140", price: "" },
  { car: "Lexus IS", years: "2001-2005", engine: "3.0", type: "trans", code: "35330-30070", price: "", gear: "автомат" },
  { car: "Lexus IS", years: "2015-", engine: "2.0", type: "trans", code: "35330-53020", price: "", gear: "автомат" },

  { car: "Isuzu NMR", years: "", engine: "3.0", type: "oil", code: "8-98018858-0", price: "" },
  { car: "Isuzu NMR", years: "", engine: "3.0", type: "air", code: "8-97062294-0", price: "" },
  { car: "Isuzu NMR", years: "", engine: "3.0", type: "fuel", code: "8-98037011-0", price: "" },
  { car: "Isuzu NMR", years: "2007-", engine: "", type: "cabin", code: "8-98025006-1", price: "" },

  { car: "Isuzu NPR", years: "", engine: "4.6/5.2", type: "oil", code: "8-97096777-0", price: "" },
  { car: "Isuzu NPR", years: "", engine: "5.2", type: "air", code: "8-97062294-0", price: "" },
  { car: "Isuzu NPR", years: "", engine: "3.0/5.2", type: "fuel", code: "8-98037011-0", price: "" },
  { car: "Isuzu NPR", years: "1998-2007", engine: "5.2", type: "trans", code: "8-97202-067-0", price: "", gear: "автомат" },
  { car: "Isuzu NPR", years: "2007-", engine: "", type: "cabin", code: "8-98025006-1", price: "" },

  { car: "Isuzu NQR", years: "", engine: "4.6/5.2", type: "oil", code: "8-97096777-0", price: "" },
  { car: "Isuzu NQR", years: "", engine: "5.2", type: "air", code: "8-97062294-0", price: "" },
  { car: "Isuzu NQR", years: "", engine: "5.2", type: "fuel", code: "8-98037011-0", price: "" },
  { car: "Isuzu NQR", years: "1998-2007", engine: "5.2", type: "trans", code: "8-97202-067-0", price: "", gear: "автомат" },
  { car: "Isuzu NQR", years: "2007-", engine: "", type: "cabin", code: "8-98025006-1", price: "" },

  { car: "Isuzu FVR", years: "", engine: "7.8", type: "oil", code: "1-13240232-1", price: "" },
  { car: "Isuzu FVR", years: "", engine: "7.8", type: "fuel", code: "8-98037011-0", price: "" },
  { car: "Isuzu FVR", years: "2007-", engine: "", type: "cabin", code: "8-98025006-1", price: "" },
  { car: "Isuzu FVR", years: "", engine: "7.8", type: "air", code: "8-98071423-0", price: "" },

  { car: "Isuzu D-Max", years: "2012-2019", engine: "3.0 дизель", type: "oil", code: "8-98165071-0", price: "" },
  { car: "Isuzu D-Max", years: "2012-2019", engine: "3.0 дизель", type: "air", code: "8-98140265-0", price: "" },
  { car: "Isuzu D-Max", years: "2012-2019", engine: "3.0 дизель", type: "fuel", code: "8-98159693-0", price: "" },
  { car: "Isuzu D-Max", years: "2012-2018", engine: "", type: "cabin", code: "8-98139428-0", price: "" },
  { car: "Isuzu D-Max", years: "2012-2019", engine: "2.5 дизель", type: "fuel", code: "8-98159693-0", price: "" },
  { car: "Isuzu D-Max", years: "2017-2019", engine: "1.9 дизель", type: "fuel", code: "8-98159693-0", price: "" },
  { car: "Isuzu D-Max", years: "2002-2011", engine: "2.5/3.0 дизель", type: "trans", code: "8-97331-063-0", price: "", gear: "автомат" },

  { car: "MAN TGX", years: "", engine: "10.5/12.4", type: "oil", code: "51.05504-0122", price: "" },
  { car: "MAN TGX", years: "", engine: "", type: "air", code: "81.08405-0021", price: "" },
  { car: "MAN TGX", years: "", engine: "", type: "cabin", code: "81.61910-0018", price: "" },
  { car: "MAN TGX", years: "", engine: "10.5/12.4", type: "fuel", code: "51.12503-0063", price: "" },
  { car: "MAN TGX", years: "", engine: "10.5/12.4", type: "trans", code: "81.32118-6010", price: "", box: "интардер" },

  { car: "MAN TGS", years: "", engine: "10.5/12.4", type: "oil", code: "51.05504-0122", price: "" },
  { car: "MAN TGS", years: "", engine: "", type: "air", code: "81.08405-0021", price: "" },
  { car: "MAN TGS", years: "", engine: "", type: "cabin", code: "81.61910-0018", price: "" },
  { car: "MAN TGS", years: "", engine: "10.5/12.4", type: "fuel", code: "51.12503-0063", price: "" },
  { car: "MAN TGS", years: "", engine: "10.5/12.4", type: "trans", code: "81.32118-6010", price: "", box: "интардер" },

  { car: "MAN TGM", years: "", engine: "6.9", type: "fuel", code: "51.12503-0063", price: "" },
  { car: "MAN TGM", years: "", engine: "", type: "cabin", code: "81.61910-0018", price: "" },
  { car: "MAN TGM", years: "", engine: "", type: "air", code: "81.08405-0022", price: "", box: "корпус MANN Piclon" },
  { car: "MAN TGM", years: "", engine: "", type: "air", code: "81.08405-0018", price: "", box: "корпус Mahle" },
  { car: "MAN TGM", years: "2012-", engine: "", type: "air", code: "81.08405-0031", price: "", box: "Евро-6" },

  { car: "MAN TGL", years: "", engine: "4.6/6.9", type: "fuel", code: "51.12503-0063", price: "" },
  { car: "MAN TGL", years: "", engine: "", type: "cabin", code: "81.61910-0018", price: "" },
  { car: "MAN TGL", years: "", engine: "", type: "air", code: "81.08405-0022", price: "", box: "корпус MANN Piclon" },
  { car: "MAN TGL", years: "", engine: "", type: "air", code: "81.08405-0018", price: "", box: "корпус Mahle" },
  { car: "MAN TGL", years: "2012-", engine: "", type: "air", code: "81.08405-0031", price: "", box: "Евро-6" },

  { car: "MAN TGA", years: "", engine: "10.5/12.4", type: "oil", code: "51.05504-0122", price: "" },
  { car: "MAN TGA", years: "", engine: "", type: "air", code: "81.08405-0021", price: "" },
  { car: "MAN TGA", years: "", engine: "", type: "cabin", code: "81.61910-0018", price: "" },
  { car: "MAN TGA", years: "", engine: "10.5/12.4", type: "fuel", code: "51.12503-0063", price: "" },
  { car: "MAN TGA", years: "", engine: "10.5/12.4", type: "trans", code: "81.32118-6010", price: "", box: "интардер" },

  { car: "КАМАЗ 4308", years: "", engine: "4.5/5.9/6.7", type: "oil", code: "LF16015", price: "" },
  { car: "КАМАЗ 4308", years: "", engine: "4.5/5.9", type: "air", code: "012.1109080", price: "" },
  { car: "КАМАЗ 4308", years: "", engine: "4.5/5.9/6.7", type: "fuel", code: "3978040", price: "" },
  { car: "КАМАЗ 4308", years: "", engine: "", type: "cabin", code: "5320-8101294", price: "" },

  { car: "КАМАЗ 43118", years: "", engine: "10.8/11.8", type: "oil", code: "7405.1012040", price: "" },
  { car: "КАМАЗ 43118", years: "", engine: "10.8/11.8", type: "air", code: "7405.1109560", price: "" },
  { car: "КАМАЗ 43118", years: "", engine: "10.8/11.8", type: "fuel", code: "740.1117040", price: "" },
  { car: "КАМАЗ 43118", years: "", engine: "", type: "cabin", code: "5320-8101294", price: "" },

  { car: "КАМАЗ 5320", years: "", engine: "10.8", type: "oil", code: "740.1012040", price: "" },
  { car: "КАМАЗ 5320", years: "", engine: "10.8", type: "air", code: "740.1109560", price: "" },
  { car: "КАМАЗ 5320", years: "", engine: "10.8", type: "fuel", code: "740.1117040", price: "" },

  { car: "КАМАЗ 5490", years: "", engine: "12.0", type: "oil", code: "000 180 29 09", price: "" },
  { car: "КАМАЗ 5490", years: "", engine: "12.0", type: "cabin", code: "940 835 00 47", price: "" },
  { car: "КАМАЗ 5490", years: "", engine: "12.0", type: "fuel", code: "541 090 01 51", price: "" },
  { car: "КАМАЗ 5490", years: "", engine: "12.0", type: "air", code: "4592057534", price: "" },

  { car: "КАМАЗ 6520", years: "", engine: "11.8", type: "oil", code: "7405.1012040", price: "" },
  { car: "КАМАЗ 6520", years: "", engine: "11.8", type: "fuel", code: "740.1117040", price: "" },
  { car: "КАМАЗ 6520", years: "", engine: "", type: "trans", code: "0501.318.802", price: "", box: "ZF" },
  { car: "КАМАЗ 6520", years: "", engine: "", type: "cabin", code: "5320-8101294", price: "" },
  { car: "КАМАЗ 6520", years: "", engine: "11.8", type: "air", code: "721.1109560-10", price: "", box: "Евро-2" },

  { car: "КАМАЗ 65115", years: "", engine: "10.8/11.8", type: "oil", code: "7405.1012040", price: "" },
  { car: "КАМАЗ 65115", years: "", engine: "6.7", type: "oil", code: "LF16015", price: "" },
  { car: "КАМАЗ 65115", years: "", engine: "10.8/11.8", type: "air", code: "7405.1109560", price: "" },
  { car: "КАМАЗ 65115", years: "", engine: "10.8/11.8", type: "fuel", code: "740.1117040", price: "" },
  { car: "КАМАЗ 65115", years: "", engine: "6.7", type: "fuel", code: "3978040", price: "" },
  { car: "КАМАЗ 65115", years: "", engine: "6.7/10.8/11.8", type: "trans", code: "0501.318.802", price: "", box: "ZF" },
  { car: "КАМАЗ 65115", years: "", engine: "", type: "cabin", code: "5320-8101294", price: "" },

  { car: "КАМАЗ 65116", years: "", engine: "6.7", type: "oil", code: "LF16015", price: "" },
  { car: "КАМАЗ 65116", years: "", engine: "10.8/11.8", type: "air", code: "7405.1109560", price: "" },
  { car: "КАМАЗ 65116", years: "", engine: "10.8/11.8", type: "fuel", code: "740.1117040", price: "" },
  { car: "КАМАЗ 65116", years: "", engine: "6.7", type: "fuel", code: "3978040", price: "" },
  { car: "КАМАЗ 65116", years: "", engine: "6.7/10.8/11.8", type: "trans", code: "0501.318.802", price: "", box: "ZF" },
  { car: "КАМАЗ 65116", years: "", engine: "", type: "cabin", code: "5320-8101294", price: "" },

  { car: "Daewoo Matiz", years: "", engine: "0.8/1.0", type: "oil", code: "25183779", price: "" },
  { car: "Daewoo Matiz", years: "", engine: "0.8/1.0", type: "air", code: "96591485", price: "" },
  { car: "Daewoo Matiz", years: "", engine: "0.8/1.0", type: "fuel", code: "96444649", price: "" },
  { car: "Daewoo Matiz", years: "", engine: "0.8", type: "trans", code: "96567688", price: "", gear: "автомат" },
  { car: "Daewoo Matiz", years: "", engine: "0.8/1.0", type: "cabin", code: "96425700", price: "" },

  { car: "Daewoo Nexia", years: "", engine: "1.5/1.6", type: "oil", code: "96395221", price: "" },
  { car: "Daewoo Nexia", years: "", engine: "1.5/1.6", type: "air", code: "96182220", price: "" },
  { car: "Daewoo Nexia", years: "", engine: "1.5", type: "fuel", code: "96130396", price: "" },
  { car: "Daewoo Nexia", years: "2008-2016", engine: "1.6", type: "fuel", code: "96444649", price: "" },
  { car: "Daewoo Nexia", years: "", engine: "1.5/1.6", type: "cabin", code: "28828822", price: "" },

  { car: "Daewoo Tico", years: "", engine: "0.8", type: "oil", code: "94599006", price: "" },
  { car: "Daewoo Tico", years: "", engine: "0.8", type: "air", code: "13780A78B00", price: "" },
  { car: "Daewoo Tico", years: "", engine: "0.8", type: "fuel", code: "15410A78B00", price: "" },

  { car: "Volkswagen Polo", years: "2010-2015", engine: "1.6", type: "oil", code: "03C115561H", price: "" },
  { car: "Volkswagen Polo", years: "2016-", engine: "1.6", type: "oil", code: "04E115561H", price: "" },
  { car: "Volkswagen Polo", years: "2016-", engine: "1.6", type: "air", code: "04E129620A", price: "" },
  { car: "Volkswagen Polo", years: "2016-", engine: "1.6", type: "cabin", code: "6R0819653", price: "" },
  { car: "Volkswagen Polo", years: "2010-2020", engine: "1.6", type: "fuel", code: "6Q0201051J", price: "" },
  { car: "Volkswagen Polo", years: "2010-2020", engine: "1.6", type: "trans", code: "09G 325 429", price: "", gear: "автомат" },

  { car: "Volkswagen Jetta", years: "2016-", engine: "1.4", type: "oil", code: "04E115561H", price: "" },
  { car: "Volkswagen Jetta", years: "2016-2018", engine: "1.4", type: "air", code: "04E129620", price: "" },
  { car: "Volkswagen Jetta", years: "2019-", engine: "", type: "cabin", code: "5Q0819653", price: "" },
  { car: "Volkswagen Jetta", years: "2006-2017", engine: "2.0", type: "trans", code: "09G 325 429 A", price: "", gear: "автомат" },
  { car: "Volkswagen Jetta", years: "2006-2018", engine: "2.0", type: "trans", code: "02E 305 051 C", price: "", gear: "робот" },
  { car: "Volkswagen Jetta", years: "2006-2018", engine: "1.4/2.0", type: "fuel", code: "1K0201051K", price: "" },

  { car: "Volkswagen Passat", years: "2015-2023", engine: "1.4", type: "oil", code: "04E115561H", price: "" },
  { car: "Volkswagen Passat", years: "2015-2023", engine: "1.8/2.0", type: "oil", code: "06L115562B", price: "" },
  { car: "Volkswagen Passat", years: "2015-2023", engine: "1.4", type: "air", code: "04E129620", price: "" },
  { car: "Volkswagen Passat", years: "2015-2023", engine: "", type: "cabin", code: "5Q0819653", price: "" },
  { car: "Volkswagen Passat", years: "2015-2023", engine: "2.0 дизель", type: "fuel", code: "5Q0127177", price: "" },
  { car: "Volkswagen Passat", years: "2005-2014", engine: "2.0 дизель", type: "trans", code: "02E 305 051 C", price: "", gear: "робот" },
  { car: "Volkswagen Passat", years: "2005-2007", engine: "", type: "diff", code: "02D 598 574", price: "", box: "haldex" },
  { car: "Volkswagen Passat", years: "2011-2014", engine: "", type: "diff", code: "0BR 525 558", price: "", box: "haldex" },

  { car: "Volkswagen Golf", years: "2013-2020", engine: "1.2/1.4", type: "oil", code: "04E115561H", price: "" },
  { car: "Volkswagen Golf", years: "2013-2020", engine: "1.2/1.4", type: "air", code: "04E129620", price: "" },
  { car: "Volkswagen Golf", years: "2013-2020", engine: "", type: "cabin", code: "5Q0819653", price: "" },
  { car: "Volkswagen Golf", years: "2013-2020", engine: "2.0 дизель", type: "fuel", code: "5Q0127177", price: "" },
  { car: "Volkswagen Golf", years: "2004-2016", engine: "2.0", type: "trans", code: "02E 305 051 C", price: "", gear: "робот" },
  { car: "Volkswagen Golf", years: "2004-2016", engine: "2.0 дизель", type: "trans", code: "02E 305 051 C", price: "", gear: "робот" },
  { car: "Volkswagen Golf", years: "2004-2008", engine: "", type: "diff", code: "02D 598 574", price: "", box: "haldex" },
  { car: "Volkswagen Golf", years: "2010-2012", engine: "", type: "diff", code: "0BR 525 558", price: "", box: "haldex" },

  { car: "Volkswagen Tiguan", years: "2018-2023", engine: "2.0", type: "oil", code: "06L115562B", price: "" },
  { car: "Volkswagen Tiguan", years: "2018-2023", engine: "", type: "cabin", code: "5Q0819653", price: "" },
  { car: "Volkswagen Tiguan", years: "2018-2023", engine: "2.0", type: "air", code: "5Q0129620D", price: "" },
  { car: "Volkswagen Tiguan", years: "2017-2023", engine: "2.0 дизель", type: "fuel", code: "5Q0127177", price: "" },
  { car: "Volkswagen Tiguan", years: "2009-2016", engine: "2.0", type: "trans", code: "09M 325 429", price: "", gear: "автомат" },
  { car: "Volkswagen Tiguan", years: "2017-2022", engine: "2.0", type: "trans", code: "0BH 325 183 B", price: "", gear: "робот", box: "DQ500" },
  { car: "Volkswagen Tiguan", years: "2008-2012", engine: "", type: "diff", code: "0BR 525 558", price: "", box: "haldex" },

  { car: "Volkswagen Teramont", years: "2018-2023", engine: "3.6", type: "oil", code: "03H115562", price: "" },
  { car: "Volkswagen Teramont", years: "2018-2023", engine: "", type: "cabin", code: "5Q0819653", price: "" },
  { car: "Volkswagen Teramont", years: "2018-2023", engine: "2.0/3.6", type: "air", code: "3QF129620", price: "" },
  { car: "Volkswagen Teramont", years: "2018-", engine: "2.0/3.6", type: "trans", code: "09P 325 429", price: "", gear: "автомат" },

  { car: "Volkswagen Touareg", years: "2012-2018", engine: "3.6", type: "oil", code: "03H115562", price: "" },
  { car: "Volkswagen Touareg", years: "2003-2014", engine: "", type: "air", code: "7L0129620", price: "" },
  { car: "Volkswagen Touareg", years: "2011-2017", engine: "", type: "cabin", code: "7P0819631", price: "" },
  { car: "Volkswagen Touareg", years: "2011-2018", engine: "3.0 дизель", type: "fuel", code: "7P6127177A", price: "" },
  { car: "Volkswagen Touareg", years: "2010-2017", engine: "3.6", type: "trans", code: "0C8 325 435", price: "", gear: "автомат" },
  { car: "Volkswagen Touareg", years: "2010-2017", engine: "3.0 дизель", type: "trans", code: "0C8 325 435", price: "", gear: "автомат" },

  { car: "Volkswagen Caddy", years: "2010-2015", engine: "1.6/2.0 дизель", type: "oil", code: "03L115562", price: "" },
  { car: "Volkswagen Caddy", years: "2004-2015", engine: "", type: "cabin", code: "1K1819653A", price: "" },
  { car: "Volkswagen Caddy", years: "2011-2020", engine: "1.2/1.4/1.6", type: "fuel", code: "1K0201051K", price: "" },
  { car: "Volkswagen Caddy", years: "2010-2020", engine: "2.0 дизель", type: "trans", code: "02E 305 051 C", price: "", gear: "робот" },
  { car: "Volkswagen Caddy", years: "2010-2015", engine: "", type: "diff", code: "0BR 525 558", price: "", box: "haldex" },
  { car: "Volkswagen Caddy", years: "2010-2015", engine: "1.6/2.0 дизель", type: "air", code: "1K0129620D", price: "" },

  { car: "Volkswagen Transporter", years: "2010-2019", engine: "2.0 дизель", type: "oil", code: "03L115562", price: "" },
  { car: "Volkswagen Transporter", years: "2003-2019", engine: "1.9/2.0/2.5 дизель", type: "air", code: "7H0129620A", price: "" },
  { car: "Volkswagen Transporter", years: "2003-2019", engine: "", type: "cabin", code: "7H0819631", price: "" },
  { car: "Volkswagen Transporter", years: "2010-2019", engine: "2.0 дизель", type: "fuel", code: "7E0127401A", price: "" },
  { car: "Volkswagen Transporter", years: "2003-2009", engine: "2.5 дизель", type: "fuel", code: "7H0127401D", price: "" },
  { car: "Volkswagen Transporter", years: "2003-2009", engine: "", type: "diff", code: "02D 598 574", price: "", box: "haldex" },
  { car: "Volkswagen Transporter", years: "2010-2015", engine: "", type: "diff", code: "0BR 525 558", price: "", box: "haldex" },

  { car: "Mercedes-Benz C-Class", years: "2014-2021", engine: "1.6/2.0", type: "oil", code: "270 180 01 09", price: "" },
  { car: "Mercedes-Benz C-Class", years: "2014-2021", engine: "", type: "cabin", code: "205 835 01 47", price: "" },
  { car: "Mercedes-Benz C-Class", years: "2014-2018", engine: "2.0", type: "air", code: "274 094 01 04", price: "" },
  { car: "Mercedes-Benz C-Class", years: "2007-2010", engine: "3.0/3.5", type: "trans", code: "221 277 02 00", price: "", gear: "автомат" },
  { car: "Mercedes-Benz C-Class", years: "2014-2018", engine: "2.1 дизель", type: "fuel", code: "651 090 28 52", price: "" },

  { car: "Mercedes-Benz E-Class", years: "2006-2018", engine: "3.0 дизель", type: "oil", code: "642 180 00 09", price: "" },
  { car: "Mercedes-Benz E-Class", years: "2013-2023", engine: "2.0", type: "oil", code: "270 180 01 09", price: "" },
  { car: "Mercedes-Benz E-Class", years: "2012-2016", engine: "3.0/3.5", type: "oil", code: "276 180 00 09", price: "" },
  { car: "Mercedes-Benz E-Class", years: "2016-2023", engine: "", type: "cabin", code: "205 835 01 47", price: "" },
  { car: "Mercedes-Benz E-Class", years: "2016-2018", engine: "2.0", type: "air", code: "274 094 01 04", price: "" },
  { car: "Mercedes-Benz E-Class", years: "2006-2009", engine: "3.0 дизель", type: "fuel", code: "642 092 05 01", price: "" },
  { car: "Mercedes-Benz E-Class", years: "2005-2010", engine: "3.5", type: "trans", code: "221 277 02 00", price: "", gear: "автомат" },
  { car: "Mercedes-Benz E-Class", years: "2016-2022", engine: "2.0", type: "trans", code: "725 270 37 07", price: "", gear: "автомат" },
  { car: "Mercedes-Benz E-Class", years: "2016-2022", engine: "2.0/3.0 дизель", type: "trans", code: "725 270 37 07", price: "", gear: "автомат" },

  { car: "Mercedes-Benz S-Class", years: "2014-2017", engine: "3.0/4.7", type: "oil", code: "276 180 00 09", price: "" },
  { car: "Mercedes-Benz S-Class", years: "2014-2020", engine: "", type: "cabin", code: "222 830 03 18", price: "" },
  { car: "Mercedes-Benz S-Class", years: "2014-2017", engine: "3.5", type: "air", code: "276 094 00 04", price: "" },
  { car: "Mercedes-Benz S-Class", years: "2014-2017", engine: "4.7", type: "air", code: "278 094 00 04", price: "" },
  { car: "Mercedes-Benz S-Class", years: "2005-2010", engine: "3.5", type: "trans", code: "221 277 02 00", price: "", gear: "автомат" },
  { car: "Mercedes-Benz S-Class", years: "2013-2017", engine: "3.0 дизель", type: "fuel", code: "642 090 60 52", price: "" },

  { car: "Mercedes-Benz GLC", years: "2015-2022", engine: "2.0", type: "oil", code: "270 180 01 09", price: "" },
  { car: "Mercedes-Benz GLC", years: "2015-2022", engine: "", type: "cabin", code: "205 835 01 47", price: "" },
  { car: "Mercedes-Benz GLC", years: "2015-2019", engine: "2.0", type: "air", code: "274 094 01 04", price: "" },
  { car: "Mercedes-Benz GLC", years: "2015-2022", engine: "2.0", type: "trans", code: "725 270 37 07", price: "", gear: "автомат" },
  { car: "Mercedes-Benz GLC", years: "2015-2022", engine: "2.0/2.1 дизель", type: "trans", code: "725 270 37 07", price: "", gear: "автомат" },
  { car: "Mercedes-Benz GLC", years: "2015-2019", engine: "2.1 дизель", type: "fuel", code: "651 090 28 52", price: "" },

  { car: "Mercedes-Benz GLE", years: "2015-2018", engine: "3.0/3.5", type: "oil", code: "276 180 00 09", price: "" },
  { car: "Mercedes-Benz GLE", years: "2015-2018", engine: "3.5", type: "air", code: "276 094 00 04", price: "" },
  { car: "Mercedes-Benz GLE", years: "2015-2018", engine: "3.0", type: "air", code: "276 094 05 04", price: "" },
  { car: "Mercedes-Benz GLE", years: "2015-2018", engine: "", type: "cabin", code: "166 830 02 18", price: "" },
  { car: "Mercedes-Benz GLE", years: "2015-2018", engine: "3.0 дизель", type: "trans", code: "725 270 37 07", price: "", gear: "автомат" },
  { car: "Mercedes-Benz GLE", years: "2015-2018", engine: "2.1 дизель", type: "fuel", code: "651 090 28 52", price: "" },
  { car: "Mercedes-Benz GLE", years: "2015-2018", engine: "3.0 дизель", type: "fuel", code: "642 090 60 52", price: "" },

  { car: "Mercedes-Benz Vito", years: "2010-2023", engine: "2.1 дизель", type: "oil", code: "651 180 01 09", price: "" },
  { car: "Mercedes-Benz Vito", years: "2003-2013", engine: "", type: "cabin", code: "639 835 03 47", price: "" },
  { car: "Mercedes-Benz Vito", years: "2015-", engine: "", type: "cabin", code: "447 830 00 00", price: "" },
  { car: "Mercedes-Benz Vito", years: "2010-2014", engine: "2.1 дизель", type: "fuel", code: "651 090 28 52", price: "" },
  { car: "Mercedes-Benz Vito", years: "2015-2023", engine: "2.1 дизель", type: "fuel", code: "651 090 29 52", price: "" },
  { car: "Mercedes-Benz Vito", years: "2003-2014", engine: "2.1/3.0 дизель", type: "trans", code: "140 277 00 95", price: "", gear: "автомат" },
  { car: "Mercedes-Benz Vito", years: "2010-2014", engine: "2.1 дизель", type: "air", code: "000 090 38 51", price: "" },
  { car: "Mercedes-Benz Vito", years: "2015-2019", engine: "2.1 дизель", type: "air", code: "651 090 00 51", price: "" },

  { car: "Mercedes-Benz Sprinter", years: "2006-2018", engine: "3.0 дизель", type: "oil", code: "642 180 00 09", price: "" },
  { car: "Mercedes-Benz Sprinter", years: "2009-2018", engine: "2.1 дизель", type: "oil", code: "651 180 01 09", price: "" },
  { car: "Mercedes-Benz Sprinter", years: "2009-2018", engine: "2.1 дизель", type: "air", code: "000 090 37 51", price: "" },
  { car: "Mercedes-Benz Sprinter", years: "2009-2018", engine: "", type: "cabin", code: "906 830 03 18", price: "" },
  { car: "Mercedes-Benz Sprinter", years: "2009-2018", engine: "2.1 дизель", type: "fuel", code: "651 090 29 52", price: "" },
  { car: "Mercedes-Benz Sprinter", years: "2006-2012", engine: "2.1/3.0 дизель", type: "trans", code: "140 277 00 95", price: "", gear: "автомат" },

  { car: "Mercedes-Benz Actros", years: "2011-", engine: "12.8", type: "oil", code: "472 180 01 09", price: "" },
  { car: "Mercedes-Benz Actros", years: "2003-2012", engine: "11.9", type: "oil", code: "541 180 02 09", price: "" },
  { car: "Mercedes-Benz Actros", years: "2003-2012", engine: "11.9", type: "fuel", code: "541 090 01 51", price: "" },
  { car: "Mercedes-Benz Actros", years: "2003-2010", engine: "11.9", type: "air", code: "004 094 24 04", price: "" },
  { car: "Mercedes-Benz Actros", years: "2011-", engine: "12.8", type: "air", code: "004 094 91 04", price: "" },
  { car: "Mercedes-Benz Actros", years: "2012-", engine: "", type: "cabin", code: "960 830 02 18", price: "" },
  { car: "Mercedes-Benz Actros", years: "1996-2011", engine: "11.9", type: "trans", code: "000 269 03 21", price: "" },

  { car: "Mercedes-Benz Axor", years: "", engine: "12.0", type: "oil", code: "000 180 29 09", price: "" },
  { car: "Mercedes-Benz Axor", years: "", engine: "12.0", type: "air", code: "004 094 24 04", price: "" },
  { car: "Mercedes-Benz Axor", years: "", engine: "", type: "cabin", code: "940 835 00 47", price: "" },
  { car: "Mercedes-Benz Axor", years: "", engine: "12.0", type: "fuel", code: "541 090 01 51", price: "" },
  { car: "Mercedes-Benz Axor", years: "", engine: "6.4/7.2", type: "fuel", code: "906 092 03 05", price: "" },

  { car: "Lexus RX", years: "2010-2022", engine: "3.5", type: "oil", code: "04152-YZZA1", price: "" },
  { car: "Lexus RX", years: "2016-2022", engine: "3.5", type: "air", code: "17801-0P051", price: "" },
  { car: "Lexus RX", years: "2010-2022", engine: "", type: "cabin", code: "87139-50100", price: "" },
  { car: "Lexus RX", years: "2007-2009", engine: "3.5", type: "trans", code: "35330-08010", price: "", gear: "автомат" },
  { car: "Lexus RX", years: "2010-2011", engine: "3.5", type: "trans", code: "35330-48020", price: "", gear: "автомат" },
  { car: "Lexus RX", years: "2016-2022", engine: "3.5", type: "trans", code: "35330-48010", price: "", gear: "автомат" },
  { car: "Lexus RX", years: "2010-2015", engine: "3.5", type: "fuel", code: "77024-0E030", price: "" },
];

/* ---------- ниже код, менять не нужно ----------
   Что показать для фильтра: номера, подходящие к двигателю и году.
   Пока двигатель или год не выбраны, рядом с номером пишем, для каких он. */
// коробка из текста варианта: «1.5, автомат», «1.5, mexanika»
window.AN_GEAR = (s) => ((s = String(s || "").toLowerCase()), /механ|mexan|\bмкпп/.test(s) ? "механика" : /автомат|avtomat|акпп/.test(s) ? "автомат" : /вариат|variat|cvt/.test(s) ? "вариатор" : /робот|robot|dsg/.test(s) ? "робот" : "");
window.AN_CODES = (cars, type, engine, year) => {
  const e = String(engine || "").toLowerCase().replace(",", "."), size = (e.match(/\d+\.\d+/) || [""])[0];
  const kind = (s) => (/диз|diz|dies/.test(s) ? "d" : /гибр|gibr|hybr/.test(s) ? "h" : /газ|\bgaz|lpg/.test(s) ? "g" : "");
  const span = (r) => { const [a, b = a] = r.split("-"); return [+a, b ? +b : 9999]; };
  const gear = window.AN_GEAR(e);
  const truck = /^(Isuzu [NF]|MAN|КАМАЗ)|Axor|Actros/; // грузовики и так дизельные, слово «дизель» им не мешает
  const seen = new Set();
  return window.AN_PARTS.filter((p) => {
    if (p.type !== type || !cars.includes(p.car)) return false;
    if (p.engine && size && !p.engine.split(/[^\d.]+/).includes(size)) return false;
    if (p.engine && e && kind(e) !== kind(p.engine) && !(kind(e) === "d" && truck.test(p.car))) return false;
    if (p.gear && gear && gear !== p.gear) return false; // фильтр автомата не показываем на механике
    if (p.not === "турбо" && /турбо|turbo/.test(e)) return false; // у турбомотора другая коробка
    if (p.years && +year) { const [a, b] = span(p.years); if (+year < a || +year > b) return false; }
    const key = [p.code, p.engine, p.years, p.box].join("|"); // у двойных страниц одна строка на оба имени машины
    return !seen.has(key) && seen.add(key);
  });
};
// box — тип коробки, если у одной машины они бывают разные: 6T30, 5 (ступеней), ZF… Ещё бывает муфта (haldex), страна сборки, корпус фильтра, норма Евро или точная модель (NX 200t)
window.AN_BOX = (b, uz) => (/^\d$/.test(b) ? (uz ? b + " pog'onali" : b + " ступеней") : b === "haldex" ? (uz ? "faqat 4Motion, Haldex muftasi" : "только 4Motion, муфта Haldex") : b === "интардер" ? (uz ? "intarderli" : "с интардером") : /^сборка /.test(b) ? (uz ? { США: "AQShda", Япония: "Yaponiyada", Канада: "Kanadada" }[b.slice(7)] + " yig'ilgan" : b) : /^Евро-/.test(b) ? (uz ? b.replace("Евро", "Yevro") : b) : /^корпус /.test(b) ? (uz ? b.slice(7) + " korpusi" : b) : /^[A-Z]+ \d/.test(b) ? b : uz ? b + " quti" : "коробка " + b);
window.AN_LABEL = (p, engine, year, uz) => {
  const from = p.years.endsWith("-") ? (uz ? p.years.slice(0, 4) + " yildan" : "с " + p.years.slice(0, 4)) : p.years.replace("-", "–");
  const who = [!engine && p.engine.replace(/\//g, " / ").replace(/дизель|гибрид/, (w) => (uz ? { дизель: "dizel", гибрид: "gibrid" }[w] : w)), p.gear && !window.AN_GEAR(engine) && (uz ? { автомат: "avtomat", вариатор: "variator", робот: "robot" }[p.gear] : p.gear), p.box && window.AN_BOX(p.box, uz), !+year && from].filter(Boolean).join(", ");
  return p.code + (who ? ` (${who})` : "") + (p.price ? " · " + p.price : "");
};
// несколько номеров идут с новой строки; скобка держится целиком, а если не помещается, переносится после запятой
window.AN_LINES = (labels) => labels.join("\n").replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/\([^)\n]*\)/g, (s) => `<span>${s.replace(/([^,]) /g, "$1\u00a0")}</span>`).replace(/–/g, "\u2060–\u2060");
