/* =========================================================
   Машины и фильтры для блока «Выберите машину».

   1) CARS — марки и модели, которые можно выбрать на сайте.
      Добавить модель: допишите её название в кавычках через запятую.

   2) PARTS — ваши настоящие фильтры. Пока список пуст, сайт показывает
      «Уточним в Telegram». Одна строка — один фильтр:

      { car: "Chevrolet Cobalt", years: "2013-2024", engine: "1.5", type: "oil", code: "АРТИКУЛ", price: "" },

      car    — марка и модель точно как в списке CARS
      years  — годы выпуска: "2013-2024", "2020" или "" (любой год)
      engine — двигатель или "" (любой)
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
];
