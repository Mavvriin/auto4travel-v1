/**
 * Реальные данные автопарка, тарифов, условий и контактов
 * Auto4Travel — Прокат автомобилей в Ярославле (yar.auto4travel.com)
 */

window.AUTO4TRAVEL_CONFIG = {
  brand: 'Auto4Travel',
  city: 'Ярославль',
  address: 'Ярославль, Московский проспект, 74',
  phoneDisplay: '8 (800) 222-71-02',
  phoneRaw: '88002227102',
  messengerPhone: '79302427102',
  telegramUrl: 'https://t.me/+79302427102',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=79302427102',
  vkUrl: 'https://vk.com/auto4travel',
  email: 'auto4travel@mail.ru',
  workHours: 'Ежедневно, 09:00–21:00',
  legal: {
    owner: 'ИП Бутринова Любовь Сергеевна',
    inn: '526222936937',
    ogrn: '317527500109701',
    privacyUrl: 'https://yar.auto4travel.com/pravila/'
  },
  rules: {
    minAge: 22,
    minExperience: 2,
    dailyKmLimit: 300,
    extraKmPrice: 5,
    fuelShortagePerLiter: 120,
    returnGraceHours: 2,
    washSedan: 1500,
    washCrossover: 2000,
    dryCleaning: 5000
  },
  deliveryOptions: [
    { id: 'office', label: 'Офис (Московский пр., 74)', price: 0, note: 'Бесплатно в рабочее время' },
    { id: 'city', label: 'Подача по адресу в Ярославле', price: 1000, note: 'В черте города' },
    { id: 'airport', label: 'Аэропорт «Туношна»', price: 1500, note: 'Встреча к прилёту рейса' }
  ],
  addons: {
    nightDelivery: { id: 'nightDelivery', label: 'Выдача/возврат в нерабочее время (22:00–08:00)', price: 1000, type: 'flat' },
    childSeat: { id: 'childSeat', label: 'Детское кресло', price: 500, type: 'flat' },
    booster: { id: 'booster', label: 'Детский бустер', price: 0, type: 'free' },
    navigator: { id: 'navigator', label: 'GPS-навигатор (150 ₽/сут, макс. 1 000 ₽)', pricePerDay: 150, maxPrice: 1000, type: 'daily_capped' }
  },
  tariffTiers: [
    { key: 'd1_2', label: '1–2 сут', min: 1, max: 2 },
    { key: 'd3_6', label: '3–6 сут', min: 3, max: 6 },
    { key: 'd7_14', label: '7–14 сут', min: 7, max: 14 },
    { key: 'd15_30', label: '15–30 сут', min: 15, max: 30 },
    { key: 'd31_60', label: '31–60 сут', min: 31, max: 60 }
  ]
};

window.AUTO4TRAVEL_CARS = [
  {
    id: 'geely-monjaro',
    name: 'Geely Monjaro',
    badge: 'Флагман',
    primaryClass: 'business',
    classes: ['business', 'crossover'],
    classLabel: 'Бизнес / Кроссовер',
    body: 'Внедорожник, 5 дверей',
    color: 'Белый металлик',
    image: './images/geely-monjaro.jpg',
    transmission: 'АКПП',
    engine: '2.0 л · 238 л.с.',
    fuel: 'Бензин',
    drive: '4WD (полный)',
    is4WD: true,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 100,
    tariffs: { d1_2: 7500, d3_6: 7150, d7_14: 6750, d15_30: 6400, d31_60: 6000 },
    highlights: ['Панорамная крыша', '3-зонный климат', 'Вентиляция сидений', 'Диски R20'],
    specs: {
      trunk: '562 л',
      clearance: '210 мм',
      consumption: '8.5 л / 100 км',
      seats: '5 мест'
    },
    features: [
      '3-зонный климат-контроль и ионизация воздуха',
      'Панорамная крыша с электролюком',
      'Салон кожа/замша, вентиляция и обогрев передних сидений',
      'Обогрев задних сидений, руля и лобового стекла',
      '6 подушек безопасности и ассистенты FCW, LKA, BSD, RCTA, HWA',
      '6 режимов движения и полный привод 4WD'
    ],
    sourceUrl: 'https://yar.auto4travel.com/geely-monjaro/'
  },
  {
    id: 'exeed-lx-luxury',
    name: 'Exeed LX Luxury',
    badge: 'Премиум',
    primaryClass: 'business',
    classes: ['business', 'crossover'],
    classLabel: 'Бизнес / Кроссовер',
    body: 'Кроссовер, 5 дверей',
    color: 'Белый металлик',
    image: './images/exeed-lx-luxury.jpg',
    transmission: 'АКПП',
    engine: '1.5 л · 147 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 95,
    tariffs: { d1_2: 5800, d3_6: 5500, d7_14: 5200, d15_30: 4900, d31_60: 4600 },
    highlights: ['Адаптивный круиз', 'Экран 12.3"', 'Аудио Sony', 'Беспроводная зарядка'],
    specs: {
      trunk: '412 л',
      clearance: '185 мм',
      consumption: '8.0 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Адаптивный круиз-контроль и системы ABS/ESP/TCS/HSA',
      'Широкоформатный дисплей 12.3" и беспроводная зарядка',
      'Аудиосистема Arkamys с 6 динамиками Sony',
      'Камера заднего вида и задние датчики парковки',
      'Датчики света и дождя, 4 USB-разъёма'
    ],
    sourceUrl: 'https://yar.auto4travel.com/exeed-lx-luxury/'
  },
  {
    id: 'hyundai-tucson',
    name: 'Hyundai Tucson',
    badge: 'Хит 4WD',
    primaryClass: 'crossover',
    classes: ['crossover'],
    classLabel: 'Кроссовер',
    body: 'Внедорожник, 5 дверей',
    color: 'Серый металлик',
    image: './images/hyundai-tucson.jpg',
    transmission: 'АКПП',
    engine: '2.0 л · 150 л.с.',
    fuel: 'Бензин',
    drive: '4WD (полный)',
    is4WD: true,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 92,
    tariffs: { d1_2: 5750, d3_6: 5500, d7_14: 5250, d15_30: 5000, d31_60: 4750 },
    highlights: ['Полный привод 4WD', '2-зонный климат', 'Багажник 539 л', 'Камера + навигация'],
    specs: {
      trunk: '539 л',
      clearance: '195 мм',
      consumption: '8.3 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Полный привод 4WD и высокий клиренс 195 мм',
      'Двухзонный климат-контроль и круиз-контроль',
      'Мультимедиа 7" с навигацией и камерой заднего вида',
      'Просторный багажник 539 л, бак 54 л',
      'Мультируль и электропривод зеркал'
    ],
    sourceUrl: 'https://yar.auto4travel.com/hyundai-tucson/'
  },
  {
    id: 'nissan-x-trail',
    name: 'Nissan X-Trail',
    badge: 'Для путешествий',
    primaryClass: 'crossover',
    classes: ['crossover'],
    classLabel: 'Кроссовер',
    body: 'Внедорожник, 5 дверей',
    color: 'Серый металлик',
    image: './images/nissan-x-trail.jpg',
    transmission: 'АКПП',
    engine: '2.0 л · 148 л.с.',
    fuel: 'Бензин',
    drive: '4WD (полный)',
    is4WD: true,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 90,
    tariffs: { d1_2: 5750, d3_6: 5500, d7_14: 5250, d15_30: 5000, d31_60: 4750 },
    highlights: ['Полный привод 4WD', 'Клиренс 210 мм', 'Сиденья Zero Gravity', 'Кнопка запуска'],
    specs: {
      trunk: '417 л',
      clearance: '210 мм',
      consumption: '7.2 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Анатомические сиденья Zero Gravity для дальних поездок',
      'Бесключевой доступ Intelligent Key и кнопка запуска',
      '2-зонный климат-контроль и круиз-контроль',
      'NissanConnect 2.0 с навигацией, камерой заднего вида, Bluetooth/USB',
      'Клиренс 210 мм и топливный бак 60 л'
    ],
    sourceUrl: 'https://yar.auto4travel.com/nissan-x-trail/'
  },
  {
    id: 'kia-sportage-black',
    name: 'Kia Sportage Black',
    badge: 'Популярный',
    primaryClass: 'crossover',
    classes: ['crossover'],
    classLabel: 'Кроссовер',
    body: 'Внедорожник, 5 дверей',
    color: 'Чёрный',
    image: './images/kia-sportage-black.jpg',
    transmission: 'АКПП',
    engine: '2.0 л · 150 л.с.',
    fuel: 'Бензин',
    drive: '4WD (полный)',
    is4WD: true,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 88,
    tariffs: { d1_2: 5000, d3_6: 4800, d7_14: 4600, d15_30: 4400, d31_60: 4200 },
    highlights: ['Полный привод 4WD', 'Подогрев всех сидений', 'Подогрев руля', 'Парктроники'],
    specs: {
      trunk: '488 л',
      clearance: '182 мм',
      consumption: '8.2 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Полный зимний пакет: подогрев всех сидений, руля и зоны дворников',
      'Раздельный климат-контроль и круиз-контроль',
      'Задние датчики парковки и датчик дождя',
      'Аудиосистема с 6 динамиками, Bluetooth/USB/AUX',
      'Багажник 488 л и топливный бак 62 л'
    ],
    sourceUrl: 'https://yar.auto4travel.com/kia-sportage-856/'
  },
  {
    id: 'kia-sportage-white',
    name: 'Kia Sportage White',
    badge: '',
    primaryClass: 'crossover',
    classes: ['crossover'],
    classLabel: 'Кроссовер',
    body: 'Внедорожник, 5 дверей',
    color: 'Белый',
    image: './images/kia-sportage-white.jpg',
    transmission: 'АКПП',
    engine: '2.0 л · 150 л.с.',
    fuel: 'Бензин',
    drive: '4WD (полный)',
    is4WD: true,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 86,
    tariffs: { d1_2: 5000, d3_6: 4800, d7_14: 4600, d15_30: 4400, d31_60: 4200 },
    highlights: ['Полный привод 4WD', 'Подогрев всех сидений', 'Раздельный климат', 'Парктроники'],
    specs: {
      trunk: '488 л',
      clearance: '182 мм',
      consumption: '8.2 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Полный привод 4WD — уверенность в любую погоду',
      'Подогрев передних и задних сидений, руля и зоны покоя дворников',
      'Раздельный климат-контроль и круиз-контроль',
      'Задние парктроники, датчик дождя, 6 динамиков'
    ],
    sourceUrl: 'https://yar.auto4travel.com/kia-sportage-white/'
  },
  {
    id: 'haval-jolion',
    name: 'Haval Jolion',
    badge: '',
    primaryClass: 'crossover',
    classes: ['crossover'],
    classLabel: 'Кроссовер',
    body: 'Кроссовер, 5 дверей',
    color: 'Синий',
    image: './images/haval-jolion.png',
    transmission: 'АКПП',
    engine: '1.5 л · 143 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 84,
    tariffs: { d1_2: 4600, d3_6: 4400, d7_14: 4200, d15_30: 4000, d31_60: 3800 },
    highlights: ['Турбо 143 л.с.', 'Подогрев сидений', 'Расход 7.5 л', 'Багажник до 1133 л'],
    specs: {
      trunk: 'до 1133 л',
      clearance: '170 мм',
      consumption: '7.5 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Современный городской кроссовер с экономичным расходом 7.5 л',
      'Подогрев передних сидений',
      'Просторный салон и трансформируемый багажник до 1133 л',
      'Аудиосистема с радио, RDS, USB и AUX'
    ],
    sourceUrl: 'https://yar.auto4travel.com/haval-jolion/'
  },
  {
    id: 'changan-uni-t',
    name: 'Changan Uni-T',
    badge: 'Эффектный',
    primaryClass: 'crossover',
    classes: ['crossover', 'business'],
    classLabel: 'Кроссовер / Стиль',
    body: 'Кроссовер, 5 дверей',
    color: 'Серый',
    image: './images/changan-uni-t.jpg',
    transmission: 'АКПП',
    engine: '1.5 л · 167 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 89,
    tariffs: { d1_2: 4400, d3_6: 4200, d7_14: 4000, d15_30: 3800, d31_60: 3600 },
    highlights: ['Панорамная крыша', '167 л.с.', 'Электробагажник', 'Экокожа + R20'],
    specs: {
      trunk: '380 л',
      clearance: '180 мм',
      consumption: '7.8 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Футуристичный дизайн, диски R20 и скрытые дверные ручки',
      'Панорамная крыша и отделка салона экокожей',
      'Подогрев передних и задних сидений, подогрев руля',
      'Дисплей 10.3", бесключевой доступ и электропривод багажника',
      'Системы безопасности AEB, FCW, ESP, ABS, TPMS'
    ],
    sourceUrl: 'https://yar.auto4travel.com/changan-uni-t/'
  },
  {
    id: 'kia-seltos-luxe',
    name: 'Kia Seltos Luxe',
    badge: '',
    primaryClass: 'crossover',
    classes: ['crossover'],
    classLabel: 'Кроссовер',
    body: 'Кроссовер, 5 дверей',
    color: 'Чёрный',
    image: './images/kia-seltos-luxe.png',
    transmission: 'АКПП',
    engine: '1.6 л · 128 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 82,
    tariffs: { d1_2: 4000, d3_6: 3800, d7_14: 3600, d15_30: 3400, d31_60: 3200 },
    highlights: ['Климат-контроль', 'Круиз-контроль', 'Клиренс 185 мм', 'Расход 7.4 л'],
    specs: {
      trunk: '468 л',
      clearance: '185 мм',
      consumption: '7.4 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Климат-контроль, кондиционер и круиз-контроль',
      'Обогрев сидений и электрозеркала с обогревом',
      'Вместительный багажник 468 л и клиренс 185 мм',
      'Мультируль и аудиосистема USB/AUX'
    ],
    sourceUrl: 'https://yar.auto4travel.com/kia-seltos-758/'
  },
  {
    id: 'nissan-terrano-black',
    name: 'Nissan Terrano Black',
    badge: '4WD + Клиренс 250',
    primaryClass: 'crossover',
    classes: ['crossover'],
    classLabel: 'Кроссовер',
    body: 'Внедорожник, 5 дверей',
    color: 'Чёрный',
    image: './images/nissan-terrano-black.jpg',
    transmission: 'АКПП',
    engine: '2.0 л · 148 л.с.',
    fuel: 'Бензин',
    drive: '4WD (полный)',
    is4WD: true,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 80,
    tariffs: { d1_2: 4000, d3_6: 3800, d7_14: 3600, d15_30: 3400, d31_60: 3200 },
    highlights: ['Полный привод 4WD', 'Кожаный салон', 'Автозапуск', 'Камера + навигация'],
    specs: {
      trunk: '475 л',
      clearance: '250 мм',
      consumption: '11.3 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Полный привод 4WD и максимальный дорожный просвет 250 мм',
      'Кожаная отделка сидений и руля, дистанционный запуск двигателя',
      'Подогрев передних сидений и лобового стекла',
      'Камера заднего вида, парктроники и мультимедиа 7" с навигацией'
    ],
    sourceUrl: 'https://yar.auto4travel.com/nissan-terrano-black/'
  },
  {
    id: 'renault-kaptur',
    name: 'Renault Kaptur',
    badge: 'Выгодный кроссовер',
    primaryClass: 'crossover',
    classes: ['crossover'],
    classLabel: 'Кроссовер',
    body: 'Кроссовер, 5 дверей',
    color: 'Белый',
    image: './images/renault-kaptur.jpg',
    transmission: 'АКПП',
    engine: '1.6 л · 123 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 5000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 81,
    tariffs: { d1_2: 3600, d3_6: 3400, d7_14: 3200, d15_30: 3000, d31_60: 2850 },
    highlights: ['Клиренс 205 мм', 'Кондиционер', 'Обогрев сидений', 'Расход 7.9 л'],
    specs: {
      trunk: '387 л',
      clearance: '205 мм',
      consumption: '7.9 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Самый доступный кроссовер в автопарке с клиренсом 205 мм',
      'Кондиционер, обогрев сидений и зеркал',
      'Энергоёмкая подвеска для городских и загородных дорог',
      'Аудиосистема с USB и AUX (4 динамика)'
    ],
    sourceUrl: 'https://yar.auto4travel.com/renault-kaptur-061/'
  },
  {
    id: 'kia-cerato-luxe-gray',
    name: 'Kia Cerato Luxe Gray',
    badge: 'Хит комфорта',
    primaryClass: 'comfort',
    classes: ['comfort'],
    classLabel: 'Комфорт',
    body: 'Седан, 4 двери',
    color: 'Серый металлик',
    image: './images/kia-cerato-luxe-gray.jpg',
    transmission: 'АКПП',
    engine: '2.0 л · 150 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 3000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 94,
    tariffs: { d1_2: 3600, d3_6: 3400, d7_14: 3200, d15_30: 3000, d31_60: 2800 },
    highlights: ['150 л.с.', 'Яндекс + CarPlay', 'Камера + парктроник', 'Багажник 502 л'],
    specs: {
      trunk: '502 л',
      clearance: '150 мм',
      consumption: '7.4 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Динамичный двигатель 2.0 (150 л.с.) и плавная АКПП',
      'Мультимедиа 8" с Яндекс.Навигатором, Apple CarPlay и Android Auto',
      'Раздельный климат-контроль, круиз-контроль, подогрев руля и сидений',
      'Камера заднего вида, задние парктроники и огромный багажник 502 л',
      'Минимальный залог как для седана — 3 000 ₽'
    ],
    sourceUrl: 'https://yar.auto4travel.com/kia-cerato-luxe-gray-2/'
  },
  {
    id: 'baic-u5-plus',
    name: 'Baic U5 Plus',
    badge: 'Новинка',
    primaryClass: 'comfort',
    classes: ['comfort'],
    classLabel: 'Комфорт',
    body: 'Седан, 4 двери',
    color: 'Тёмно-серый',
    image: './images/baic-u5-plus.jpg',
    transmission: 'Вариатор (АКПП)',
    engine: '1.5 л · 113 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 3000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 85,
    tariffs: { d1_2: 3600, d3_6: 3400, d7_14: 3200, d15_30: 3000, d31_60: 2800 },
    highlights: ['Экран 12.3"', 'Салон экокожа', '3 USB-разъёма', 'Залог 3 000 ₽'],
    specs: {
      trunk: '430 л',
      clearance: '155 мм',
      consumption: '7.7 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Свежий седан C-класса с плавным вариатором',
      'Обивка сидений экокожей и кондиционер',
      'Мультимедиа-экран 12.3" с Bluetooth, Carbitlink и 6 динамиками',
      '3 USB-порта, литые диски 16" и багажник 430 л'
    ],
    sourceUrl: 'https://yar.auto4travel.com/baic-u5-plus/'
  },
  {
    id: 'changan-alsvin',
    name: 'Changan Alsvin',
    badge: 'С люком',
    primaryClass: 'economy',
    classes: ['economy', 'comfort'],
    classLabel: 'Эконом / Комфорт',
    body: 'Седан, 4 двери',
    color: 'Белый',
    image: './images/changan-alsvin.jpg',
    transmission: 'АКПП',
    engine: '1.5 л · 98 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 3000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 87,
    tariffs: { d1_2: 3200, d3_6: 3050, d7_14: 2900, d15_30: 2750, d31_60: 2600 },
    highlights: ['Люк в крыше', '2 камеры обзора', 'Круиз-контроль', 'Расход 6.2 л'],
    specs: {
      trunk: '380 л',
      clearance: '150 мм',
      consumption: '6.2 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Богатое оснащение для своего класса: люк и комбинированная экокожа',
      'Камера заднего вида + правая камера бокового обзора и 3 парктроника',
      'Круиз-контроль, кондиционер и система Старт/Стоп',
      'Дисплей 7" с Bluetooth и Hands Free, расход всего 6.2 л/100 км'
    ],
    sourceUrl: 'https://yar.auto4travel.com/changan-alsvin/'
  },
  {
    id: 'hyundai-solaris-new',
    name: 'Hyundai Solaris NEW',
    badge: 'Лучшая цена',
    primaryClass: 'economy',
    classes: ['economy'],
    classLabel: 'Эконом',
    body: 'Седан, 4 двери',
    color: 'Серый металлик',
    image: './images/hyundai-solaris-new.jpg',
    transmission: 'АКПП',
    engine: '1.6 л · 123 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 3000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 96,
    tariffs: { d1_2: 3000, d3_6: 2850, d7_14: 2700, d15_30: 2550, d31_60: 2400 },
    highlights: ['123 л.с. АКПП', 'Кондиционер', 'Подогрев сидений', 'Залог 3 000 ₽'],
    specs: {
      trunk: '480 л',
      clearance: '160 мм',
      consumption: '6.4 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Надёжный седан с автоматом и двигателем 1.6 (123 л.с.)',
      'Кондиционер, подогрев передних сидений и зеркал',
      'Аудиосистема CD/AUX/USB, 2 розетки 12В',
      'Системы безопасности ABS/TCS/HAC, Isofix и ЭРА-ГЛОНАСС'
    ],
    sourceUrl: 'https://yar.auto4travel.com/hyundai-solaris-new-056/'
  },
  {
    id: 'kia-rio-x-line',
    name: 'Kia Rio X-Line',
    badge: 'Хэтчбек',
    primaryClass: 'economy',
    classes: ['economy'],
    classLabel: 'Эконом',
    body: 'Кросс-хэтчбек, 5 дверей',
    color: 'Белый',
    image: './images/kia-rio-x-line.jpg',
    transmission: 'АКПП',
    engine: '1.6 л · 123 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 3000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 91,
    tariffs: { d1_2: 3000, d3_6: 2850, d7_14: 2600, d15_30: 2550, d31_60: 2400 },
    highlights: ['Повышенный клиренс', '5 дверей', 'Подогрев сидений', 'Выгодно на 7–14 дн'],
    specs: {
      trunk: '390 л',
      clearance: '170 мм',
      consumption: '6.6 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Практичный 5-дверный кузов с повышенным дорожным просветом',
      'Кондиционер, подогрев передних сидений и обогрев зеркал',
      'Все электростеклоподъёмники, аудиосистема USB/AUX, 2 розетки 12В',
      'Крепления Isofix, ABS/TCS и ЭРА-ГЛОНАСС'
    ],
    sourceUrl: 'https://yar.auto4travel.com/kia-rio-x-line-993/'
  },
  {
    id: 'kia-rio-grey',
    name: 'KIA RIO Grey',
    badge: 'Хит проката',
    primaryClass: 'economy',
    classes: ['economy'],
    classLabel: 'Эконом',
    body: 'Седан, 4 двери',
    color: 'Серый',
    image: './images/kia-rio-grey.jpg',
    transmission: 'АКПП',
    engine: '1.6 л · 123 л.с.',
    fuel: 'Бензин',
    drive: '2WD (передний)',
    is4WD: false,
    deposit: 3000,
    dailyKm: 300,
    minAge: 22,
    minExp: 2,
    popularity: 93,
    tariffs: { d1_2: 3000, d3_6: 2850, d7_14: 2700, d15_30: 2550, d31_60: 2400 },
    highlights: ['Расход 5.7 л', 'Багажник 480 л', 'Кожаный руль', 'Залог 3 000 ₽'],
    specs: {
      trunk: '480 л',
      clearance: '160 мм',
      consumption: '5.7 л / 100 км',
      seats: '5 мест'
    },
    features: [
      'Самый экономичный в линейке: смешанный расход 5.7 л/100 км',
      'Кондиционер, обогрев сидений и боковых зеркал',
      'Кожаная отделка руля и селектора КПП, мультируль',
      'Просторный багажник 480 л, USB/AUX, все электростеклоподъёмники'
    ],
    sourceUrl: 'https://yar.auto4travel.com/kia-rio-219/'
  }
];

window.AUTO4TRAVEL_TRIPS = [
  { name: 'Толгский монастырь', time: '25 мин', dist: '18 км', tag: 'До 1 часа', desc: 'Свято-Введенский монастырь XIV века и знаменитая кедровая роща на берегу Волги.' },
  { name: 'Тутаев', time: '45 мин', dist: '40 км', tag: 'До 1 часа', desc: 'Живописные панорамы обоих берегов Волги и Воскресенский собор.' },
  { name: 'Ростов Великий', time: '55 мин', dist: '58 км', tag: 'До 1 часа', desc: 'Белокаменный Ростовский кремль, озеро Неро и знаменитая финифть.' },
  { name: 'Рыбинск', time: '1 ч 20 мин', dist: '85 км', tag: 'На целый день', desc: 'Исторический центр со старинными вывесками, Рыбинское море и набережная.' },
  { name: 'Углич и Мышкин', time: '1 ч 40 мин', dist: '110 км', tag: 'На целый день', desc: 'Кремль царевича Дмитрия, Угличская ГЭС и атмосферная переправа в Мышкин.' },
  { name: 'Переславль-Залесский', time: '1 ч 50 мин', dist: '125 км', tag: 'На целый день', desc: 'Плещеево озеро, Ботик Петра I, древние монастыри и Синий камень.' }
];

window.AUTO4TRAVEL_FAQ = [
  {
    q: 'Какие документы нужны для получения автомобиля?',
    a: 'Гражданам РФ потребуются только паспорт, водительское удостоверение категории B и действующая регистрация в РФ. Иностранным гражданам — международный паспорт и водительское удостоверение. Юридическим лицам — реквизиты организации, доверенность на подписание договора и документы сотрудников, допущенных к управлению.'
  },
  {
    q: 'Какой минимальный возраст и стаж водителя?',
    a: 'Арендовать любой автомобиль нашего парка — от эконома до флагманского Geely Monjaro — можно с 22 лет при водительском стаже от 2 лет и наличии прав категории B.'
  },
  {
    q: 'Сколько составляет залог и когда он возвращается?',
    a: 'Залог составляет 3 000 ₽ для легковых автомобилей (седанов и хэтчбеков) и 5 000 ₽ для кроссоверов и внедорожников. Залог вносится при получении автомобиля и полностью возвращается при сдаче машины при соблюдении условий договора.'
  },
  {
    q: 'Включена ли страховка и какая?',
    a: 'Да, все 17 автомобилей Auto4Travel полностью застрахованы по ОСАГО и КАСКО и регулярно проходят плановое техническое обслуживание.'
  },
  {
    q: 'Какой лимит пробега и можно ли выезжать из Ярославля?',
    a: 'В тариф включён лимит 300 км в сутки (суммируется за весь период аренды). Перепробег оплачивается по честной ставке 5 ₽ за километр. Вы можете свободно путешествовать по Ярославской области и Золотому кольцу (Ростов, Рыбинск, Углич, Переславль и др.).'
  },
  {
    q: 'Как работают скидки за длительную аренду и продление?',
    a: 'Чем дольше срок договора, тем ниже суточный тариф: скидки автоматически действуют от 3, 7, 15 и 31 дня (экономия до 20%). Обратите внимание: при последующем посуточном продлении уже открытого договора применяется тариф 1 суток, поэтому выгоднее сразу бронировать нужный срок.'
  },
  {
    q: 'Можно ли заказать подачу в аэропорт «Туношна» или по адресу?',
    a: 'Да! Получение в офисе на Московском проспекте, 74 — бесплатно (ежедневно 09:00–21:00). Подача или возврат по адресу в черте Ярославля стоит 1 000 ₽, в аэропорт «Туношна» — 1 500 ₽. Выдача и возврат в нерабочее время (22:00–08:00) — 1 000 ₽.'
  },
  {
    q: 'Какие правила по топливу, мойке и возврату машины?',
    a: 'Автомобиль выдаётся чистым и с полным баком бензина — вернуть его нужно в том же состоянии не позднее 2 часов после окончания срока аренды. При нехватке топлива расчёт 120 ₽/л. Если нет времени заезжать на мойку, её можно оплатить на месте: 1 500 ₽ за седан, 2 000 ₽ за кроссовер (химчистка салона — 5 000 ₽).'
  }
];
