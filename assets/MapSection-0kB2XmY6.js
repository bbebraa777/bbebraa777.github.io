import {
  A as e,
  O as t,
  _ as n,
  d as r,
  f as i,
  g as a,
  i as o,
  k as s,
  p as c,
  r as l,
  t as u,
} from "./index-K7fQ2mR9.js";
import { t as d } from "./AnimatePresence-DLGa_rln.js";
import { n as f, t as p } from "./search-BVJqoZJx.js";
import { RegionCard } from "./RegionCard.js";
import { regionDetails } from "../data/regions.js";
var m = {
  name: `building-complex`,
  size: 24,
  node: [
    [`path`, { d: `M10 12h4`, key: `a56b0p` }],
    [`path`, { d: `M10 8h4`, key: `1sr2af` }],
    [`path`, { d: `M14 21v-3a2 2 0 0 0-4 0v3`, key: `1rgiei` }],
    [
      `path`,
      {
        d: `M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2`,
        key: `secmi2`,
      },
    ],
    [`path`, { d: `M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16`, key: `16ra0t` }],
  ],
  aliases: [`building-2`],
};
m.node;
var h = a(m),
  g = {
    name: `info`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`path`, { d: `M12 16v-4`, key: `1dtifu` }],
      [`path`, { d: `M12 8h.01`, key: `e9boi3` }],
    ],
  };
g.node;
var _ = a(g),
  v = {
    name: `maximize-2`,
    size: 24,
    node: [
      [`path`, { d: `M15 3h6v6`, key: `1q9fwt` }],
      [`path`, { d: `m21 3-7 7`, key: `1l2asr` }],
      [`path`, { d: `m3 21 7-7`, key: `tjx5ai` }],
      [`path`, { d: `M9 21H3v-6`, key: `wtvkvv` }],
    ],
  };
v.node;
var y = a(v),
  b = {
    name: `minus`,
    size: 24,
    node: [[`path`, { d: `M5 12h14`, key: `1ays0h` }]],
  };
b.node;
var x = a(b),
  S = {
    name: `mouse-pointer-2`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z`,
          key: `ptkub`,
        },
      ],
    ],
  };
S.node;
var ee = a(S),
  C = {
    name: `plus`,
    size: 24,
    node: [
      [`path`, { d: `M5 12h14`, key: `1ays0h` }],
      [`path`, { d: `M12 5v14`, key: `s699le` }],
    ],
  };
C.node;
var te = a(C),
  w = e(s(), 1),
  ne = JSON.parse(
    `[{"id":"RU-AD","name":"Республика Адыгея (Адыгея)","capital":"Майкоп","group":"south","description":"Республика на Северном Кавказе, известная горными ландшафтами и адыгской культурой.","sourceName":"Республика Адыгея (Адыгея)"},{"id":"RU-AL","name":"Республика Алтай","capital":"Горно-Алтайск","group":"siberia","description":"Горный регион у истоков Оби с алтайской культурой и традициями.","sourceName":"Республика Алтай","legacyId":"altai","peoples":"Алтайцы, телеуты, кумандинцы","note":"Горы у истоков Оби. Здесь, по преданиям тюркских народов, лежит их древняя прародина."},{"id":"RU-ALT","name":"Алтайский край","capital":"Барнаул","group":"siberia","description":"Степной и горный край на юге Сибири с крупным научным и индустриальным центром.","sourceName":"Алтайский край"},{"id":"RU-AMU","name":"Амурская область","capital":"Благовещенск","group":"east","description":"Регион Дальнего Востока на границе с Китаем, известный Амуром и Зее.","sourceName":"Амурская обл."},{"id":"RU-ARK","name":"Архангельская область","capital":"Архангельск","group":"west","description":"Северный регион с портом на Белом море и архипелагом Земля Франца-Иосифа.","sourceName":"Архангельская обл."},{"id":"RU-AST","name":"Астраханская область","capital":"Астрахань","group":"south","description":"Регион нижней Волги с дельтой реки и богатой рыбной культурой.","sourceName":"Астраханская обл."},{"id":"RU-BA","name":"Республика Башкортостан","capital":"Уфа","group":"ural","description":"Республика на Южном Урале с башкирской культурой и эпосом «Урал-батыр».","sourceName":"Республика Башкортостан","legacyId":"bashkortostan","peoples":"Башкиры","note":"Южный Урал: курай, бортничество дикого мёда, эпос «Урал-батыр» и горы Шульган-Таша."},{"id":"RU-BEL","name":"Белгородская область","capital":"Белгород","group":"center","description":"Область Центральной России.","sourceName":"Белгородская обл."},{"id":"RU-BU","name":"Республика Бурятия","capital":"Улан-Удэ","group":"siberia","description":"Республика у Байкала с бурятской буддийской традицией и дацанами.","sourceName":"Республика Бурятия","legacyId":"buryatia","peoples":"Буряты, эвенки, сойоты","note":"Байкал и буддийские дацаны: Сагаалган, буузы и обряды обоо тайлаган."},{"id":"RU-BRY","name":"Брянская область","capital":"Брянск","group":"center","description":"Область Центральной России с лесами и историческими городами.","sourceName":"Брянская обл."},{"id":"RU-CE","name":"Чеченская Республика","capital":"Грозный","group":"south","description":"Республика на Северном Кавказе с чеченской культурой и горными ущельями.","sourceName":"Чеченская Республика","legacyId":"chechnya","peoples":"Чеченцы (нохчи)","note":"Башни Аргунского ущелья, кодекс чести нохчалла и жижиг-галнаш на семейном столе."},{"id":"RU-CHE","name":"Челябинская область","capital":"Челябинск","group":"ural","description":"Промышленный регион на границе Урала и Сибири.","sourceName":"Челябинская обл."},{"id":"RU-KC","name":"Карачаево-Черкесская Республика","capital":"Черкесск","group":"south","description":"Горная республика Северного Кавказа с карачаевской и черкесской культурами.","sourceName":"Карачаево-Черкесская Республика"},{"id":"RU-KDA","name":"Краснодарский край","capital":"Краснодар","group":"south","description":"Южный регион с Черноморским побережьем, Кубанью и винодельческими традициями.","sourceName":"Краснодарский край"},{"id":"RU-KB","name":"Кабардино-Балкарская Республика","capital":"Нальчик","group":"south","description":"Горная республика Кавказа с кабардинской и балкарской культурами.","sourceName":"Кабардино-Балкарская Республика"},{"id":"RU-KGD","name":"Калининградская область","capital":"Калининград","group":"west","description":"Эксклав России на Балтийском море с богатым историческим наследием.","sourceName":"Калининградская обл."},{"id":"RU-KL","name":"Республика Калмыкия","capital":"Элиста","group":"south","description":"Единственная буддийская республика Европы в степях Прикаспия.","sourceName":"Республика Калмыкия","legacyId":"kalmykia","peoples":"Калмыки","note":"Единственный в Европе буддийский регион. Калмыки — монголоязычный народ степей Прикаспия, хранители эпоса «Джангар»."},{"id":"RU-KEM","name":"Кемеровская область — Кузбасс","capital":"Кемерово","group":"siberia","description":"Угольный и промышленный регион Кузбасса в Сибири.","sourceName":"Кемеровская область — Кузбасс"},{"id":"RU-KIR","name":"Кировская область","capital":"Киров","group":"volga","description":"Регион Вятского края с лесами, ремёслами и историческими городами.","sourceName":"Кировская обл."},{"id":"RU-KO","name":"Республика Коми","capital":"Сыктывкар","group":"west","description":"Таёжный регион европейского Севера с коми языком и культурой.","sourceName":"Республика Коми","legacyId":"komi","peoples":"Коми (зыряне)","note":"Таёжный край севера европейской части. Коми — финно-угорский народ, знатоки охотничьих троп и зодчества без единого гвоздя."},{"id":"RU-KRS","name":"Курская область","capital":"Курск","group":"center","description":"Область Центральной России с чернозёмными землями и историей Курской битвы.","sourceName":"Курская обл."},{"id":"RU-KR","name":"Республика Карелия","capital":"Петрозаводск","group":"west","description":"Северный край озёр и лесов с карельской культурой и эпосом «Калевала».","sourceName":"Республика Карелия","legacyId":"karelia","peoples":"Карелы, вепсы, русские Поморья","note":"Северный край лесов и озёр. Карелы — финно-угорский народ, хранители рун эпоса «Калевала» и каменных лабиринтов Беломорья."},{"id":"RU-KYA","name":"Красноярский край","capital":"Красноярск","group":"siberia","description":"Огромный сибирский регион, включающий Енисей, Саяны и Таймыр.","sourceName":"Красноярский край","legacyId":"taimyr","peoples":"Долганы, нганасаны, энцы","note":"Самый северный материковый мыс Евразии. Нганасаны — самый северный народ России."},{"id":"RU-LEN","name":"Ленинградская область","capital":"Гатчина","group":"west","description":"Область вокруг Санкт-Петербурга с Балтийским побережьем и историческими усадьбами.","sourceName":"Ленинградская обл."},{"id":"RU-LIP","name":"Липецкая область","capital":"Липецк","group":"center","description":"Область Центральной России с развитым промышленным и сельскохозяйственным сектором.","sourceName":"Липецкая обл."},{"id":"RU-MAG","name":"Магаданская область","capital":"Магадан","group":"east","description":"Регион Дальнего Востока на побережье Охотского моря.","sourceName":"Магаданская обл."},{"id":"RU-ME","name":"Республика Марий Эл","capital":"Йошкар-Ола","group":"volga","description":"Лесное Поволжье с марийским языком и традициями молений в рощах.","sourceName":"Республика Марий Эл","legacyId":"mari","peoples":"Марийцы (черемисы)","note":"Лесное Поволжье. Марийцы — один из последних народов Европы, где сохранилась традиционная религия с молениями в священных рощах."},{"id":"RU-MO","name":"Республика Мордовия","capital":"Саранск","group":"volga","description":"Республика Поволжья с культурами эрзи и мокши.","sourceName":"Республика Мордовия","legacyId":"mordovia","peoples":"Мордва (эрзя и мокша)","note":"Два родственных народа — эрзя и мокша — с собственными языками, песнями и обрядом «озкс»."},{"id":"RU-MOW","name":"Москва","capital":"Москва","group":"center","description":"Столица России, город федерального значения и крупный культурный центр.","sourceName":"г. Москва"},{"id":"RU-MOS","name":"Московская область","capital":"Москва","group":"center","description":"Область вокруг Москвы с плотной сетью городов и транспортных маршрутов. Административный центр — Москва, правительство области расположено в Красногорске.","sourceName":"Московская обл."},{"id":"RU-MUR","name":"Мурманская область","capital":"Мурманск","group":"west","description":"Арктический регион с портом Мурманск и побережьем Баренцева моря.","sourceName":"Мурманская обл."},{"id":"RU-NEN","name":"Ненецкий автономный округ","capital":"Нарьян-Мар","group":"west","description":"Тундровый округ европейского Севера с ненецкой оленеводческой традицией.","sourceName":"Ненецкий АО","legacyId":"nenets","peoples":"Ненцы","note":"Тундра у Полярного круга. Ненцы — крупнейший из малочисленных народов Севера, кочевники-оленеводы, чьи нарты ходят по ямальским маршрутам."},{"id":"RU-NGR","name":"Новгородская область","capital":"Великий Новгород","group":"west","description":"Исторический регион Северо-Запада с наследием Древней Руси.","sourceName":"Новгородская обл."},{"id":"RU-NIZ","name":"Нижегородская область","capital":"Нижний Новгород","group":"volga","description":"Регион на слиянии Волги и Оки с развитой промышленностью и наукой.","sourceName":"Нижегородская обл."},{"id":"RU-NVS","name":"Новосибирская область","capital":"Новосибирск","group":"siberia","description":"Крупный сибирский регион с академгородком и транспортным узлом.","sourceName":"Новосибирская обл."},{"id":"RU-OMS","name":"Омская область","capital":"Омск","group":"siberia","description":"Степной и лесостепной регион Западной Сибири на Иртыше.","sourceName":"Омская обл."},{"id":"RU-ORE","name":"Оренбургская область","capital":"Оренбург","group":"volga","description":"Регион на границе Европы и Азии с степями и уральскими ландшафтами.","sourceName":"Оренбургская обл."},{"id":"RU-ORL","name":"Орловская область","capital":"Орёл","group":"center","description":"Область Центральной России с плодородными землями и историческими городами.","sourceName":"Орловская обл."},{"id":"RU-PNZ","name":"Пензенская область","capital":"Пенза","group":"volga","description":"Регион Поволжья с лесостепью и мордовскими культурными традициями.","sourceName":"Пензенская обл."},{"id":"RU-PER","name":"Пермский край","capital":"Пермь","group":"ural","description":"Регион на Урале с каменным поясом, промышленностью и культурой Прикамья.","sourceName":"Пермский край"},{"id":"RU-PRI","name":"Приморский край","capital":"Владивосток","group":"east","description":"Дальневосточный регион с побережьем Японского моря и уссурийской тайгой.","sourceName":"Приморский край"},{"id":"RU-PSK","name":"Псковская область","capital":"Псков","group":"west","description":"Северо-западный регион с озёрами и наследием Псковской республики.","sourceName":"Псковская обл."},{"id":"RU-ROS","name":"Ростовская область","capital":"Ростов-на-Дону","group":"south","description":"Южный регион на Дону, степная культура и крупный транспортный узел.","sourceName":"Ростовская обл."},{"id":"RU-RYA","name":"Рязанская область","capital":"Рязань","group":"center","description":"Область Центральной России на Оке с историческим наследием.","sourceName":"Рязанская обл."},{"id":"RU-SAM","name":"Самарская область","capital":"Самара","group":"volga","description":"Регион Среднего Поволжья на Волге с промышленным и культурным наследием.","sourceName":"Самарская обл."},{"id":"RU-SAR","name":"Саратовская область","capital":"Саратов","group":"volga","description":"Степной регион Нижнего Поволжья с Волгой и историческими городами.","sourceName":"Саратовская обл."},{"id":"RU-SAK","name":"Сахалинская область","capital":"Южно-Сахалинск","group":"east","description":"Островной регион Дальнего Востока между Охотским и Японским морями.","sourceName":"Сахалинская обл."},{"id":"RU-SA","name":"Республика Саха (Якутия)","capital":"Якутск","group":"east","description":"Крупнейший регион России с полюсом холода, алмазами и эпосом Олонхо.","sourceName":"Республика Саха (Якутия)","legacyId":"yakutia","peoples":"Якуты (саха), эвенки, эвены, юкагиры","note":"Крупнейший регион России: полюс холода, алмазы, эпос Олонхо и праздник Ысыах."},{"id":"RU-SVE","name":"Свердловская область","capital":"Екатеринбург","group":"ural","description":"Промышленный уральский регион с Екатеринбургом и горным наследием.","sourceName":"Свердловская обл."},{"id":"RU-SMO","name":"Смоленская область","capital":"Смоленск","group":"center","description":"Область Центральной России на историческом пути между Россией и Европой.","sourceName":"Смоленская обл."},{"id":"RU-STA","name":"Ставропольский край","capital":"Ставрополь","group":"south","description":"Степной край Предкавказья с винодельческими и курортными традициями.","sourceName":"Ставропольский край"},{"id":"RU-TAM","name":"Тамбовская область","capital":"Тамбов","group":"center","description":"Область Центральной России с чернозёмными землями и сельским хозяйством.","sourceName":"Тамбовская обл."},{"id":"RU-TA","name":"Республика Татарстан","capital":"Казань","group":"volga","description":"Республика Поволжья, наследник Волжской Булгарии с казанским культурным наследием.","sourceName":"Республика Татарстан","legacyId":"tatarstan","peoples":"Татары, русские, кряшены","note":"Наследник Волжской Булгарии: Казанский кремль под защитой ЮНЕСКО, Сабантуй и сладкий чак-чак."},{"id":"RU-TVE","name":"Тверская область","capital":"Тверь","group":"center","description":"Область Центральной России с Волгой, озёрами и историческими усадьбами.","sourceName":"Тверская обл."},{"id":"RU-TY","name":"Республика Тыва","capital":"Кызыл","group":"siberia","description":"Горная республика Южной Сибири с тувинским горловым пением хоомей.","sourceName":"Республика Тыва","legacyId":"tyva","peoples":"Тувинцы","note":"Саянские долины. Знаменитое горловое пение хоомей и древняя культура кочевников Азии."},{"id":"RU-TOM","name":"Томская область","capital":"Томск","group":"siberia","description":"Сибирский регион с Томском, университетами и таёжными просторами.","sourceName":"Томская обл."},{"id":"RU-TUL","name":"Тульская область","capital":"Тула","group":"center","description":"Область Центральной России с оружейными, пряничными и культурными традициями.","sourceName":"Тульская обл."},{"id":"RU-TYU","name":"Тюменская область","capital":"Тюмень","group":"ural","description":"Регион Западной Сибири и Урала с нефтегазовой отраслью.","sourceName":"Тюменская обл."},{"id":"RU-UD","name":"Удмуртская Республика","capital":"Ижевск","group":"volga","description":"Регион между Камой и Вяткой с удмуртской культурой и ремёслами.","sourceName":"Удмуртская Республика","legacyId":"udmurtia","peoples":"Удмурты","note":"«Родниковый край» между Камой и Вяткой: священные рощи, перепечи и пельмени, чьё имя пришло из языка края."},{"id":"RU-ULY","name":"Ульяновская область","capital":"Ульяновск","group":"volga","description":"Регион Среднего Поволжья на Волге с авиационной и культурной историей.","sourceName":"Ульяновская обл."},{"id":"RU-VLA","name":"Владимирская область","capital":"Владимир","group":"center","description":"Область Центральной России с белокаменным наследием Владимира и Суздаля.","sourceName":"Владимирская обл."},{"id":"RU-VLG","name":"Вологодская область","capital":"Вологда","group":"west","description":"Регион Русского Севера с кружевными традициями и северной архитектурой.","sourceName":"Вологодская обл."},{"id":"RU-VOR","name":"Воронежская область","capital":"Воронеж","group":"center","description":"Область Центральной России на Дону с чернозёмными землями.","sourceName":"Воронежская обл."},{"id":"RU-YAR","name":"Ярославская область","capital":"Ярославль","group":"center","description":"Исторический регион Центральной России на Волге с архитектурным наследием.","sourceName":"Ярославская обл."},{"id":"RU-ZAB","name":"Забайкальский край","capital":"Чита","group":"siberia","description":"Регион на границе Сибири и Дальнего Востока с степями и горными хребтами.","sourceName":"Забайкальский край"},{"id":"RU-IRK","name":"Иркутская область","capital":"Иркутск","group":"siberia","description":"Сибирский регион с Байкалом, тайгой и трансконтинентальной железной дорогой.","sourceName":"Иркутская обл."},{"id":"RU-YEV","name":"Еврейская автономная область","capital":"Биробиджан","group":"east","description":"Автономная область Дальнего Востока на реке Амур.","sourceName":"Еврейская АО"},{"id":"RU-KHA","name":"Хабаровский край","capital":"Хабаровск","group":"east","description":"Крупный дальневосточный регион на Амуре с побережьем Охотского моря.","sourceName":"Хабаровский край"},{"id":"RU-KAM","name":"Камчатский край","capital":"Петропавловск-Камчатский","group":"east","description":"Вулканический полуостров Дальнего Востока с уникальной природой.","sourceName":"Камчатский край"},{"id":"RU-KHM","name":"Ханты-Мансийский автономный округ — Югра","capital":"Ханты-Мансийск","group":"ural","description":"Обский Север с ханты и манси, нефтегазовой отраслью и таёжными просторами.","sourceName":"Ханты-Мансийский автономный округ — Югра","legacyId":"khanty","peoples":"Ханты и манси","note":"Обский Север. Ханты и манси — родственные венграм финно-угорские народы, охотники и рыболовы тайги."},{"id":"RU-CHU","name":"Чукотский автономный округ","capital":"Анадырь","group":"east","description":"Крайний северо-восток России с чукотской оленеводческой и морской культурой.","sourceName":"Чукотский АО","legacyId":"chukotka","peoples":"Чукчи, коряки, эскимосы, эвены","note":"Крайний северо-восток страны. Оленеводы-чукчи и морские охотники эскимосов встречают здесь рассвет первым в России."},{"id":"RU-YAN","name":"Ямало-Ненецкий автономный округ","capital":"Салехард","group":"ural","description":"Арктический округ Ямала с ненецкой оленеводческой традицией и газовой отраслью.","sourceName":"Ямало-Ненецкий АО","legacyId":"yamalo","peoples":"Ненцы, ханты, селькупы","note":"Ямал — «край земли» в переводе с ненецкого. Здесь зимуют стада домашних оленей в сотни тысяч голов."},{"id":"RU-SPE","name":"Санкт-Петербург","capital":"Санкт-Петербург","group":"west","description":"Город федерального значения на Балтийском побережье с культурным наследием.","sourceName":"г. Санкт-Петербург"},{"id":"RU-CR","name":"Республика Крым","capital":"Симферополь","group":"south","description":"Республика Крым в составе РФ на Крымском полуострове.","sourceName":"Республика Крым","disputed":false},{"id":"RU-SEV","name":"Севастополь","capital":"Севастополь","group":"south","description":"Город федерального значения Севастополь в составе РФ.","sourceName":"Севастополь","disputed":false},{"id":"RU-IN","name":"Республика Ингушетия","capital":"Магас","group":"south","description":"Компактная горная республика Северного Кавказа с ингушской культурой.","sourceName":"Республика Ингушетия"},{"id":"RU-SE","name":"Республика Северная Осетия — Алания","capital":"Владикавказ","group":"south","description":"Республика Северного Кавказа, наследница алан и нартского эпоса.","sourceName":"Республика Северная Осетия — Алания","legacyId":"ossetia","peoples":"Осетины","note":"Наследники аланов и нартского эпоса. Три пирога на столе — солнце, земля и вода."},{"id":"RU-KK","name":"Республика Хакасия","capital":"Абакан","group":"siberia","description":"Степной и горный регион Южной Сибири с хакасской культурой и каменными изваяниями.","sourceName":"Республика Хакасия","legacyId":"khakassia","peoples":"Хакасы","note":"Степи Минусинской котловины с каменными изваяниями, оставленными народами бронзового века."},{"id":"RU-CU","name":"Чувашская Республика — Чувашия","capital":"Чебоксары","group":"volga","description":"Республика Поволжья с чувашским языком, вышивкой и праздником Акатуй.","sourceName":"Чувашская Республика — Чувашия","legacyId":"chuvashia","peoples":"Чуваши","note":"Единственный живой язык булгарской группы, знаменитая вышивка сурпан и праздник плуга Акатуй."},{"id":"RU-DA","name":"Республика Дагестан","capital":"Махачкала","group":"south","description":"Республика на каспийском побережье с множеством народов и горными аульными традициями.","sourceName":"Республика Дагестан","legacyId":"dagestan","peoples":"Аварцы, даргинцы, лезгины, кумыки, лакцы и др.","note":"«Гора языков»: более 30 народов в одной республике, чеканка Кубачи, керамика Балхара и горные аулы."},{"id":"RU-IVA","name":"Ивановская область","capital":"Иваново","group":"center","description":"Область Центральной России с текстильными и культурными традициями.","sourceName":"Ивановская обл."},{"id":"RU-KLU","name":"Калужская область","capital":"Калуга","group":"center","description":"Область Центральной России с космической и научной историей.","sourceName":"Калужская обл."},{"id":"RU-KOS","name":"Костромская область","capital":"Кострома","group":"center","description":"Область Центральной России на Волге с историческими городами и усадьбами.","sourceName":"Костромская обл."},{"id":"RU-VGG","name":"Волгоградская область","capital":"Волгоград","group":"south","description":"Регион Нижнего Поволжья на Волге с историей Сталинградской битвы.","sourceName":"Волгоградская обл."},{"id":"RU-KGN","name":"Курганская область","capital":"Курган","group":"ural","description":"Степной регион Зауралья на границе Урала и Западной Сибири.","sourceName":"Курганская обл."},{"id":"RU-DON","name":"Донецкая Народная Республика","capital":"Донецк","group":"south","description":"Регион Донбасса в составе РФ.","sourceName":"Донецкая Народная Республика","disputed":false},{"id":"RU-LUG","name":"Луганская Народная Республика","capital":"Луганск","group":"south","description":"Регион Донбасса в составе РФ.","sourceName":"Луганская Народная Республика","disputed":false},{"id":"RU-ZAP","name":"Запорожская область","capital":"Мелитополь","group":"south","description":"Запорожская область в составе РФ.","sourceName":"Запорожская область","disputed":false},{"id":"RU-KHE","name":"Херсонская область","capital":"Геническ","group":"south","description":"Херсонская область в составе РФ.","sourceName":"Херсонская область","disputed":false}]`,
  ),
  re = {
    west: `Северо-Запад`,
    center: `Центр`,
    volga: `Поволжье`,
    ural: `Урал`,
    south: `Юг России`,
    siberia: `Сибирь`,
    east: `Дальний Восток`,
  },
  T = {
    west: `#60a5fa`,
    center: `#93c5fd`,
    volga: `#bfdbfe`,
    ural: `#818cf8`,
    south: `#f87171`,
    siberia: `#38bdf8`,
    east: `#a5b4fc`,
  },
  ie = { value: () => {} };
function ae() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + ``) || r in n || /[\s.]/.test(r))
      throw Error(`illegal type: ` + r);
    n[r] = [];
  }
  return new oe(n);
}
function oe(e) {
  this._ = e;
}
function se(e, t) {
  return e
    .trim()
    .split(/^|\s+/)
    .map(function (e) {
      var n = ``,
        r = e.indexOf(`.`);
      if (
        (r >= 0 && ((n = e.slice(r + 1)), (e = e.slice(0, r))),
        e && !t.hasOwnProperty(e))
      )
        throw Error(`unknown type: ` + e);
      return { type: e, name: n };
    });
}
oe.prototype = ae.prototype = {
  constructor: oe,
  on: function (e, t) {
    var n = this._,
      r = se(e + ``, n),
      i,
      a = -1,
      o = r.length;
    if (arguments.length < 2) {
      for (; ++a < o; )
        if ((i = (e = r[a]).type) && (i = ce(n[i], e.name))) return i;
    } else {
      if (t != null && typeof t != `function`)
        throw Error(`invalid callback: ` + t);
      for (; ++a < o; )
        if ((i = (e = r[a]).type)) n[i] = le(n[i], e.name, t);
        else if (t == null) for (i in n) n[i] = le(n[i], e.name, null);
      return this;
    }
  },
  copy: function () {
    var e = {},
      t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new oe(e);
  },
  call: function (e, t) {
    if ((i = arguments.length - 2) > 0)
      for (var n = Array(i), r = 0, i, a; r < i; ++r) n[r] = arguments[r + 2];
    if (!this._.hasOwnProperty(e)) throw Error(`unknown type: ` + e);
    for (a = this._[e], r = 0, i = a.length; r < i; ++r) a[r].value.apply(t, n);
  },
  apply: function (e, t, n) {
    if (!this._.hasOwnProperty(e)) throw Error(`unknown type: ` + e);
    for (var r = this._[e], i = 0, a = r.length; i < a; ++i)
      r[i].value.apply(t, n);
  },
};
function ce(e, t) {
  for (var n = 0, r = e.length, i; n < r; ++n)
    if ((i = e[n]).name === t) return i.value;
}
function le(e, t, n) {
  for (var r = 0, i = e.length; r < i; ++r)
    if (e[r].name === t) {
      ((e[r] = ie), (e = e.slice(0, r).concat(e.slice(r + 1))));
      break;
    }
  return (n != null && e.push({ name: t, value: n }), e);
}
var ue = `http://www.w3.org/1999/xhtml`,
  de = {
    svg: `http://www.w3.org/2000/svg`,
    xhtml: ue,
    xlink: `http://www.w3.org/1999/xlink`,
    xml: `http://www.w3.org/XML/1998/namespace`,
    xmlns: `http://www.w3.org/2000/xmlns/`,
  };
function et(e) {
  var t = (e += ``),
    n = t.indexOf(`:`);
  return (
    n >= 0 && (t = e.slice(0, n)) !== `xmlns` && (e = e.slice(n + 1)),
    de.hasOwnProperty(t) ? { space: de[t], local: e } : e
  );
}
function tt(e) {
  return function () {
    var t = this.ownerDocument,
      n = this.namespaceURI;
    return n === ue && t.documentElement.namespaceURI === ue
      ? t.createElement(e)
      : t.createElementNS(n, e);
  };
}
function nt(e) {
  return function () {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function rt(e) {
  var t = et(e);
  return (t.local ? nt : tt)(t);
}
function it() {}
function at(e) {
  return e == null
    ? it
    : function () {
        return this.querySelector(e);
      };
}
function ot() {
  return [];
}
function st(e) {
  return e == null
    ? ot
    : function () {
        return this.querySelectorAll(e);
      };
}
function ct(e) {
  return function () {
    return this.matches(e);
  };
}
function lt(e) {
  return function (t) {
    return t.matches(e);
  };
}
var ut = Array.prototype.find;
function dt() {
  return this.firstElementChild;
}
var en = Array.prototype.filter;
function tn() {
  return Array.from(this.children);
}
function nn(e) {
  return Array(e.length);
}
function rn(e, t) {
  ((this.ownerDocument = e.ownerDocument),
    (this.namespaceURI = e.namespaceURI),
    (this._next = null),
    (this._parent = e),
    (this.__data__ = t));
}
rn.prototype = {
  constructor: rn,
  appendChild: function (e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function (e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function (e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function (e) {
    return this._parent.querySelectorAll(e);
  },
};
function an(e, t, n, r, i, a) {
  for (var o = 0, s, c = t.length, l = a.length; o < l; ++o)
    (s = t[o]) ? ((s.__data__ = a[o]), (r[o] = s)) : (n[o] = new rn(e, a[o]));
  for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function on(e, t, n, r, i, a, o) {
  var s,
    c,
    l = new Map(),
    u = t.length,
    d = a.length,
    f = Array(u),
    p;
  for (s = 0; s < u; ++s)
    (c = t[s]) &&
      ((f[s] = p = o.call(c, c.__data__, s, t) + ``),
      l.has(p) ? (i[s] = c) : l.set(p, c));
  for (s = 0; s < d; ++s)
    ((p = o.call(e, a[s], s, a) + ``),
      (c = l.get(p))
        ? ((r[s] = c), (c.__data__ = a[s]), l.delete(p))
        : (n[s] = new rn(e, a[s])));
  for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function sn(e) {
  return e.__data__;
}
function cn(e) {
  return typeof e == `object` && `length` in e ? e : Array.from(e);
}
function ln(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function un(e) {
  return function () {
    this.removeAttribute(e);
  };
}
function dn(e) {
  return function () {
    this.removeAttributeNS(e.space, e.local);
  };
}
function er(e, t) {
  return function () {
    this.setAttribute(e, t);
  };
}
function tr(e, t) {
  return function () {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function nr(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function rr(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    n == null
      ? this.removeAttributeNS(e.space, e.local)
      : this.setAttributeNS(e.space, e.local, n);
  };
}
function ir(e) {
  return (
    (e.ownerDocument && e.ownerDocument.defaultView) ||
    (e.document && e) ||
    e.defaultView
  );
}
function ar(e) {
  return function () {
    this.style.removeProperty(e);
  };
}
function or(e, t, n) {
  return function () {
    this.style.setProperty(e, t, n);
  };
}
function sr(e, t, n) {
  return function () {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function E(e, t) {
  return (
    e.style.getPropertyValue(t) ||
    ir(e).getComputedStyle(e, null).getPropertyValue(t)
  );
}
function cr(e) {
  return function () {
    delete this[e];
  };
}
function lr(e, t) {
  return function () {
    this[e] = t;
  };
}
function ur(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : (this[e] = n);
  };
}
function dr(e) {
  return e.trim().split(/^|\s+/);
}
function ei(e) {
  return e.classList || new ti(e);
}
function ti(e) {
  ((this._node = e), (this._names = dr(e.getAttribute(`class`) || ``)));
}
ti.prototype = {
  add: function (e) {
    this._names.indexOf(e) < 0 &&
      (this._names.push(e),
      this._node.setAttribute(`class`, this._names.join(` `)));
  },
  remove: function (e) {
    var t = this._names.indexOf(e);
    t >= 0 &&
      (this._names.splice(t, 1),
      this._node.setAttribute(`class`, this._names.join(` `)));
  },
  contains: function (e) {
    return this._names.indexOf(e) >= 0;
  },
};
function ni(e, t) {
  for (var n = ei(e), r = -1, i = t.length; ++r < i; ) n.add(t[r]);
}
function ri(e, t) {
  for (var n = ei(e), r = -1, i = t.length; ++r < i; ) n.remove(t[r]);
}
function ii(e) {
  return function () {
    ni(this, e);
  };
}
function ai(e) {
  return function () {
    ri(this, e);
  };
}
function oi(e, t) {
  return function () {
    (t.apply(this, arguments) ? ni : ri)(this, e);
  };
}
function si() {
  this.textContent = ``;
}
function ci(e) {
  return function () {
    this.textContent = e;
  };
}
function li(e) {
  return function () {
    var t = e.apply(this, arguments);
    this.textContent = t ?? ``;
  };
}
function ui() {
  this.innerHTML = ``;
}
function di(e) {
  return function () {
    this.innerHTML = e;
  };
}
function ea(e) {
  return function () {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? ``;
  };
}
function ta() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function na() {
  this.previousSibling &&
    this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function ra() {
  return null;
}
function ia() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function aa() {
  var e = this.cloneNode(!1),
    t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function oa() {
  var e = this.cloneNode(!0),
    t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function sa(e) {
  return function () {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, i = t.length, a; n < i; ++n)
        ((a = t[n]),
          (!e.type || a.type === e.type) && a.name === e.name
            ? this.removeEventListener(a.type, a.listener, a.options)
            : (t[++r] = a));
      ++r ? (t.length = r) : delete this.__on;
    }
  };
}
function ca(e, t, n) {
  return function () {
    var r = this.__on,
      i,
      a = (function (e) {
        return function (t) {
          e.call(this, t, this.__data__);
        };
      })(t);
    if (r) {
      for (var o = 0, s = r.length; o < s; ++o)
        if ((i = r[o]).type === e.type && i.name === e.name) {
          (this.removeEventListener(i.type, i.listener, i.options),
            this.addEventListener(i.type, (i.listener = a), (i.options = n)),
            (i.value = t));
          return;
        }
    }
    (this.addEventListener(e.type, a, n),
      (i = { type: e.type, name: e.name, value: t, listener: a, options: n }),
      r ? r.push(i) : (this.__on = [i]));
  };
}
function la(e, t, n) {
  var r = ir(e),
    i = r.CustomEvent;
  (typeof i == `function`
    ? (i = new i(t, n))
    : ((i = r.document.createEvent(`Event`)),
      n
        ? (i.initEvent(t, n.bubbles, n.cancelable), (i.detail = n.detail))
        : i.initEvent(t, !1, !1)),
    e.dispatchEvent(i));
}
function ua(e, t) {
  return function () {
    return la(this, e, t);
  };
}
function da(e, t) {
  return function () {
    return la(this, e, t.apply(this, arguments));
  };
}
var eo = [null];
function D(e, t) {
  ((this._groups = e), (this._parents = t));
}
function to() {
  return new D([[document.documentElement]], eo);
}
D.prototype = to.prototype = {
  constructor: D,
  select: function (e) {
    typeof e != `function` && (e = at(e));
    for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
      for (
        var a = t[i], o = a.length, s = (r[i] = Array(o)), c, l, u = 0;
        u < o;
        ++u
      )
        (c = a[u]) &&
          (l = e.call(c, c.__data__, u, a)) &&
          (`__data__` in c && (l.__data__ = c.__data__), (s[u] = l));
    return new D(r, this._parents);
  },
  selectAll: function (e) {
    e =
      typeof e == `function`
        ? (function (e) {
            return function () {
              var t = e.apply(this, arguments);
              return t == null ? [] : Array.isArray(t) ? t : Array.from(t);
            };
          })(e)
        : st(e);
    for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a)
      for (var o = t[a], s = o.length, c, l = 0; l < s; ++l)
        (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
    return new D(r, i);
  },
  selectChild: function (e) {
    return this.select(
      e == null
        ? dt
        : (function (e) {
            return function () {
              return ut.call(this.children, e);
            };
          })(typeof e == `function` ? e : lt(e)),
    );
  },
  selectChildren: function (e) {
    return this.selectAll(
      e == null
        ? tn
        : (function (e) {
            return function () {
              return en.call(this.children, e);
            };
          })(typeof e == `function` ? e : lt(e)),
    );
  },
  filter: function (e) {
    typeof e != `function` && (e = ct(e));
    for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
      for (var a = t[i], o = a.length, s = (r[i] = []), c, l = 0; l < o; ++l)
        (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
    return new D(r, this._parents);
  },
  data: function (e, t) {
    if (!arguments.length) return Array.from(this, sn);
    var n = t ? on : an,
      r = this._parents,
      i = this._groups;
    typeof e != `function` &&
      (e = (function (e) {
        return function () {
          return e;
        };
      })(e));
    for (
      var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0;
      l < a;
      ++l
    ) {
      var u = r[l],
        d = i[l],
        f = d.length,
        p = cn(e.call(u, u && u.__data__, l, r)),
        m = p.length,
        h = (s[l] = Array(m)),
        g = (o[l] = Array(m));
      n(u, d, h, g, (c[l] = Array(f)), p, t);
      for (var _ = 0, v = 0, y, b; _ < m; ++_)
        if ((y = h[_])) {
          for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m; );
          y._next = b || null;
        }
    }
    return ((o = new D(o, r)), (o._enter = s), (o._exit = c), o);
  },
  enter: function () {
    return new D(this._enter || this._groups.map(nn), this._parents);
  },
  exit: function () {
    return new D(this._exit || this._groups.map(nn), this._parents);
  },
  join: function (e, t, n) {
    var r = this.enter(),
      i = this,
      a = this.exit();
    return (
      typeof e == `function`
        ? ((r = e(r)), (r &&= r.selection()))
        : (r = r.append(e + ``)),
      t != null && ((i = t(i)), (i &&= i.selection())),
      n == null ? a.remove() : n(a),
      r && i ? r.merge(i).order() : i
    );
  },
  merge: function (e) {
    for (
      var t = e.selection ? e.selection() : e,
        n = this._groups,
        r = t._groups,
        i = n.length,
        a = r.length,
        o = Math.min(i, a),
        s = Array(i),
        c = 0;
      c < o;
      ++c
    )
      for (
        var l = n[c], u = r[c], d = l.length, f = (s[c] = Array(d)), p, m = 0;
        m < d;
        ++m
      )
        (p = l[m] || u[m]) && (f[m] = p);
    for (; c < i; ++c) s[c] = n[c];
    return new D(s, this._parents);
  },
  selection: function () {
    return this;
  },
  order: function () {
    for (var e = this._groups, t = -1, n = e.length; ++t < n; )
      for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0; )
        (o = r[i]) &&
          (a &&
            o.compareDocumentPosition(a) ^ 4 &&
            a.parentNode.insertBefore(o, a),
          (a = o));
    return this;
  },
  sort: function (e) {
    e ||= ln;
    function t(t, n) {
      return t && n ? e(t.__data__, n.__data__) : !t - !n;
    }
    for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
      for (
        var o = n[a], s = o.length, c = (i[a] = Array(s)), l, u = 0;
        u < s;
        ++u
      )
        (l = o[u]) && (c[u] = l);
      c.sort(t);
    }
    return new D(i, this._parents).order();
  },
  call: function () {
    var e = arguments[0];
    return ((arguments[0] = this), e.apply(null, arguments), this);
  },
  nodes: function () {
    return Array.from(this);
  },
  node: function () {
    for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
      for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
        var o = r[i];
        if (o) return o;
      }
    return null;
  },
  size: function () {
    let e = 0;
    for (let t of this) ++e;
    return e;
  },
  empty: function () {
    return !this.node();
  },
  each: function (e) {
    for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
      for (var i = t[n], a = 0, o = i.length, s; a < o; ++a)
        (s = i[a]) && e.call(s, s.__data__, a, i);
    return this;
  },
  attr: function (e, t) {
    var n = et(e);
    if (arguments.length < 2) {
      var r = this.node();
      return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
    }
    return this.each(
      (t == null
        ? n.local
          ? dn
          : un
        : typeof t == `function`
          ? n.local
            ? rr
            : nr
          : n.local
            ? tr
            : er)(n, t),
    );
  },
  style: function (e, t, n) {
    return arguments.length > 1
      ? this.each(
          (t == null ? ar : typeof t == `function` ? sr : or)(e, t, n ?? ``),
        )
      : E(this.node(), e);
  },
  property: function (e, t) {
    return arguments.length > 1
      ? this.each((t == null ? cr : typeof t == `function` ? ur : lr)(e, t))
      : this.node()[e];
  },
  classed: function (e, t) {
    var n = dr(e + ``);
    if (arguments.length < 2) {
      for (var r = ei(this.node()), i = -1, a = n.length; ++i < a; )
        if (!r.contains(n[i])) return !1;
      return !0;
    }
    return this.each((typeof t == `function` ? oi : t ? ii : ai)(n, t));
  },
  text: function (e) {
    return arguments.length
      ? this.each(e == null ? si : (typeof e == `function` ? li : ci)(e))
      : this.node().textContent;
  },
  html: function (e) {
    return arguments.length
      ? this.each(e == null ? ui : (typeof e == `function` ? ea : di)(e))
      : this.node().innerHTML;
  },
  raise: function () {
    return this.each(ta);
  },
  lower: function () {
    return this.each(na);
  },
  append: function (e) {
    var t = typeof e == `function` ? e : rt(e);
    return this.select(function () {
      return this.appendChild(t.apply(this, arguments));
    });
  },
  insert: function (e, t) {
    var n = typeof e == `function` ? e : rt(e),
      r = t == null ? ra : typeof t == `function` ? t : at(t);
    return this.select(function () {
      return this.insertBefore(
        n.apply(this, arguments),
        r.apply(this, arguments) || null,
      );
    });
  },
  remove: function () {
    return this.each(ia);
  },
  clone: function (e) {
    return this.select(e ? oa : aa);
  },
  datum: function (e) {
    return arguments.length
      ? this.property(`__data__`, e)
      : this.node().__data__;
  },
  on: function (e, t, n) {
    var r = (e + ``)
        .trim()
        .split(/^|\s+/)
        .map(function (e) {
          var t = ``,
            n = e.indexOf(`.`);
          return (
            n >= 0 && ((t = e.slice(n + 1)), (e = e.slice(0, n))),
            { type: e, name: t }
          );
        }),
      i,
      a = r.length,
      o;
    if (arguments.length < 2) {
      var s = this.node().__on;
      if (s) {
        for (var c = 0, l = s.length, u; c < l; ++c)
          for (i = 0, u = s[c]; i < a; ++i)
            if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
      }
    } else {
      for (s = t ? ca : sa, i = 0; i < a; ++i) this.each(s(r[i], t, n));
      return this;
    }
  },
  dispatch: function (e, t) {
    return this.each((typeof t == `function` ? da : ua)(e, t));
  },
  [Symbol.iterator]: function* () {
    for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
      for (var r = e[t], i = 0, a = r.length, o; i < a; ++i)
        (o = r[i]) && (yield o);
  },
};
function O(e) {
  return typeof e == `string`
    ? new D([[document.querySelector(e)]], [document.documentElement])
    : new D([[e]], eo);
}
var no = 0;
function ro() {
  this._ = `@` + (++no).toString(36);
}
ro.prototype = function () {
  return new ro();
}.prototype = {
  constructor: ro,
  get: function (e) {
    for (var t = this._; !(t in e); ) if (!(e = e.parentNode)) return;
    return e[t];
  },
  set: function (e, t) {
    return (e[this._] = t);
  },
  remove: function (e) {
    return this._ in e && delete e[this._];
  },
  toString: function () {
    return this._;
  },
};
function io(e) {
  let t;
  for (; (t = e.sourceEvent); ) e = t;
  return e;
}
function k(e, t) {
  if (((e = io(e)), t === void 0 && (t = e.currentTarget), t)) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var r = n.createSVGPoint();
      return (
        (r.x = e.clientX),
        (r.y = e.clientY),
        (r = r.matrixTransform(t.getScreenCTM().inverse())),
        [r.x, r.y]
      );
    }
    if (t.getBoundingClientRect) {
      var i = t.getBoundingClientRect();
      return [
        e.clientX - i.left - t.clientLeft,
        e.clientY - i.top - t.clientTop,
      ];
    }
  }
  return [e.pageX, e.pageY];
}
var ao = { capture: !0, passive: !1 };
function oo(e) {
  (e.preventDefault(), e.stopImmediatePropagation());
}
(function (
  e,
  {
    sourceEvent: t,
    subject: n,
    target: r,
    identifier: i,
    active: a,
    x: o,
    y: s,
    dx: c,
    dy: l,
    dispatch: u,
  },
) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    subject: { value: n, enumerable: !0, configurable: !0 },
    target: { value: r, enumerable: !0, configurable: !0 },
    identifier: { value: i, enumerable: !0, configurable: !0 },
    active: { value: a, enumerable: !0, configurable: !0 },
    x: { value: o, enumerable: !0, configurable: !0 },
    y: { value: s, enumerable: !0, configurable: !0 },
    dx: { value: c, enumerable: !0, configurable: !0 },
    dy: { value: l, enumerable: !0, configurable: !0 },
    _: { value: u },
  });
}).prototype.on = function () {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function A(e, t, n) {
  ((e.prototype = t.prototype = n), (n.constructor = e));
}
function so(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) n[r] = t[r];
  return n;
}
function j() {}
var M = 0.7,
  N = 1 / M,
  P = `\\s*([+-]?\\d+)\\s*`,
  co = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`,
  F = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`,
  lo = /^#([0-9a-f]{3,8})$/,
  uo = RegExp(`^rgb\\(${P},${P},${P}\\)$`),
  es = RegExp(`^rgb\\(${F},${F},${F}\\)$`),
  ts = RegExp(`^rgba\\(${P},${P},${P},${co}\\)$`),
  ns = RegExp(`^rgba\\(${F},${F},${F},${co}\\)$`),
  rs = RegExp(`^hsl\\(${co},${F},${F}\\)$`),
  is = RegExp(`^hsla\\(${co},${F},${F},${co}\\)$`),
  as = {
    aliceblue: 0xf0f8ff,
    antiquewhite: 0xfaebd7,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 0xf0ffff,
    beige: 0xf5f5dc,
    bisque: 0xffe4c4,
    black: 0,
    blanchedalmond: 0xffebcd,
    blue: 255,
    blueviolet: 9055202,
    brown: 0xa52a2a,
    burlywood: 0xdeb887,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 0xd2691e,
    coral: 0xff7f50,
    cornflowerblue: 6591981,
    cornsilk: 0xfff8dc,
    crimson: 0xdc143c,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 0xb8860b,
    darkgray: 0xa9a9a9,
    darkgreen: 25600,
    darkgrey: 0xa9a9a9,
    darkkhaki: 0xbdb76b,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 0xff8c00,
    darkorchid: 0x9932cc,
    darkred: 9109504,
    darksalmon: 0xe9967a,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 0xff1493,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 0xb22222,
    floralwhite: 0xfffaf0,
    forestgreen: 2263842,
    fuchsia: 0xff00ff,
    gainsboro: 0xdcdcdc,
    ghostwhite: 0xf8f8ff,
    gold: 0xffd700,
    goldenrod: 0xdaa520,
    gray: 8421504,
    green: 32768,
    greenyellow: 0xadff2f,
    grey: 8421504,
    honeydew: 0xf0fff0,
    hotpink: 0xff69b4,
    indianred: 0xcd5c5c,
    indigo: 4915330,
    ivory: 0xfffff0,
    khaki: 0xf0e68c,
    lavender: 0xe6e6fa,
    lavenderblush: 0xfff0f5,
    lawngreen: 8190976,
    lemonchiffon: 0xfffacd,
    lightblue: 0xadd8e6,
    lightcoral: 0xf08080,
    lightcyan: 0xe0ffff,
    lightgoldenrodyellow: 0xfafad2,
    lightgray: 0xd3d3d3,
    lightgreen: 9498256,
    lightgrey: 0xd3d3d3,
    lightpink: 0xffb6c1,
    lightsalmon: 0xffa07a,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 0xb0c4de,
    lightyellow: 0xffffe0,
    lime: 65280,
    limegreen: 3329330,
    linen: 0xfaf0e6,
    magenta: 0xff00ff,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 0xba55d3,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 0xc71585,
    midnightblue: 1644912,
    mintcream: 0xf5fffa,
    mistyrose: 0xffe4e1,
    moccasin: 0xffe4b5,
    navajowhite: 0xffdead,
    navy: 128,
    oldlace: 0xfdf5e6,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 0xffa500,
    orangered: 0xff4500,
    orchid: 0xda70d6,
    palegoldenrod: 0xeee8aa,
    palegreen: 0x98fb98,
    paleturquoise: 0xafeeee,
    palevioletred: 0xdb7093,
    papayawhip: 0xffefd5,
    peachpuff: 0xffdab9,
    peru: 0xcd853f,
    pink: 0xffc0cb,
    plum: 0xdda0dd,
    powderblue: 0xb0e0e6,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 0xff0000,
    rosybrown: 0xbc8f8f,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 0xfa8072,
    sandybrown: 0xf4a460,
    seagreen: 3050327,
    seashell: 0xfff5ee,
    sienna: 0xa0522d,
    silver: 0xc0c0c0,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 0xfffafa,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 0xd2b48c,
    teal: 32896,
    thistle: 0xd8bfd8,
    tomato: 0xff6347,
    turquoise: 4251856,
    violet: 0xee82ee,
    wheat: 0xf5deb3,
    white: 0xffffff,
    whitesmoke: 0xf5f5f5,
    yellow: 0xffff00,
    yellowgreen: 0x9acd32,
  };
A(j, cs, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: os,
  formatHex: os,
  formatHex8: function () {
    return this.rgb().formatHex8();
  },
  formatHsl: function () {
    return ac(this).formatHsl();
  },
  formatRgb: ss,
  toString: ss,
});
function os() {
  return this.rgb().formatHex();
}
function ss() {
  return this.rgb().formatRgb();
}
function cs(e) {
  var t, n;
  return (
    (e = (e + ``).trim().toLowerCase()),
    (t = lo.exec(e))
      ? ((n = t[1].length),
        (t = parseInt(t[1], 16)),
        n === 6
          ? ls(t)
          : n === 3
            ? new I(
                ((t >> 8) & 15) | ((t >> 4) & 240),
                ((t >> 4) & 15) | (t & 240),
                ((t & 15) << 4) | (t & 15),
                1,
              )
            : n === 8
              ? us(
                  (t >> 24) & 255,
                  (t >> 16) & 255,
                  (t >> 8) & 255,
                  (t & 255) / 255,
                )
              : n === 4
                ? us(
                    ((t >> 12) & 15) | ((t >> 8) & 240),
                    ((t >> 8) & 15) | ((t >> 4) & 240),
                    ((t >> 4) & 15) | (t & 240),
                    (((t & 15) << 4) | (t & 15)) / 255,
                  )
                : null)
      : (t = uo.exec(e))
        ? new I(t[1], t[2], t[3], 1)
        : (t = es.exec(e))
          ? new I((t[1] * 255) / 100, (t[2] * 255) / 100, (t[3] * 255) / 100, 1)
          : (t = ts.exec(e))
            ? us(t[1], t[2], t[3], t[4])
            : (t = ns.exec(e))
              ? us(
                  (t[1] * 255) / 100,
                  (t[2] * 255) / 100,
                  (t[3] * 255) / 100,
                  t[4],
                )
              : (t = rs.exec(e))
                ? ic(t[1], t[2] / 100, t[3] / 100, 1)
                : (t = is.exec(e))
                  ? ic(t[1], t[2] / 100, t[3] / 100, t[4])
                  : as.hasOwnProperty(e)
                    ? ls(as[e])
                    : e === `transparent`
                      ? new I(NaN, NaN, NaN, 0)
                      : null
  );
}
function ls(e) {
  return new I((e >> 16) & 255, (e >> 8) & 255, e & 255, 1);
}
function us(e, t, n, r) {
  return (r <= 0 && (e = t = n = NaN), new I(e, t, n, r));
}
function ds(e) {
  return (
    e instanceof j || (e = cs(e)),
    e ? ((e = e.rgb()), new I(e.r, e.g, e.b, e.opacity)) : new I()
  );
}
function ec(e, t, n, r) {
  return arguments.length === 1 ? ds(e) : new I(e, t, n, r ?? 1);
}
function I(e, t, n, r) {
  ((this.r = +e), (this.g = +t), (this.b = +n), (this.opacity = +r));
}
A(
  I,
  ec,
  so(j, {
    brighter(e) {
      return (
        (e = e == null ? N : N ** +e),
        new I(this.r * e, this.g * e, this.b * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? M : M ** +e),
        new I(this.r * e, this.g * e, this.b * e, this.opacity)
      );
    },
    rgb() {
      return this;
    },
    clamp() {
      return new I(L(this.r), L(this.g), L(this.b), rc(this.opacity));
    },
    displayable() {
      return (
        -0.5 <= this.r &&
        this.r < 255.5 &&
        -0.5 <= this.g &&
        this.g < 255.5 &&
        -0.5 <= this.b &&
        this.b < 255.5 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    hex: tc,
    formatHex: tc,
    formatHex8: function () {
      return `#${R(this.r)}${R(this.g)}${R(this.b)}${R((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
    },
    formatRgb: nc,
    toString: nc,
  }),
);
function tc() {
  return `#${R(this.r)}${R(this.g)}${R(this.b)}`;
}
function nc() {
  let e = rc(this.opacity);
  return `${e === 1 ? `rgb(` : `rgba(`}${L(this.r)}, ${L(this.g)}, ${L(this.b)}${e === 1 ? `)` : `, ${e})`}`;
}
function rc(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function L(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function R(e) {
  return ((e = L(e)) < 16 ? `0` : ``) + e.toString(16);
}
function ic(e, t, n, r) {
  return (
    r <= 0
      ? (e = t = n = NaN)
      : n <= 0 || n >= 1
        ? (e = t = NaN)
        : t <= 0 && (e = NaN),
    new z(e, t, n, r)
  );
}
function ac(e) {
  if (e instanceof z) return new z(e.h, e.s, e.l, e.opacity);
  if ((e instanceof j || (e = cs(e)), !e)) return new z();
  if (e instanceof z) return e;
  e = e.rgb();
  var t = e.r / 255,
    n = e.g / 255,
    r = e.b / 255,
    i = Math.min(t, n, r),
    a = Math.max(t, n, r),
    o = NaN,
    s = a - i,
    c = (a + i) / 2;
  return (
    s
      ? ((o =
          t === a
            ? (n - r) / s + (n < r) * 6
            : n === a
              ? (r - t) / s + 2
              : (t - n) / s + 4),
        (s /= c < 0.5 ? a + i : 2 - a - i),
        (o *= 60))
      : (s = c > 0 && c < 1 ? 0 : o),
    new z(o, s, c, e.opacity)
  );
}
function z(e, t, n, r) {
  ((this.h = +e), (this.s = +t), (this.l = +n), (this.opacity = +r));
}
A(
  z,
  function (e, t, n, r) {
    return arguments.length === 1 ? ac(e) : new z(e, t, n, r ?? 1);
  },
  so(j, {
    brighter(e) {
      return (
        (e = e == null ? N : N ** +e),
        new z(this.h, this.s, this.l * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? M : M ** +e),
        new z(this.h, this.s, this.l * e, this.opacity)
      );
    },
    rgb() {
      var e = (this.h % 360) + (this.h < 0) * 360,
        t = isNaN(e) || isNaN(this.s) ? 0 : this.s,
        n = this.l,
        r = n + (n < 0.5 ? n : 1 - n) * t,
        i = 2 * n - r;
      return new I(
        cc(e >= 240 ? e - 240 : e + 120, i, r),
        cc(e, i, r),
        cc(e < 120 ? e + 240 : e - 120, i, r),
        this.opacity,
      );
    },
    clamp() {
      return new z(oc(this.h), sc(this.s), sc(this.l), rc(this.opacity));
    },
    displayable() {
      return (
        ((0 <= this.s && this.s <= 1) || isNaN(this.s)) &&
        0 <= this.l &&
        this.l <= 1 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    formatHsl() {
      let e = rc(this.opacity);
      return `${e === 1 ? `hsl(` : `hsla(`}${oc(this.h)}, ${sc(this.s) * 100}%, ${sc(this.l) * 100}%${e === 1 ? `)` : `, ${e})`}`;
    },
  }),
);
function oc(e) {
  return (e = (e || 0) % 360) < 0 ? e + 360 : e;
}
function sc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function cc(e, t, n) {
  return (
    (e < 60
      ? t + ((n - t) * e) / 60
      : e < 180
        ? n
        : e < 240
          ? t + ((n - t) * (240 - e)) / 60
          : t) * 255
  );
}
var lc = Math.PI / 180,
  uc = 180 / Math.PI,
  dc = 18,
  el = 0.96422,
  tl = 1,
  nl = 0.82521,
  rl = 4 / 29,
  B = 6 / 29,
  il = 3 * B * B,
  al = B * B * B;
function ol(e) {
  if (e instanceof V) return new V(e.l, e.a, e.b, e.opacity);
  if (e instanceof H) return eu(e);
  e instanceof I || (e = ds(e));
  var t = ul(e.r),
    n = ul(e.g),
    r = ul(e.b),
    i = sl((0.2225045 * t + 0.7168786 * n + 0.0606169 * r) / tl),
    a,
    o;
  return (
    t === n && n === r
      ? (a = o = i)
      : ((a = sl((0.4360747 * t + 0.3850649 * n + 0.1430804 * r) / el)),
        (o = sl((0.0139322 * t + 0.0971045 * n + 0.7141733 * r) / nl))),
    new V(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity)
  );
}
function V(e, t, n, r) {
  ((this.l = +e), (this.a = +t), (this.b = +n), (this.opacity = +r));
}
A(
  V,
  function (e, t, n, r) {
    return arguments.length === 1 ? ol(e) : new V(e, t, n, r ?? 1);
  },
  so(j, {
    brighter(e) {
      return new V(this.l + dc * (e ?? 1), this.a, this.b, this.opacity);
    },
    darker(e) {
      return new V(this.l - dc * (e ?? 1), this.a, this.b, this.opacity);
    },
    rgb() {
      var e = (this.l + 16) / 116,
        t = isNaN(this.a) ? e : e + this.a / 500,
        n = isNaN(this.b) ? e : e - this.b / 200;
      return (
        (t = el * cl(t)),
        (e = tl * cl(e)),
        (n = nl * cl(n)),
        new I(
          ll(3.1338561 * t - 1.6168667 * e - 0.4906146 * n),
          ll(-0.9787684 * t + 1.9161415 * e + 0.033454 * n),
          ll(0.0719453 * t - 0.2289914 * e + 1.4052427 * n),
          this.opacity,
        )
      );
    },
  }),
);
function sl(e) {
  return e > al ? e ** (1 / 3) : e / il + rl;
}
function cl(e) {
  return e > B ? e * e * e : il * (e - rl);
}
function ll(e) {
  return 255 * (e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055);
}
function ul(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
function dl(e) {
  if (e instanceof H) return new H(e.h, e.c, e.l, e.opacity);
  if ((e instanceof V || (e = ol(e)), e.a === 0 && e.b === 0))
    return new H(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * uc;
  return new H(
    t < 0 ? t + 360 : t,
    Math.sqrt(e.a * e.a + e.b * e.b),
    e.l,
    e.opacity,
  );
}
function H(e, t, n, r) {
  ((this.h = +e), (this.c = +t), (this.l = +n), (this.opacity = +r));
}
function eu(e) {
  if (isNaN(e.h)) return new V(e.l, 0, 0, e.opacity);
  var t = e.h * lc;
  return new V(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
A(
  H,
  function (e, t, n, r) {
    return arguments.length === 1 ? dl(e) : new H(e, t, n, r ?? 1);
  },
  so(j, {
    brighter(e) {
      return new H(this.h, this.c, this.l + dc * (e ?? 1), this.opacity);
    },
    darker(e) {
      return new H(this.h, this.c, this.l - dc * (e ?? 1), this.opacity);
    },
    rgb() {
      return eu(this).rgb();
    },
  }),
);
var tu = -0.14861,
  nu = 1.78277,
  ru = -0.29227,
  iu = -0.90649,
  au = 1.97294,
  ou = au * iu,
  su = au * nu,
  cu = nu * ru - iu * tu;
function lu(e) {
  if (e instanceof U) return new U(e.h, e.s, e.l, e.opacity);
  e instanceof I || (e = ds(e));
  var t = e.r / 255,
    n = e.g / 255,
    r = e.b / 255,
    i = (cu * r + ou * t - su * n) / (cu + ou - su),
    a = r - i,
    o = (au * (n - i) - ru * a) / iu,
    s = Math.sqrt(o * o + a * a) / (au * i * (1 - i)),
    c = s ? Math.atan2(o, a) * uc - 120 : NaN;
  return new U(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function uu(e, t, n, r) {
  return arguments.length === 1 ? lu(e) : new U(e, t, n, r ?? 1);
}
function U(e, t, n, r) {
  ((this.h = +e), (this.s = +t), (this.l = +n), (this.opacity = +r));
}
A(
  U,
  uu,
  so(j, {
    brighter(e) {
      return (
        (e = e == null ? N : N ** +e),
        new U(this.h, this.s, this.l * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? M : M ** +e),
        new U(this.h, this.s, this.l * e, this.opacity)
      );
    },
    rgb() {
      var e = isNaN(this.h) ? 0 : (this.h + 120) * lc,
        t = +this.l,
        n = isNaN(this.s) ? 0 : this.s * t * (1 - t),
        r = Math.cos(e),
        i = Math.sin(e);
      return new I(
        255 * (t + n * (tu * r + nu * i)),
        255 * (t + n * (ru * r + iu * i)),
        255 * (t + au * r * n),
        this.opacity,
      );
    },
  }),
);
var du = (e) => () => e;
function ed(e, t) {
  return function (n) {
    return e + n * t;
  };
}
function td(e) {
  return (e = +e) == 1
    ? W
    : function (t, n) {
        return n - t
          ? (function (e, t, n) {
              return (
                (e **= +n),
                (t = t ** +n - e),
                (n = 1 / n),
                function (r) {
                  return (e + r * t) ** +n;
                }
              );
            })(t, n, e)
          : du(isNaN(t) ? n : t);
      };
}
function W(e, t) {
  var n = t - e;
  return n ? ed(e, n) : du(isNaN(e) ? t : e);
}
var nd = (function e(t) {
  var n = td(t);
  function r(e, t) {
    var r = n((e = ec(e)).r, (t = ec(t)).r),
      i = n(e.g, t.g),
      a = n(e.b, t.b),
      o = W(e.opacity, t.opacity);
    return function (t) {
      return (
        (e.r = r(t)),
        (e.g = i(t)),
        (e.b = a(t)),
        (e.opacity = o(t)),
        e + ``
      );
    };
  }
  return ((r.gamma = e), r);
})(1);
function G(e, t) {
  return (
    (e = +e),
    (t = +t),
    function (n) {
      return e * (1 - n) + t * n;
    }
  );
}
var rd = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
  id = new RegExp(rd.source, `g`);
function ad(e, t) {
  var n = (rd.lastIndex = id.lastIndex = 0),
    r,
    i,
    a,
    o = -1,
    s = [],
    c = [];
  for (e += ``, t += ``; (r = rd.exec(e)) && (i = id.exec(t)); )
    ((a = i.index) > n &&
      ((a = t.slice(n, a)), s[o] ? (s[o] += a) : (s[++o] = a)),
      (r = r[0]) === (i = i[0])
        ? s[o]
          ? (s[o] += i)
          : (s[++o] = i)
        : ((s[++o] = null), c.push({ i: o, x: G(r, i) })),
      (n = id.lastIndex));
  return (
    n < t.length && ((a = t.slice(n)), s[o] ? (s[o] += a) : (s[++o] = a)),
    s.length < 2
      ? c[0]
        ? (function (e) {
            return function (t) {
              return e(t) + ``;
            };
          })(c[0].x)
        : (function (e) {
            return function () {
              return e;
            };
          })(t)
      : ((t = c.length),
        function (e) {
          for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
          return s.join(``);
        })
  );
}
var od = 180 / Math.PI,
  sd = {
    translateX: 0,
    translateY: 0,
    rotate: 0,
    skewX: 0,
    scaleX: 1,
    scaleY: 1,
  };
function cd(e, t, n, r, i, a) {
  var o, s, c;
  return (
    (o = Math.sqrt(e * e + t * t)) && ((e /= o), (t /= o)),
    (c = e * n + t * r) && ((n -= e * c), (r -= t * c)),
    (s = Math.sqrt(n * n + r * r)) && ((n /= s), (r /= s), (c /= s)),
    e * r < t * n && ((e = -e), (t = -t), (c = -c), (o = -o)),
    {
      translateX: i,
      translateY: a,
      rotate: Math.atan2(t, e) * od,
      skewX: Math.atan(c) * od,
      scaleX: o,
      scaleY: s,
    }
  );
}
var ld;
function ud(e, t, n, r) {
  function i(e) {
    return e.length ? e.pop() + ` ` : ``;
  }
  function a(e, r, i, a, o, s) {
    if (e !== i || r !== a) {
      var c = o.push(`translate(`, null, t, null, n);
      s.push({ i: c - 4, x: G(e, i) }, { i: c - 2, x: G(r, a) });
    } else (i || a) && o.push(`translate(` + i + t + a + n);
  }
  function o(e, t, n, a) {
    e === t
      ? t && n.push(i(n) + `rotate(` + t + r)
      : (e - t > 180 ? (t += 360) : t - e > 180 && (e += 360),
        a.push({ i: n.push(i(n) + `rotate(`, null, r) - 2, x: G(e, t) }));
  }
  function s(e, t, n, a) {
    e === t
      ? t && n.push(i(n) + `skewX(` + t + r)
      : a.push({ i: n.push(i(n) + `skewX(`, null, r) - 2, x: G(e, t) });
  }
  function c(e, t, n, r, a, o) {
    if (e !== n || t !== r) {
      var s = a.push(i(a) + `scale(`, null, `,`, null, `)`);
      o.push({ i: s - 4, x: G(e, n) }, { i: s - 2, x: G(t, r) });
    } else (n !== 1 || r !== 1) && a.push(i(a) + `scale(` + n + `,` + r + `)`);
  }
  return function (t, n) {
    var r = [],
      i = [];
    return (
      (t = e(t)),
      (n = e(n)),
      a(t.translateX, t.translateY, n.translateX, n.translateY, r, i),
      o(t.rotate, n.rotate, r, i),
      s(t.skewX, n.skewX, r, i),
      c(t.scaleX, t.scaleY, n.scaleX, n.scaleY, r, i),
      (t = n = null),
      function (e) {
        for (var t = -1, n = i.length, a; ++t < n; ) r[(a = i[t]).i] = a.x(e);
        return r.join(``);
      }
    );
  };
}
var dd = ud(
    function (e) {
      let t = new (
        typeof DOMMatrix == `function` ? DOMMatrix : WebKitCSSMatrix
      )(e + ``);
      return t.isIdentity ? sd : cd(t.a, t.b, t.c, t.d, t.e, t.f);
    },
    `px, `,
    `px)`,
    `deg)`,
  ),
  ef = ud(
    function (e) {
      return e == null ||
        ((ld ||= document.createElementNS(
          `http://www.w3.org/2000/svg`,
          `g`,
        )).setAttribute(`transform`, e),
        !(e = ld.transform.baseVal.consolidate()))
        ? sd
        : ((e = e.matrix), cd(e.a, e.b, e.c, e.d, e.e, e.f));
    },
    `, `,
    `)`,
    `)`,
  ),
  tf = 1e-12;
function nf(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
var rf = (function e(t, n, r) {
  function i(e, i) {
    var a = e[0],
      o = e[1],
      s = e[2],
      c = i[0],
      l = i[1],
      u = i[2],
      d = c - a,
      f = l - o,
      p = d * d + f * f,
      m,
      h;
    if (p < tf)
      ((h = Math.log(u / s) / t),
        (m = function (e) {
          return [a + e * d, o + e * f, s * Math.exp(t * e * h)];
        }));
    else {
      var g = Math.sqrt(p),
        _ = (u * u - s * s + r * p) / (2 * s * n * g),
        v = (u * u - s * s - r * p) / (2 * u * n * g),
        y = Math.log(Math.sqrt(_ * _ + 1) - _);
      ((h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t),
        (m = function (e) {
          var r = e * h,
            i = nf(y),
            c =
              (s / (n * g)) *
              (i *
                (function (e) {
                  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
                })(t * r + y) -
                (function (e) {
                  return ((e = Math.exp(e)) - 1 / e) / 2;
                })(y));
          return [a + c * d, o + c * f, (s * i) / nf(t * r + y)];
        }));
    }
    return ((m.duration = (Math.abs(h) * 1e3 * t) / Math.SQRT2), m);
  }
  return (
    (i.rho = function (t) {
      var n = Math.max(0.001, +t),
        r = n * n;
      return e(n, r, r * r);
    }),
    i
  );
})(Math.SQRT2, 2, 4);
function af(e) {
  return (function t(n) {
    n = +n;
    function r(t, r) {
      var i = e((t = uu(t)).h, (r = uu(r)).h),
        a = W(t.s, r.s),
        o = W(t.l, r.l),
        s = W(t.opacity, r.opacity);
      return function (e) {
        return (
          (t.h = i(e)),
          (t.s = a(e)),
          (t.l = o(e ** +n)),
          (t.opacity = s(e)),
          t + ``
        );
      };
    }
    return ((r.gamma = t), r);
  })(1);
}
(af(function (e, t) {
  var n = t - e;
  return n
    ? ed(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n)
    : du(isNaN(e) ? t : e);
}),
  af(W));
var K = 0,
  of = 0,
  sf = 0,
  cf = 1e3,
  lf,
  uf,
  df = 0,
  q = 0,
  ep = 0,
  tp = typeof performance == `object` && performance.now ? performance : Date,
  np =
    typeof window == `object` && window.requestAnimationFrame
      ? window.requestAnimationFrame.bind(window)
      : function (e) {
          setTimeout(e, 17);
        };
function rp() {
  return (q ||= (np(ip), tp.now() + ep));
}
function ip() {
  q = 0;
}
function ap() {
  this._call = this._time = this._next = null;
}
ap.prototype = op.prototype = {
  constructor: ap,
  restart: function (e, t, n) {
    if (typeof e != `function`) throw TypeError(`callback is not a function`);
    ((n = (n == null ? rp() : +n) + (t == null ? 0 : +t)),
      !this._next &&
        uf !== this &&
        (uf ? (uf._next = this) : (lf = this), (uf = this)),
      (this._call = e),
      (this._time = n),
      dp());
  },
  stop: function () {
    this._call && ((this._call = null), (this._time = 1 / 0), dp());
  },
};
function op(e, t, n) {
  var r = new ap();
  return (r.restart(e, t, n), r);
}
function sp() {
  (rp(), ++K);
  for (var e = lf, t; e; )
    ((t = q - e._time) >= 0 && e._call.call(void 0, t), (e = e._next));
  --K;
}
function cp() {
  ((q = (df = tp.now()) + ep), (K = of = 0));
  try {
    sp();
  } finally {
    ((K = 0), up(), (q = 0));
  }
}
function lp() {
  var e = tp.now(),
    t = e - df;
  t > cf && ((ep -= t), (df = e));
}
function up() {
  for (var e, t = lf, n, r = 1 / 0; t; )
    t._call
      ? (r > t._time && (r = t._time), (e = t), (t = t._next))
      : ((n = t._next), (t._next = null), (t = e ? (e._next = n) : (lf = n)));
  ((uf = e), dp(r));
}
function dp(e) {
  K ||
    ((of &&= clearTimeout(of)),
    e - q > 24
      ? (e < 1 / 0 && (of = setTimeout(cp, Math.ceil(e - tp.now() - ep) + 1)),
        (sf &&= clearInterval(sf)))
      : ((sf ||= ((df = tp.now()), setInterval(lp, cf))), (K = 1), np(cp)));
}
function em(e, t, n) {
  var r = new ap();
  return (
    (t = t == null ? 0 : +t),
    r.restart(
      (n) => {
        (r.stop(), e(n + t));
      },
      t,
      n,
    ),
    r
  );
}
((function e(t) {
  t = +t;
  function n(e) {
    return e ** +t;
  }
  return ((n.exponent = e), n);
})(3),
  (function e(t) {
    t = +t;
    function n(e) {
      return 1 - (1 - e) ** t;
    }
    return ((n.exponent = e), n);
  })(3),
  (function e(t) {
    t = +t;
    function n(e) {
      return ((e *= 2) <= 1 ? e ** +t : 2 - (2 - e) ** t) / 2;
    }
    return ((n.exponent = e), n);
  })(3));
function tm(e) {
  return (2 ** (-10 * e) - 0.0009765625) * 1.0009775171065494;
}
var nm = 4 / 11;
1 / nm / nm;
var rm = 1.70158;
((function e(t) {
  t = +t;
  function n(e) {
    return (e = +e) * e * (t * (e - 1) + e);
  }
  return ((n.overshoot = e), n);
})(rm),
  (function e(t) {
    t = +t;
    function n(e) {
      return --e * e * ((e + 1) * t + e) + 1;
    }
    return ((n.overshoot = e), n);
  })(rm),
  (function e(t) {
    t = +t;
    function n(e) {
      return (
        ((e *= 2) < 1
          ? e * e * ((t + 1) * e - t)
          : (e -= 2) * e * ((t + 1) * e + t) + 2) / 2
      );
    }
    return ((n.overshoot = e), n);
  })(rm));
var im = 2 * Math.PI,
  am = 0.3;
((function e(t, n) {
  var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= im);
  function i(e) {
    return t * tm(-(--e)) * Math.sin((r - e) / n);
  }
  return (
    (i.amplitude = function (t) {
      return e(t, n * im);
    }),
    (i.period = function (n) {
      return e(t, n);
    }),
    i
  );
})(1, am),
  (function e(t, n) {
    var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= im);
    function i(e) {
      return 1 - t * tm((e = +e)) * Math.sin((e + r) / n);
    }
    return (
      (i.amplitude = function (t) {
        return e(t, n * im);
      }),
      (i.period = function (n) {
        return e(t, n);
      }),
      i
    );
  })(1, am),
  (function e(t, n) {
    var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= im);
    function i(e) {
      return (
        ((e = e * 2 - 1) < 0
          ? t * tm(-e) * Math.sin((r - e) / n)
          : 2 - t * tm(e) * Math.sin((r + e) / n)) / 2
      );
    }
    return (
      (i.amplitude = function (t) {
        return e(t, n * im);
      }),
      (i.period = function (n) {
        return e(t, n);
      }),
      i
    );
  })(1, am));
var om = ae(`start`, `end`, `cancel`, `interrupt`),
  sm = [],
  cm = 0,
  lm = 1,
  um = 2,
  dm = 3,
  eh = 4,
  th = 5,
  nh = 6;
function rh(e, t, n, r, i, a) {
  var o = e.__transition;
  if (!o) e.__transition = {};
  else if (n in o) return;
  ah(e, n, {
    name: t,
    index: r,
    group: i,
    on: om,
    tween: sm,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: cm,
  });
}
function ih(e, t) {
  var n = Y(e, t);
  if (n.state > cm) throw Error(`too late; already scheduled`);
  return n;
}
function J(e, t) {
  var n = Y(e, t);
  if (n.state > dm) throw Error(`too late; already running`);
  return n;
}
function Y(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw Error(`transition not found`);
  return n;
}
function ah(e, t, n) {
  var r = e.__transition,
    i;
  ((r[t] = n),
    (n.timer = op(
      function (e) {
        ((n.state = lm),
          n.timer.restart(a, n.delay, n.time),
          n.delay <= e && a(e - n.delay));
      },
      0,
      n.time,
    )));
  function a(c) {
    var l, u, d, f;
    if (n.state !== lm) return s();
    for (l in r)
      if ((f = r[l]).name === n.name) {
        if (f.state === dm) return em(a);
        f.state === eh
          ? ((f.state = nh),
            f.timer.stop(),
            f.on.call(`interrupt`, e, e.__data__, f.index, f.group),
            delete r[l])
          : +l < t &&
            ((f.state = nh),
            f.timer.stop(),
            f.on.call(`cancel`, e, e.__data__, f.index, f.group),
            delete r[l]);
      }
    if (
      (em(function () {
        n.state === dm &&
          ((n.state = eh), n.timer.restart(o, n.delay, n.time), o(c));
      }),
      (n.state = um),
      n.on.call(`start`, e, e.__data__, n.index, n.group),
      n.state === um)
    ) {
      for (
        n.state = dm, i = Array((d = n.tween.length)), l = 0, u = -1;
        l < d;
        ++l
      )
        (f = n.tween[l].value.call(e, e.__data__, n.index, n.group)) &&
          (i[++u] = f);
      i.length = u + 1;
    }
  }
  function o(t) {
    for (
      var r =
          t < n.duration
            ? n.ease.call(null, t / n.duration)
            : (n.timer.restart(s), (n.state = th), 1),
        a = -1,
        o = i.length;
      ++a < o;

    )
      i[a].call(e, r);
    n.state === th && (n.on.call(`end`, e, e.__data__, n.index, n.group), s());
  }
  function s() {
    for (var i in ((n.state = nh), n.timer.stop(), delete r[t], r)) return;
    delete e.__transition;
  }
}
function oh(e, t) {
  var n = e.__transition,
    r,
    i,
    a = !0,
    o;
  if (n) {
    for (o in ((t = t == null ? null : t + ``), n))
      (r = n[o]).name === t
        ? ((i = r.state > um && r.state < th),
          (r.state = nh),
          r.timer.stop(),
          r.on.call(
            i ? `interrupt` : `cancel`,
            e,
            e.__data__,
            r.index,
            r.group,
          ),
          delete n[o])
        : (a = !1);
    a && delete e.__transition;
  }
}
function sh(e, t) {
  var n, r;
  return function () {
    var i = J(this, e),
      a = i.tween;
    if (a !== n) {
      r = n = a;
      for (var o = 0, s = r.length; o < s; ++o)
        if (r[o].name === t) {
          (r = r.slice()).splice(o, 1);
          break;
        }
    }
    i.tween = r;
  };
}
function ch(e, t, n) {
  var r, i;
  if (typeof n != `function`) throw Error();
  return function () {
    var a = J(this, e),
      o = a.tween;
    if (o !== r) {
      i = (r = o).slice();
      for (var s = { name: t, value: n }, c = 0, l = i.length; c < l; ++c)
        if (i[c].name === t) {
          i[c] = s;
          break;
        }
      c === l && i.push(s);
    }
    a.tween = i;
  };
}
function lh(e, t, n) {
  var r = e._id;
  return (
    e.each(function () {
      var e = J(this, r);
      (e.value ||= {})[t] = n.apply(this, arguments);
    }),
    function (e) {
      return Y(e, r).value[t];
    }
  );
}
function uh(e, t) {
  var n;
  return (
    typeof t == `number`
      ? G
      : t instanceof cs
        ? nd
        : (n = cs(t))
          ? ((t = n), nd)
          : ad
  )(e, t);
}
function dh(e) {
  return function () {
    this.removeAttribute(e);
  };
}
function eg(e) {
  return function () {
    this.removeAttributeNS(e.space, e.local);
  };
}
function tg(e, t, n) {
  var r,
    i = n + ``,
    a;
  return function () {
    var o = this.getAttribute(e);
    return o === i ? null : o === r ? a : (a = t((r = o), n));
  };
}
function ng(e, t, n) {
  var r,
    i = n + ``,
    a;
  return function () {
    var o = this.getAttributeNS(e.space, e.local);
    return o === i ? null : o === r ? a : (a = t((r = o), n));
  };
}
function rg(e, t, n) {
  var r, i, a;
  return function () {
    var o,
      s = n(this),
      c;
    return s == null
      ? void this.removeAttribute(e)
      : ((o = this.getAttribute(e)),
        (c = s + ``),
        o === c
          ? null
          : o === r && c === i
            ? a
            : ((i = c), (a = t((r = o), s))));
  };
}
function ig(e, t, n) {
  var r, i, a;
  return function () {
    var o,
      s = n(this),
      c;
    return s == null
      ? void this.removeAttributeNS(e.space, e.local)
      : ((o = this.getAttributeNS(e.space, e.local)),
        (c = s + ``),
        o === c
          ? null
          : o === r && c === i
            ? a
            : ((i = c), (a = t((r = o), s))));
  };
}
function ag(e, t) {
  var n, r;
  function i() {
    var i = t.apply(this, arguments);
    return (
      i !== r &&
        (n =
          (r = i) &&
          (function (e, t) {
            return function (n) {
              this.setAttributeNS(e.space, e.local, t.call(this, n));
            };
          })(e, i)),
      n
    );
  }
  return ((i._value = t), i);
}
function og(e, t) {
  var n, r;
  function i() {
    var i = t.apply(this, arguments);
    return (
      i !== r &&
        (n =
          (r = i) &&
          (function (e, t) {
            return function (n) {
              this.setAttribute(e, t.call(this, n));
            };
          })(e, i)),
      n
    );
  }
  return ((i._value = t), i);
}
function sg(e, t) {
  return function () {
    ih(this, e).delay = +t.apply(this, arguments);
  };
}
function cg(e, t) {
  return (
    (t = +t),
    function () {
      ih(this, e).delay = t;
    }
  );
}
function lg(e, t) {
  return function () {
    J(this, e).duration = +t.apply(this, arguments);
  };
}
function ug(e, t) {
  return (
    (t = +t),
    function () {
      J(this, e).duration = t;
    }
  );
}
function dg(e, t) {
  if (typeof t != `function`) throw Error();
  return function () {
    J(this, e).ease = t;
  };
}
function e_(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    if (typeof n != `function`) throw Error();
    J(this, e).ease = n;
  };
}
function t_(e, t, n) {
  var r,
    i,
    a = (t + ``)
      .trim()
      .split(/^|\s+/)
      .every(function (e) {
        var t = e.indexOf(`.`);
        return (t >= 0 && (e = e.slice(0, t)), !e || e === `start`);
      })
      ? ih
      : J;
  return function () {
    var o = a(this, e),
      s = o.on;
    (s !== r && (i = (r = s).copy()).on(t, n), (o.on = i));
  };
}
function n_(e) {
  return function () {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
var r_ = to.prototype.constructor;
function i_(e, t) {
  var n, r, i;
  return function () {
    var a = E(this, e),
      o = (this.style.removeProperty(e), E(this, e));
    return a === o ? null : a === n && o === r ? i : (i = t((n = a), (r = o)));
  };
}
function a_(e) {
  return function () {
    this.style.removeProperty(e);
  };
}
function o_(e, t, n) {
  var r,
    i = n + ``,
    a;
  return function () {
    var o = E(this, e);
    return o === i ? null : o === r ? a : (a = t((r = o), n));
  };
}
function s_(e, t, n) {
  var r, i, a;
  return function () {
    var o = E(this, e),
      s = n(this),
      c = s + ``;
    return (
      s ?? (c = s = (this.style.removeProperty(e), E(this, e))),
      o === c ? null : o === r && c === i ? a : ((i = c), (a = t((r = o), s)))
    );
  };
}
function c_(e, t) {
  var n,
    r,
    i,
    a = `style.` + t,
    o = `end.` + a,
    s;
  return function () {
    var c = J(this, e),
      l = c.on,
      u = c.value[a] == null ? (s ||= a_(t)) : void 0;
    ((l !== n || i !== u) && (r = (n = l).copy()).on(o, (i = u)), (c.on = r));
  };
}
function l_(e, t, n) {
  var r, i;
  function a() {
    var a = t.apply(this, arguments);
    return (
      a !== i &&
        (r =
          (i = a) &&
          (function (e, t, n) {
            return function (r) {
              this.style.setProperty(e, t.call(this, r), n);
            };
          })(e, a, n)),
      r
    );
  }
  return ((a._value = t), a);
}
function u_(e) {
  var t, n;
  function r() {
    var r = e.apply(this, arguments);
    return (
      r !== n &&
        (t =
          (n = r) &&
          (function (e) {
            return function (t) {
              this.textContent = e.call(this, t);
            };
          })(r)),
      t
    );
  }
  return ((r._value = e), r);
}
var d_ = 0;
function X(e, t, n, r) {
  ((this._groups = e), (this._parents = t), (this._name = n), (this._id = r));
}
function e1() {
  return ++d_;
}
var Z = to.prototype;
X.prototype = {
  constructor: X,
  select: function (e) {
    var t = this._name,
      n = this._id;
    typeof e != `function` && (e = at(e));
    for (var r = this._groups, i = r.length, a = Array(i), o = 0; o < i; ++o)
      for (
        var s = r[o], c = s.length, l = (a[o] = Array(c)), u, d, f = 0;
        f < c;
        ++f
      )
        (u = s[f]) &&
          (d = e.call(u, u.__data__, f, s)) &&
          (`__data__` in u && (d.__data__ = u.__data__),
          (l[f] = d),
          rh(l[f], t, n, f, l, Y(u, n)));
    return new X(a, this._parents, t, n);
  },
  selectAll: function (e) {
    var t = this._name,
      n = this._id;
    typeof e != `function` && (e = st(e));
    for (var r = this._groups, i = r.length, a = [], o = [], s = 0; s < i; ++s)
      for (var c = r[s], l = c.length, u, d = 0; d < l; ++d)
        if ((u = c[d])) {
          for (
            var f = e.call(u, u.__data__, d, c),
              p,
              m = Y(u, n),
              h = 0,
              g = f.length;
            h < g;
            ++h
          )
            (p = f[h]) && rh(p, t, n, h, f, m);
          (a.push(f), o.push(u));
        }
    return new X(a, o, t, n);
  },
  selectChild: Z.selectChild,
  selectChildren: Z.selectChildren,
  filter: function (e) {
    typeof e != `function` && (e = ct(e));
    for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
      for (var a = t[i], o = a.length, s = (r[i] = []), c, l = 0; l < o; ++l)
        (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
    return new X(r, this._parents, this._name, this._id);
  },
  merge: function (e) {
    if (e._id !== this._id) throw Error();
    for (
      var t = this._groups,
        n = e._groups,
        r = t.length,
        i = n.length,
        a = Math.min(r, i),
        o = Array(r),
        s = 0;
      s < a;
      ++s
    )
      for (
        var c = t[s], l = n[s], u = c.length, d = (o[s] = Array(u)), f, p = 0;
        p < u;
        ++p
      )
        (f = c[p] || l[p]) && (d[p] = f);
    for (; s < r; ++s) o[s] = t[s];
    return new X(o, this._parents, this._name, this._id);
  },
  selection: function () {
    return new r_(this._groups, this._parents);
  },
  transition: function () {
    for (
      var e = this._name,
        t = this._id,
        n = e1(),
        r = this._groups,
        i = r.length,
        a = 0;
      a < i;
      ++a
    )
      for (var o = r[a], s = o.length, c, l = 0; l < s; ++l)
        if ((c = o[l])) {
          var u = Y(c, t);
          rh(c, e, n, l, o, {
            time: u.time + u.delay + u.duration,
            delay: 0,
            duration: u.duration,
            ease: u.ease,
          });
        }
    return new X(r, this._parents, e, n);
  },
  call: Z.call,
  nodes: Z.nodes,
  node: Z.node,
  size: Z.size,
  empty: Z.empty,
  each: Z.each,
  on: function (e, t) {
    var n = this._id;
    return arguments.length < 2
      ? Y(this.node(), n).on.on(e)
      : this.each(t_(n, e, t));
  },
  attr: function (e, t) {
    var n = et(e),
      r = n === `transform` ? ef : uh;
    return this.attrTween(
      e,
      typeof t == `function`
        ? (n.local ? ig : rg)(n, r, lh(this, `attr.` + e, t))
        : t == null
          ? (n.local ? eg : dh)(n)
          : (n.local ? ng : tg)(n, r, t),
    );
  },
  attrTween: function (e, t) {
    var n = `attr.` + e;
    if (arguments.length < 2) return (n = this.tween(n)) && n._value;
    if (t == null) return this.tween(n, null);
    if (typeof t != `function`) throw Error();
    var r = et(e);
    return this.tween(n, (r.local ? ag : og)(r, t));
  },
  style: function (e, t, n) {
    var r = (e += ``) == `transform` ? dd : uh;
    return t == null
      ? this.styleTween(e, i_(e, r)).on(`end.style.` + e, a_(e))
      : typeof t == `function`
        ? this.styleTween(e, s_(e, r, lh(this, `style.` + e, t))).each(
            c_(this._id, e),
          )
        : this.styleTween(e, o_(e, r, t), n).on(`end.style.` + e, null);
  },
  styleTween: function (e, t, n) {
    var r = `style.` + (e += ``);
    if (arguments.length < 2) return (r = this.tween(r)) && r._value;
    if (t == null) return this.tween(r, null);
    if (typeof t != `function`) throw Error();
    return this.tween(r, l_(e, t, n ?? ``));
  },
  text: function (e) {
    return this.tween(
      `text`,
      typeof e == `function`
        ? (function (e) {
            return function () {
              var t = e(this);
              this.textContent = t ?? ``;
            };
          })(lh(this, `text`, e))
        : (function (e) {
            return function () {
              this.textContent = e;
            };
          })(e == null ? `` : e + ``),
    );
  },
  textTween: function (e) {
    var t = `text`;
    if (arguments.length < 1) return (t = this.tween(t)) && t._value;
    if (e == null) return this.tween(t, null);
    if (typeof e != `function`) throw Error();
    return this.tween(t, u_(e));
  },
  remove: function () {
    return this.on(`end.remove`, n_(this._id));
  },
  tween: function (e, t) {
    var n = this._id;
    if (((e += ``), arguments.length < 2)) {
      for (var r = Y(this.node(), n).tween, i = 0, a = r.length, o; i < a; ++i)
        if ((o = r[i]).name === e) return o.value;
      return null;
    }
    return this.each((t == null ? sh : ch)(n, e, t));
  },
  delay: function (e) {
    var t = this._id;
    return arguments.length
      ? this.each((typeof e == `function` ? sg : cg)(t, e))
      : Y(this.node(), t).delay;
  },
  duration: function (e) {
    var t = this._id;
    return arguments.length
      ? this.each((typeof e == `function` ? lg : ug)(t, e))
      : Y(this.node(), t).duration;
  },
  ease: function (e) {
    var t = this._id;
    return arguments.length ? this.each(dg(t, e)) : Y(this.node(), t).ease;
  },
  easeVarying: function (e) {
    if (typeof e != `function`) throw Error();
    return this.each(e_(this._id, e));
  },
  end: function () {
    var e,
      t,
      n = this,
      r = n._id,
      i = n.size();
    return new Promise(function (a, o) {
      var s = { value: o },
        c = {
          value: function () {
            --i === 0 && a();
          },
        };
      (n.each(function () {
        var n = J(this, r),
          i = n.on;
        (i !== e &&
          ((t = (e = i).copy())._.cancel.push(s),
          t._.interrupt.push(s),
          t._.end.push(c)),
          (n.on = t));
      }),
        i === 0 && a());
    });
  },
  [Symbol.iterator]: Z[Symbol.iterator],
};
var t1 = {
  time: null,
  delay: 0,
  duration: 250,
  ease: function (e) {
    return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
  },
};
function n1(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
  return n;
}
((to.prototype.interrupt = function (e) {
  return this.each(function () {
    oh(this, e);
  });
}),
  (to.prototype.transition = function (e) {
    var t, n;
    e instanceof X
      ? ((t = e._id), (e = e._name))
      : ((t = e1()), ((n = t1).time = rp()), (e = e == null ? null : e + ``));
    for (var r = this._groups, i = r.length, a = 0; a < i; ++a)
      for (var o = r[a], s = o.length, c, l = 0; l < s; ++l)
        (c = o[l]) && rh(c, e, t, l, o, n || n1(c, t));
    return new X(r, this._parents, e, t);
  }));
var r1 = (e) => () => e;
function i1(e, { sourceEvent: t, target: n, transform: r, dispatch: i }) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: r, enumerable: !0, configurable: !0 },
    _: { value: i },
  });
}
function Q(e, t, n) {
  ((this.k = e), (this.x = t), (this.y = n));
}
Q.prototype = {
  constructor: Q,
  scale: function (e) {
    return e === 1 ? this : new Q(this.k * e, this.x, this.y);
  },
  translate: function (e, t) {
    return (e === 0) & (t === 0)
      ? this
      : new Q(this.k, this.x + this.k * e, this.y + this.k * t);
  },
  apply: function (e) {
    return [e[0] * this.k + this.x, e[1] * this.k + this.y];
  },
  applyX: function (e) {
    return e * this.k + this.x;
  },
  applyY: function (e) {
    return e * this.k + this.y;
  },
  invert: function (e) {
    return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
  },
  invertX: function (e) {
    return (e - this.x) / this.k;
  },
  invertY: function (e) {
    return (e - this.y) / this.k;
  },
  rescaleX: function (e) {
    return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
  },
  rescaleY: function (e) {
    return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
  },
  toString: function () {
    return `translate(` + this.x + `,` + this.y + `) scale(` + this.k + `)`;
  },
};
var a1 = new Q(1, 0, 0);
(function (e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return a1;
  return e.__zoom;
}).prototype = Q.prototype;
function o1(e) {
  e.stopImmediatePropagation();
}
function s1(e) {
  (e.preventDefault(), e.stopImmediatePropagation());
}
function c1(e) {
  return (!e.ctrlKey || e.type === `wheel`) && !e.button;
}
function l1() {
  var e = this;
  return e instanceof SVGElement
    ? (e = e.ownerSVGElement || e).hasAttribute(`viewBox`)
      ? ((e = e.viewBox.baseVal),
        [
          [e.x, e.y],
          [e.x + e.width, e.y + e.height],
        ])
      : [
          [0, 0],
          [e.width.baseVal.value, e.height.baseVal.value],
        ]
    : [
        [0, 0],
        [e.clientWidth, e.clientHeight],
      ];
}
function u1() {
  return this.__zoom || a1;
}
function d1(e) {
  return (
    -e.deltaY *
    (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 0.002) *
    (e.ctrlKey ? 10 : 1)
  );
}
function e0() {
  return navigator.maxTouchPoints || `ontouchstart` in this;
}
function t0(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0],
    i = e.invertX(t[1][0]) - n[1][0],
    a = e.invertY(t[0][1]) - n[0][1],
    o = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    i > r ? (r + i) / 2 : Math.min(0, r) || Math.max(0, i),
    o > a ? (a + o) / 2 : Math.min(0, a) || Math.max(0, o),
  );
}
function n0() {
  var e = c1,
    t = l1,
    n = t0,
    r = d1,
    i = e0,
    a = [0, 1 / 0],
    o = [
      [-1 / 0, -1 / 0],
      [1 / 0, 1 / 0],
    ],
    s = 250,
    c = rf,
    l = ae(`start`, `zoom`, `end`),
    u,
    d,
    f,
    p = 500,
    m = 150,
    h = 0,
    g = 10;
  function _(e) {
    e.property(`__zoom`, u1)
      .on(`wheel.zoom`, C, { passive: !1 })
      .on(`mousedown.zoom`, te)
      .on(`dblclick.zoom`, w)
      .filter(i)
      .on(`touchstart.zoom`, ne)
      .on(`touchmove.zoom`, re)
      .on(`touchend.zoom touchcancel.zoom`, T)
      .style(`-webkit-tap-highlight-color`, `rgba(0,0,0,0)`);
  }
  ((_.transform = function (e, t, n, r) {
    var i = e.selection ? e.selection() : e;
    (i.property(`__zoom`, u1),
      e === i
        ? i.interrupt().each(function () {
            S(this, arguments)
              .event(r)
              .start()
              .zoom(null, typeof t == `function` ? t.apply(this, arguments) : t)
              .end();
          })
        : x(e, t, n, r));
  }),
    (_.scaleBy = function (e, t, n, r) {
      _.scaleTo(
        e,
        function () {
          return (
            this.__zoom.k *
            (typeof t == `function` ? t.apply(this, arguments) : t)
          );
        },
        n,
        r,
      );
    }),
    (_.scaleTo = function (e, r, i, a) {
      _.transform(
        e,
        function () {
          var e = t.apply(this, arguments),
            a = this.__zoom,
            s =
              i == null
                ? b(e)
                : typeof i == `function`
                  ? i.apply(this, arguments)
                  : i,
            c = a.invert(s),
            l = typeof r == `function` ? r.apply(this, arguments) : r;
          return n(y(v(a, l), s, c), e, o);
        },
        i,
        a,
      );
    }),
    (_.translateBy = function (e, r, i, a) {
      _.transform(
        e,
        function () {
          return n(
            this.__zoom.translate(
              typeof r == `function` ? r.apply(this, arguments) : r,
              typeof i == `function` ? i.apply(this, arguments) : i,
            ),
            t.apply(this, arguments),
            o,
          );
        },
        null,
        a,
      );
    }),
    (_.translateTo = function (e, r, i, a, s) {
      _.transform(
        e,
        function () {
          var e = t.apply(this, arguments),
            s = this.__zoom,
            c =
              a == null
                ? b(e)
                : typeof a == `function`
                  ? a.apply(this, arguments)
                  : a;
          return n(
            a1
              .translate(c[0], c[1])
              .scale(s.k)
              .translate(
                typeof r == `function` ? -r.apply(this, arguments) : -r,
                typeof i == `function` ? -i.apply(this, arguments) : -i,
              ),
            e,
            o,
          );
        },
        a,
        s,
      );
    }));
  function v(e, t) {
    return (t = Math.max(a[0], Math.min(a[1], t))) === e.k
      ? e
      : new Q(t, e.x, e.y);
  }
  function y(e, t, n) {
    var r = t[0] - n[0] * e.k,
      i = t[1] - n[1] * e.k;
    return r === e.x && i === e.y ? e : new Q(e.k, r, i);
  }
  function b(e) {
    return [(+e[0][0] + +e[1][0]) / 2, (+e[0][1] + +e[1][1]) / 2];
  }
  function x(e, n, r, i) {
    e.on(`start.zoom`, function () {
      S(this, arguments).event(i).start();
    })
      .on(`interrupt.zoom end.zoom`, function () {
        S(this, arguments).event(i).end();
      })
      .tween(`zoom`, function () {
        var e = this,
          a = arguments,
          o = S(e, a).event(i),
          s = t.apply(e, a),
          l = r == null ? b(s) : typeof r == `function` ? r.apply(e, a) : r,
          u = Math.max(s[1][0] - s[0][0], s[1][1] - s[0][1]),
          d = e.__zoom,
          f = typeof n == `function` ? n.apply(e, a) : n,
          p = c(d.invert(l).concat(u / d.k), f.invert(l).concat(u / f.k));
        return function (e) {
          if (e === 1) e = f;
          else {
            var t = p(e),
              n = u / t[2];
            e = new Q(n, l[0] - t[0] * n, l[1] - t[1] * n);
          }
          o.zoom(null, e);
        };
      });
  }
  function S(e, t, n) {
    return (!n && e.__zooming) || new ee(e, t);
  }
  function ee(e, n) {
    ((this.that = e),
      (this.args = n),
      (this.active = 0),
      (this.sourceEvent = null),
      (this.extent = t.apply(e, n)),
      (this.taps = 0));
  }
  ee.prototype = {
    event: function (e) {
      return (e && (this.sourceEvent = e), this);
    },
    start: function () {
      return (
        ++this.active === 1 &&
          ((this.that.__zooming = this), this.emit(`start`)),
        this
      );
    },
    zoom: function (e, t) {
      return (
        this.mouse &&
          e !== `mouse` &&
          (this.mouse[1] = t.invert(this.mouse[0])),
        this.touch0 &&
          e !== `touch` &&
          (this.touch0[1] = t.invert(this.touch0[0])),
        this.touch1 &&
          e !== `touch` &&
          (this.touch1[1] = t.invert(this.touch1[0])),
        (this.that.__zoom = t),
        this.emit(`zoom`),
        this
      );
    },
    end: function () {
      return (
        --this.active === 0 && (delete this.that.__zooming, this.emit(`end`)),
        this
      );
    },
    emit: function (e) {
      var t = O(this.that).datum();
      l.call(
        e,
        this.that,
        new i1(e, {
          sourceEvent: this.sourceEvent,
          target: _,
          transform: this.that.__zoom,
          dispatch: l,
        }),
        t,
      );
    },
  };
  function C(t, ...i) {
    if (e.apply(this, arguments)) {
      var s = S(this, i).event(t),
        c = this.__zoom,
        l = Math.max(a[0], Math.min(a[1], c.k * 2 ** r.apply(this, arguments))),
        u = k(t);
      if (s.wheel)
        ((s.mouse[0][0] !== u[0] || s.mouse[0][1] !== u[1]) &&
          (s.mouse[1] = c.invert((s.mouse[0] = u))),
          clearTimeout(s.wheel));
      else if (c.k === l) return;
      else ((s.mouse = [u, c.invert(u)]), oh(this), s.start());
      (s1(t),
        (s.wheel = setTimeout(function () {
          ((s.wheel = null), s.end());
        }, m)),
        s.zoom(`mouse`, n(y(v(c, l), s.mouse[0], s.mouse[1]), s.extent, o)));
    }
  }
  function te(t, ...r) {
    if (!f && e.apply(this, arguments)) {
      var i = t.currentTarget,
        a = S(this, r, !0).event(t),
        s = O(t.view)
          .on(
            `mousemove.zoom`,
            function (e) {
              if ((s1(e), !a.moved)) {
                var t = e.clientX - l,
                  r = e.clientY - u;
                a.moved = t * t + r * r > h;
              }
              a.event(e).zoom(
                `mouse`,
                n(
                  y(a.that.__zoom, (a.mouse[0] = k(e, i)), a.mouse[1]),
                  a.extent,
                  o,
                ),
              );
            },
            !0,
          )
          .on(
            `mouseup.zoom`,
            function (e) {
              (s.on(`mousemove.zoom mouseup.zoom`, null),
                (function (e, t) {
                  var n = e.document.documentElement,
                    r = O(e).on(`dragstart.drag`, null);
                  (t &&
                    (r.on(`click.drag`, oo, ao),
                    setTimeout(function () {
                      r.on(`click.drag`, null);
                    }, 0)),
                    `onselectstart` in n
                      ? r.on(`selectstart.drag`, null)
                      : ((n.style.MozUserSelect = n.__noselect),
                        delete n.__noselect));
                })(e.view, a.moved),
                s1(e),
                a.event(e).end());
            },
            !0,
          ),
        c = k(t, i),
        l = t.clientX,
        u = t.clientY;
      ((function (e) {
        var t = e.document.documentElement,
          n = O(e).on(`dragstart.drag`, oo, ao);
        `onselectstart` in t
          ? n.on(`selectstart.drag`, oo, ao)
          : ((t.__noselect = t.style.MozUserSelect),
            (t.style.MozUserSelect = `none`));
      })(t.view),
        o1(t),
        (a.mouse = [c, this.__zoom.invert(c)]),
        oh(this),
        a.start());
    }
  }
  function w(r, ...i) {
    if (e.apply(this, arguments)) {
      var a = this.__zoom,
        c = k(r.changedTouches ? r.changedTouches[0] : r, this),
        l = a.invert(c),
        u = a.k * (r.shiftKey ? 0.5 : 2),
        d = n(y(v(a, u), c, l), t.apply(this, i), o);
      (s1(r),
        s > 0
          ? O(this).transition().duration(s).call(x, d, c, r)
          : O(this).call(_.transform, d, c, r));
    }
  }
  function ne(t, ...n) {
    if (e.apply(this, arguments)) {
      var r = t.touches,
        i = r.length,
        a = S(this, n, t.changedTouches.length === i).event(t),
        o,
        s,
        c,
        l;
      for (o1(t), s = 0; s < i; ++s)
        ((c = r[s]),
          (l = k(c, this)),
          (l = [l, this.__zoom.invert(l), c.identifier]),
          a.touch0
            ? !a.touch1 &&
              a.touch0[2] !== l[2] &&
              ((a.touch1 = l), (a.taps = 0))
            : ((a.touch0 = l), (o = !0), (a.taps = 1 + !!u)));
      ((u &&= clearTimeout(u)),
        o &&
          (a.taps < 2 &&
            ((d = l[0]),
            (u = setTimeout(function () {
              u = null;
            }, p))),
          oh(this),
          a.start()));
    }
  }
  function re(e, ...t) {
    if (this.__zooming) {
      var r = S(this, t).event(e),
        i = e.changedTouches,
        a = i.length,
        s,
        c,
        l,
        u;
      for (s1(e), s = 0; s < a; ++s)
        ((c = i[s]),
          (l = k(c, this)),
          r.touch0 && r.touch0[2] === c.identifier
            ? (r.touch0[0] = l)
            : r.touch1 && r.touch1[2] === c.identifier && (r.touch1[0] = l));
      if (((c = r.that.__zoom), r.touch1)) {
        var d = r.touch0[0],
          f = r.touch0[1],
          p = r.touch1[0],
          m = r.touch1[1],
          h = (h = p[0] - d[0]) * h + (h = p[1] - d[1]) * h,
          g = (g = m[0] - f[0]) * g + (g = m[1] - f[1]) * g;
        ((c = v(c, Math.sqrt(h / g))),
          (l = [(d[0] + p[0]) / 2, (d[1] + p[1]) / 2]),
          (u = [(f[0] + m[0]) / 2, (f[1] + m[1]) / 2]));
      } else if (r.touch0) ((l = r.touch0[0]), (u = r.touch0[1]));
      else return;
      r.zoom(`touch`, n(y(c, l, u), r.extent, o));
    }
  }
  function T(e, ...t) {
    if (this.__zooming) {
      var n = S(this, t).event(e),
        r = e.changedTouches,
        i = r.length,
        a,
        o;
      for (
        o1(e),
          f && clearTimeout(f),
          f = setTimeout(function () {
            f = null;
          }, p),
          a = 0;
        a < i;
        ++a
      )
        ((o = r[a]),
          n.touch0 && n.touch0[2] === o.identifier
            ? delete n.touch0
            : n.touch1 && n.touch1[2] === o.identifier && delete n.touch1);
      if (
        (n.touch1 && !n.touch0 && ((n.touch0 = n.touch1), delete n.touch1),
        n.touch0)
      )
        n.touch0[1] = this.__zoom.invert(n.touch0[0]);
      else if (
        (n.end(),
        n.taps === 2 &&
          ((o = k(o, this)), Math.hypot(d[0] - o[0], d[1] - o[1]) < g))
      ) {
        var s = O(this).on(`dblclick.zoom`);
        s && s.apply(this, arguments);
      }
    }
  }
  return (
    (_.wheelDelta = function (e) {
      return arguments.length
        ? ((r = typeof e == `function` ? e : r1(+e)), _)
        : r;
    }),
    (_.filter = function (t) {
      return arguments.length
        ? ((e = typeof t == `function` ? t : r1(!!t)), _)
        : e;
    }),
    (_.touchable = function (e) {
      return arguments.length
        ? ((i = typeof e == `function` ? e : r1(!!e)), _)
        : i;
    }),
    (_.extent = function (e) {
      return arguments.length
        ? ((t =
            typeof e == `function`
              ? e
              : r1([
                  [+e[0][0], +e[0][1]],
                  [+e[1][0], +e[1][1]],
                ])),
          _)
        : t;
    }),
    (_.scaleExtent = function (e) {
      return arguments.length
        ? ((a[0] = +e[0]), (a[1] = +e[1]), _)
        : [a[0], a[1]];
    }),
    (_.translateExtent = function (e) {
      return arguments.length
        ? ((o[0][0] = +e[0][0]),
          (o[1][0] = +e[1][0]),
          (o[0][1] = +e[0][1]),
          (o[1][1] = +e[1][1]),
          _)
        : [
            [o[0][0], o[0][1]],
            [o[1][0], o[1][1]],
          ];
    }),
    (_.constrain = function (e) {
      return arguments.length ? ((n = e), _) : n;
    }),
    (_.duration = function (e) {
      return arguments.length ? ((s = +e), _) : s;
    }),
    (_.interpolate = function (e) {
      return arguments.length ? ((c = e), _) : c;
    }),
    (_.on = function () {
      var e = l.on.apply(l, arguments);
      return e === l ? _ : e;
    }),
    (_.clickDistance = function (e) {
      return arguments.length ? ((h = (e = +e) * e), _) : Math.sqrt(h);
    }),
    (_.tapDistance = function (e) {
      return arguments.length ? ((g = +e), _) : g;
    }),
    _
  );
}
var $ = t(),
  r0 = 1e3,
  i0 = 600;
function a0(e) {
  return [e[0] < 0 ? e[0] + 360 : e[0], e[1]];
}
function o0(e, t) {
  let n = e.type === `Polygon` ? [e.coordinates] : e.coordinates;
  for (let e of n) for (let n of e) for (let e of n) t(e);
}
function s0({
  regions: e,
  visibleIds: t,
  activeId: n,
  focusRequest: r,
  onSelect: i,
}) {
  let a = w.useRef(null),
    o = w.useRef(null),
    s = w.useRef(null),
    c = w.useRef(() => void 0),
    l = w.useRef(i),
    u = w.useRef(null),
    [d, f] = w.useState(null),
    [p, m] = w.useState(!1),
    [h, g] = w.useState(0),
    [_, v] = w.useState(null),
    [b, S] = w.useState(null);
  (w.useEffect(() => {
    l.current = i;
  }, [i]),
    w.useEffect(() => {
      let e = !0;
      return (
        (u.current ||= fetch(`./data/russia-regions.geojson`)
          .then((e) => {
            if (!e.ok) throw Error(`GeoJSON unavailable`);
            return e.json();
          })
          .then((e) => {
            let t = e;
            if (!t || !Array.isArray(t.features) || t.features.length === 0)
              throw Error(`Invalid GeoJSON`);
            return t;
          })),
        u.current
          .then((t) => {
            e && f(t);
          })
          .catch(() => {
            e && m(!0);
          }),
        () => {
          e = !1;
        }
      );
    }, [h]),
    w.useEffect(() => {
      if (!d || !o.current) return;
      let t = O(o.current);
      t.selectAll(`*`).remove();
      let n = { minX: 1 / 0, maxX: -1 / 0, minY: 1 / 0, maxY: -1 / 0 },
        r = new Map(e.map((e) => [e.id, e]));
      for (let e of d.features)
        e.geometry &&
          o0(e.geometry, (e) => {
            let [t, r] = a0(e),
              i = t * Math.cos(Math.PI / 3),
              a = -r;
            ((n.minX = Math.min(n.minX, i)),
              (n.maxX = Math.max(n.maxX, i)),
              (n.minY = Math.min(n.minY, a)),
              (n.maxY = Math.max(n.maxY, a)));
          });
      let i = Math.min(932 / (n.maxX - n.minX), 532 / (n.maxY - n.minY)),
        u = (r0 - (n.maxX - n.minX) * i) / 2 - n.minX * i,
        f = (i0 - (n.maxY - n.minY) * i) / 2 - n.minY * i,
        p = (e) => {
          let [t, n] = a0(e);
          return [t * Math.cos(Math.PI / 3) * i + u, -n * i + f];
        },
        m = d.features.flatMap((e) => {
          let t = r.get(e.properties.id);
          return !t || !e.geometry
            ? []
            : [
                {
                  feature: e,
                  region: t,
                  path: (function (e, t) {
                    return (
                      e.type === `Polygon` ? [e.coordinates] : e.coordinates
                    )
                      .map((e) =>
                        e
                          .map(
                            (e) =>
                              `${e
                                .map((e, n) => {
                                  let [r, i] = t(e);
                                  return `${n === 0 ? `M` : `L`}${r.toFixed(2)},${i.toFixed(2)}`;
                                })
                                .join(``)}Z`,
                          )
                          .join(``),
                      )
                      .join(``);
                  })(e.geometry, p),
                },
              ];
        }).sort((e, t) => {
          const area = (item) => {
            const values = item.path.match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
            let minX = Infinity,
              maxX = -Infinity,
              minY = Infinity,
              maxY = -Infinity;
            for (let index = 0; index < values.length; index += 2) {
              minX = Math.min(minX, values[index]);
              maxX = Math.max(maxX, values[index]);
              minY = Math.min(minY, values[index + 1]);
              maxY = Math.max(maxY, values[index + 1]);
            }
            return (maxX - minX) * (maxY - minY);
          };
          return area(t) - area(e);
        }),
        h = t.append(`g`).attr(`class`, `russia-map-viewport`),
        g = h
          .append(`g`)
          .attr(`class`, `russia-map-regions`)
          .selectAll(`path`)
          .data(m)
          .join(`path`)
          .attr(`class`, `region-shape`)
          .attr(`d`, (e) => e.path)
          .attr(`fill`, (e) => T[e.region.group])
          .attr(`fill-opacity`, 0.28)
          .attr(`fill-rule`, `evenodd`)
          .attr(`stroke`, `#4b83b4`)
          .attr(`stroke-width`, 0.75)
          .attr(`stroke-linejoin`, `round`)
          .attr(`vector-effect`, `non-scaling-stroke`)
          .attr(`data-region-id`, (e) => e.region.id)
          .attr(`data-disputed`, (e) => String(!!e.feature.properties.disputed))
          .attr(`tabindex`, 0)
          .attr(`role`, `button`)
          .attr(`aria-label`, (e) => e.region.name)
          .attr(`aria-pressed`, `false`),
        _ = (e, t) => {
          let n = a.current?.getBoundingClientRect();
          n &&
            (v(t.region.id),
            S({
              name: t.region.name,
              x: e.clientX - n.left,
              y: e.clientY - n.top,
            }));
        };
      g.on(`mouseenter`, _)
        .on(`mousemove`, _)
        .on(`mouseleave`, () => {
          (v(null), S(null));
        })
        .on(`focus`, (e, t) => {
          v(t.region.id);
          let n = a.current?.getBoundingClientRect();
          (n && S({ name: t.region.name, x: n.width / 2, y: 24 }),
            e.stopPropagation());
        })
        .on(`blur`, () => {
          (v(null), S(null));
        })
        .on(`click`, (e, t) => {
          (e.stopPropagation(), l.current(t.region.id));
        })
        .on(`keydown`, (e, t) => {
          (e.key === `Enter` || e.key === ` `) &&
            (e.preventDefault(), l.current(t.region.id));
        });
      let y = n0()
        .scaleExtent([1, 8])
        .on(`zoom`, (e) => h.attr(`transform`, e.transform));
      return (
        (s.current = y),
        t.call(y).on(`dblclick.zoom`, null),
        (c.current = (e) => {
          let n = g.filter((t) => t.region.id === e).node(),
            r = s.current;
          if (!n || !r) return;
          let i = n.getBBox(),
            a = Math.max(i.width, 1),
            o = Math.max(i.height, 1),
            c = Math.min(5, Math.max(1.2, Math.min(r0 / a, i0 / o) * 0.35)),
            l = a1
              .translate(r0 / 2, i0 / 2)
              .scale(c)
              .translate(-(i.x + i.width / 2), -(i.y + i.height / 2));
          t.transition().duration(450).call(r.transform, l);
        }),
        () => {
          (t.on(`.zoom`, null), (s.current = null), (c.current = () => void 0));
        }
      );
    }, [d, e]),
    w.useEffect(() => {
      if (!d || !o.current) return;
      let e = new Set(t);
      O(o.current)
        .selectAll(`path.region-shape`)
        .attr(`fill`, (e) => T[e.region.group])
        .attr(`fill-opacity`, (t) =>
          e.has(t.region.id)
            ? t.region.id === n
              ? 0.92
              : t.region.id === _
                ? 0.72
                : 0.28
            : 0.025,
        )
        .attr(`stroke`, (e) =>
          e.region.id === n || e.region.id === _ ? `#a5e8ff` : `#4b83b4`,
        )
        .attr(`stroke-width`, (e) =>
          e.region.id === n || e.region.id === _ ? 2.1 : 0.75,
        )
        .attr(`stroke-dasharray`, (e) =>
          e.feature.properties.disputed ? `4 3` : null,
        )
        .attr(`opacity`, (t) => (e.has(t.region.id) ? 1 : 0.2))
        .attr(`aria-pressed`, (e) => String(e.region.id === n));
    }, [n, d, _, t]),
    w.useEffect(() => {
      r && c.current(r.id);
    }, [r, d]));
  let ee = (e) => {
    o.current &&
      s.current &&
      s.current.scaleBy(O(o.current).transition().duration(220), e);
  };
  return $.jsxs(`div`, {
    ref: a,
    className: `relative h-[340px] overflow-hidden rounded-[2rem] border border-sky-300/20 bg-[#071b3a] shadow-pop sm:h-[540px]`,
    children: [
      $.jsx(`div`, {
        className: `pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(18,97,160,0.28),transparent_62%)]`,
      }),
      $.jsx(`svg`, {
        ref: o,
        viewBox: `0 0 ${r0} ${i0}`,
        className: `relative h-full w-full touch-none`,
        role: `group`,
        "aria-label": `Интерактивная карта 89 субъектов Российской Федерации`,
      }),
      $.jsxs(`div`, {
        className: `absolute right-3 top-3 flex flex-col gap-1 rounded-2xl border border-white/10 bg-ink/80 p-1 backdrop-blur-md`,
        children: [
          $.jsx(`button`, {
            type: `button`,
            onClick: () => ee(1.45),
            className: `grid size-9 place-items-center rounded-xl text-sky-100 transition-colors hover:bg-royal hover:text-white`,
            "aria-label": `Приблизить карту`,
            children: $.jsx(te, { size: 18 }),
          }),
          $.jsx(`button`, {
            type: `button`,
            onClick: () => ee(1 / 1.45),
            className: `grid size-9 place-items-center rounded-xl text-sky-100 transition-colors hover:bg-royal hover:text-white`,
            "aria-label": `Отдалить карту`,
            children: $.jsx(x, { size: 18 }),
          }),
          $.jsx(`button`, {
            type: `button`,
            onClick: () => {
              o.current &&
                s.current &&
                s.current.transform(
                  O(o.current).transition().duration(350),
                  a1,
                );
            },
            className: `grid size-9 place-items-center rounded-xl text-sky-100 transition-colors hover:bg-royal hover:text-white`,
            "aria-label": `Сбросить масштаб карты`,
            children: $.jsx(y, { size: 17 }),
          }),
        ],
      }),
      $.jsx(`div`, {
        className: `pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/10 bg-ink/75 px-3 py-1.5 text-[11px] font-semibold text-sky-100/80 backdrop-blur-md`,
        children: `89 субъектов РФ · административные границы`,
      }),
      b &&
        $.jsx(`div`, {
          className: `pointer-events-none absolute z-20 max-w-56 -translate-x-1/2 -translate-y-full rounded-xl border border-sky-300/30 bg-ink/95 px-3 py-2 text-xs font-semibold text-white shadow-pop backdrop-blur-md`,
          style: { left: b.x, top: b.y - 10 },
          role: `status`,
          children: b.name,
        }),
      !d &&
        !p &&
        $.jsx(`div`, {
          className: `absolute inset-0 grid place-items-center bg-ink/70 text-sm text-sky-100/80`,
          role: `status`,
          children: `Загружаем границы регионов…`,
        }),
      p &&
        $.jsx(`div`, {
          className: `absolute inset-0 grid place-items-center bg-ink/85 p-6 text-center`,
          role: `alert`,
          children: $.jsxs(`div`, {
            children: [
              $.jsx(`p`, {
                className: `text-sm text-white`,
                children: `Не удалось загрузить локальные границы.`,
              }),
              $.jsx(`button`, {
                type: `button`,
                onClick: () => {
                  ((u.current = null), m(!1), g((e) => e + 1));
                },
                className: `mt-3 rounded-xl bg-royal px-4 py-2 text-sm font-semibold text-white hover:bg-royal-dark`,
                children: `Повторить`,
              }),
            ],
          }),
        }),
    ],
  });
}
function c0() {
  let [e, t] = w.useState(null),
    [a, s] = w.useState(`all`),
    [m, g] = w.useState(``),
    [v, y] = w.useState(null),
    b = w.useRef(0),
    x = w.useMemo(() => {
      let e = m.trim().toLocaleLowerCase(`ru`);
      return ne.filter((t) => {
        let n = a === `all` || t.group === a,
          r =
            !e || `${t.name} ${t.capital}`.toLocaleLowerCase(`ru`).includes(e);
        return n && r;
      });
    }, [a, m]),
    S = w.useMemo(() => x.map((e) => e.id), [x]),
    C = (() => {
      const base = ne.find((t) => t.id === e);
      return base ? { ...base, ...(regionDetails[base.id] || {}) } : null;
    })(),
    te = (e, n = !1) => {
      (t(e),
        n && ((b.current += 1), y({ id: e, nonce: b.current })),
        window.innerWidth < 1280 &&
          window.setTimeout(() => {
            let e = window.matchMedia(`(prefers-reduced-motion: reduce)`)
              .matches
              ? `auto`
              : `smooth`;
            document
              .getElementById(`region-info`)
              ?.scrollIntoView({ behavior: e, block: `start` });
          }, 50));
    };
  return $.jsxs(`section`, {
    className: `relative overflow-hidden bg-ink py-20 sm:py-28`,
    children: [
      $.jsx(`div`, {
        className: `pointer-events-none absolute inset-0 bg-ornament-dark opacity-60`,
      }),
      $.jsx(`div`, {
        className: `pointer-events-none absolute -right-40 top-20 size-[500px] rounded-full bg-royal/20 blur-3xl`,
      }),
      $.jsxs(`div`, {
        className: `relative mx-auto max-w-7xl px-4 sm:px-6`,
        children: [
          $.jsx(u, {
            dark: !0,
            kicker: `География России`,
            title: `89 субъектов. Единая Россия.`,
            text: `Исследуйте административное деление Российской Федерации на интерактивной карте. Выберите субъект РФ или найдите его по официальному названию — откроются центр, география, история и культурные традиции.`,
          }),
          $.jsxs(`div`, {
            className: `mb-5 flex flex-col gap-3 sm:flex-row sm:items-center`,
            children: [
              $.jsxs(`div`, {
                className: `relative w-full sm:max-w-md`,
                children: [
                  $.jsx(`label`, {
                    htmlFor: `region-search`,
                    className: `sr-only`,
                    children: `Поиск региона`,
                  }),
                  $.jsx(p, {
                    size: 18,
                    className: `pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sky-200/60`,
                  }),
                  $.jsx(`input`, {
                    id: `region-search`,
                    type: `search`,
                    value: m,
                    onChange: (e) => g(e.target.value),
                    placeholder: `Найти регион или центр…`,
                    className: `w-full rounded-2xl border border-white/15 bg-white/[0.07] py-3 pl-11 pr-11 text-sm text-white outline-none transition-colors placeholder:text-sky-100/45 focus:border-sky-300/60 focus:bg-white/[0.11]`,
                  }),
                  m &&
                    $.jsx(`button`, {
                      type: `button`,
                      onClick: () => g(``),
                      className: `absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-lg text-sky-100/70 hover:bg-white/10 hover:text-white`,
                      "aria-label": `Очистить поиск`,
                      children: $.jsx(i, { size: 16 }),
                    }),
                ],
              }),
              $.jsxs(`p`, {
                className: `text-sm text-sky-100/60`,
                role: `status`,
                children: [
                  `Найдено: `,
                  $.jsx(`span`, {
                    className: `font-bold text-white`,
                    children: x.length,
                  }),
                  ` из 89`,
                ],
              }),
            ],
          }),
          $.jsxs(`div`, {
            className: `no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1`,
            "aria-label": `Фильтр по географическим зонам`,
            children: [
              $.jsx(`button`, {
                type: `button`,
                "aria-pressed": a === `all`,
                onClick: () => s(`all`),
                className: `shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${a === `all` ? `bg-royal text-white shadow-card` : `border border-white/10 bg-white/[0.04] text-sky-100/70 hover:border-sky-300/40 hover:text-white`}`,
                children: `Вся Россия`,
              }),
              Object.keys(re).map((e) =>
                $.jsx(
                  `button`,
                  {
                    type: `button`,
                    "aria-pressed": a === e,
                    onClick: () => s(e),
                    className: `shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${a === e ? `text-ink shadow-card` : `border border-white/10 bg-white/[0.04] text-sky-100/70 hover:border-sky-300/40 hover:text-white`}`,
                    style: a === e ? { backgroundColor: T[e] } : void 0,
                    children: re[e],
                  },
                  e,
                ),
              ),
            ],
          }),
          $.jsxs(`div`, {
            className: `grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]`,
            children: [
              $.jsxs(`div`, {
                className: `flex min-h-0 min-w-0 flex-col gap-4`,
                children: [
                  $.jsx(s0, {
                    regions: ne,
                    visibleIds: S,
                    activeId: e,
                    focusRequest: v,
                    onSelect: (e) => te(e),
                  }),
                  $.jsx(`div`, {
                    id: `region-info`,
                    className: `scroll-mt-20 rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-5 shadow-card backdrop-blur-sm sm:p-6`,
                    children: $.jsx(d, {
                      mode: `wait`,
                      children: C
                        ? $.jsxs(
                            n.div,
                            {
                              initial: { opacity: 0, y: 12 },
                              animate: { opacity: 1, y: 0 },
                              exit: { opacity: 0, y: -8 },
                              transition: { duration: 0.25 },
                              children: [
                                $.jsxs(`div`, {
                                  className: `mb-4 flex items-start justify-between gap-3`,
                                  children: [
                                    $.jsxs(`div`, {
                                      className: `flex flex-wrap items-center gap-2`,
                                      children: [
                                        $.jsx(`span`, {
                                          className: `rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider`,
                                          style: {
                                            color: T[C.group],
                                            backgroundColor: `${T[C.group]}18`,
                                          },
                                          children: re[C.group],
                                        }),
                                      ],
                                    }),
                                    $.jsx(`button`, {
                                      type: `button`,
                                      onClick: () => t(null),
                                      className: `grid size-8 shrink-0 place-items-center rounded-lg text-sky-100/50 hover:bg-white/10 hover:text-white`,
                                      "aria-label": `Закрыть карточку региона`,
                                      children: $.jsx(i, { size: 16 }),
                                    }),
                                  ],
                                }),
                                $.jsx(RegionCard, { region: C }),
                              ],
                            },
                            C.id,
                          )
                        : $.jsxs(
                            n.div,
                            {
                              initial: { opacity: 0 },
                              animate: { opacity: 1 },
                              exit: { opacity: 0 },
                              children: [
                                $.jsx(`div`, {
                                  className: `grid size-11 place-items-center rounded-2xl bg-royal/25 text-sky-300`,
                                  children: $.jsx(ee, { size: 22 }),
                                }),
                                $.jsx(`h3`, {
                                  className: `mt-4 font-display text-lg font-bold text-white`,
                                  children: `Выберите регион`,
                                }),
                                $.jsx(`p`, {
                                  className: `mt-2 text-sm leading-relaxed text-sky-100/65`,
                                  children: `Нажмите на любую область карты или выберите регион из списка. Карта масштабируется колесом, кнопками и жестами.`,
                                }),
                                $.jsxs(`div`, {
                                  className: `mt-5 flex items-center gap-2 text-xs text-sky-200/60`,
                                  children: [
                                    $.jsx(f, { size: 14 }),
                                    `89 субъектов · отдельные интерактивные объекты`,
                                  ],
                                }),
                              ],
                            },
                            `empty`,
                          ),
                    }),
                  }),
                ],
              }),
              $.jsx(`aside`, {
                className: `relative flex min-h-0 min-w-0 flex-col`,
                children: $.jsxs(`div`, {
                  className: `flex min-h-0 flex-col rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-4 shadow-card backdrop-blur-sm xl:absolute xl:inset-0 xl:overflow-hidden`,
                  children: [
                    $.jsxs(`div`, {
                      className: `mb-3 flex items-center justify-between px-1`,
                      children: [
                        $.jsx(`h3`, {
                          className: `font-display text-sm font-bold text-white`,
                          children: `Субъекты РФ`,
                        }),
                        $.jsxs(`span`, {
                          className: `text-xs text-sky-100/50`,
                          children: [x.length, ` / 89`],
                        }),
                      ],
                    }),
                    $.jsxs(`div`, {
                      className: `max-h-72 min-h-0 space-y-1.5 overflow-y-auto pr-1 xl:max-h-none xl:flex-1`,
                      children: [
                        x.map((t) =>
                          $.jsxs(
                            `button`,
                            {
                              type: `button`,
                              onClick: () => te(t.id, !0),
                              "aria-pressed": t.id === e,
                              className: `flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${t.id === e ? `bg-royal text-white` : `text-sky-100/75 hover:bg-white/10 hover:text-white`}`,
                              children: [
                                $.jsxs(`span`, {
                                  className: `min-w-0`,
                                  children: [
                                    $.jsx(`span`, {
                                      className: `block truncate text-sm font-semibold`,
                                      children: t.name,
                                    }),
                                    $.jsx(`span`, {
                                      className: `mt-0.5 block truncate text-[11px] ${t.id === e ? `text-white/65` : `text-sky-100/45`}`,
                                      children: t.capital,
                                    }),
                                  ],
                                }),
                                $.jsx(`span`, {
                                  className: `size-2.5 shrink-0 rounded-full ring-2 ring-white/10`,
                                  style: { backgroundColor: T[t.group] },
                                }),
                              ],
                            },
                            t.id,
                          ),
                        ),
                        x.length === 0 &&
                          $.jsx(`p`, {
                            className: `px-3 py-8 text-center text-sm text-sky-100/55`,
                            children: `Регионы не найдены`,
                          }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
          $.jsxs(`div`, {
            className: `mt-6 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs leading-relaxed text-sky-100/60 sm:grid-cols-[1fr_auto] sm:items-center`,
            children: [
              $.jsxs(`p`, {
                className: `flex items-start gap-2`,
                children: [
                  $.jsx(_, {
                    size: 15,
                    className: `mt-0.5 shrink-0 text-sky-300`,
                  }),
                  $.jsx(`span`, {
                    children: `Карта показывает 89 субъектов РФ по административному делению, применяемому в РФ. Границы упрощены. Цветовые фильтры — географические зоны, а не федеральные округа.`,
                  }),
                ],
              }),
              $.jsxs(`p`, {
                className: `flex flex-wrap items-center gap-2 sm:justify-end`,
                children: [
                  $.jsx(`span`, { children: `Данные:` }),
                  $.jsxs(`a`, {
                    href: `https://www.openstreetmap.org/copyright`,
                    target: `_blank`,
                    rel: `noreferrer`,
                    className: `inline-flex items-center gap-1 font-semibold text-sky-300 hover:text-white`,
                    children: [
                      `OpenStreetMap / Nominatim `,
                      $.jsx(c, { size: 11 }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { c0 as MapSection };
