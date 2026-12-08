import type { LandingContent } from './types';

export const uzContent: LandingContent = {
  header: {
    navItems: [
      { label: 'Oʻyinlar', href: '#games' },
      { label: 'Shablonlar', href: '#templates' },
      { label: 'Tariflar', href: '#pricing' },
      { label: 'Yordam', href: '#help' },
    ],
    ctaLabel: 'Kirish',
    currentLang: 'UZ',
  },
  hero: {
    badge: 'AI kvest yaratish — Endi mavjud',
    title: 'Har bir darsni oʻyinga ',
    titleHighlight: 'aylantiring!',
    description:
      'Sinfingiz uchun interaktiv oʻyinlar. Planshetlar, smart-doskalar va inklyuziv taʼlim uchun juda mos.',
    primaryCta: 'Oʻyin yaratish',
    secondaryCta: 'Tayyor oʻyin topish',
    secondaryCtaCaption: 'Barcha fanlar boʻyicha 12 000 dan ortiq oʻyin',
  },
  keyFeatures: {
    title: 'Asosiy imkoniyatlar',
    tabs: [
      {
        id: 0,
        label: 'Oʻyinlar katalogi',
        iconKey: 'gamepad',
        steps: [
          {
            step: '01',
            title: 'Fan boʻyicha qidirish',
            description:
              'Maktab fanlari, sinf darajalari va mavzular boʻyicha oʻyinlarni koʻrib chiqing.',
            url: 'www.umaigra.com/catalog',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Oʻyinni oldindan koʻrish',
            description:
              'Darsdan oldin mexanika va mazmunni tekshirish uchun tezkor koʻrishni ishga tushiring.',
            url: 'www.umaigra.com/preview',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Sinfda oʻynash',
            description:
              'Oʻquvchilar darhol qoʻshilishi uchun toʻgʻridan-toʻgʻri havola yoki PIN-kodni ulashing.',
            url: 'www.umaigra.com/play',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 1,
        label: 'Oʻyin muharriri',
        iconKey: 'pencil',
        steps: [
          {
            step: '01',
            title: 'Shablon tanlash',
            description:
              'Oʻquv maqsadlaringizga mos oʻyin mexanikasini kutubxonadan toping: viktorinalar, fleshlkartalar, juftlik topish yoki turnirlar.',
            url: 'www.umaigra.com/templates',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Kontent qoʻshish',
            description:
              'Bir necha marta bosish bilan savollar, javob variantlari, rasmlar va maslahatlar qoʻshing yoki tayyor toʻplamlardan tanlang.',
            url: 'www.umaigra.com/editor',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Jonli oʻyinni boshlash',
            description:
              'Oʻquvchilar murakkab roʻyxatdan oʻtishsiz telefon yoki noutbuk orqali oddiy PIN-kod bilan darhol qoʻshiladi.',
            url: 'www.umaigra.com/play/live',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 2,
        label: 'AI kontent',
        iconKey: 'sparkles',
        steps: [
          {
            step: '01',
            title: 'Dars mavzusini kiriting',
            description:
              'Tezkor yaratish uchun mavzu, oʻquv dasturi standartini yozing yoki darslik matnini joylashtiring.',
            url: 'www.umaigra.com/ai/prompt',
            graphicKey: 'GenerateGame01',
          },
          {
            step: '02',
            title: 'AI kvest va viktorinalar tuzadi',
            description:
              'AI soniyalar ichida muvozanatli savollar, javoblar va moslashuvchan maslahatlarni yaratadi.',
            url: 'www.umaigra.com/ai/generate',
            graphicKey: 'GenerateGame02',
          },
          {
            step: '03',
            title: 'Tahrirlash va nashr etish',
            description:
              'Savollarni koʻrib chiqing, sozlamalarni moslang va tayyor oʻyinni oʻquvchilaringiz bilan boshlang.',
            url: 'www.umaigra.com/ai/publish',
            graphicKey: 'GenerateGame03',
          },
        ],
      },
      {
        id: 3,
        label: 'Monetizatsiya',
        iconKey: 'sprout',
        steps: [
          {
            step: '01',
            title: 'Mualliflik toʻplamini yaratish',
            description:
              'Eng yaxshi darslaringiz va interaktiv oʻyinlaringizni premium didaktik toʻplamlarga jamlang.',
            url: 'www.umaigra.com/creator/new',
            graphicKey: 'SellGame01',
          },
          {
            step: '02',
            title: 'Narx va kirishni belgilash',
            description:
              'Hamkasblar va ota-onalar uchun obuna yoki bir martalik xarid narxini tanlang.',
            url: 'www.umaigra.com/creator/pricing',
            graphicKey: 'SellGame02',
          },
          {
            step: '03',
            title: 'Daromad olish va yechish',
            description:
              'Daromadni oʻzingizga qulay toʻlov usuliga toʻgʻridan-toʻgʻri oling va oʻqituvchi brendingizni rivojlantiring.',
            url: 'www.umaigra.com/creator/payout',
            graphicKey: 'SellGame03',
          },
        ],
      },
    ],
    moreTitle: 'Va yana koʻplab imkoniyatlar...',
    uspCards: [
      {
        title: 'Jonli turnirlar va tahlil',
        description: 'Sinfda yoki onlayn tarzda qiziqarli musobaqalar oʻtkazing!',
        iconKey: 'activity',
      },
      {
        title: 'Smart-doska vositalari',
        description: 'Interaktiv doskangizni darsning markaziy qismiga aylantiring.',
        iconKey: 'presentation',
      },
      {
        title: 'Inklyuzivlik va qulaylik',
        description: 'Umaigra har bir bola oʻzini qobiliyatli va muvaffaqiyatli his qilishi uchun yaratilgan.',
        iconKey: 'smile',
      },
    ],
  },
  audience: {
    titlePrefix: 'Umaigra',
    titleSuffix: 'hamma uchun',
    teachers: {
      title: 'Oʻqituvchilar uchun',
      description:
        'Darsga tayyorgarlik koʻrishda haftasiga 5 soatgacha vaqt tejang. Materiallarni hamkasblar bilan ulashing yoki mualliflik dars toʻplamlari va metodikalaringizdan daromad oling.',
      imageSrc: '/images/sections/ForTeachers.webp',
      imageAlt: 'Dars oʻtayotgan oʻqituvchi',
      pills: [
        {
          title: 'Vaqtingizni tejang',
          description: 'Dars tayyorlashda haftasiga 5 soatgacha vaqt tejang',
          iconKey: 'hourglass',
        },
        {
          title: 'Hamkasblar bilan ulashing',
          description: 'Tayyor oʻquv toʻplamlarini boshqa oʻqituvchilar bilan almashing',
          iconKey: 'book',
        },
        {
          title: 'Bilimingizni monetizatsiya qiling',
          description: 'Mualliflik darslari va taʼlim toʻplamlaridan daromad oling',
          iconKey: 'sprout',
        },
      ],
    },
    students: {
      title: 'Oʻquvchilar uchun',
      description:
        'Stress va zerikishsiz oʻqish. Natijalar koʻrinadigan shaxsiy kabinet, sinf turnirlarida ishtirok etish va qulay oʻrganish uchun moslashuvchan rejimlar.',
      imageSrc: '/images/sections/ForStudents.webp',
      imageAlt: 'Interaktiv panelda oʻqiyotgan bolalar',
      pills: [
        {
          title: 'Jonli turnirlar',
          description: 'Jonli turnirlar va smart-doska oʻyinlarida qatnashing',
          iconKey: 'gamepad',
        },
        {
          title: 'Natijalarni kuzating',
          description: 'Shaxsiy yutuqlar va taraqqiyotni yaqqol koʻrish',
          iconKey: 'star',
        },
        {
          title: 'Bosimsiz taʼlim',
          description: 'Xato qilishdan qoʻrqmasdan va stresssiz oʻrganish',
          iconKey: 'wand',
        },
      ],
    },
    families: {
      title: 'Oilalar uchun',
      description:
        'Zerikish va murakkab qoidalarsiz. Yoshiga mos oʻyinlarni tanlang, bosqichlardan farzandingiz bilan birga oʻting va jarayondan zavq oling.',
      imageSrc: '/images/sections/ForFamilies.webp',
      imageAlt: 'Ota va qiz smartfonda birga oʻquv oʻyinini oʻynamoqda',
      pills: [
        {
          title: 'Qiziqarli kvizlar',
          description: 'Yosh va qiziqishlarga mos tanlov',
          iconKey: 'rollerCoaster',
        },
        {
          title: 'Oson boshlash',
          description: 'Oʻyinlar yangi mavzuga darhol jalb qiladi',
          iconKey: 'laugh',
        },
        {
          title: 'Oʻz surʼatingizda',
          description: 'Istalgan vaqtda qisqa mashgʻulotlar',
          iconKey: 'timer',
        },
      ],
    },
  },
  faq: {
    title: 'Koʻp beriladigan savollar',
    items: [
      {
        question: 'Oʻyin havolasini qanday ulashaman?',
        answer:
          'Muharrirda oʻyin yaratgandan soʻng «Ulashish» tugmasini bosing. Oʻquvchilar roʻyxatdan oʻtmasdan istalgan qurilmadan darhol qoʻshilishi mumkin boʻlgan noyob PIN-kod, toʻgʻridan-toʻgʻri havola yoki QR-kod olasiz.',
      },
      {
        question: 'Boshqa mualliflarning oʻyinlarini qanday baholashim mumkin?',
        answer:
          'Oʻyinlar katalogida istalgan oʻyinni oldindan koʻrib chiqishingiz, savollar va mexanikani tekshirishingiz hamda muallifga baho va fikr qoldirishingiz mumkin.',
      },
      {
        question: 'Roʻyxatdan oʻtgandan keyin qanday imkoniyatlar ochiladi?',
        answer:
          'Bepul roʻyxatdan oʻtish oʻyinlarni shaxsiy kabinetga saqlash, oʻquvchilar natijalarini kuzatish, shaxsiy kvestlar yaratish va mualliflar reytingida qatnashish imkonini beradi.',
      },
    ],
    cta: {
      primaryCta: 'Hisob yaratish',
      primaryCtaCaption: 'Bir daqiqadan kam vaqt oladi.',
      secondaryCta: 'Roʻyxatdan oʻtmasdan sinab koʻrish',
    },
  },
  footer: {
    links: [
      { label: 'Maxfiylik siyosati', href: '#privacy' },
      { label: 'Foydalanish shartlari', href: '#terms' },
      { label: 'Tarif rejalari', href: '#pricing' },
      { label: 'Yordam va qoʻllab-quvvatlash', href: '#help' },
    ],
  },
};
