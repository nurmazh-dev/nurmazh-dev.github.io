// ВСЁ СОДЕРЖИМОЕ САЙТА — ЗДЕСЬ.
// Под нового клиента меняйте только этот файл (и цвета в начале css/style.css).
// Каждый текст задан на трёх языках: kk — казахский, ru — русский, en — английский.
// Первый язык в списке languages открывается по умолчанию.
//
// ВАЖНО ДЛЯ КЛИНИКИ. Реклама медуслуг в РК ограничена (Кодекс «О здоровье народа», ст. 56):
// нельзя обещать гарантированный результат, называть услуги «уникальными», «самыми
// безопасными/эффективными», сравнивать с другими клиниками, рекламировать без лицензии
// и врачей без сертификата специалиста. Не пишите «без боли», «лучшие врачи», «100%».
// Фото «до/после» не используем.

window.SITE = {
  languages: ['kk', 'ru', 'en'],

  // Пометка «это демо». Для настоящего клиента поставьте false.
  demo: true,

  business: {
    name: 'Meiir Dental',
    // Номер WhatsApp только цифрами, с кодом страны, без «+». Сейчас это заглушка.
    whatsapp: '77000000000',
    phone: '+7 700 000 00 00',
    instagram: '',              // например 'meiir.dental'; пусто — строка не показывается
    // Ссылка на точку в 2ГИС. Для клиента: откройте клинику в 2ГИС → «Поделиться».
    map2gis: 'https://2gis.kz/astana',
    priceCurrency: '₸'
  },

  // Лицензия клиники. Для клиента: номер и дата с elicense.kz (есть в карточке 2ГИС или у клиники).
  license: {
    number: '№ 00000000',
    date: '01.01.2025'
  },

  // Кто сделал сайт (ссылка в подвале). Пусто — строка не показывается.
  madeBy: { name: 'nurmazh-dev', url: 'https://nurmazh-dev.github.io' },

  text: {
    title: {
      kk: 'Meiir Dental — Астанадағы стоматология',
      ru: 'Meiir Dental — стоматология в Астане',
      en: 'Meiir Dental — dental clinic in Astana'
    },
    demoBanner: {
      kk: 'Бұл — демо-сайт. Клиника, дәрігерлер, бағалар мен пікірлер ойдан алынған.',
      ru: 'Это демо-сайт. Клиника, врачи, цены и отзывы вымышлены.',
      en: 'This is a demo website. The clinic, doctors, prices and reviews are fictional.'
    },
    navServices: { kk: 'Бағалар', ru: 'Цены', en: 'Prices' },
    navTeam: { kk: 'Дәрігерлер', ru: 'Врачи', en: 'Doctors' },
    navFaq: { kk: 'Сұрақтар', ru: 'Вопросы', en: 'FAQ' },
    navContacts: { kk: 'Байланыс', ru: 'Контакты', en: 'Contacts' },

    heroTitle: {
      kk: 'Астанадағы отбасылық стоматология',
      ru: 'Семейная стоматология в Астане',
      en: 'Family dental clinic in Astana'
    },
    heroText: {
      kk: 'Тексеру, емдеу, гигиена, хирургия және балалар қабылдауы. Емдеу жоспары мен құны жұмыс басталғанға дейін айтылады.',
      ru: 'Осмотр, лечение, гигиена, хирургия и детский приём. План лечения и стоимость обсуждаем до начала работы.',
      en: 'Check-ups, treatment, hygiene, surgery and children’s dentistry. We agree the treatment plan and cost before we start.'
    },
    book: { kk: 'WhatsApp арқылы жазылу', ru: 'Записаться в WhatsApp', en: 'Book on WhatsApp' },
    bookShort: { kk: 'Жазылу', ru: 'Записаться', en: 'Book' },
    bookDoctor: { kk: 'Дәрігерге жазылу', ru: 'Записаться к врачу', en: 'Book this doctor' },
    seePrices: { kk: 'Бағалар', ru: 'Цены', en: 'Prices' },

    fact1: { kk: 'Дс–Сб 09:00–20:00', ru: 'Пн–Сб 09:00–20:00', en: 'Mon–Sat 09:00–20:00' },
    fact2: { kk: 'Kaspi QR арқылы төлем', ru: 'Оплата через Kaspi QR', en: 'Kaspi QR payment' },
    fact3: { kk: 'Балалар 3 жастан', ru: 'Дети с 3 лет', en: 'Children from age 3' },

    servicesTitle: { kk: 'Қызметтер мен бағалар', ru: 'Услуги и цены', en: 'Services and prices' },
    servicesNote: {
      kk: 'Бағалар «бастап» көрсетілген. Нақты құны дәрігер тексергеннен кейін белгілі болады.',
      ru: 'Цены указаны «от». Точная стоимость — после осмотра врача.',
      en: 'Prices are “from”. The exact cost is set after the doctor’s check-up.'
    },
    // {p} — место цены.
    priceFrom: { kk: '{p}-ден бастап', ru: 'от {p}', en: 'from {p}' },

    teamTitle: { kk: 'Дәрігерлер', ru: 'Врачи', en: 'Our doctors' },
    experience: { kk: 'Тәжірибесі: {n} жыл', ru: 'Стаж: {n} лет', en: 'Experience: {n} years' },

    clinicTitle: { kk: 'Клиника', ru: 'Клиника', en: 'The clinic' },
    galleryPlaceholder: {
      kk: 'Мұнда клиниканың фотосы болады',
      ru: 'Здесь будет фото клиники',
      en: 'A photo of the clinic goes here'
    },

    licenseTitle: { kk: 'Лицензия', ru: 'Лицензия', en: 'License' },
    licenseText: {
      kk: 'Медициналық қызметке арналған мемлекеттік лицензия {number}, {date} берілген. Дәрігерлерде маман сертификаттары бар.',
      ru: 'Государственная лицензия на медицинскую деятельность {number} от {date}. У врачей есть сертификаты специалиста.',
      en: 'State medical license {number}, issued {date}. All doctors hold specialist certificates.'
    },
    licenseCheck: {
      kk: 'Лицензияны elicense.kz сайтынан тексеруге болады.',
      ru: 'Лицензию можно проверить на elicense.kz.',
      en: 'The license can be checked at elicense.kz.'
    },

    reviewsTitle: { kk: 'Пациенттер пікірі', ru: 'Отзывы пациентов', en: 'Patient reviews' },
    sample: { kk: 'мысал', ru: 'пример', en: 'sample' },

    faqTitle: { kk: 'Жиі қойылатын сұрақтар', ru: 'Частые вопросы', en: 'Questions' },

    contactsTitle: { kk: 'Мекенжай және байланыс', ru: 'Адрес и контакты', en: 'Address and contacts' },
    addressLabel: { kk: 'Мекенжай', ru: 'Адрес', en: 'Address' },
    address: { kk: 'Астана, Мысал көшесі, 1', ru: 'Астана, ул. Примерная, 1', en: '1 Example St, Astana' },
    hoursLabel: { kk: 'Жұмыс уақыты', ru: 'Часы работы', en: 'Opening hours' },
    hours: { kk: 'Дс–Сб 09:00–20:00, Жс демалыс', ru: 'Пн–Сб 09:00–20:00, Вс выходной', en: 'Mon–Sat 09:00–20:00, closed Sun' },
    phoneLabel: { kk: 'Телефон', ru: 'Телефон', en: 'Phone' },
    openMap: { kk: '2GIS-те ашу', ru: 'Открыть в 2ГИС', en: 'Open in 2GIS' },

    ctaTitle: { kk: 'Тексеруге жазылыңыз', ru: 'Запишитесь на осмотр', en: 'Book a check-up' },
    ctaText: {
      kk: 'WhatsApp-қа жазыңыз, әкімші бос уақытты айтады.',
      ru: 'Напишите в WhatsApp, и администратор подскажет свободное время.',
      en: 'Message us on WhatsApp and the front desk will suggest a free time.'
    },
    // Обязательная по смыслу пометка для медицинской рекламы.
    disclaimer: {
      kk: 'Қарсы көрсетілімдер бар. Маман кеңесі қажет.',
      ru: 'Имеются противопоказания. Необходима консультация специалиста.',
      en: 'Contraindications apply. Consult a specialist.'
    },
    // Текст, который откроется в WhatsApp. К нему добавится услуга или врач.
    waMessage: {
      kk: 'Сәлеметсіз бе! Қабылдауға жазылғым келеді',
      ru: 'Здравствуйте! Хочу записаться на приём',
      en: 'Hello! I’d like to book an appointment'
    },
    waDoctor: { kk: 'дәрігер', ru: 'врач', en: 'doctor' },
    madeBy: { kk: 'Сайтты жасаған:', ru: 'Сайт сделал:', en: 'Website by' }
  },

  // Услуги: название на трёх языках, цена «от» в тенге.
  services: [
    { name: { kk: 'Кеңес және тексеру', ru: 'Консультация и осмотр', en: 'Consultation and check-up' }, price: 3000 },
    { name: { kk: 'Кәсіби гигиена', ru: 'Профессиональная гигиена', en: 'Professional cleaning' }, price: 15000 },
    { name: { kk: 'Тісжегіні емдеу', ru: 'Лечение кариеса', en: 'Cavity filling' }, price: 15000 },
    { name: { kk: 'Түбір өзектерін емдеу', ru: 'Лечение каналов', en: 'Root canal treatment' }, price: 30000 },
    { name: { kk: 'Тісті жұлу', ru: 'Удаление зуба', en: 'Tooth extraction' }, price: 8000 },
    { name: { kk: 'Металл-керамика қаптама', ru: 'Металлокерамическая коронка', en: 'Porcelain-fused-to-metal crown' }, price: 40000 },
    { name: { kk: 'Имплант орнату', ru: 'Установка импланта', en: 'Dental implant' }, price: 150000 },
    { name: { kk: 'Балалар қабылдауы', ru: 'Детский приём', en: 'Children’s appointment' }, price: 5000 }
  ],

  // Врачи. photo — путь к фото (например 'img/aigerim.jpg'); пусто — кружок с буквой.
  // Для клиента: только врачи с действующим сертификатом специалиста, с их согласия.
  team: [
    { name: 'Айгерім', years: 9, photo: '', role: { kk: 'Терапевт-стоматолог', ru: 'Стоматолог-терапевт', en: 'General dentist' } },
    { name: 'Ержан', years: 12, photo: '', role: { kk: 'Хирург-стоматолог, имплантолог', ru: 'Стоматолог-хирург, имплантолог', en: 'Oral surgeon, implantologist' } },
    { name: 'Тимур', years: 10, photo: '', role: { kk: 'Ортопед-стоматолог', ru: 'Стоматолог-ортопед', en: 'Prosthodontist' } },
    { name: 'Мадина', years: 6, photo: '', role: { kk: 'Балалар стоматологы', ru: 'Детский стоматолог', en: 'Children’s dentist' } }
  ],

  // Фото клиники (не «до/после»!). src — путь к фото; пусто — заглушка с подписью.
  gallery: [
    { src: '', caption: { kk: 'Қабылдау бөлмесі', ru: 'Ресепшен', en: 'Reception' } },
    { src: '', caption: { kk: 'Кабинет', ru: 'Кабинет', en: 'Treatment room' } }
  ],

  // Отзывы. Для настоящего клиента — только реальные отзывы (например, из 2ГИС), с разрешения.
  // Без обещаний результата и без слов «не больно», «лучший».
  reviews: [
    {
      name: 'Сәуле',
      text: {
        kk: 'Дәрігер не істейтінін әр қадамда түсіндірді. Құнын алдын ала айтты, кейін өзгерген жоқ.',
        ru: 'Врач объяснял каждый шаг. Стоимость назвали заранее, потом она не менялась.',
        en: 'The doctor explained every step. They told me the cost upfront and it didn’t change.'
      }
    },
    {
      name: 'Олжас',
      text: {
        kk: 'WhatsApp арқылы жазылдым, уақытында қабылдады. Клиника таза әрі тыныш.',
        ru: 'Записался через WhatsApp, приняли вовремя. В клинике чисто и спокойно.',
        en: 'Booked via WhatsApp and was seen on time. The clinic is clean and calm.'
      }
    },
    {
      name: 'Динара',
      text: {
        kk: 'Балама алғаш рет тіс дәрігеріне бардық. Дәрігер асықпай, баламен жақсы сөйлесті.',
        ru: 'Первый раз водили ребёнка к стоматологу. Врач не торопился и хорошо нашёл подход.',
        en: 'Our child’s first visit to a dentist. The doctor took her time and was great with our son.'
      }
    }
  ],

  // Частые вопросы. Отвечаем честно, без обещаний результата.
  faq: [
    {
      q: { kk: 'Емдеу ауыра ма?', ru: 'Больно ли лечиться?', en: 'Does treatment hurt?' },
      a: {
        kk: 'Қажет болса, жергілікті анестезия жасалады. Дәрігер не болатынын алдын ала айтып, сұрақтарыңызға жауап береді.',
        ru: 'Если это показано, врач проводит местную анестезию. Перед началом он расскажет, что будет происходить, и ответит на вопросы.',
        en: 'Local anaesthetic is used when indicated. Before starting, the doctor explains what will happen and answers your questions.'
      }
    },
    {
      q: { kk: 'Бөліп төлеуге бола ма?', ru: 'Можно ли оплатить в рассрочку?', en: 'Can I pay in instalments?' },
      a: {
        kk: 'Kaspi QR арқылы төлеуге болады. Бөліп төлеу мүмкіндігін әкімшіден нақтылаңыз.',
        ru: 'Оплатить можно через Kaspi QR. Возможность рассрочки уточняйте у администратора.',
        en: 'You can pay with Kaspi QR. Please ask the front desk about instalment options.'
      }
    },
    {
      q: { kk: 'Емдеу қанша тұрады?', ru: 'Сколько будет стоить лечение?', en: 'How much will treatment cost?' },
      a: {
        kk: 'Тексеру 3 000 ₸-ден басталады. Дәрігер тексергеннен кейін емдеу жоспары мен нақты құнын айтады.',
        ru: 'Осмотр — от 3 000 ₸. После осмотра врач составит план лечения и назовёт точную стоимость.',
        en: 'A check-up starts from 3,000 ₸. After it, the doctor gives you a treatment plan and the exact cost.'
      }
    },
    {
      q: { kk: 'Тіс қатты ауырса, не істеу керек?', ru: 'Что делать, если сильно болит зуб?', en: 'What if I have bad toothache?' },
      a: {
        kk: 'WhatsApp-қа жазыңыз, ең жақын бос уақытты табуға тырысамыз.',
        ru: 'Напишите в WhatsApp, постараемся найти ближайшее свободное время.',
        en: 'Message us on WhatsApp and we’ll try to find the nearest free slot.'
      }
    },
    {
      q: { kk: 'Балаларды қабылдайсыздар ма?', ru: 'Принимаете ли детей?', en: 'Do you see children?' },
      a: {
        kk: 'Иә, балалар стоматологы 3 жастан бастап қабылдайды.',
        ru: 'Да, детский стоматолог принимает с 3 лет.',
        en: 'Yes, our children’s dentist sees kids from age 3.'
      }
    }
  ]
};
