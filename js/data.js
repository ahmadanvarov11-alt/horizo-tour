/* ============================================================
   HORIZO TOUR — data.js
   Barcha kontent uch tilda: uz (default), ru, en
   ============================================================ */

const JOURNEYS = [
  {
    id: "maldiv",
    img: "img/maldiv.jpg",
    featured: true,
    name: { uz: "Maldiv orollari", ru: "Мальдивы", en: "Maldives" },
    desc: {
      uz: "Turkuoz lagunalar, oq qumli plyajlar va eksklyuziv suzuvchi villalar — mutlaq dam olish uchun tropik jannat.",
      ru: "Бирюзовые лагуны, белоснежные пляжи и роскошные виллы над водой — тропический рай для абсолютного расслабления.",
      en: "Turquoise lagoons, white-sand beaches and exclusive overwater villas — a tropical paradise designed for ultimate relaxation."
    },
    duration: { uz: "05 - 07 kun", ru: "05 - 07 дней", en: "05 - 07 Days" },
    ideal: { uz: "Juftliklar", ru: "Для пар", en: "Honeymooners" },
    transport: { uz: "Shaxsiy gidrosamolyot", ru: "Частный гидросамолёт", en: "Private Seaplane" },
    lead: {
      uz: "Cheksiz ko'k va mutlaq yashirinlikka sho'ng'ing — Maldiv sayohati orollar va dengiz uyg'unligiga bag'ishlangan. Kunlaringiz marjon riflarida suzib o'tadi, kechalari esa qum ustida gastronomik ziyofat bilan davom etadi.",
      ru: "Окунитесь в бесконечную синеву и абсолютную приватность — путешествие по Мальдивам построено на гармонии суши и моря. Ваши дни проходят в снорклинге на коралловых рифах, а вечера — за гастрономическим ужином прямо на песке.",
      en: "Dive into a world of endless blue and absolute privacy. This escape focuses on the harmony between land and sea — your days are spent snorkeling vibrant coral reefs, your evenings enjoying gourmet dining on the sand."
    },
    days: [
      { t: { uz: "Gidrosamolyotda jannatga", ru: "Гидросамолётом в рай", en: "Seaplane to Paradise" }, d: { uz: "Maléga yetib keling va gidrosamolyotga o'ting. Atollar ustidan havo manzaralari sizni quyosh botishi bilan suzuvchi villangizga olib boradi.", ru: "Прибытие в Мале и посадка в гидросамолёт. Виды на атоллы с воздуха приведут вас к вилле над водой к закату.", en: "Arrive in Malé and board your seaplane. Aerial views of the atolls lead you to your overwater villa for a sunset." } },
      { t: { uz: "Marjon riflarida snorkeling", ru: "Снорклинг на коралловом рифе", en: "Coral Reef Snorkeling" }, d: { uz: "Biolog bilan uy rifini o'rganing. Dengiz kilichlari, manta nayzalari va minglab rangli tropik baliqlarni toping.", ru: "Исследуйте домашний риф вместе с морским биологом. Встретьте морских черепах, мант и тысячи тропических рыб.", en: "Explore the house reef with a marine biologist. Discover sea turtles, manta rays and thousands of colorful tropical fish." } },
      { t: { uz: "Qum orolida shaxsiy piknik", ru: "Частный пикник на песчаной косе", en: "Sandbank Private Picnic" }, d: { uz: "Sizni cheksiz okean o'rtasidagi bo'sh qum oroliga olib boramiz. O'zimiz uchun gourmet tushlik — mutlaq yolg'izlik.", ru: "Мы увезём вас на необитаемую песчаную косу для приватного гурманского обеда. Абсолютное уединение.", en: "We whisk you away to a deserted sandbank for a private gourmet lunch. Total solitude surrounded by turquoise ocean." } },
      { t: { uz: "An'anaviy baliq ovi", ru: "Традиционная рыбалка", en: "Traditional Dhoni Fishing" }, d: { uz: "Mahalliy ustozdan an'anaviy yog'och kema ustida baliq ovlash texnikasini o'rganing. Ustoz baliqni kechki ovqatga pishiradi.", ru: "Научитесь традиционной рыбалке у местного эксперта на деревянной лодке. Шеф приготовит ваш улов на ужин.", en: "Learn local line-fishing techniques on a traditional wooden boat. Have your catch cooked for dinner by the chef." } },
      { t: { uz: "Lüks spa va dam olish", ru: "Роскошный спа-отдых", en: "Luxury Spa Wellness" }, d: { uz: "Suv ustidagi spa-da mahalliy kokos moylari bilan zaytunlash. Pastdaroq to'lqin ovozi bilan tan va ruhni tiklang.", ru: "Спа-процедуры над водой с местным кокосовым маслом. Восстановите тело и разум под звук волн внизу.", en: "Indulge in an overwater spa treatment using local coconut oils. Rejuvenate body and mind with the sound of the waves below." } },
      { t: { uz: "Quyosh botishida delfin kruizi", ru: "Круиз с дельфинами на закате", en: "Sunset Dolphin Cruise" }, d: { uz: "Yovchi delfinlarni ko'rish uchun lüks yaxtada dengizga chiqing. Quyosh ufqqa botishi bilan shampushga qarab toasting qiling.", ru: "Выйдите на роскошной яхте, чтобы увидеть диких дельфинов. Тост шампанским, когда солнце садится за горизонт.", en: "Set sail on a luxury yacht to watch wild dolphins jump in the wake. Sip champagne as the sun dips below the horizon." } },
      { t: { uz: "Xayrlashuv brunch'i", ru: "Прощальный бранч", en: "Island Farewell Brunch" }, d: { uz: "Suv ustidagi oxirgi nonushta. Lagunada so'nggi marta suzib, gidrosamolyot bilan aeroportga jo'nab keling.", ru: "Завтрак над водой. Последнее купание в лагуне и трансфер на аэропорт гидросамолётом.", en: "Enjoy a final breakfast over the water. Take a last swim in the lagoon before your seaplane transfer back to the airport." } }
    ]
  },
  {
    id: "istanbul",
    img: "img/istanbul.jpg",
    featured: true,
    name: { uz: "Istanbul", ru: "Стамбул", en: "Istanbul" },
    desc: {
      uz: "Bosfor bo'yi, imperatorlik saroylari va zamonaviy hayotning uyg'unligi — ikki qit'a o'rtasidagi betakror shahar.",
      ru: "Босфор, императорские дворцы и гармония современной жизни — уникальный город между двумя континентами.",
      en: "The Bosphorus, imperial palaces and modern life in harmony — an unmatched city standing between two continents."
    },
    duration: { uz: "04 - 06 kun", ru: "04 - 06 дней", en: "04 - 06 Days" },
    ideal: { uz: "Madaniyat ixlosmandlari", ru: "Любители культуры", en: "Culture Lovers" },
    transport: { uz: "Shaxsiy avtobus", ru: "Частный автобус", en: "Private Coach" },
    lead: {
      uz: "Ikki qit'a, uch sivilizatsiya — Istanbul sizni o'z sirli dunyosiga taklif qiladi. Bosfor kruizlari, qadimiy masjidlar, ziravorlar bozori va milliy oshxona — barchasi bir sayohatda.",
      ru: "Два континента, три цивилизации — Стамбул зовёт вас в свой таинственный мир. Круизы по Босфору, древние мечети, пряничный базар и национальная кухня — всё в одной поездке.",
      en: "Two continents, three civilizations — Istanbul invites you into its mysterious world. Bosphorus cruises, ancient mosques, the spice bazaar and national cuisine — all in one trip."
    },
    days: [
      { t: { uz: "Sultonahmed — tarixiy yadro", ru: "Султанахмед — историческое ядро", en: "Sultanahmet — Historic Heart" }, d: { uz: "Ayasofiya, Ko'k masjid va Topqapi saroyini ziyorat qiling. Blue Mosque kafeslaridan kashfiyot boshlanadi.", ru: "Посетите Айя-Софию, Голубую мечеть и дворец Топкапы. Начните исследование с куполов Голубой мечети.", en: "Visit Hagia Sophia, the Blue Mosque and Topkapi Palace. Start your exploration with the domes of the Blue Mosque." } },
      { t: { uz: "Bosfor kruizi", ru: "Круиз по Босфору", en: "Bosphorus Cruise" }, d: { uz: "Yaxtada Evropa va Osiyo qirg'oqlari orasida suzib, saroylarni va eski qal'alarni tomosha qiling.", ru: "На яхте между европейским и азиатским берегами, любуясь дворцами и старыми крепостями.", en: "Sail between the European and Asian shores on a yacht, watching palaces and old fortresses pass by." } },
      { t: { uz: "Ziravorlar bozori va Kgrand Bazaar", ru: "Пряничный базар и Гранд-базар", en: "Spice Bazaar & Grand Bazaar" }, d: { uz: "Ranglar va hidlar olamiga kiriting. Asl ziravorlar, turkiy shirinliklari va hunarmandchilik buyumlarini xarid qiling.", ru: "Войдите в мир цветов и ароматов. Купите настоящие специи, турецкие сладости и ремесленные изделия.", en: "Enter a world of colors and aromas. Buy real spices, Turkish sweets and handcrafted goods." } },
      { t: { uz: "Kadikoy — Osiyo qirg'og'i", ru: "Кадыкёй — азиатский берег", en: "Kadıkoy — Asian Side" }, d: { uz: "Metrobilan Osiyo tomoniga o'ting: mahalliy bozor, qahvaxona madaniyati va Bosfor manzaralari.", ru: "Переправитесь на азиатскую сторону: местный рынок, кофейная культура и виды на Босфор.", en: "Cross to the Asian side by metro: local market, coffee culture and Bosphorus views." } },
      { t: { uz: "Dardanellar va Gallipoli", ru: "Дарданеллы и Галлиполи", en: "Dardanelles & Gallipoli" }, d: { uz: "Istixbotiy qirg'oq bo'ylab sayohat — tarixiy joylar va okean manzaralari bilan kunningiz.", ru: "Экскурсия по историческому побережью — места истории и виды на океан в течение дня.", en: "A day trip along the historic coast — historic sites and ocean views throughout the day." } },
      { t: { uz: "Barmoq uchida xayrlashuv", ru: "Прощание на закате", en: "Farewell at Sunset" }, d: { uz: "Oxirgi kecha — Taksim, Istiklal ko'chasi va Bosfor chiroqlari ostida xayrlashuv kechasi.", ru: "Последний вечер — Таксим, улица Истиклял и прощание под огнями Босфора.", en: "Final evening — Taksim, İstiklal Avenue and a farewell under the Bosphorus lights." } }
    ]
  },
  {
    id: "antaliya",
    img: "img/antalya.jpg",
    featured: true,
    name: { uz: "Antaliya", ru: "Анталья", en: "Antalya" },
    desc: {
      uz: "O'rta dengiz plyajlari, Cleopatra plyaji, antik shaharlar va tog' manzaralari — oilaviy dam olishning eng zo'r joyi.",
      ru: "Средиземноморские пляжи, пляж Клеопатры, античные города и горные виды — лучшее место для семейного отдыха.",
      en: "Mediterranean beaches, Cleopatra's beach, ancient cities and mountain scenery — the best spot for a family holiday."
    },
    duration: { uz: "05 - 07 kun", ru: "05 - 07 дней", en: "05 - 07 Days" },
    ideal: { uz: "Oilaviy dam olish", ru: "Семейный отдых", en: "Families" },
    transport: { uz: "Transfer + ekskursiya avtobusi", ru: "Трансфер + экскурсионный автобус", en: "Transfer + Excursion Bus" },
    lead: {
      uz: "O'rta dengizning ko'k suvlari, qadimiy Perge va Aspendos amfiteatri, tog' orasidagi sakliklar — Antaliya hamma uchun biror narsa taklif qiladi.",
      ru: "Синева Средиземного моря, древняя Перге и амфитеатр Аспендорса, водопады в горах — в Анталии найдётся занятие для всех.",
      en: "The blue waters of the Mediterranean, ancient Perge and the Aspendos amphitheater, waterfalls in the mountains — Antalya offers something for everyone."
    },
    days: [
      { t: { uz: "Kaleichi — eski shahar", ru: "Калеичи — старый город", en: "Kaleiçi — Old Town" }, d: { uz: "Tor ko'chalar, osmonli uylar va rmanli darvozalar. Shahar eng go'zal qismini piyoda kezing.", ru: "Узкие улицы, дома с выступающими этажами и римские ворота. Прогулка по самой красивой части города.", en: "Narrow streets, overhanging houses and Roman gates. Walk through the most beautiful part of the city." } },
      { t: { uz: "Cleopatra plyaji", ru: "Пляж Клеопатры", en: "Cleopatra Beach" }, d: { uz: "Alanya qal'asi ostidagi mashhur plyajda dam oling — toza suv va oq qum.", ru: "Отдых на знаменитом пляже под крепостью Аланьи — чистая вода и белый песок.", en: "Relax at the famous beach below Alanya Castle — clear water and white sand." } },
      { t: { uz: "Perge va Aspendos", ru: "Перге и Аспендорс", en: "Perge & Aspendos" }, d: { uz: "Yunon-Rim shahar xarobalari va dunyodagi eng saqlangan amfiteatrlardan birida konsert hissi.", ru: "Руины греко-римского города и атмосфера одного из лучших сохранившихся амфитеатров мира.", en: "Greco-Roman ruins and the atmosphere of one of the world's best-preserved amphitheaters." } },
      { t: { uz: "Duden sharsharalari", ru: "Водопады Дюден", en: "Duden Waterfalls" }, d: { uz: "Tog'dan okeanga tushayotgan sharsharalar — tabiatning kuchli manzarasi va sovuq suvda dam olish.", ru: "Водопады, падающие с горы в океан, — мощный пейзаж природы и прохлада брызг.", en: "Waterfalls plunging from the cliff into the sea — a powerful natural sight and cool mist." } },
      { t: { uz: "Tog' ko'llari va saklik", ru: "Горные озёра и Саклык", en: "Mountain Lakes & Saklıkent" }, d: { uz: "Tog' daryosida rafting yoki muzli ko'llarda dam olish — dengizdan bir necha soat uzoqda.", ru: "Рафтинг по горной реке или отдых у ледяных озёр — в нескольких часах от моря.", en: "Rafting on a mountain river or relaxing by alpine lakes — just a few hours from the sea." } },
      { t: { uz: "Xaridlar va xayrlashuv", ru: "Шопинг и прощание", en: "Shopping & Farewell" }, d: { uz: "Mahalliy bozorlarda zaytun moyi, an'anaviy sharbat va sovg'alar. Keyin aeroportga transfer.", ru: "Местные рынки: оливковое масло, традиционные соки и сувениры. Затем трансфер в аэропорт.", en: "Local markets: olive oil, traditional juices and souvenirs. Then transfer to the airport." } }
    ]
  },
  {
    id: "nha-trang",
    img: "img/nhatrang.jpg",
    featured: false,
    name: { uz: "Vietnam · Nyachang", ru: "Вьетнам · Нячанг", en: "Vietnam · Nha Trang" },
    desc: {
      uz: "Issiq suvlar, oltin plyajlar, baliq ovlanadigan qishloqlar va o'ziga xos vietnam oshxonasi.",
      ru: "Тёплые воды, золотистые пляжи, рыбацкие деревни и самобытная вьетнамская кухня.",
      en: "Warm waters, golden beaches, fishing villages and authentic Vietnamese cuisine."
    },
    duration: { uz: "06 - 08 kun", ru: "06 - 08 дней", en: "06 - 08 Days" },
    ideal: { uz: "Plyaj ixlosmandlari", ru: "Любители пляжей", en: "Beach Lovers" },
    transport: { uz: "Samolyot + transfer", ru: "Самолёт + трансфер", en: "Flight + Transfer" },
    lead: {
      uz: "Andaman dengizi qirg'og'idagi eng go'zal plyajlardan biri. Snorkeling, termal buloqlar, okeanarium va kechki bozorlar — Nyachang sizni o'ziga maftun etadi.",
      ru: "Один из самых красивых пляжей на побережье Андаманского моря. Снорклинг, термальные источники, океанариум и ночные рынки — Нячанг покорит вас с первого дня.",
      en: "One of the most beautiful beaches on the Andaman coast. Snorkeling, hot springs, an oceanarium and night markets — Nha Trang will win you over."
    },
    days: [
      { t: { uz: "Plyaj va dam olish", ru: "Пляж и отдых", en: "Beach & Relax" }, d: { uz: "Joyiga yetib oling, plyajda dam oling va dengiz mahsulotlari bilan tanishing.", ru: "Приезжайте, отдыхайте на пляже и знакомьтесь с морепродуктами.", en: "Settle in, relax on the beach and get to know the seafood." } },
      { t: { uz: "Orollar safari", ru: "Экскурсия по островам", en: "Island Hopping" }, d: { uz: "Mototsikl li baliqchasida orollarga sayohat: Mun oroli, snorkeling va plyaj pikniki.", ru: "Поездка на лодке по островам: остров Мун, снорклинг и пляжный пикник.", en: "Boat trip to the islands: Mun Island, snorkeling and a beach picnic." } },
      { t: { uz: "Po Nagar ibodatxonasi", ru: "Храм По Нагар", en: "Po Nagar Cham Towers" }, d: { uz: "Cham sivilizatsiyasining qadimiy minoralarini ziyorat qiling va dengiz manzarasidan zavqlaning.", ru: "Посетите древние башни цивилизации чама и насладитесь видом на море.", en: "Visit the ancient towers of the Cham civilization and enjoy the sea view." } },
      { t: { uz: "Termal buloqlar va daryo", ru: "Термальные источники", en: "Hot Springs & River" }, d: { uz: "Tog' oralig'idagi tabiiy termal suvlarida cho'miling va daryo bo'ylab sayr qiling.", ru: "Купание в натуральных горных термальных водах и прогулка вдоль реки.", en: "Bathe in natural mountain hot springs and take a walk along the river." } },
      { t: { uz: "Okeanarium va delfinlar", ru: "Океанариум и дельфины", en: "Oceanarium & Dolphins" }, d: { uz: "Vokružey delfinlari bilan ko'rish va tropik baliqlar pavil'yonida sayr.", ru: "Шоу с дельфинами и прогулка по павильонам с тропическими рыбами.", en: "A dolphin show and a walk through the tropical fish pavilions." } },
      { t: { uz: "Kechki bozor va oshxona", ru: "Ночной рынок и кухня", en: "Night Market & Cuisine" }, d: { uz: "Nha Trang kechki bozorida baliq, guruchli rivoz va kofe bilan tanishing.", ru: "Знакомство с рыбой, рисовыми роллами и кофе на ночном рынке Нячанга.", en: "Try fish, rice rolls and coffee at the Nha Trang night market." } },
      { t: { uz: "Xaridlar va jo'nash", ru: "Шопинг и вылет", en: "Shopping & Departure" }, d: { uz: "Mahalliy kofe va ziravorlarni sovg'a uchun xarid qiling, keyin aeroportga transfer.", ru: "Купите местный кофе и специи в подарок, затем трансфер в аэропорт.", en: "Buy local coffee and spices as gifts, then transfer to the airport." } }
    ]
  },
  {
    id: "bali",
    img: "img/bali.jpg",
    featured: false,
    name: { uz: "Bali", ru: "Бали", en: "Bali" },
    desc: {
      uz: "G'ayrioddiy shohlik, ryis teraslari, ibodatxonalar va okean shovqinlari — ruh uchun tiklanish.",
      ru: "Древние храмы, рисовые террасы и звук океана — восстановление для души.",
      en: "Ancient temples, rice terraces and the sound of the ocean — a spiritual recharge."
    },
    duration: { uz: "07 - 09 kun", ru: "07 - 09 дней", en: "07 - 09 Days" },
    ideal: { uz: "Ruhoniy tiklanish", ru: "Духовное восстановление", en: "Wellness Seekers" },
    transport: { uz: "Samolyot + shaxsiy haydovchi", ru: "Самолёт + личный водитель", en: "Flight + Private Driver" },
    lead: {
      uz: "Bali — bu nafaqat plyaj, balki butun bir madaniyat. Uyg'ilgan tonglarda ibodatxonalar, tushda ryis teraslari, kechqurun Uluwatu sharsharalari va Kecak raqsi.",
      ru: "Бали — это не только пляж, но и целая культура. Храмы на рассвете, рисовые террасы днём, водопады Улувату и танец Кечак вечером.",
      en: "Bali is not just a beach — it is a whole culture. Temples at dawn, rice terraces by day, Uluwatu waterfalls and the Kecak dance at night."
    },
    days: [
      { t: { uz: "Ubud — madaniy markaz", ru: "Убуд — культурный центр", en: "Ubud — Cultural Heart" }, d: { uz: "Ryis teraslari, maymun o'rmoni va san'at bozorlari bilan tanishing.", ru: "Знакомство с рисовыми террасами, обезьяньим лесом и художественными рынками.", en: "Discover the rice terraces, the Monkey Forest and the art markets." } },
      { t: { uz: "Tanah Lot ibodatxonasi", ru: "Храм Танах Лот", en: "Tanah Lot Temple" }, d: { uz: "Dengiz o'rtasidagi qoyada turgan mashhur ibodatxonada quyosh botishini tomosha qiling.", ru: "Наблюдайте закат у знаменитого храма на скале в океане.", en: "Watch the sunset at the famous temple perched on a rock in the ocean." } },
      { t: { uz: "Tegallalang teraslari", ru: "Террасы Тегаллаланг", en: "Tegallalang Terraces" }, d: { uz: "Bali eng mashhur ryis teraslari orasida sayr qiling va mahalliy kofeni tatib ko'ring.", ru: "Прогулка по самым знаменитым рисовым террасам Бали и дегустация местного кофе.", en: "Walk among Bali's most famous rice terraces and taste the local coffee." } },
      { t: { uz: "Uluwatu va Kecak raqsi", ru: "Улувату и танец Кечак", en: "Uluwatu & Kecak Dance" }, d: { uz: "Qoyadagi ibodatxonada an'anaviy olov raqsi va okean manzarasi.", ru: "Традиционный танец огня в храме на скале и вид на океан.", en: "The traditional fire dance at a clifftop temple and the ocean view." } },
      { t: { uz: "Nusa Penida oroli", ru: "Остров Нура-Пенида", en: "Nusa Penida Island" }, d: { uz: "Kelingking plyaji va muzeyga o'xshash qoyalar — Bali eng suratga olinadigan joyi.", ru: "Пляж Келингкинг и скалы-«динозавры» — самое фотогеничное место Бали.", en: "Kelingking Beach and dinosaur-like cliffs — Bali's most photographed spot." } },
      { t: { uz: "Spa va yoga", ru: "Спа и йога", en: "Spa & Yoga" }, d: { uz: "Bali an'anaviy spa-sessiyasi va plyajdagi tonggi yoga darslari.", ru: "Традиционная балийская спа-процедура и утренняя йога на пляже.", en: "A traditional Balinese spa treatment and morning yoga on the beach." } },
      { t: { uz: "Seminyak kechalari", ru: "Вечера в Семиньяке", en: "Seminyak Nights" }, d: { uz: "Zamonaviy restoranlar, plaj klublari va pushti rangli quyosh botishida xayrlashuv.", ru: "Современные рестораны, пляжные клубы и прощание на розовом закате.", en: "Modern restaurants, beach clubs and a farewell at a pink sunset." } },
      { t: { uz: "Xaridlar va jo'nash", ru: "Шопинг и вылет", en: "Shopping & Departure" }, d: { uz: "Kopra yog'i, ziravorlar va hunarmandchilik buyumlarini olib, aeroportga yo'l oling.", ru: "Покупка кокосового масла, специй и ремесел, затем дорога в аэропорт.", en: "Pick up coconut oil, spices and crafts, then head to the airport." } }
    ]
  },
  {
    id: "dubai",
    img: "img/dubai.jpg",
    featured: false,
    name: { uz: "Dubay", ru: "Дубай", en: "Dubai" },
    desc: {
      uz: "Burj Khalifa, sahro ranglari, xaridlar markazlari va ekstrim attractions — kelajak shahri.",
      ru: "Бурж-Халифа, пустынные пейзажи, торговые центры и экстрим — город будущего.",
      en: "Burj Khalifa, desert landscapes, shopping malls and thrill rides — the city of the future."
    },
    duration: { uz: "04 - 05 kun", ru: "04 - 05 дней", en: "04 - 05 Days" },
    ideal: { uz: "Xaridlar va ekstrim", ru: "Шопинг и экстрим", en: "Shoppers & Thrill Seekers" },
    transport: { uz: "Samolyot + premium transfer", ru: "Самолёт + премиум-трансфер", en: "Flight + Premium Transfer" },
    lead: {
      uz: "Dunyodagi eng baland bino, cho'l safarlari, sun'iy orollar va cheksiz xaridlar — Dubay orzular shahrining o'zidir.",
      ru: "Самое высокое здание мира, пустынные сафари, искусственные острова и бесконечный шопинг — Дубай сам по себе воплощение мечты.",
      en: "The world's tallest building, desert safaris, artificial islands and endless shopping — Dubai itself is a dream come true."
    },
    days: [
      { t: { uz: "Burj Khalifa va Downtown", ru: "Бурж-Халифа и Даунтаун", en: "Burj Khalifa & Downtown" }, d: { uz: "124-qavatdan manzara, Dubai Mall va fontanlar shousi.", ru: "Панорама с 124-го этажа, Дубай Малл и шоу фонтанов.", en: "Views from the 124th floor, Dubai Mall and the fountain show." } },
      { t: { uz: "Cho'l safari", ru: "Пустынное сафари", en: "Desert Safari" }, d: { uz: "Qum tepalari orasida dune-driving, beduin lagerida kechki ovqat va raqslar.", ru: "Джип-тур по дюнам, ужин в бедуинском лагере и танцы.", en: "Dune bashing, dinner in a Bedouin camp and live entertainment." } },
      { t: { uz: "Palm Jumeirah va Atlantis", ru: "Пальма Джумейра и Атлантиc", en: "Palm Jumeirah & Atlantis" }, d: { uz: "Sun'iy orol bo'ylab monorail, Aquaventure suv parki va shahar manzaralari.", ru: "Монорельс по искусственному острову, аквапарк Аквавентур и виды на город.", en: "Monorail along the artificial island, Aquaventure water park and city views." } },
      { t: { uz: "Dubai Frame va souq", ru: "Дубай Фрейм и суки", en: "Dubai Frame & Souks" }, d: { uz: "Yangi va eski Dubayni bir ramkada ko'ring, so'ngra zarravorlar va oltin souqida yuring.", ru: "Взгляните на новый и старый Дубай в одном кадре, затем прогуляйтесь по рынкам специй и золота.", en: "See new and old Dubai in one frame, then wander the spice and gold souks." } },
      { t: { uz: "Xaridlar va jo'nash", ru: "Шопинг и вылет", en: "Shopping & Departure" }, d: { uz: "Dubai Mall yoki Mall of the Emirates-da xaridlar va aeroportga transfer.", ru: "Шопинг в Дубай Малл или Mall of the Emirates и трансфер в аэропорт.", en: "Shopping at Dubai Mall or Mall of the Emirates, then transfer to the airport." } }
    ]
  },
  {
    id: "sharm",
    img: "img/sharm.jpg",
    featured: false,
    name: { uz: "Sharm el-Sheikh", ru: "Шарм-эль-Шейх", en: "Sharm el-Sheikh" },
    desc: {
      uz: "Qizil dengiz riflari, Naama Bay plyajlari, cho'ldagi tog'lar va dunyodagi eng zo'r shnorkeling.",
      ru: "Коралловые рифы Красного моря, пляжи Наама-Бей, пустынные горы и лучший в мире снорклинг.",
      en: "Red Sea corals, Naama Bay beaches, desert mountains and some of the world's best snorkeling."
    },
    duration: { uz: "06 - 08 kun", ru: "06 - 08 дней", en: "06 - 08 Days" },
    ideal: { uz: "Shnorkeling va dengiz", ru: "Снорклинг и море", en: "Snorkeling & Diving" },
    transport: { uz: "Samolyot + transfer", ru: "Самолёт + трансфер", en: "Flight + Transfer" },
    lead: {
      uz: "Qizil dengiz — suv osti olamining xazinasi. Raf riflari, rangli baliqlar va shaffof suvlar Sharm el-Sheik'ni dengiz sevuvchilar uchun jannatga aylantiradi.",
      ru: "Красное море — кладезь подводного мира. Рифы, разноцветные рыбы и кристально чистая вода делают Шарм-эль-Шейх раем для любителей моря.",
      en: "The Red Sea is a treasure trove of underwater life. Corals, colorful fish and crystal-clear water make Sharm el-Sheikh a paradise for sea lovers."
    },
    days: [
      { t: { uz: "Naama Bay", ru: "Наама-Бей", en: "Naama Bay" }, d: { uz: "Mashhur ko'cha bo'ylab sayr, plyaj va kechki restoranlar.", ru: "Прогулка по знаменитой улице, пляж и вечерние рестораны.", en: "A walk along the famous strip, the beach and evening restaurants." } },
      { t: { uz: "Ras Muhammad milliy bog'i", ru: "Национальный парк Рас-Мухаммед", en: "Ras Muhammad Park" }, d: { uz: "Dunyodagi eng yaxshi shnorkeling joylaridan biri — riflar va baliqlar olami.", ru: "Одно из лучших мест для снорклинга в мире — рифы и мир рыб.", en: "One of the world's best snorkeling spots — reefs and fish everywhere." } },
      { t: { uz: "Tiran oroli", ru: "Остров Тиран", en: "Tiran Island" }, d: { uz: "Kema safari: shaffof suvlar, delfinlar va reef pikniki.", ru: "Круиз: прозрачная вода, дельфины и пикник на рифе.", en: "Boat trip: clear water, dolphins and a reef picnic." } },
      { t: { uz: "Sinai tog'i", ru: "Горы Синай", en: "Mount Sinai" }, d: { uz: "Tong otishida tarixiy tog'ga chiqish — ruhiy va tarixiy tajriba.", ru: "Восхождение на историческую гору на рассвете — духовный и исторический опыт.", en: "A sunrise climb of the historic mountain — a spiritual and historic experience." } },
      { t: { uz: "Old Victoria va cho'l", ru: "Старый Виктория и пустыня", en: "Old Victoria & Desert" }, d: { uz: "Beduin qishloqlari, cho'l jeepsafari va yulduzli osmon.", ru: "Бедуинские деревни, джип-сафари по пустыне и звёздное небо.", en: "Bedouin villages, a desert jeep safari and a starry sky." } },
      { t: { uz: "Sohil dam olish", ru: "Отдых на побережье", en: "Coastal Relaxation" }, d: { uz: "Butun kun plyajda: sun'iy reef, kreslo va dengiz mahsulotlari.", ru: "День на пляже: искусственный риф, шезлонги и морепродукты.", en: "A full day at the beach: house reef, sunbeds and seafood." } },
      { t: { uz: "Xaridlar va jo'nash", ru: "Шопинг и вылет", en: "Shopping & Departure" }, d: { uz: "Hadega bozorida xaridlar va Old Marketda xayrlashuv, keyin aeroport.", ru: "Шопинг на Хадеге, прощание на Старом рынке и вылет.", en: "Shopping at Hadaba, farewell at the Old Market, then the airport." } }
    ]
  },
  {
    id: "phuket",
    img: "img/phuket.jpg",
    featured: false,
    name: { uz: "Tailand · Phuket", ru: "Таиланд · Пхукет", en: "Thailand · Phuket" },
    desc: {
      uz: "Andaman dengizi, uzun qumli plyajlar, orollar safari va Phuketning rangli kechayoti.",
      ru: "Андаманское море, длинные пляжи, экскурсии по островам и яркая ночная жизнь Пхукета.",
      en: "The Andaman Sea, long sandy beaches, island tours and Phuket's vibrant nightlife."
    },
    duration: { uz: "06 - 08 kun", ru: "06 - 08 дней", en: "06 - 08 Days" },
    ideal: { uz: "Yigitlar va oilalar", ru: "Для друзей и семей", en: "Friends & Families" },
    transport: { uz: "Samolyot + transfer", ru: "Самолёт + трансфер", en: "Flight + Transfer" },
    lead: {
      uz: "Phuket — Andaman dengizining durdonasi. James Bond oroli, Phi Phi plyajlari, Qushlar oroli va Patong kechalari — bu yerda har bir kun yangi sarguzasht.",
      ru: "Пхукет — жемчужина Андаманского моря. Остров Джеймса Бонда, пляжи Phi Phi, остров Птиц и ночи Патонга — каждый день здесь новое приключение.",
      en: "Phuket is the jewel of the Andaman Sea. James Bond Island, Phi Phi beaches, Bird Island and Patong nights — every day is a new adventure."
    },
    days: [
      { t: { uz: "Patong plyaji", ru: "Пляж Патонг", en: "Patong Beach" }, d: { uz: "Joyiga yetib oling, plyajda dam oling va Bangla Road kechalarini his qiling.", ru: "Приезжайте, отдыхайте на пляже и почувствуйте атмосферу Бангла-Роуд.", en: "Settle in, relax on the beach and feel the vibe of Bangla Road." } },
      { t: { uz: "Phi Phi orollari", ru: "Острова Пхи-Пхи", en: "Phi Phi Islands" }, d: { uz: "Maya Bay, Monkey Beach va snorkeling — Tailandning eng go'zal sayohati.", ru: "Майя-Бей, Обезьяний пляж и снорклинг — самая красивая поездка Таиланда.", en: "Maya Bay, Monkey Beach and snorkeling — Thailand's most beautiful trip." } },
      { t: { uz: "James Bond oroli", ru: "Остров Джеймса Бонда", en: "James Bond Island" }, d: { uz: "Phang Nga ko'rfazida mashhur ohaktosh qoyalari va kanoeda sayr.", ru: "Знаменитые известняковые скалы в заливе Пханг-Нга и прогулка на каноэ.", en: "Famous limestone rocks in Phang Nga Bay and a sea canoe ride." } },
      { t: { uz: "Big Buddha va chiqmalar", ru: "Великий Будда и храмы", en: "Big Buddha & Temples" }, d: { uz: "Tog' tepasidagi ulkan Buddha haykali va Wat Chalong ibodatxonasi.", ru: "Огромная статуя Будды на вершине холма и храм Ват Чалонг.", en: "The giant Buddha statue on the hilltop and Wat Chalong temple." } },
      { t: { uz: "Qushlar oroli va ATVs", ru: "Остров Птиц и квадроциклы", en: "Bird Island & ATVs" }, d: { uz: "Cho'l orollarida qayiq safari va turga orqali cho'l sayohati.", ru: "Круиз по островам в бухте и сафари на квадроциклах по джунглям.", en: "A boat safari around the islands and an ATV ride through the jungle." } },
      { t: { uz: "Tailand oshxonasi", ru: "Тайская кухня", en: "Thai Cuisine" }, d: { uz: "Tom Yam, som tam va mango sticky rice — oshxona darsi bilan tanishing.", ru: "Том-ям, сом-ям и манго с липким рисом — кулинарный мастер-класс.", en: "Tom Yum, Som Tum and mango sticky rice — a cooking class." } },
      { t: { uz: "Xaridlar va jo'nash", ru: "Шопинг и вылет", en: "Shopping & Departure" }, d: { uz: "Chillada Market yoki Jungceylon xaridlari, keyin aeroportga transfer.", ru: "Шопинг на рынке Чилада или в Jungceylon, затем трансфер в аэропорт.", en: "Shopping at Chillada Market or Jungceylon, then transfer to the airport." } }
    ]
  },
  {
    id: "hainan",
    img: "img/hainan.jpg",
    featured: false,
    name: { uz: "Xitoy · Haynan oroli", ru: "Китай · Остров Хайнань", en: "China · Hainan" },
    desc: {
      uz: "Subtropik orol, Yalong Bay plyajlari, xitoy kuzatuvi va tropical tabiat.",
      ru: "Субтропический остров, пляжи Ялун-Бэй, китайская кухня и тропическая природа.",
      en: "A subtropical island, Yalong Bay beaches, Chinese cuisine and tropical nature."
    },
    duration: { uz: "05 - 07 kun", ru: "05 - 07 дней", en: "05 - 07 Days" },
    ideal: { uz: "Xitoyga birinchi safar", ru: "Первое знакомство с Китаем", en: "First Trip to China" },
    transport: { uz: "Samolyot + transfer", ru: "Самолёт + трансфер", en: "Flight + Transfer" },
    lead: {
      uz: "«Xitoyning Gavayi» deb ataladigan Haynan — yil bo'yi issiq iqlim, plyajlar va boy madaniyat. Viza rasmiylashtirish oson, sayohat qulay.",
      ru: "Хайнань, «Гавайи Китая», — тёплый климат круглый год, пляжи и богатая культура. Лёгкая виза и комфортное путешествие.",
      en: "Hainan, the «Hawaii of China», offers year-round warmth, beaches and rich culture. Easy visas and a comfortable trip."
    },
    days: [
      { t: { uz: "Sanya va Yalong Bay", ru: "Санья и Ялун-Бэй", en: "Sanya & Yalong Bay" }, d: { uz: "Yilning eng chiroyli plyajlaridan birida dam olish va quruqlik turlari.", ru: "Отдых на одном из красивейших пляжей и прогулки по побережью.", en: "Relax on one of the most beautiful beaches and stroll along the coast." } },
      { t: { uz: "Nanshan buddizm bog'i", ru: "Парк Наньшань", en: "Nanshan Park" }, d: { uz: "108 metrlik budda haykali va dengizdagi ibodatxona kompleksi.", ru: "Статуя Будды высотой 108 метров и прибрежный храмовый комплекс.", en: "A 108-meter Buddha statue and the seaside temple complex." } },
      { t: { uz: "Wuzhizhi oroli", ru: "Остров Учжижи", en: "Wuzhizhi Island" }, d: { uz: "Shaffof suvlar, suzish va plyajda dam olish — orol sayohati.", ru: "Прозрачная вода, купание и отдых на пляже — поездка на остров.", en: "Clear water, swimming and beach relaxation — an island day trip." } },
      { t: { uz: "Xitoy oshxonasi", ru: "Китайская кухня", en: "Chinese Cuisine" }, d: { uz: "Deniz mahsulotlari lazzatlari, dim sum va mahalliy taomlar bilan tanishing.", ru: "Морепродукты, дим-сам и местные блюда — знакомство с кухней.", en: "Seafood, dim sum and local dishes — a taste of the cuisine." } },
      { t: { uz: "Tog'lar va cho'l sayohati", ru: "Горы и природа", en: "Mountains & Nature" }, d: { uz: "Yashil tog'lar orasida sayr, cho'chma suvlar va fotogenik manzaralar.", ru: "Прогулка по зелёным горам, водопады и фотогеничные пейзажи.", en: "A walk through green mountains, waterfalls and photogenic views." } },
      { t: { uz: "Xaridlar va jo'nash", ru: "Шопинг и вылет", en: "Shopping & Departure" }, d: { uz: "Taynal choyi, ipak va suvenirlarni xarid qiling, keyin aeroport.", ru: "Покупка чая, шёлка и сувениров, затем аэропорт.", en: "Buy tea, silk and souvenirs, then head to the airport." } }
    ]
  },
  {
    id: "langkawi",
    img: "img/langkawi.jpg",
    featured: false,
    name: { uz: "Malayziya · Langkawi", ru: "Малайзия · Лангкави", en: "Malaysia · Langkawi" },
    desc: {
      uz: "Ekopark, Sky Bridge, duty-free zona va tropik o'rmonlar — tabiat sevuvchilar uchun orol.",
      ru: "Экопарк, Sky Bridge, duty-free зона и тропические леса — остров для любителей природы.",
      en: "Eco park, the Sky Bridge, duty-free shopping and tropical forests — an island for nature lovers."
    },
    duration: { uz: "05 - 07 kun", ru: "05 - 07 дней", en: "05 - 07 Days" },
    ideal: { uz: "Tabiat ixlosmandlari", ru: "Любители природы", en: "Nature Lovers" },
    transport: { uz: "Samolyot + transfer", ru: "Самолёт + трансфер", en: "Flight + Transfer" },
    lead: {
      uz: "Langkawi — Malayziyaning eng mashhur oroli. Ya'ni: ochiq osmon ostidagi Sky Bridge, suv osti dunyosi, duty-free xaridlar va yashil o'rmonlar.",
      ru: "Лангкави — самый известный остров Малайзии. Открытый мост Sky Bridge, подводный мир, duty-free шопинг и зелёные леса.",
      en: "Langkawi is Malaysia's most famous island. The open-air Sky Bridge, an underwater world, duty-free shopping and lush forests."
    },
    days: [
      { t: { uz: "Cable Car va Sky Bridge", ru: "Канатная дорога и Sky Bridge", en: "Cable Car & Sky Bridge" }, d: { uz: "Tog' tepasiga ko'tariling va 660 metr balandlikdagi egri ko'prikda yuring.", ru: "Подъём на вершину горы и прогулка по изогнутому мосту на высоте 660 метров.", en: "Ride to the top and walk the curved bridge 660 meters above the ground." } },
      { t: { uz: "Kilim geoparki", ru: "Геопарк Килим", en: "Kilim Geopark" }, d: { uz: "Yarim g'orlar, qarong'i g'or va qushlarni kuzatish — UNESCO geoparki.", ru: "Полупещеры, тёмная пещера и наблюдение за птицами — геопарк ЮНЕСКО.", en: "Mangrove caves, a dark cave and bird watching — a UNESCO geopark." } },
      { t: { uz: "Suv osti dunyosi", ru: "Подводный мир", en: "Underwater World" }, d: { uz: "Tunel akvariumida penguins va tropik baliqlar, keyin plyajda dam olish.", ru: "Аквариум с пингвинами и тропическими рыбами, затем отдых на пляже.", en: "An aquarium tunnel with penguins and tropical fish, then the beach." } },
      { t: { uz: "Duty-free xaridlar", ru: "Duty-free шопинг", en: "Duty-Free Shopping" }, d: { uz: "Pantai Cenang ko'chasida shokolad, kosmetika va spirtli ichimliklarsiz narxlar.", ru: "Улица Пантаи Ченанг: шоколад, косметика и напитки по низким ценам.", en: "Pantai Cenang street: chocolate, cosmetics and drinks at low prices." } },
      { t: { uz: "O'rmon va sharsharalar", ru: "Лес и водопады", en: "Forests & Waterfalls" }, d: { uz: "Tropik o'rmonda sayr va Telayu sharsharasi yaqinida cho'milish.", ru: "Прогулка по тропическому лесу и купание у водопада Телаю.", en: "A walk through the tropical forest and a swim near Telaga Waterfall." } },
      { t: { uz: "Dengiz kruizi", ru: "Морской круиз", en: "Sea Cruise" }, d: { uz: "Kechki kruizda quyosh botishini tomosha qiling va dengiz mahsulotlari yeying.", ru: "Наблюдайте закат на вечернем круизе и ужинайте морепродуктами.", en: "Watch the sunset on an evening cruise and dine on seafood." } },
      { t: { uz: "Xayrlashuv", ru: "Прощание", en: "Farewell" }, d: { uz: "Oxirgi nonushta va sovg'alar bilan aeroportga jo'nash.", ru: "Прощальный завтрак и дорога в аэропорт с сувенирами.", en: "A farewell breakfast and departure to the airport with gifts." } }
    ]
  }
];

/* ---------- Stories (blog) ---------- */
const STORIES = [
  {
    id: "northern-lights",
    img: "img/story-aurora.jpg",
    cat: { uz: "Sarguzasht", ru: "Приключения", en: "Adventure" },
    title: { uz: "Yolg'on sayohat: sehrlab qoroyutgani kuzatish", ru: "Соло-путешествие: охота за северным сиянием", en: "Solo Travel: Chasing the Magical Northern Lights" },
    excerpt: { uz: "Islandiyaning xom qorong'i hududlarida yurib, Aurora Borealis'ning sehrlab qoroyutganini o'z ko'zingiz bilan ko'ring.", ru: "Путешествие по суровой Исландии, чтобы увидеть северное сияние собственными глазами.", en: "Navigate rugged Iceland and witness the Aurora Borealis with our expert guide for brave travelers." },
    author: "Horizo Tour", date: { uz: "2026-yil 9-may", ru: "9 мая 2026", en: "May 9, 2026" }, read: { uz: "6 daqiqa", ru: "6 мин", en: "6 min read" },
    body: {
      uz: [
        "Aurora Borealis'ni ko'rish — sayohatchilarning eng katta orzularidan biri. Lekin bu sehrga erishish uchun sabr-toqat, to'g'ri vaqt va biroz omad kerak.",
        "Islandiyaning qish oylarida qorong'i tunlar uzoq davom etadi — aynan shu davr aurora uchun eng qulay vaqt. Reykyavikdan chiqib, shimoli tomonga yo'l olsangiz, shahar chiroqlari kamayib, osmon tozalanadi.",
        "Muhim maslahatlar:",
        "- Eng yaxshi vaqt: sentyabrdan martgacha, soat 21:00 dan keyin",
        "- Qorong'i va ochiq osmon — muhim shart",
        "- Issiq kiyinib, qo'lqop va issiq ichimlik olib keling",
        "- Kamera uchun treypod tayyorlang — uzun eksponatsiya uchun",
        "Bizning gidlarimiz har bir guruhni eng yorqin nuqtalarga olib boradi va kamera sozlamalarida yordam beradi. Odatda bir kecha ichida aurora ko'rinishi mumkin — va bu his hech qayerda yo'l qo'ymaydi."
      ],
      ru: [
        "Увидеть северное сияние — одна из самых заветных мечтаний путешественника. Но чтобы поймать это чудо, нужны терпение, правильное время и немного удачи.",
        "В зимние месяцы в Исландии ночь длится долго — именно это время лучше всего подходит для сияния. Выехав из Рейкьявика на север, вы увидите, как городские огни гаснут и небо становится чистым.",
        "Полезные советы:",
        "- Лучшее время: с сентября по март, после 21:00",
        "- Темнота и ясное небо — главное условие",
        "- Одевайтесь тепло, возьмите перчатки и горячий напиток",
        "- Подготовьте штатив для камеры — для длинной выдержки",
        "Наши гиды ведут группы в самые яркие точки и помогают с настройками камеры. Обычно сияние видно уже в первую ночь — и это чувство не сравнится ни с чем."
      ],
      en: [
        "Seeing the Aurora Borealis is one of a traveler's biggest dreams. But catching this wonder takes patience, the right timing and a bit of luck.",
        "During Iceland's winter months the dark nights stretch long — the perfect window for the aurora. Drive out of Reykjavík toward the north and the city lights fade while the sky clears.",
        "Useful tips:",
        "- Best season: September to March, after 9 PM",
        "- Darkness and a clear sky are essential",
        "- Dress warm, bring gloves and a hot drink",
        "- Pack a tripod — long exposures need it",
        "Our guides take every group to the brightest spots and help with camera settings. The aurora usually appears on the first night — and that feeling is unforgettable."
      ]
    }
  },
  {
    id: "istanbul-markets",
    img: "img/story-spices.jpg",
    cat: { uz: "Madaniyat", ru: "Культура", en: "Culture" },
    title: { uz: "Istanbul ziravorlar bozorlarida ranglar va hidlar", ru: "Пряности и цвета стамбульских базаров", en: "Exploring Vibrant Markets of Istanbul" },
    excerpt: { uz: "Kgrand Bazaar va Ziravorlar bozorida hunarmandchilik, hidlar va an'anaviy savdo san'ati bilan tanishing.", ru: "Знакомство с ремеслом, ароматами и традиционным торговым искусством на Гранд-базаре.", en: "Discover craftsmanship, aromas and the traditional art of trade at the Grand Bazaar." },
    author: "Horizo Tour", date: { uz: "2026-yil 9-fevral", ru: "9 февраля 2026", en: "Feb 9, 2026" }, read: { uz: "5 daqiqa", ru: "5 мин", en: "5 min read" },
    body: {
      uz: [
        "Istanbul bozorlari — bu shunchaki xarid emas, balki butun bir madaniyat. 1473-yilda ochilgan Kgrand Bazaar dunyodagi eng qadimiy va eng katta yopiq bozorlardan biri hisoblanadi.",
        "Tor ko'chalarida rang-barang ziravorlar, turli xil sharlar, qo'lda to'qilgan gilamlar va zargarlik buyumlari — barchasi birga.",
        "Maslahatlar:",
        "- Nega bozorga boring: qahva, ziravorlar, qo'lda ishlangan buyumlar",
        "- Kelishish an'anasi — narxni muhokama qiling",
        "- Kechki bozorda mahalliy taomlarni tatib ko'ring",
        "- Kichik sovg'alar uchun ziravorlar va turkiy shirinliklari eng yaxshi tanlov",
        "Bizning gidlarimiz bozor labirintida yo'ol ko'rsatadi, eng ishonchili do'konlarni tanlaydi va tarixiy hikoyalarni aytib beradi."
      ],
      ru: [
        "Базары Стамбула — это не просто шопинг, а целая культура. Гранд-базар, открытый в 1473 году, — один из старейших и крупнейших крытых рынков мира.",
        "В его узких улицах рядом яркие пряности, разноцветные шары, ковры ручной работы и ювелирные изделия.",
        "Советы:",
        "- Что покупать: кофе, пряности, изделия ручной работы",
        "- Торг — уместен, обсуждайте цену",
        "- На ночном базаре попробуйте местную еду",
        "- Мелкие сувениры: пряности и турецкие сладости",
        "Наши гиды проведут вас по лабиринту базара, отберут надёжные магазины и поделятся историческими рассказами."
      ],
      en: [
        "Istanbul's markets are more than shopping — they are a culture. The Grand Bazaar, opened in 1473, is one of the oldest and largest covered markets in the world.",
        "Down its narrow lanes: colorful spices, mosaic lamps, hand-woven rugs and jewelry — all side by side.",
        "Tips:",
        "- What to buy: coffee, spices, handcrafted goods",
        "- Haggling is tradition — negotiate the price",
        "- Try local food at the night market",
        "- Small gifts: spices and Turkish sweets",
        "Our guides navigate the maze for you, pick trusted shops and share the history behind every corner."
      ]
    }
  },
  {
    id: "greek-isles",
    img: "img/story-sailing.jpg",
    cat: { uz: "Dengiz", ru: "Море", en: "Sailing" },
    title: { uz: "Qadimiy yunon orollari bo'ylab parvoz", ru: "Плавание по древним греческим островам", en: "Sailing Through Ancient Greek Isles" },
    excerpt: { uz: "Egey dengizining ko'k suvlarida yelkan ostida sayohat: qadimiy vaynalari, kichik qo'ng'iroqlar va quyosh botishlari.", ru: "Путешествие под парусом по бирюзовым водам Эгейского моря: древние руины и закаты.", en: "A journey under sail across the Aegean: ancient ruins, tiny harbors and endless sunsets." },
    author: "Horizo Tour", date: { uz: "2026-yil 9-mart", ru: "9 марта 2026", en: "Mar 9, 2026" }, read: { uz: "6 daqiqa", ru: "6 мин", en: "6 min read" },
    body: {
      uz: [
        "Yunon orollari — bu dengiz sayohatining eng go'zal tarzidir. Yelkan ostida oroldan orolga o'tib, har bir bekatda yangi ta'm va yangi manzara kutadi.",
        "Santorini, Mykonos, Paros — har birining o'z xarakteri bor. Qadimiy Apollon ibodatxonalari, oq uylar va ko'k gumbazlar.",
        "Yelkanli sayohatning afzalliklari:",
        "- Kunduzi suzib, kechqurun kichik qo'ng'iroqlarda to'xtaysiz",
        "- Har kuni yangi plyaj va yangi qishloq",
        "- Kapitan va jamoa siz uchun hamma narsani tayyorlaydi",
        "- Uyqular dengiz to'lqinlari ostida o'tadi",
        "Bizning kema jamoamiz marshrutni ob-havoga qarab moslaydi va eng chiroyli bekatlarni tanlaydi."
      ],
      ru: [
        "Греческие острова — самый красивый способ морского путешествия. Под парусом переплывая с острова на остров, на каждой стоянке вас ждут новый вкус и новый пейзаж.",
        "Санторини, Миконос, Парос — у каждого свой характер. Древние храмы Аполлона, белые дома и синие купола.",
        "Преимущества парусного путешествия:",
        "- Днём плывёте, вечером останавливаетесь в маленьких бухтах",
        "- Каждый день новый пляж и новая деревня",
        "- Капитан и команда готовят всё для вас",
        "- Сон под звук волн",
        "Наш экипаж корректирует маршрут по погоде и выбирает самые красивые стоянки."
      ],
      en: [
        "The Greek islands are the most beautiful way to travel by sea. Sailing from island to island, every stop brings a new taste and a new view.",
        "Santorini, Mykonos, Paros — each has its own character. Ancient temples of Apollo, white houses and blue domes.",
        "Why sail:",
        "- Sail by day, anchor in tiny harbors at night",
        "- A new beach and a new village every day",
        "- The crew prepares everything for you",
        "- Fall asleep to the sound of waves",
        "Our crew adjusts the route to the weather and picks the most beautiful stops."
      ]
    }
  },
  {
    id: "swiss-alps",
    img: "img/story-alpine.jpg",
    cat: { uz: "Tog'", ru: "Горы", en: "Mountains" },
    title: { uz: "Shveytsariya Alplarida tog'lar madaniyati", ru: "Горная культура Швейцарских Альп", en: "Trekking Deep Within the Swiss Alps" },
    excerpt: { uz: "Krystal ko'llar, qorli cho'qqilar va poezd sayohatlari — tog'lar orasidagi sof go'zallik haqida hikoya.", ru: "Кристальные озёра, заснеженные вершины и поездки на поезде — рассказ о чистой красоте гор.", en: "Crystal lakes, snow-capped peaks and scenic rail journeys — a story of pure mountain beauty." },
    author: "Horizo Tour", date: { uz: "2026-yil 9-yanvar", ru: "9 января 2026", en: "Jan 9, 2026" }, read: { uz: "5 daqiqa", ru: "5 мин", en: "5 min read" },
    body: {
      uz: [
        "Shveytsariya Alplari — bu nafaqat tog'lar, balki butun bir sayohat madaniyati. Bu yerda har bir poezd sayohat, har bir tog' yo'li yangi hikoyadir.",
        "Yuqori sifatli poezdlar, trolleybus va kichik cho'l yo'llari — infratuzilma sayohatni osonlashtiradi.",
        "Tog' sayohati bo'yicha maslahatlar:",
        "- Eng go'zal vaqt: iyundan sentyabrgacha (yozgi yo'llar)",
        "- Qatlamli kiyinish — tog' ob-havosi tez o'zgaradi",
        "- Yengil lekin mustahkam poyabzal zarur",
        "- Ko'l bo'ylab sayr — eng mashhur marshrut",
        "Bizning gidlarimiz sizni eng manzarali cho'llarga olib boradi va mahalliy kichik qishloqlar bilan tanishtiradi."
      ],
      ru: [
        "Швейцарские Альпы — это не просто горы, а целая культура путешествий. Здесь каждый поезд — это маршрут, каждая тропа — новая история.",
        "Высококлассные поезда, канатные дороги и узкие тропы — инфраструктура делает путешествие простым.",
        "Советы для горного отдыха:",
        "- Лучшее время: с июня по сентябрь",
        "- Одевайтесь слоями — погода меняется быстро",
        "- Лёгкая, но прочная обувь обязательна",
        "- Прогулка вдоль озера — самый популярный маршрут",
        "Наши гиды проведут вас по самым живописным тропам и познакомят с местными деревушками."
      ],
      en: [
        "The Swiss Alps are not just mountains — they are a whole travel culture. Every train ride is a journey, every trail a new story.",
        "High-class trains, cable cars and narrow paths — the infrastructure makes traveling easy.",
        "Mountain travel tips:",
        "- Best season: June to September",
        "- Dress in layers — mountain weather changes fast",
        "- Light but sturdy footwear is essential",
        "- Lakeside walks are the most popular route",
        "Our guides take you to the most scenic trails and introduce you to the local villages."
      ]
    }
  }
];

/* ---------- FAQ ---------- */
const FAQ = [
  { q: { uz: "Qanday buyurtma beraman?", ru: "Как сделать заказ?", en: "How do I book?" }, a: { uz: "Yo'nalishlarni ko'ring, tur paketini tanlang va buyurtma formangizni to'ldiring. Jamoamiz 24 soat ichida tasdiqlaydi.", ru: "Выберите направление, пакет и заполните форму заявки. Наша команда подтвердит в течение 24 часов.", en: "Browse our destinations, choose your package and complete the booking form. Our team confirms within 24 hours." } },
  { q: { uz: "Turlar o'zgartiriladimi?", ru: "Можно ли изменить тур?", en: "Are trips customizable?" }, a: { uz: "Albatta. Har bir sayohat byudjetingiz, sanangiz, guruh hajmi va shaxsiy xohishingizga moslashtiriladi.", ru: "Конечно. Каждое путешествие адаптируется под ваш бюджет, даты, размер группы и пожелания.", en: "Absolutely. Every trip can be tailored to your budget, travel dates, group size and personal preferences." } },
  { q: { uz: "Narxga nima kiradi?", ru: "Что входит в цену?", en: "What's included in packages?" }, a: { uz: "Ko'p paketlarga chiptalar, mehmonxona, gid xizmati va ovqatlanish kiradi. To'liq ro'yxat har bir tur sahifasida keltirilgan.", ru: "В большинство пакетов входят билеты, отель, услуги гида и питание. Полный список указан на странице каждого тура.", en: "Most packages include flights, hotel stays, guided tours and meals. Full inclusions are listed on each package page." } },
  { q: { uz: "Sayohat sug'urta bormi?", ru: "Есть ли страховка?", en: "Is travel insurance offered?" }, a: { uz: "Ha, barcha buyurtmalarga ixtiyoriy sayohat sug'urtasini taklif etamiz — kutilmagan holatlardan himoya uchun.", ru: "Да, мы предлагаем опциональную туристическую страховку при всех бронированиях — для защиты от непредвиденных ситуаций.", en: "Yes, we offer optional travel insurance with all bookings to keep your trip protected from unexpected situations." } },
  { q: { uz: "Yolg'on sayohat qilish mumkinmi?", ru: "Можно ли путешествовать в одиночку?", en: "Can I travel solo?" }, a: { uz: "Albatta. Biz yolg'on sayohatchilarga ixtisoslashmiz va har bir sayohatchini xavfsiz va hamroh his qilamiz.", ru: "Конечно. Мы специализируемся на соло-путешествиях и позаботимся, чтобы каждый чувствовал себя в безопасности.", en: "Of course. We specialize in solo travel and ensure every traveler feels safe, supported and fully accompanied." } },
  { q: { uz: "Bekor qilsam nima bo'ladi?", ru: "Что если я отменю поездку?", en: "What if I cancel?" }, a: { uz: "Moslashuvchan bekor qilish siyosatimiz bor. Batafsil ma'lumot buyurtma paytida beriladi, to'lov 7 ish kuni ichida qaytariladi.", ru: "У нас гибкая политика отмены. Подробности сообщаются при бронировании, возврат оформляется в течение 7 рабочих дней.", en: "We offer flexible cancellation policies. Full details are shared at booking, and refunds are processed within seven business days." } },
  { q: { uz: "Qanday yordam olaman?", ru: "Как получить помощь?", en: "How do I get support?" }, a: { uz: "Qo'llab-quvvatlash jamoamiz elektron pochta, telefon va Telegram orqali 24/7 mavjud.", ru: "Наша служба поддержки доступна 24/7 по электронной почте, телефону и Telegram.", en: "Our support team is available around the clock via email, phone and Telegram to help you anytime." } }
];

/* ---------- Services ---------- */
const SERVICES = [
  {
    id: "transfer",
    icon: "✈",
    tab: { uz: "Aeroport transferi", ru: "Трансфер из аэропорта", en: "Airport Transfers" },
    title: { uz: "Aeroport transferlari", ru: "Трансферы из аэропорта", en: "Airport Transfers" },
    desc: { uz: "Har bir terminalda stresssiz kutib olish va jo'natish — sayohatingiz shu yerda boshlanadi va shu yerda tugaydi.", ru: "Бесстрессовые встречи и проводы в каждом терминале — ваше путешествие начинается и заканчивается без хлопот.", en: "Effortless pickups and drop-offs at every terminal, so your journey begins and ends with zero stress." },
    img: "img/airport.jpg",
    features: [
      { uz: "Shaxsiy haydovchi", ru: "Личный водитель", en: "Private Chauffeur" },
      { uz: "Reys kuzatuvi", ru: "Отслеживание рейса", en: "Flight Tracking" },
      { uz: "Eshikka qadar xizmat", ru: "Услуга «от двери до двери»", en: "Door Service" },
      { uz: "Lüks avtomobillar", ru: "Премиум-автомобили", en: "Luxury Vehicles" },
      { uz: "Vaqtida kutib olish", ru: "Пунктуальный подъезд", en: "On-time Pickup" },
      { uz: "Kechki transferlar", ru: "Ночные трансферы", en: "Night Transfers" }
    ]
  },
  {
    id: "visa",
    icon: "🛂",
    tab: { uz: "Viza yordami", ru: "Визовая помощь", en: "Visa Support" },
    title: { uz: "Viza rasmiylashtirish", ru: "Оформление виз", en: "Visa Assistance" },
    desc: { uz: "Hujjatlar tayyorlashdan tortib tayyor vizagacha — barcha rasmiylashtirishlarni biz hal qilamiz.", ru: "От подготовки документов до готовой визы — все формальности берём на себя.", en: "From document preparation to the ready visa — we handle all the paperwork for you." },
    img: "img/istanbul.jpg",
    features: [
      { uz: "Hujjatlar ro'yxati", ru: "Список документов", en: "Document Checklist" },
      { uz: "Ariza to'ldirish", ru: "Заполнение анкет", en: "Form Filling" },
      { uz: "Turk vizasi", ru: "Турецкая виза", en: "Turkey e-Visa" },
      { uz: "Shengen vizasi", ru: "Шенгенская виза", en: "Schengen Visa" },
      { uz: "Tezkor rasmiylashtirish", ru: "Срочное оформление", en: "Express Processing" },
      { uz: "Maslahat berish", ru: "Консультации", en: "Free Consultation" }
    ]
  },
  {
    id: "insurance",
    icon: "🛡",
    tab: { uz: "Sug'urta", ru: "Страхование", en: "Travel Insurance" },
    title: { uz: "Sayohat sug'urtasi", ru: "Туристическая страховка", en: "Travel Insurance" },
    desc: { uz: "Tibbiy yordam, bagaj va bekor qilish — kutilmagan holatlardan to'liq himoya.", ru: "Медпомощь, багаж и отмена поездки — полная защита от непредвиденных ситуаций.", en: "Medical care, baggage and cancellation cover — full protection from unexpected situations." },
    img: "img/road.jpg",
    features: [
      { uz: "Tibbiy sug'urta", ru: "Медицинское покрытие", en: "Medical Cover" },
      { uz: "Bagaj himoyasi", ru: "Защита багажа", en: "Baggage Cover" },
      { uz: "Reys kechikishi", ru: "Задержка рейса", en: "Flight Delay" },
      { uz: "Bekor qilish", ru: "Отмена поездки", en: "Trip Cancellation" },
      { uz: "24/7 yordam", ru: "Помощь 24/7", en: "24/7 Assistance" },
      { uz: "Onlayn rasmiylashtirish", ru: "Онлайн-оформление", en: "Online Issuance" }
    ]
  },
  {
    id: "vip",
    icon: "👑",
    tab: { uz: "VIP xizmat", ru: "VIP-сервис", en: "VIP Experience" },
    title: { uz: "VIP sayohat xizmati", ru: "VIP-путешествия", en: "VIP Travel Experience" },
    desc: { uz: "Shaxsiy gid, lüks turar joy va eksklyuziv marshrutlar — maksimal qulaylik uchun.", ru: "Личный гид, роскошное жильё и эксклюзивные маршруты — для максимального комфорта.", en: "A personal guide, luxury stays and exclusive routes — for maximum comfort." },
    img: "img/maldiv.jpg",
    features: [
      { uz: "Shaxsiy gid", ru: "Личный гид", en: "Personal Guide" },
      { uz: "Lüks mehmonxonalar", ru: "Премиум-отели", en: "Luxury Hotels" },
      { uz: "Shaxsiy haydovchi", ru: "Личный водитель", en: "Private Driver" },
      { uz: "Eksklyuziv turlar", ru: "Эксклюзивные туры", en: "Exclusive Tours" },
      { uz: "Shaxsiy fotosuratchi", ru: "Личный фотограф", en: "Personal Photographer" },
      { uz: "Cheksiz qo'llab-quvvatlash", ru: "Персональная поддержка", en: "Dedicated Support" }
    ]
  }
];

/* ---------- Why choose us ---------- */
const WHY = [
  { i: "🎯", t: { uz: "Ekspert gidlar", ru: "Опытные гиды", en: "Expert Guides" }, d: { uz: "Eng zo'r mahalliy bilimdonlar", ru: "Лучшие местные знатоки", en: "Locals who know best" } },
  { i: "🛡", t: { uz: "Xavfsiz sayohat", ru: "Безопасные поездки", en: "Safe Travel" }, d: { uz: "Xavfsizlik doim birinchi", ru: "Ваша безопасность прежде всего", en: "Your safety always first" } },
  { i: "💰", t: { uz: "Eng yaxshi narxlar", ru: "Лучшие цены", en: "Best Prices" }, d: { uz: "Raqibsiz narx kafolati", ru: "Гарантия выгодной цены", en: "Unbeatable value guaranteed" } },
  { i: "⚡", t: { uz: "Tezkor yordam", ru: "Быстрая поддержка", en: "Fast Support" }, d: { uz: "Istalgan vaqtda yordam", ru: "Помощь когда нужно", en: "Help whenever you need" } },
  { i: "🚐", t: { uz: "Shaxsiy turlar", ru: "Частные туры", en: "Private Journeys" }, d: { uz: "Faqat sizning guruhingiz uchun", ru: "Только для вашей группы", en: "Exclusively for your group" } },
  { i: "🏨", t: { uz: "Tanlangan turar joylar", ru: "Отобранные отели", en: "Handpicked Stays" }, d: { uz: "Eng zo'r mehmonxonalar", ru: "Лучшие отели для вас", en: "Top hotels chosen for you" } },
  { i: "🛣", t: { uz: "Oson transferlar", ru: "Удобные трансферы", en: "Easy Transfers" }, d: { uz: "Barcha yo'nalishlarda qulay", ru: "Комфортные поездки везде", en: "Smooth rides to your destination" } },
  { i: "💎", t: { uz: "Yashirin joylar", ru: "Секретные места", en: "Hidden Gems" }, d: { uz: "Turistlar bilmaydigan joylar", ru: "Места вне туристических маршрутов", en: "Places most tourists never see" } },
  { i: "🕐", t: { uz: "24/7 qo'llab-quvvatlash", ru: "Поддержка 24/7", en: "24/7 Support" }, d: { uz: "Doim yordamga tayyor", ru: "Мы всегда готовы помочь", en: "We are ready to help always" } },
  { i: "📅", t: { uz: "Moslashuvchan rejalaring", ru: "Гибкие планы", en: "Flexible Plans" }, d: { uz: "Sanalarni oson o'zgartiring", ru: "Легко меняйте даты", en: "Change your dates with ease" } },
  { i: "🌍", t: { uz: "Global qamrov", ru: "Глобальный охват", en: "Global Reach" }, d: { uz: "Har bir davlatda mahalliy ekspertlar", ru: "Местные эксперты в каждой стране", en: "Local experts in every country" } },
  { i: "🏎", t: { uz: "Lüks avtomobillar", ru: "Премиум-авто", en: "Luxury Cars" }, d: { uz: "Qulaylik va uslubda sayohat", ru: "Комфорт и стиль в дороге", en: "Ride in comfort and style" } },
  { i: "🎎", t: { uz: "Mahalliy madaniyat", ru: "Местная культура", en: "Local Culture" }, d: { uz: "Odamlar bilan tanishing va taom tatib ko'ring", ru: "Знакомьтесь с людьми и пробуйте еду", en: "Meet people and try new food" } },
  { i: "🔒", t: { uz: "Xavfsiz buyurtma", ru: "Безопасное бронирование", en: "Safe Booking" }, d: { uz: "Ma'lumotlaringiz himoyalangan", ru: "Ваши данные всегда защищены", en: "Your data is always protected" } },
  { i: "🌿", t: { uz: "Ekologik sayohat", ru: "Эко-путешествия", en: "Green Travel" }, d: { uz: "Tabiat uchun do'stona turlar", ru: "Дружные к природе поездки", en: "Eco-friendly trips for the planet" } }
];

/* ---------- Testimonials ---------- */
const TESTIMONIALS = [
  {
    text: { uz: "Horizo Tour Bali sayohatimni mukammal tashkillashtirdi. Har bir tafsilot qoplangan edi va men butunlay himoyalangan his qildim.", ru: "Horizo Tour блестяще организовали моё путешествие на Бали. Каждая деталь была продумана, я чувствовал себя в полной безопасности.", en: "Horizo Tour planned my Bali trip flawlessly. Every detail was covered and I felt safe, free and completely taken care of." },
    name: "Dilnoza Karimova",
    role: { uz: "Yolg'on sayohatchi", ru: "Соло-путешественник", en: "Solo Traveler" },
    img: "img/bali.jpg"
  },
  {
    text: { uz: "Maldiv sayohati orzum edi — va ular uni haqiqatga aylantirdi. Gidrosamolyot, villa, piknik... hammasi mukammal edi.", ru: "Мальдивы были моей мечтой — и они сделали её реальностью. Гидросамолёт, вилла, пикник... всё было идеально.", en: "The Maldives were my dream — and they made it real. The seaplane, the villa, the picnic... everything was perfect." },
    name: "Jasur Toshmatov",
    role: { uz: "Juftlik sayohati", ru: "Путешествие для двоих", en: "Couple Traveler" },
    img: "img/maldiv.jpg"
  },
  {
    text: { uz: "Oilamiz bilan Antaliyada dam oldik. Bolalar plyajda, biz esa tarixiy joylarda — hamma narsa bir vaqtda.", ru: "Отдыхали всей семьёй в Анталии. Дети на пляже, мы в исторических местах — всё одновременно.", en: "We holidayed as a family in Antalya. The kids at the beach, us among the ruins — everything at once." },
    name: "Nodira Aliyeva",
    role: { uz: "Oilaviy sayohat", ru: "Семейное путешествие", en: "Family Traveler" },
    img: "img/antalya.jpg"
  }
];

/* ---------- Team ---------- */
const TEAM = [
  { init: "AZ", name: "Aziz Rahmonov", role: { uz: "Bosh direktor", ru: "Генеральный директор", en: "Chief Executive" } },
  { init: "MK", name: "Malika Qurbonova", role: { uz: "Yo'nalishlar rahbari", ru: "Руководитель направлений", en: "Head of Destinations" } },
  { init: "ST", name: "Sardor To'raev", role: { uz: "Mijozlar bilan ishlash", ru: "Работа с клиентами", en: "Client Relations" } },
  { init: "ZN", name: "Zilola Nazarova", role: { uz: "Marketing rahbari", ru: "Руководитель маркетинга", en: "Marketing Lead" } }
];

/* ---------- Site config ---------- */
const SITE = {
  name: "Horizo Tour",
  phone: "+998 71 200 70 70",
  phoneHref: "tel:+998712007070",
  email: "info@horizotour.uz",
  address: { uz: "Toshkent sh., Amir Temur ko'chasi 108", ru: "г. Ташкент, ул. Амира Темура 108", en: "108 Amir Temur Ave, Tashkent" },
  telegram: "https://t.me/horizotour",
  instagram: "https://instagram.com/horizotour",
  facebook: "https://facebook.com/horizotour",
  youtube: "https://youtube.com/@horizotour",
  years: "10"
};
