import type { LandingContent } from './types';

export const deContent: LandingContent = {
  header: {
    navItems: [
      { label: 'Spiele', href: '#games' },
      { label: 'Vorlagen', href: '#templates' },
      { label: 'Preise', href: '#pricing' },
      { label: 'Hilfe', href: '#help' },
    ],
    ctaLabel: 'Anmelden',
    currentLang: 'DE',
  },
  hero: {
    badge: 'KI-Quest-Generierung — Jetzt verfügbar',
    title: 'Verwandle jede Stunde in ein ',
    titleHighlight: 'Spiel!',
    description:
      'Interaktive Spiele für deinen Unterricht. Ideal für Tablets, Smartboards und inklusives Lernen.',
    primaryCta: 'Spiel erstellen',
    secondaryCta: 'Fertiges Spiel finden',
    secondaryCtaCaption: 'Über 12.000 Spiele für alle Fächer',
  },
  keyFeatures: {
    title: 'Hauptfunktionen',
    tabs: [
      {
        id: 0,
        label: 'Spielekatalog',
        iconKey: 'gamepad',
        steps: [
          {
            step: '01',
            title: 'Nach Fach suchen',
            description:
              'Durchsuche Spiele nach Schulfächern, Klassenstufen und Themen.',
            url: 'www.umaigra.com/catalog',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Spielvorschau ansehen',
            description:
              'Starte eine Sofortvorschau, um Spielmechanik und Inhalte vor dem Unterricht zu prüfen.',
            url: 'www.umaigra.com/preview',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Im Unterricht spielen',
            description:
              'Teile einen direkten Link oder einen PIN-Code, damit Lernende sofort beitreten können.',
            url: 'www.umaigra.com/play',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 1,
        label: 'Spieleditor',
        iconKey: 'pencil',
        steps: [
          {
            step: '01',
            title: 'Vorlage wählen',
            description:
              'Finde in der Bibliothek die passende Mechanik für deine Lernziele: Quiz, Lernkarten, Zuordnungspaare oder Turniere.',
            url: 'www.umaigra.com/templates',
            graphicKey: 'CreateGame01',
          },
          {
            step: '02',
            title: 'Eigene Inhalte hinzufügen',
            description:
              'Füge Fragen, Antwortmöglichkeiten, Illustrationen und Hinweise mit wenigen Klicks hinzu oder wähle fertige Sets.',
            url: 'www.umaigra.com/editor',
            graphicKey: 'CreateGame01',
          },
          {
            step: '03',
            title: 'Live-Spiel starten',
            description:
              'Lernende treten sofort per Smartphone oder Laptop mit einem einfachen PIN-Code bei — ohne komplizierte Anmeldung.',
            url: 'www.umaigra.com/play/live',
            graphicKey: 'CreateGame01',
          },
        ],
      },
      {
        id: 2,
        label: 'KI-Inhalte',
        iconKey: 'sparkles',
        steps: [
          {
            step: '01',
            title: 'Stundenthema eingeben',
            description:
              'Gib ein Thema oder einen Lehrplaninhalt ein oder füge Lehrbuchtext zur sofortigen Generierung ein.',
            url: 'www.umaigra.com/ai/prompt',
            graphicKey: 'GenerateGame01',
          },
          {
            step: '02',
            title: 'KI erstellt Quests & Quizze',
            description:
              'Die KI erzeugt in Sekundenschnelle ausgewogene Fragen, Antworten und adaptive Hinweise.',
            url: 'www.umaigra.com/ai/generate',
            graphicKey: 'GenerateGame02',
          },
          {
            step: '03',
            title: 'Feinschliff und veröffentlichen',
            description:
              'Prüfe die Fragen, passe Einstellungen an und starte das fertige Spiel mit deiner Klasse.',
            url: 'www.umaigra.com/ai/publish',
            graphicKey: 'GenerateGame03',
          },
        ],
      },
      {
        id: 3,
        label: 'Monetarisierung',
        iconKey: 'sprout',
        steps: [
          {
            step: '01',
            title: 'Autoren-Sammlung erstellen',
            description:
              'Bündele deine besten Unterrichtsstunden und interaktiven Spiele zu hochwertigen Lernpaketen.',
            url: 'www.umaigra.com/creator/new',
            graphicKey: 'SellGame01',
          },
          {
            step: '02',
            title: 'Preis & Zugang festlegen',
            description:
              'Wähle ein Abo-Modell oder einen Einzelkauf für Kollegium und Eltern.',
            url: 'www.umaigra.com/creator/pricing',
            graphicKey: 'SellGame02',
          },
          {
            step: '03',
            title: 'Verdienen & auszahlen',
            description:
              'Erhalte Einnahmen direkt über deine bevorzugte Zahlungsmethode und baue deine eigene Lehrermarke auf.',
            url: 'www.umaigra.com/creator/payout',
            graphicKey: 'SellGame03',
          },
        ],
      },
    ],
    moreTitle: 'Und noch mehr...',
    uspCards: [
      {
        title: 'Live-Turniere & Analysen',
        description: 'Veranstalte spannende Wettbewerbe direkt im Klassenzimmer oder online!',
        iconKey: 'activity',
      },
      {
        title: 'Smartboard-Werkzeuge',
        description: 'Mache dein interaktives Whiteboard zum Mittelpunkt des Unterrichts.',
        iconKey: 'presentation',
      },
      {
        title: 'Inklusion & Barrierefreiheit',
        description: 'Umaigra ist so gestaltet, dass sich jedes Kind kompetent und erfolgreich fühlt.',
        iconKey: 'smile',
      },
    ],
  },
  audience: {
    titlePrefix: 'Umaigra',
    titleSuffix: 'ist für alle da',
    teachers: {
      title: 'Für Lehrkräfte',
      description:
        'Spare bis zu 5 Stunden pro Woche bei der Unterrichtsvorbereitung. Teile Materialien mit Kolleginnen und Kollegen oder monetarisiere eigene Lernpakete und Konzepte.',
      imageSrc: '/images/sections/ForTeachers.webp',
      imageAlt: 'Lehrkraft im Unterricht',
      pills: [
        {
          title: 'Zeit sparen',
          description: 'Bis zu 5 Stunden pro Woche bei der Vorbereitung sparen',
          iconKey: 'hourglass',
        },
        {
          title: 'Mit Kollegium teilen',
          description: 'Fertige Unterrichtspakete einfach untereinander austauschen',
          iconKey: 'book',
        },
        {
          title: 'Wissen monetarisieren',
          description: 'Mit eigenen Stunden und Lernsammlungen Einnahmen erzielen',
          iconKey: 'sprout',
        },
      ],
    },
    students: {
      title: 'Für Lernende',
      description:
        'Lernen ohne Stress und Langeweile. Persönliches Dashboard mit sichtbarem Fortschritt, Klassenturnieren und adaptiven Modi für angenehmes Lernen.',
      imageSrc: '/images/sections/ForStudents.webp',
      imageAlt: 'Kinder beim Lernen an einem interaktiven Panel',
      pills: [
        {
          title: 'Live-Turniere',
          description: 'An Live-Turnieren und Whiteboard-Spielen teilnehmen',
          iconKey: 'gamepad',
        },
        {
          title: 'Fortschritt verfolgen',
          description: 'Eigener Lernfortschritt und Erfolge auf einen Blick',
          iconKey: 'star',
        },
        {
          title: 'Lernen ohne Druck',
          description: 'Ohne Stress oder Angst vor Fehlern lernen',
          iconKey: 'wand',
        },
      ],
    },
    families: {
      title: 'Für Familien',
      description:
        'Keine Langeweile und keine komplizierten Regeln. Wähle Spiele nach Alter aus, meistere Levels gemeinsam mit deinem Kind und habt Freude am Lernen.',
      imageSrc: '/images/sections/ForFamilies.webp',
      imageAlt: 'Vater und Tochter spielen gemeinsam ein Lernspiel auf dem Smartphone',
      pills: [
        {
          title: 'Lebendige Quizze',
          description: 'Passend zu Alter und Interessen',
          iconKey: 'rollerCoaster',
        },
        {
          title: 'Einfacher Einstieg',
          description: 'Spiele wecken sofort Neugier auf neue Themen',
          iconKey: 'laugh',
        },
        {
          title: 'Im eigenen Tempo',
          description: 'Kurze Spielrunden zu jeder Zeit',
          iconKey: 'timer',
        },
      ],
    },
  },
  faq: {
    title: 'Häufig gestellte Fragen',
    items: [
      {
        question: 'Wie teile ich einen Spiellink?',
        answer:
          'Klicke nach dem Erstellen eines Spiels im Editor einfach auf „Teilen“. Du erhältst einen eindeutigen PIN-Code, einen Direktlink oder einen QR-Code, mit dem Lernende sofort von jedem Gerät ohne Registrierung beitreten können.',
      },
      {
        question: 'Wie kann ich Spiele anderer Autorinnen und Autoren bewerten?',
        answer:
          'Im Spielekatalog kannst du jedes Spiel in der Vorschau testen, Fragen und Mechaniken prüfen und eine Bewertung mit Feedback hinterlassen.',
      },
      {
        question: 'Welche Funktionen werden nach der Registrierung freigeschaltet?',
        answer:
          'Die kostenlose Registrierung ermöglicht das Speichern von Spielen im persönlichen Dashboard, die Auswertung von Schülerergebnissen, das Erstellen eigener Quests und die Teilnahme am Autoren-Ranking.',
      },
    ],
    cta: {
      primaryCta: 'Konto erstellen',
      primaryCtaCaption: 'Dauert weniger als eine Minute.',
      secondaryCta: 'Ohne Registrierung testen',
    },
  },
  footer: {
    links: [
      { label: 'Datenschutz', href: '#privacy' },
      { label: 'Nutzungsbedingungen', href: '#terms' },
      { label: 'Preispläne', href: '#pricing' },
      { label: 'Hilfe & Support', href: '#help' },
    ],
  },
};
