import type { LandingContent } from './types';

export const azContent: LandingContent = {
  header: {
    navItems: [
      { label: 'Oyunlar', href: '#games' },
      { label: 'Şablonlar', href: '#templates' },
      { label: 'Tariflər', href: '#pricing' },
      { label: 'Kömək', href: '#help' },
    ],
    ctaLabel: 'Daxil ol',
    currentLang: 'AZ',
  },
  hero: {
    badge: 'Süni intellektlə kvest yaratma — İndi əlçatandır',
    title: 'Hər dərsi oyuna ',
    titleHighlight: 'çevirin!',
    description:
      'Sinfiniz üçün interaktiv oyunlar. Planşetlər, ağıllı lövhələr və inklüziv təlim üçün idealdır.',
    primaryCta: 'Oyun yarat',
    secondaryCta: 'Hazır oyun tap',
    secondaryCtaCaption: 'Bütün fənlər üzrə 12 000-dən çox oyun',
  },
  keyFeatures: {
    title: 'Əsas imkanlar',
    tabs: [
      {
        id: 0,
        label: 'Oyun kataloqu',
        iconKey: 'gamepad',
        steps: [
          {
            step: '01',
            title: 'Fənnə görə axtarış',
            description:
              'Məktəb fənləri, sinif səviyyələri və mövzular üzrə oyunlara baxın.',
            url: 'www.umaigra.com/catalog',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Oyuna öncədən baxış',
            description:
              'Dərsdən əvvəl mexanika və məzmunu yoxlamaq üçün ani baxışı işə salın.',
            url: 'www.umaigra.com/preview',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Sinifdə oynayın',
            description:
              'Şagirdlərin dərhal qoşulması üçün birbaşa keçid və ya PIN-kod paylaşın.',
            url: 'www.umaigra.com/play',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 1,
        label: 'Oyun redaktoru',
        iconKey: 'pencil',
        steps: [
          {
            step: '01',
            title: 'Şablon seçin',
            description:
              'Tədris məqsədlərinizə uyğun oyun mexanikasını kitabxanadan tapın: viktorinalar, fləşkartlar, uyğunlaşdırma və ya turnirlər.',
            url: 'www.umaigra.com/templates',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Məzmun əlavə edin',
            description:
              'Bir neçə kliklə suallar, cavab variantları, illüstrasiyalar və ipucları əlavə edin və ya hazır dəstlərdən seçin.',
            url: 'www.umaigra.com/editor',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Canlı oyunu başladın',
            description:
              'Şagirdlər mürəkkəb qeydiyyat olmadan telefon və ya noutbukdan sadə PIN-kodla dərhal qoşulurlar.',
            url: 'www.umaigra.com/play/live',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 2,
        label: 'AI məzmun',
        iconKey: 'sparkles',
        steps: [
          {
            step: '01',
            title: 'Dərs mövzusunu daxil edin',
            description:
              'Ani generasiya üçün mövzu, kurikulum standartı yazın və ya dərslik mətnini yapışdırın.',
            url: 'www.umaigra.com/ai/prompt',
            graphicKey: 'GenerateGame01',
          },
          {
            step: '02',
            title: 'AI kvest və viktorina qurur',
            description:
              'AI saniyələr içində balanslı suallar, cavablar və adaptiv ipucları yaradır.',
            url: 'www.umaigra.com/ai/generate',
            graphicKey: 'GenerateGame02',
          },
          {
            step: '03',
            title: 'Düzəliş edin və yayımlayın',
            description:
              'Sualları nəzərdən keçirin, parametrləri tənzimləyin və hazır oyunu şagirdlərinizlə başladın.',
            url: 'www.umaigra.com/ai/publish',
            graphicKey: 'GenerateGame03',
          },
        ],
      },
      {
        id: 3,
        label: 'Monetizasiya',
        iconKey: 'sprout',
        steps: [
          {
            step: '01',
            title: 'Müəllif kolleksiyası yaradın',
            description:
              'Ən yaxşı dərslərinizi və interaktiv oyunlarınızı premium didaktik dəstlərdə birləşdirin.',
            url: 'www.umaigra.com/creator/new',
            graphicKey: 'SellGame01',
          },
          {
            step: '02',
            title: 'Qiymət və girişi təyin edin',
            description:
              'Həmkarlar və valideynlər üçün abunə və ya birdəfəlik alış qiyməti seçin.',
            url: 'www.umaigra.com/creator/pricing',
            graphicKey: 'SellGame02',
          },
          {
            step: '03',
            title: 'Qazanın və çıxarın',
            description:
              'Gəliri birbaşa seçdiyiniz ödəniş üsuluna alın və müəllim brendinizi böyüdün.',
            url: 'www.umaigra.com/creator/payout',
            graphicKey: 'SellGame03',
          },
        ],
      },
    ],
    moreTitle: 'Və daha çoxu...',
    uspCards: [
      {
        title: 'Canlı turnirlər və analitika',
        description: 'Birbaşa sinifdə və ya onlayn maraqlı yarışlar təşkil edin!',
        iconKey: 'activity',
      },
      {
        title: 'Ağıllı lövhə alətləri',
        description: 'İnteraktiv lövhənizi dərsin əsas mərkəzinə çevirin.',
        iconKey: 'presentation',
      },
      {
        title: 'İnklüzivlik və əlçatanlıq',
        description: 'Umaigra hər bir uşağın özünü bacarıqlı və uğurlu hiss etməsi üçün hazırlanıb.',
        iconKey: 'smile',
      },
    ],
  },
  audience: {
    titlePrefix: 'Umaigra',
    titleSuffix: 'hamı üçündür',
    teachers: {
      title: 'Müəllimlər üçün',
      description:
        'Dərsə hazırlıqda həftədə 5 saata qədər vaxtınıza qənaət edin. Materialları həmkarlarla paylaşın və ya müəllif dərs paketlərinizi və metodikalarınızı monetizasiya edin.',
      imageSrc: '/images/sections/ForTeachers.webp',
      imageAlt: 'Dərs keçən müəllim',
      pills: [
        {
          title: 'Vaxtınıza qənaət edin',
          description: 'Dərs hazırlığına həftədə 5 saata qədər qənaət edin',
          iconKey: 'hourglass',
        },
        {
          title: 'Həmkarlarla paylaşın',
          description: 'Hazır tədris dəstlərini digər müəllimlərlə mübadilə edin',
          iconKey: 'book',
        },
        {
          title: 'Biliyinizi monetizasiya edin',
          description: 'Müəllif dərslərindən və təhsil kolleksiyalarından gəlir əldə edin',
          iconKey: 'sprout',
        },
      ],
    },
    students: {
      title: 'Şagirdlər üçün',
      description:
        'Stress və sıxıcılıq olmadan öyrənmə. Görünən irəliləyişli şəxsi kabinet, sinif turnirlərində iştirak və rahat öyrənmə üçün adaptiv rejimlər.',
      imageSrc: '/images/sections/ForStudents.webp',
      imageAlt: 'İnteraktiv paneldə öyrənən uşaqlar',
      pills: [
        {
          title: 'Canlı turnirlər',
          description: 'Canlı turnirlərdə və ağıllı lövhə oyunlarında iştirak edin',
          iconKey: 'gamepad',
        },
        {
          title: 'İrəliləyişi izləyin',
          description: 'Şəxsi nailiyyətləri və inkişafı əyani şəkildə izləyin',
          iconKey: 'star',
        },
        {
          title: 'Təzyiqsiz öyrənmə',
          description: 'Səhv etməkdən qorxmadan və stresssiz öyrənin',
          iconKey: 'wand',
        },
      ],
    },
    families: {
      title: 'Ailələr üçün',
      description:
        'Sıxıcılıq və mürəkkəb qaydalar olmadan. Yaşa uyğun oyunlar seçin, səviyyələri övladınızla birlikdə keçin və prosesdən zövq alın.',
      imageSrc: '/images/sections/ForFamilies.webp',
      imageAlt: 'Ata və qızı smartfonda birlikdə öyrədici oyun oynayır',
      pills: [
        {
          title: 'Dinamik viktorinalar',
          description: 'Yaşa və maraqlara uyğun seçim',
          iconKey: 'rollerCoaster',
        },
        {
          title: 'Asan başlanğıc',
          description: 'Oyunlar dərhal yeni mövzuya cəlb edir',
          iconKey: 'laugh',
        },
        {
          title: 'Öz tempinizdə',
          description: 'İstənilən vaxt qısa sessiyalar',
          iconKey: 'timer',
        },
      ],
    },
  },
  faq: {
    title: 'Tez-tez verilən suallar',
    items: [
      {
        question: 'Oyun keçidini necə paylaşım?',
        answer:
          'Redaktorda oyun yaratdıqdan sonra «Paylaş» düyməsini klikləyin. Şagirdlərin qeydiyyatsız olaraq istənilən cihazdan dərhal qoşula biləcəyi unikal PIN-kod, birbaşa keçid və ya QR-kod əldə edəcəksiniz.',
      },
      {
        question: 'Digər müəlliflərin oyunlarını necə qiymətləndirə bilərəm?',
        answer:
          'Oyun kataloqunda istənilən oyuna öncədən baxa, sualları və mexanikanı yoxlaya və müəllif üçün rəy və qiymət yaza bilərsiniz.',
      },
      {
        question: 'Qeydiyyatdan sonra hansı funksiyalar açılır?',
        answer:
          'Pulsuz qeydiyyat oyunları şəxsi kabinetdə saxlamağa, şagird nəticələrini izləməyə, fərdi kvestlər yaratmağa və müəllif reytinqində iştirak etməyə imkan verir.',
      },
    ],
    cta: {
      primaryCta: 'Hesab yaradın',
      primaryCtaCaption: 'Bir dəqiqədən az vaxt aparır.',
      secondaryCta: 'Qeydiyyatsız sınayın',
    },
  },
  footer: {
    links: [
      { label: 'Məxfilik siyasəti', href: '#privacy' },
      { label: 'İstifadə şərtləri', href: '#terms' },
      { label: 'Qiymət planları', href: '#pricing' },
      { label: 'Kömək və dəstək', href: '#help' },
    ],
  },
};
