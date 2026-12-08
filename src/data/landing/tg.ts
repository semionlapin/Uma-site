import type { LandingContent } from './types';

export const tgContent: LandingContent = {
  header: {
    navItems: [
      { label: 'Бозиҳо', href: '#games' },
      { label: 'Қолабҳо', href: '#templates' },
      { label: 'Тарофаҳо', href: '#pricing' },
      { label: 'Кӯмак', href: '#help' },
    ],
    ctaLabel: 'Ворид шудан',
    currentLang: 'TG',
  },
  hero: {
    badge: 'Эҷоди квест бо ЗИ — Акнун дастрас аст',
    title: 'Ҳар дарсро ба бозӣ ',
    titleHighlight: 'табдил диҳед!',
    description:
      'Бозиҳои интерактивӣ барои синфи шумо. Барои планшетҳо, тахтаҳои интерактивӣ ва таълими инклюзивӣ беҳтарин аст.',
    primaryCta: 'Сохтани бозӣ',
    secondaryCta: 'Ёфтани бозии тайёр',
    secondaryCtaCaption: 'Зиёда аз 12 000 бозӣ аз рӯи ҳамаи фанҳо',
  },
  keyFeatures: {
    title: 'Имкониятҳои асосӣ',
    tabs: [
      {
        id: 0,
        label: 'Феҳристи бозиҳо',
        iconKey: 'gamepad',
        steps: [
          {
            step: '01',
            title: 'Ҷустуҷӯ аз рӯи фан',
            description:
              'Бозиҳоро аз рӯи фанҳои мактабӣ, синфҳо ва мавзӯъҳо пайдо кунед.',
            url: 'www.umaigra.com/catalog',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Пешнамоиши бозӣ',
            description:
              'Пеш аз дарс барои санҷидани механика ва мазмун пешнамоиши фавриро оғоз кунед.',
            url: 'www.umaigra.com/preview',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Бозӣ дар синф',
            description:
              'Барои фавран пайваст шудани хонандагон пайванди мустақим ё рамзи PIN-ро мубодила кунед.',
            url: 'www.umaigra.com/play',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 1,
        label: 'Вироишгари бозӣ',
        iconKey: 'pencil',
        steps: [
          {
            step: '01',
            title: 'Қолабро интихоб кунед',
            description:
              'Барои ҳадафҳои таълимии худ механикаи мувофиқро аз китобхона ёбед: викторинаҳо, кортҳои таълимӣ, ҷуфткунӣ ё мусобиқаҳо.',
            url: 'www.umaigra.com/templates',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Мазмуни худро илова кунед',
            description:
              'Бо чанд клик саволҳо, интихобҳои ҷавоб, расмҳо ва ишораҳоро илова кунед ё аз маҷмӯаҳои тайёр интихоб намоед.',
            url: 'www.umaigra.com/editor',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Бозии зиндаро оғоз кунед',
            description:
              'Хонандагон бидуни бақайдгирии мураккаб тавассути телефон ё ноутбук бо рамзи оддии PIN фавран ҳамроҳ мешаванд.',
            url: 'www.umaigra.com/play/live',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 2,
        label: 'Мазмуни ЗИ',
        iconKey: 'sparkles',
        steps: [
          {
            step: '01',
            title: 'Мавзӯи дарсро ворид кунед',
            description:
              'Барои тавлиди фаврӣ мавзӯъ, стандарти барномаи таълимиро нависед ё матни китоби дарсиро гузоред.',
            url: 'www.umaigra.com/ai/prompt',
            graphicKey: 'GenerateGame01',
          },
          {
            step: '02',
            title: 'ЗИ квест ва викторина месозад',
            description:
              'ЗИ дар чанд сония саволҳои мутавозин, ҷавобҳо ва ишораҳои мутобиқшавандаро эҷод мекунад.',
            url: 'www.umaigra.com/ai/generate',
            graphicKey: 'GenerateGame02',
          },
          {
            step: '03',
            title: 'Таҳрир ва интишор кунед',
            description:
              'Саволҳоро санҷед, танзимотро мувофиқ кунед ва бозии тайёрро бо хонандагонатон оғоз намоед.',
            url: 'www.umaigra.com/ai/publish',
            graphicKey: 'GenerateGame03',
          },
        ],
      },
      {
        id: 3,
        label: 'Монетизатсия',
        iconKey: 'sprout',
        steps: [
          {
            step: '01',
            title: 'Маҷмӯаи муаллифӣ созед',
            description:
              'Беҳтарин дарсҳо ва бозиҳои интерактивии худро дар маҷмӯаҳои дидактикии премиум ҷамъ оваред.',
            url: 'www.umaigra.com/creator/new',
            graphicKey: 'SellGame01',
          },
          {
            step: '02',
            title: 'Нарх ва дастрасиро таъин кунед',
            description:
              'Барои ҳамкорон ва волидон нархи обуна ё хариди якдафъаинаро интихоб кунед.',
            url: 'www.umaigra.com/creator/pricing',
            graphicKey: 'SellGame02',
          },
          {
            step: '03',
            title: 'Даромад гиред ва бароред',
            description:
              'Даромадро мустақиман ба усули пардохти дилхоҳатон гиред ва бренди омӯзгории худро рушд диҳед.',
            url: 'www.umaigra.com/creator/payout',
            graphicKey: 'SellGame03',
          },
        ],
      },
    ],
    moreTitle: 'Ва боз бисёр чизҳои дигар...',
    uspCards: [
      {
        title: 'Мусобиқаҳои зинда ва таҳлил',
        description: 'Мусобиқаҳои ҷолибро мустақиман дар синф ё онлайн баргузор кунед!',
        iconKey: 'activity',
      },
      {
        title: 'Абзорҳои тахтаи интерактивӣ',
        description: 'Тахтаи интерактивии худро ба маркази асосии дарс табдил диҳед.',
        iconKey: 'presentation',
      },
      {
        title: 'Инклюзивӣ ва дастрасӣ',
        description: 'Umaigra тавре сохта шудааст, ки ҳар як кӯдак худро қобилиятнок ва муваффақ эҳсос кунад.',
        iconKey: 'smile',
      },
    ],
  },
  audience: {
    titlePrefix: 'Umaigra',
    titleSuffix: 'барои ҳама аст',
    teachers: {
      title: 'Барои омӯзгорон',
      description:
        'Дар омодагӣ ба дарс то 5 соат дар як ҳафта сарфа кунед. Маводҳоро бо ҳамкорон мубодила кунед ё маҷмӯаҳо ва усулҳои муаллифии худро монетизатсия намоед.',
      imageSrc: '/images/sections/ForTeachers.webp',
      imageAlt: 'Омӯзгор ҳангоми дарс',
      pills: [
        {
          title: 'Вақтро сарфа кунед',
          description: 'Дар омодагии дарс то 5 соат дар як ҳафта сарфа намоед',
          iconKey: 'hourglass',
        },
        {
          title: 'Бо ҳамкорон мубодила кунед',
          description: 'Маҷмӯаҳои тайёри таълимиро бо омӯзгорони дигар иваз намоед',
          iconKey: 'book',
        },
        {
          title: 'Донишро монетизатсия кунед',
          description: 'Аз дарсҳои муаллифӣ ва маҷмӯаҳои таълимӣ даромад гиред',
          iconKey: 'sprout',
        },
      ],
    },
    students: {
      title: 'Барои хонандагон',
      description:
        'Омӯзиш бе стресс ва дилгирӣ. Утоқи шахсӣ бо пешрафти намоён, иштирок дар мусобиқаҳои синфӣ ва режимҳои мутобиқшаванда барои омӯзиши бароҳат.',
      imageSrc: '/images/sections/ForStudents.webp',
      imageAlt: 'Кӯдакон дар панели интерактивӣ меомӯзанд',
      pills: [
        {
          title: 'Мусобиқаҳои зинда',
          description: 'Дар мусобиқаҳои зинда ва бозиҳои тахтаи интерактивӣ иштирок кунед',
          iconKey: 'gamepad',
        },
        {
          title: 'Пайгирии пешрафт',
          description: 'Пешрафти шахсӣ ва дастовардҳои аёнӣ',
          iconKey: 'star',
        },
        {
          title: 'Омӯзиш бе фишор',
          description: 'Бидуни стресс ва тарс аз хато кардан омӯзед',
          iconKey: 'wand',
        },
      ],
    },
    families: {
      title: 'Барои оилаҳо',
      description:
        'Бе дилгирӣ ва қоидаҳои душвор. Бозиҳоро мувофиқи синну сол интихоб кунед, марҳилаҳоро якҷо бо кӯдак гузаред ва аз раванд лаззат баред.',
      imageSrc: '/images/sections/ForFamilies.webp',
      imageAlt: 'Падар ва духтар якҷо дар смартфон бозии омӯзишӣ бозӣ мекунанд',
      pills: [
        {
          title: 'Викторинаҳои шавқовар',
          description: 'Интихоб мувофиқи синну сол ва шавқу завқ',
          iconKey: 'rollerCoaster',
        },
        {
          title: 'Оғози осон',
          description: 'Бозиҳо фавран ба мавзӯи нав ҷалб мекунанд',
          iconKey: 'laugh',
        },
        {
          title: 'Бо суръати худ',
          description: 'Машғулиятҳои кӯтоҳ дар дилхоҳ вақт',
          iconKey: 'timer',
        },
      ],
    },
  },
  faq: {
    title: 'Саволҳои маъмул',
    items: [
      {
        question: 'Пайванди бозиро чӣ тавр мубодила кунам?',
        answer:
          'Пас аз сохтани бозӣ дар вироишгар тугмаи «Мубодила»-ро пахш кунед. Шумо рамзи беназири PIN, пайванди мустақим ё QR-рамз мегиред, ки хонандагон бе бақайдгирӣ аз дилхоҳ дастгоҳ фавран пайваст шуда метавонанд.',
      },
      {
        question: 'Бозиҳои муаллифони дигарро чӣ гуна баҳогузорӣ кунам?',
        answer:
          'Дар феҳристи бозиҳо шумо метавонед дилхоҳ бозиро пешнамоиш кунед, саволҳо ва механикаро санҷед ва барои муаллиф баҳо ва тақриз гузоред.',
      },
      {
        question: 'Пас аз бақайдгирӣ кадом имкониятҳо кушода мешаванд?',
        answer:
          'Бақайдгирии ройгон имкон медиҳад бозиҳоро дар утоқи шахсӣ захира кунед, натиҷаҳои хонандагонро пайгирӣ намоед, квестҳои инфиродӣ созед ва дар рейтинги муаллифон иштирок кунед.',
      },
    ],
    cta: {
      primaryCta: 'Сохтани ҳисоб',
      primaryCtaCaption: 'Камтар аз як дақиқа вақт мегирад.',
      secondaryCta: 'Бе бақайдгирӣ санҷед',
    },
  },
  footer: {
    links: [
      { label: 'Сиёсати махфият', href: '#privacy' },
      { label: 'Шартҳои истифода', href: '#terms' },
      { label: 'Нақшаҳои нархгузорӣ', href: '#pricing' },
      { label: 'Кӯмак ва дастгирӣ', href: '#help' },
    ],
  },
};
