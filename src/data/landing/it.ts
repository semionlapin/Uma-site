import type { LandingContent } from './types';

export const itContent: LandingContent = {
  header: {
    navItems: [
      { label: 'Giochi', href: '#games' },
      { label: 'Modelli', href: '#templates' },
      { label: 'Prezzi', href: '#pricing' },
      { label: 'Aiuto', href: '#help' },
    ],
    ctaLabel: 'Accedi',
    currentLang: 'IT',
  },
  hero: {
    badge: 'Generazione di quest con IA — Disponibile ora',
    title: 'Trasforma ogni lezione in un ',
    titleHighlight: 'gioco!',
    description:
      'Giochi interattivi per la tua classe. Perfetti per tablet, lavagne interattive e didattica inclusiva.',
    primaryCta: 'Crea un gioco',
    secondaryCta: 'Trova un gioco pronto',
    secondaryCtaCaption: 'Oltre 12.000 giochi per tutte le materie',
  },
  keyFeatures: {
    title: 'Funzionalità principali',
    tabs: [
      {
        id: 0,
        label: 'Catalogo giochi',
        iconKey: 'gamepad',
        steps: [
          {
            step: '01',
            title: 'Cerca per materia',
            description:
              'Sfoglia i giochi per materia scolastica, grado scolastico e argomento.',
            url: 'www.umaigra.com/catalog',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Anteprima del gioco',
            description:
              'Avvia un’anteprima istantanea per verificare meccaniche e contenuti prima della lezione.',
            url: 'www.umaigra.com/preview',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Gioca in classe',
            description:
              'Condividi un link diretto o un codice PIN per far partecipare subito gli studenti.',
            url: 'www.umaigra.com/play',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 1,
        label: 'Editor di giochi',
        iconKey: 'pencil',
        steps: [
          {
            step: '01',
            title: 'Scegli un modello',
            description:
              'Trova nella libreria la meccanica giusta per i tuoi obiettivi: quiz, flashcard, abbinamenti o tornei.',
            url: 'www.umaigra.com/templates',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Aggiungi i tuoi contenuti',
            description:
              'Inserisci domande, risposte, illustrazioni e suggerimenti in pochi clic o scegli da set già pronti.',
            url: 'www.umaigra.com/editor',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Avvia il gioco dal vivo',
            description:
              'Gli studenti si uniscono subito da telefono o laptop con un semplice codice PIN, senza registrazioni complesse.',
            url: 'www.umaigra.com/play/live',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 2,
        label: 'Contenuti IA',
        iconKey: 'sparkles',
        steps: [
          {
            step: '01',
            title: 'Inserisci l’argomento',
            description:
              'Scrivi un tema, un obiettivo didattico o incolla il testo del libro per generare subito il gioco.',
            url: 'www.umaigra.com/ai/prompt',
            graphicKey: 'GenerateGame01',
          },
          {
            step: '02',
            title: 'L’IA crea quest e quiz',
            description:
              'L’IA genera domande bilanciate, risposte e suggerimenti adattivi in pochi secondi.',
            url: 'www.umaigra.com/ai/generate',
            graphicKey: 'GenerateGame02',
          },
          {
            step: '03',
            title: 'Rifinisci e pubblica',
            description:
              'Controlla le domande, regola le impostazioni e avvia il gioco pronto con i tuoi studenti.',
            url: 'www.umaigra.com/ai/publish',
            graphicKey: 'GenerateGame03',
          },
        ],
      },
      {
        id: 3,
        label: 'Monetizzazione',
        iconKey: 'sprout',
        steps: [
          {
            step: '01',
            title: 'Crea una raccolta d’autore',
            description:
              'Raccogli le tue migliori lezioni e i tuoi giochi interattivi in set didattici premium.',
            url: 'www.umaigra.com/creator/new',
            graphicKey: 'SellGame01',
          },
          {
            step: '02',
            title: 'Imposta prezzo e accesso',
            description:
              'Scegli l’abbonamento o l’acquisto singolo per colleghi e genitori.',
            url: 'www.umaigra.com/creator/pricing',
            graphicKey: 'SellGame02',
          },
          {
            step: '03',
            title: 'Guadagna e preleva',
            description:
              'Ricevi i guadagni direttamente sul tuo metodo di pagamento preferito e fai crescere il tuo profilo docente.',
            url: 'www.umaigra.com/creator/payout',
            graphicKey: 'SellGame03',
          },
        ],
      },
    ],
    moreTitle: 'E molto altro...',
    uspCards: [
      {
        title: 'Tornei dal vivo e analisi',
        description: 'Organizza sfide coinvolgenti direttamente in classe o online!',
        iconKey: 'activity',
      },
      {
        title: 'Strumenti per LIM',
        description: 'Trasforma la tua lavagna interattiva nel centro della lezione.',
        iconKey: 'presentation',
      },
      {
        title: 'Inclusività e accessibilità (BES)',
        description: 'Umaigra è progettata affinché ogni bambino si senta capace e abbia successo.',
        iconKey: 'smile',
      },
    ],
  },
  audience: {
    titlePrefix: 'Umaigra',
    titleSuffix: 'è per tutti',
    teachers: {
      title: 'Per gli insegnanti',
      description:
        'Risparmia fino a 5 ore a settimana nella preparazione delle lezioni. Condividi i materiali con i colleghi o monetizza i tuoi percorsi e pacchetti didattici.',
      imageSrc: '/images/sections/ForTeachers.webp',
      imageAlt: 'Insegnante che conduce una lezione',
      pills: [
        {
          title: 'Risparmia tempo',
          description: 'Risparmia fino a 5 ore a settimana per preparare le lezioni',
          iconKey: 'hourglass',
        },
        {
          title: 'Condividi con i colleghi',
          description: 'Scambia kit didattici già pronti con altri docenti',
          iconKey: 'book',
        },
        {
          title: 'Monetizza le tue idee',
          description: 'Guadagna con lezioni originali e raccolte educative',
          iconKey: 'sprout',
        },
      ],
    },
    students: {
      title: 'Per gli studenti',
      description:
        'Imparare senza stress né noia. Area personale con progressi visibili, partecipazione ai tornei di classe e modalità adattive per studiare serenamente.',
      imageSrc: '/images/sections/ForStudents.webp',
      imageAlt: 'Bambini che imparano su uno schermo interattivo',
      pills: [
        {
          title: 'Tornei dal vivo',
          description: 'Partecipa a tornei dal vivo e giochi sulla lavagna interattiva',
          iconKey: 'gamepad',
        },
        {
          title: 'Segui i progressi',
          description: 'Progressi personali e traguardi sempre ben visibili',
          iconKey: 'star',
        },
        {
          title: 'Studio senza pressione',
          description: 'Impara senza stress o paura di sbagliare',
          iconKey: 'wand',
        },
      ],
    },
    families: {
      title: 'Per le famiglie',
      description:
        'Niente noia né regole complicate. Scegli i giochi in base all’età, supera i livelli insieme a tuo figlio e divertiti durante il percorso.',
      imageSrc: '/images/sections/ForFamilies.webp',
      imageAlt: 'Padre e figlia che giocano insieme a un gioco educativo sullo smartphone',
      pills: [
        {
          title: 'Quiz dinamici',
          description: 'Scelti in base all’età e agli interessi',
          iconKey: 'rollerCoaster',
        },
        {
          title: 'Inizio semplice',
          description: 'I giochi coinvolgono subito su un nuovo tema',
          iconKey: 'laugh',
        },
        {
          title: 'Al proprio ritmo',
          description: 'Sessioni brevi in qualsiasi momento',
          iconKey: 'timer',
        },
      ],
    },
  },
  faq: {
    title: 'Domande frequenti',
    items: [
      {
        question: 'Come condivido il link di un gioco?',
        answer:
          'Dopo aver creato un gioco nell’editor, clicca su «Condividi». Otterrai un codice PIN univoco, un link diretto o un codice QR con cui gli studenti potranno accedere subito da qualsiasi dispositivo senza registrazione.',
      },
      {
        question: 'Come posso valutare i giochi di altri autori?',
        answer:
          'Nel catalogo giochi puoi provare l’anteprima di qualsiasi gioco, controllare domande e meccaniche e lasciare una valutazione con un feedback per l’autore.',
      },
      {
        question: 'Quali funzioni si sbloccano dopo la registrazione?',
        answer:
          'La registrazione gratuita consente di salvare i giochi nella propria bacheca, monitorare i risultati degli studenti, creare quest personalizzate e partecipare alla classifica degli autori.',
      },
    ],
    cta: {
      primaryCta: 'Crea il tuo account',
      primaryCtaCaption: 'Richiede meno di un minuto.',
      secondaryCta: 'Prova senza registrazione',
    },
  },
  footer: {
    links: [
      { label: 'Informativa sulla privacy', href: '#privacy' },
      { label: 'Termini di servizio', href: '#terms' },
      { label: 'Piani e prezzi', href: '#pricing' },
      { label: 'Aiuto e supporto', href: '#help' },
    ],
  },
};
