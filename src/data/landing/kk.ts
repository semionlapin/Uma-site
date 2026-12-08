import type { LandingContent } from './types';

export const kkContent: LandingContent = {
  header: {
    navItems: [
      { label: 'Ойындар', href: '#games' },
      { label: 'Үлгілер', href: '#templates' },
      { label: 'Тарифтер', href: '#pricing' },
      { label: 'Көмек', href: '#help' },
    ],
    ctaLabel: 'Кіру',
    currentLang: 'KK',
  },
  hero: {
    badge: 'ЖИ квест генерациясы — Қазір қолжетімді',
    title: 'Әр сабақты ойынға ',
    titleHighlight: 'айналдырыңыз!',
    description:
      'Сыныпқа арналған интерактивті ойындар. Планшеттерге, интерактивті тақталарға және инклюзивті оқытуға өте қолайлы.',
    primaryCta: 'Ойын жасау',
    secondaryCta: 'Дайын ойын табу',
    secondaryCtaCaption: 'Барлық пәндер бойынша 12 000-нан астам ойын',
  },
  keyFeatures: {
    title: 'Негізгі мүмкіндіктер',
    tabs: [
      {
        id: 0,
        label: 'Ойындар каталогы',
        iconKey: 'gamepad',
        steps: [
          {
            step: '01',
            title: 'Пән бойынша іздеу',
            description:
              'Мектеп пәндері, сынып деңгейлері және тақырыптар бойынша ойындарды таңдаңыз.',
            url: 'www.umaigra.com/catalog',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Ойынды алдын ала көру',
            description:
              'Сабақ алдында механикасы мен мазмұнын тексеру үшін лезде алдын ала қарауды іске қосыңыз.',
            url: 'www.umaigra.com/preview',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Сыныпта ойнау',
            description:
              'Оқушылар бірден қосылуы үшін тікелей сілтеме немесе PIN-кодпен бөлісіңіз.',
            url: 'www.umaigra.com/play',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 1,
        label: 'Ойын редакторы',
        iconKey: 'pencil',
        steps: [
          {
            step: '01',
            title: 'Үлгі таңдау',
            description:
              'Оқу мақсаттарыңызға сай ойын механикасын кітапханадан табыңыз: викториналар, флешкарталар, жұп табу немесе турнирлер.',
            url: 'www.umaigra.com/templates',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Мазмұн қосу',
            description:
              'Бірнеше рет басу арқылы сұрақтар, жауап нұсқалары, суреттер мен кеңестер қосыңыз немесе дайын жинақтардан таңдаңыз.',
            url: 'www.umaigra.com/editor',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Тікелей ойынды бастау',
            description:
              'Оқушылар күрделі тіркелусіз-ақ телефон немесе ноутбук арқылы қарапайым PIN-кодпен лезде қосылады.',
            url: 'www.umaigra.com/play/live',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 2,
        label: 'ЖИ мазмұн',
        iconKey: 'sparkles',
        steps: [
          {
            step: '01',
            title: 'Сабақ тақырыбын енгізу',
            description:
              'Лезде генерациялау үшін тақырыпты, оқу бағдарламасы стандартын енгізіңіз немесе оқулық мәтінін қойыңыз.',
            url: 'www.umaigra.com/ai/prompt',
            graphicKey: 'GenerateGame01',
          },
          {
            step: '02',
            title: 'ЖИ квест пен викторина құрастырады',
            description:
              'ЖИ санаулы секундта теңгерімді сұрақтарды, жауаптарды және бейімделмелі кеңестерді жасайды.',
            url: 'www.umaigra.com/ai/generate',
            graphicKey: 'GenerateGame02',
          },
          {
            step: '03',
            title: 'Өңдеу және жариялау',
            description:
              'Сұрақтарды тексеріп, баптауларды реттеңіз де, дайын ойынды оқушылармен бірге іске қосыңыз.',
            url: 'www.umaigra.com/ai/publish',
            graphicKey: 'GenerateGame03',
          },
        ],
      },
      {
        id: 3,
        label: 'Монетизация',
        iconKey: 'sprout',
        steps: [
          {
            step: '01',
            title: 'Авторлық жинақ жасау',
            description:
              'Үздік сабақтарыңыз бен интерактивті ойындарыңызды премиум дидактикалық жинақтарға біріктіріңіз.',
            url: 'www.umaigra.com/creator/new',
            graphicKey: 'SellGame01',
          },
          {
            step: '02',
            title: 'Баға мен қолжетімділікті орнату',
            description:
              'Әріптестер мен ата-аналар үшін жазылым немесе бір реттік сатып алу бағасын таңдаңыз.',
            url: 'www.umaigra.com/creator/pricing',
            graphicKey: 'SellGame02',
          },
          {
            step: '03',
            title: 'Табыс табу және шығару',
            description:
              'Табысты өзіңізге ыңғайлы төлем тәсіліне тікелей алып, мұғалімдік брендіңізді дамытыңыз.',
            url: 'www.umaigra.com/creator/payout',
            graphicKey: 'SellGame03',
          },
        ],
      },
    ],
    moreTitle: 'Және тағы басқалар...',
    uspCards: [
      {
        title: 'Тікелей турнирлер мен аналитика',
        description: 'Сыныпта немесе онлайн форматта қызықты жарыстар өткізіңіз!',
        iconKey: 'activity',
      },
      {
        title: 'Интерактивті тақта құралдары',
        description: 'Интерактивті тақтаны сабақтың басты орталығына айналдырыңыз.',
        iconKey: 'presentation',
      },
      {
        title: 'Инклюзивтілік және қолжетімділік',
        description: 'Umaigra әр бала өзін қабілетті әрі табысты сезінуі үшін жасалған.',
        iconKey: 'smile',
      },
    ],
  },
  audience: {
    titlePrefix: 'Umaigra',
    titleSuffix: 'барлығына арналған',
    teachers: {
      title: 'Мұғалімдерге',
      description:
        'Сабаққа дайындалу уақытын аптасына 5 сағатқа дейін үнемдеңіз. Материалдарды әріптестермен бөлісіңіз немесе авторлық сабақ жинақтары мен әдістемелеріңізді монетизациялаңыз.',
      imageSrc: '/images/sections/ForTeachers.webp',
      imageAlt: 'Сабақ өткізіп жатқан мұғалім',
      pills: [
        {
          title: 'Уақытты үнемдеу',
          description: 'Сабаққа дайындыққа аптасына 5 сағатқа дейін үнемдеңіз',
          iconKey: 'hourglass',
        },
        {
          title: 'Әріптестермен бөлісу',
          description: 'Дайын оқу жинақтарымен басқа мұғалімдермен алмасыңыз',
          iconKey: 'book',
        },
        {
          title: 'Білімді монетизациялау',
          description: 'Авторлық сабақтар мен оқу жинақтарынан табыс табыңыз',
          iconKey: 'sprout',
        },
      ],
    },
    students: {
      title: 'Оқушыларға',
      description:
        'Күйзеліссіз және жалықтырмай оқу. Нәтижелері көрінетін жеке кабинет, сынып турнирлеріне қатысу және жайлы оқуға арналған бейімделмелі режимдер.',
      imageSrc: '/images/sections/ForStudents.webp',
      imageAlt: 'Интерактивті панельде оқып жатқан балалар',
      pills: [
        {
          title: 'Тікелей турнирлер',
          description: 'Тікелей турнирлер мен интерактивті тақта ойындарына қатысыңыз',
          iconKey: 'gamepad',
        },
        {
          title: 'Прогресті бақылау',
          description: 'Жеке жетістіктер мен прогресті көрнекі түрде қадағалау',
          iconKey: 'star',
        },
        {
          title: 'Қысымсыз оқу',
          description: 'Қателесуден қорықпай, күйзеліссіз білім алу',
          iconKey: 'wand',
        },
      ],
    },
    families: {
      title: 'Отбасыларға',
      description:
        'Жалығу мен күрделі ережелер жоқ. Баланың жасына сай ойындарды таңдап, деңгейлерді бірге өтіңіз де, бірге уақыт өткізуден ләззат алыңыз.',
      imageSrc: '/images/sections/ForFamilies.webp',
      imageAlt: 'Әкесі мен қызы смартфонда бірге оқу ойынын ойнап отыр',
      pills: [
        {
          title: 'Серпінді квиздер',
          description: 'Жасына және қызығушылығына сай іріктеу',
          iconKey: 'rollerCoaster',
        },
        {
          title: 'Оңай бастау',
          description: 'Ойындар жаңа тақырыпқа бірден қызықтырады',
          iconKey: 'laugh',
        },
        {
          title: 'Өз қарқыныңызда',
          description: 'Кез келген уақытта қысқа сессиялар',
          iconKey: 'timer',
        },
      ],
    },
  },
  faq: {
    title: 'Жиі қойылатын сұрақтар',
    items: [
      {
        question: 'Ойын сілтемесімен қалай бөлісуге болады?',
        answer:
          'Редакторда ойын жасағаннан кейін «Бөлісу» батырмасын басыңыз. Оқушылар кез келген құрылғыдан тіркелмей-ақ бірден қосыла алатын бірегей PIN-код, тікелей сілтеме немесе QR-код аласыз.',
      },
      {
        question: 'Басқа авторлардың ойындарын қалай бағалауға болады?',
        answer:
          'Ойындар каталогында кез келген ойынды алдын ала көріп, сұрақтары мен механикасын тексеріп, авторға баға мен пікір қалдыра аласыз.',
      },
      {
        question: 'Тіркелгеннен кейін қандай мүмкіндіктер ашылады?',
        answer:
          'Тегін тіркелу ойындарды жеке кабинетке сақтауға, оқушылардың нәтижелерін бақылауға, жеке квесттер жасауға және авторлар рейтингіне қатысуға мүмкіндік береді.',
      },
    ],
    cta: {
      primaryCta: 'Тіркелгі жасау',
      primaryCtaCaption: 'Бір минуттан аз уақыт алады.',
      secondaryCta: 'Тіркелусіз байқап көру',
    },
  },
  footer: {
    links: [
      { label: 'Құпиялылық саясаты', href: '#privacy' },
      { label: 'Пайдалану шарттары', href: '#terms' },
      { label: 'Тарифтік жоспарлар', href: '#pricing' },
      { label: 'Көмек және қолдау', href: '#help' },
    ],
  },
};
