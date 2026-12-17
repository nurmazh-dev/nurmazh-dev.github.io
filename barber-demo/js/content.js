// ВСЁ СОДЕРЖИМОЕ САЙТА — ЗДЕСЬ.
// Под нового клиента меняйте только этот файл (и цвета в начале css/style.css).
// Каждый текст задан на трёх языках: kk — казахский, ru — русский, en — английский.
// Первый язык в списке languages открывается по умолчанию.

window.SITE = {
  languages: ['kk', 'ru', 'en'],

  // Пометка «это демо». Для настоящего клиента поставьте false.
  demo: true,

  business: {
    name: 'Qaiyn Barber',
    // Номер WhatsApp только цифрами, с кодом страны, без «+». Сейчас это заглушка.
    whatsapp: '77000000000',
    phone: '+7 700 000 00 00',
    instagram: '',              // например 'qaiyn.barber'; пусто — строка не показывается
    // Ссылка на точку в 2ГИС. Для клиента: откройте его фирму в 2ГИС → «Поделиться».
    map2gis: 'https://2gis.kz/astana',
    priceCurrency: '₸'
  },

  // Кто сделал сайт (ссылка в подвале). Пусто — строка не показывается.
  madeBy: { name: 'nurmazh-dev', url: 'https://nurmazh-dev.github.io' },

  text: {
    title: {
      kk: 'Qaiyn Barber — Астанадағы барбершоп',
      ru: 'Qaiyn Barber — барбершоп в Астане',
      en: 'Qaiyn Barber — barbershop in Astana'
    },
    demoBanner: {
      kk: 'Бұл — демо-сайт. Атауы, мекенжайы, шеберлері мен пікірлері ойдан алынған.',
      ru: 'Это демо-сайт. Название, адрес, мастера и отзывы вымышлены.',
      en: 'This is a demo website. The name, address, barbers and reviews are fictional.'
    },
    navServices: { kk: 'Қызметтер', ru: 'Услуги', en: 'Services' },
    navTeam: { kk: 'Шеберлер', ru: 'Мастера', en: 'Barbers' },
    navReviews: { kk: 'Пікірлер', ru: 'Отзывы', en: 'Reviews' },
    navContacts: { kk: 'Байланыс', ru: 'Контакты', en: 'Contacts' },

    heroTitle: {
      kk: 'Астанадағы тыныш әрі жайлы барбершоп',
      ru: 'Спокойный и уютный барбершоп в Астане',
      en: 'A calm, cozy barbershop in Astana'
    },
    heroText: {
      kk: 'Ерлер шаш қиюы, сақал күтімі және ұстарамен қырыну. WhatsApp арқылы бір минутта жазылыңыз.',
      ru: 'Мужские стрижки, уход за бородой и бритьё опасной бритвой. Запишитесь в WhatsApp за минуту.',
      en: 'Men’s haircuts, beard care and straight-razor shaves. Book on WhatsApp in a minute.'
    },
    book: { kk: 'WhatsApp арқылы жазылу', ru: 'Записаться в WhatsApp', en: 'Book on WhatsApp' },
    bookShort: { kk: 'Жазылу', ru: 'Записаться', en: 'Book' },
    seePrices: { kk: 'Бағалар', ru: 'Цены', en: 'Prices' },

    fact1: { kk: 'Күн сайын 10:00–21:00', ru: 'Ежедневно 10:00–21:00', en: 'Daily 10:00–21:00' },
    fact2: { kk: 'Kaspi QR арқылы төлем', ru: 'Оплата через Kaspi QR', en: 'Kaspi QR payment' },
    fact3: { kk: 'Кезексіз, уақытында', ru: 'Без очереди, вовремя', en: 'On time, no queue' },

    servicesTitle: { kk: 'Қызметтер мен бағалар', ru: 'Услуги и цены', en: 'Services and prices' },
    servicesNote: {
      kk: 'Бағасы алдын ала белгілі, қосымша төлем жоқ.',
      ru: 'Цена известна заранее, без доплат.',
      en: 'Prices are fixed upfront, no hidden extras.'
    },
    minutes: { kk: 'мин', ru: 'мин', en: 'min' },

    teamTitle: { kk: 'Шеберлер', ru: 'Мастера', en: 'Our barbers' },
    galleryTitle: { kk: 'Жұмыстарымыз', ru: 'Наши работы', en: 'Our work' },
    galleryPlaceholder: {
      kk: 'Мұнда шеберлердің жұмыс фотолары болады',
      ru: 'Здесь будут фото работ мастеров',
      en: 'Photos of real work go here'
    },
    reviewsTitle: { kk: 'Клиенттер пікірі', ru: 'Отзывы клиентов', en: 'Client reviews' },
    sample: { kk: 'мысал', ru: 'пример', en: 'sample' },

    contactsTitle: { kk: 'Мекенжай және байланыс', ru: 'Адрес и контакты', en: 'Address and contacts' },
    addressLabel: { kk: 'Мекенжай', ru: 'Адрес', en: 'Address' },
    address: { kk: 'Астана, Мысал көшесі, 1', ru: 'Астана, ул. Примерная, 1', en: '1 Example St, Astana' },
    hoursLabel: { kk: 'Жұмыс уақыты', ru: 'Часы работы', en: 'Opening hours' },
    hours: { kk: 'Күн сайын 10:00–21:00', ru: 'Ежедневно 10:00–21:00', en: 'Daily 10:00–21:00' },
    phoneLabel: { kk: 'Телефон', ru: 'Телефон', en: 'Phone' },
    openMap: { kk: '2GIS-те ашу', ru: 'Открыть в 2ГИС', en: 'Open in 2GIS' },

    ctaTitle: { kk: 'Бүгін жазылғыңыз келе ме?', ru: 'Хотите записаться на сегодня?', en: 'Want a slot today?' },
    ctaText: {
      kk: 'WhatsApp-қа жазыңыз, бос уақытты бірден айтамыз.',
      ru: 'Напишите в WhatsApp, и мы сразу подскажем свободное время.',
      en: 'Message us on WhatsApp and we’ll tell you the free slots right away.'
    },
    // Текст, который откроется в WhatsApp. К нему добавится выбранная услуга.
    waMessage: {
      kk: 'Сәлеметсіз бе! Жазылғым келеді',
      ru: 'Здравствуйте! Хочу записаться',
      en: 'Hello! I’d like to book'
    },
    madeBy: { kk: 'Сайтты жасаған:', ru: 'Сайт сделал:', en: 'Website by' }
  },

  // Услуги: название на трёх языках, цена в тенге, длительность в минутах.
  services: [
    { name: { kk: 'Ерлер шаш қиюы', ru: 'Мужская стрижка', en: 'Men’s haircut' }, price: 6000, minutes: 45 },
    { name: { kk: 'Машинкамен қию', ru: 'Стрижка машинкой', en: 'Clipper cut' }, price: 4000, minutes: 30 },
    { name: { kk: 'Сақалды үлгілеу', ru: 'Моделирование бороды', en: 'Beard trim and shape' }, price: 4000, minutes: 30 },
    { name: { kk: 'Шаш қию және сақал', ru: 'Стрижка и борода', en: 'Haircut and beard' }, price: 9000, minutes: 75 },
    { name: { kk: 'Ұстарамен қырыну', ru: 'Бритьё опасной бритвой', en: 'Straight-razor shave' }, price: 5000, minutes: 40 },
    { name: { kk: 'Балалар шаш қиюы (12 жасқа дейін)', ru: 'Детская стрижка (до 12 лет)', en: 'Kids’ haircut (under 12)' }, price: 4000, minutes: 30 }
  ],

  // Мастера. photo — путь к фото (например 'img/erlan.jpg'); пусто — кружок с буквой.
  team: [
    { name: 'Ерлан', photo: '', role: { kk: 'Аға шебер, 8 жыл тәжірибе', ru: 'Старший мастер, 8 лет опыта', en: 'Senior barber, 8 years' } },
    { name: 'Данияр', photo: '', role: { kk: 'Шебер, fade және классикалық қию', ru: 'Мастер, fade и классические стрижки', en: 'Barber, fades and classic cuts' } },
    { name: 'Арман', photo: '', role: { kk: 'Сақал және қырыну маманы', ru: 'Специалист по бороде и бритью', en: 'Beard and shave specialist' } }
  ],

  // Галерея. src — путь к фото; пусто — аккуратная заглушка с подписью.
  gallery: [
    { src: '', caption: { kk: 'Fade', ru: 'Fade', en: 'Fade' } },
    { src: '', caption: { kk: 'Классика', ru: 'Классика', en: 'Classic' } },
    { src: '', caption: { kk: 'Сақал', ru: 'Борода', en: 'Beard' } },
    { src: '', caption: { kk: 'Интерьер', ru: 'Интерьер', en: 'Interior' } }
  ],

  // Отзывы. Для настоящего клиента — только реальные отзывы (например, из 2ГИС), с разрешения.
  reviews: [
    {
      name: 'Әли',
      text: {
        kk: 'Шаш қиюы ұнады, шебер не қалайтынымды бірден түсінді. Уақытында, кезексіз қабылдады.',
        ru: 'Стрижка понравилась, мастер сразу понял, чего я хочу. Приняли вовремя, без очереди.',
        en: 'Loved the cut, the barber got what I wanted right away. Seen on time, no queue.'
      }
    },
    {
      name: 'Тимур',
      text: {
        kk: 'Іші жайлы, музыкасы тыныш, шай ұсынды. Сақалды өте ұқыпты жасады.',
        ru: 'Уютно, спокойная музыка, предложили чай. Бороду сделали очень аккуратно.',
        en: 'Cozy place, calm music, they offered tea. Very neat beard work.'
      }
    },
    {
      name: 'Нұрлан',
      text: {
        kk: 'WhatsApp арқылы бір минутта жазылып, сол күні шаш алдырдым. Ұсынамын.',
        ru: 'Записался в WhatsApp за минуту и в тот же день подстригся. Рекомендую.',
        en: 'Booked on WhatsApp in a minute and got my haircut the same day. Recommended.'
      }
    }
  ]
};
