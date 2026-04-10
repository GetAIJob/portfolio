import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        work: 'Work',
        about: 'About',
        contact: 'Contact',
      },
      hero: {
        pretitle: 'GrowthSite Lab',
        title: 'Crafting Digital\nMasterpieces',
        subtitle: 'We create immersive digital experiences at the intersection of design, technology, and art.',
        cta: 'Explore Work',
        secondaryCta: 'Our Approach',
      },
      about: {
        label: 'About Us',
        title: 'Where Vision Meets Precision',
        description: 'We are a collective of designers, developers, and creative technologists who believe that digital experiences should be felt, not just seen. Every pixel is intentional. Every interaction is choreographed.',
        stat1Value: '150+',
        stat1Label: 'Projects Delivered',
        stat2Value: '12',
        stat2Label: 'Years of Craft',
        stat3Value: '40+',
        stat3Label: 'Global Awards',
      },
      gallery: {
        label: 'Our Work',
        title: 'A Curated Collection',
        subtitle: 'Each project represents a unique challenge, meticulously solved through design and technology.',
        viewProject: 'View Project',
        filterAll: 'All',
      },
      featured: {
        label: 'Featured',
        title: 'Selected Projects',
        description: 'A closer look at work that redefined the boundaries of what digital can feel like.',
      },
      contact: {
        label: 'Get in Touch',
        title: "Let's Create Something\nExtraordinary",
        subtitle: 'Have a project in mind? Reach out and let\'s make it real.',
        button: 'Chat on WhatsApp',
      },
      footer: {
        tagline: 'Crafting digital experiences that transcend the ordinary.',
        copyright: '© 2024 GrowthSite Lab. All rights reserved.',
        whatsapp: 'WhatsApp',
        email: 'hello@risesitelab.com',
      },
      legal: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        refund: 'Refund Policy',
      },
    },
  },
  nl: {
    translation: {
      nav: {
        home: 'Home',
        work: 'Werk',
        about: 'Over ons',
        contact: 'Contact',
      },
      hero: {
        pretitle: 'GrowthSite Lab',
        title: 'Digitale\nMeesterwerken',
        subtitle: 'Wij creëren meeslepende digitale ervaringen op het snijvlak van design, technologie en kunst.',
        cta: 'Ontdek Werk',
        secondaryCta: 'Onze Aanpak',
      },
      about: {
        label: 'Over Ons',
        title: 'Waar Visie Precisie Ontmoet',
        description: 'Wij zijn een collectief van ontwerpers, ontwikkelaars en creatieve technologen die geloven dat digitale ervaringen gevoeld moeten worden, niet alleen gezien. Elke pixel is bewust. Elke interactie is gecoreografeerd.',
        stat1Value: '150+',
        stat1Label: 'Projecten Afgeleverd',
        stat2Value: '12',
        stat2Label: 'Jaar Vakmanschap',
        stat3Value: '40+',
        stat3Label: 'Wereldwijde Prijzen',
      },
      gallery: {
        label: 'Ons Werk',
        title: 'Een Gecureerde Collectie',
        subtitle: 'Elk project vertegenwoordigt een unieke uitdaging, zorgvuldig opgelost door design en technologie.',
        viewProject: 'Project Bekijken',
        filterAll: 'Alle',
      },
      featured: {
        label: 'Uitgelicht',
        title: 'Geselecteerde Projecten',
        description: 'Een nader blik op werk dat de grenzen van wat digitaal kan voelen, heeft verlegd.',
      },
      contact: {
        label: 'Contact',
        title: 'Laten We Iets\nBuitengewoons Creëren',
        subtitle: 'Heb je een project in gedachten? Neem contact op en laten we het werkelijkheid maken.',
        button: 'Chat op WhatsApp',
      },
      footer: {
        tagline: 'Digitale ervaringen creëren die het gewone overstijgen.',
        copyright: '© 2024 GrowthSite Lab. Alle rechten voorbehouden.',
        whatsapp: 'WhatsApp',
        email: 'hello@risesitelab.com',
      },
      legal: {
        privacy: 'Privacybeleid',
        terms: 'Gebruiksvoorwaarden',
        refund: 'Terugbetalingsbeleid',
      },
    },
  },
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        work: 'Travaux',
        about: 'À propos',
        contact: 'Contact',
      },
      hero: {
        pretitle: 'GrowthSite Lab',
        title: 'Créer des\nChefs-d\'œuvre Numériques',
        subtitle: 'Nous créons des expériences numériques immersives à l\'intersection du design, de la technologie et de l\'art.',
        cta: 'Explorer nos Travaux',
        secondaryCta: 'Notre Approche',
      },
      about: {
        label: 'À Propos',
        title: 'Là où la Vision Rencontre la Précision',
        description: 'Nous sommes un collectif de designers, développeurs et technologues créatifs qui croient que les expériences numériques doivent être ressenties, pas seulement vues. Chaque pixel est intentionnel. Chaque interaction est chorégraphiée.',
        stat1Value: '150+',
        stat1Label: 'Projets Livrés',
        stat2Value: '12',
        stat2Label: 'Ans de Savoir-faire',
        stat3Value: '40+',
        stat3Label: 'Prix Mondiaux',
      },
      gallery: {
        label: 'Nos Travaux',
        title: 'Une Collection Curatée',
        subtitle: 'Chaque projet représente un défi unique, méticuleusement résolu par le design et la technologie.',
        viewProject: 'Voir le Projet',
        filterAll: 'Tous',
      },
      featured: {
        label: 'En Vedette',
        title: 'Projets Sélectionnés',
        description: 'Un regard approfondi sur des travaux qui ont redéfini les frontières de ce que le numérique peut ressentir.',
      },
      contact: {
        label: 'Nous Contacter',
        title: 'Créons Quelque Chose\nd\'Extraordinaire',
        subtitle: 'Vous avez un projet en tête ? Contactez-nous et concrétisons-le.',
        button: 'Discuter sur WhatsApp',
      },
      footer: {
        tagline: 'Créer des expériences numériques qui transcendent l\'ordinaire.',
        copyright: '© 2024 GrowthSite Lab. Tous droits réservés.',
        whatsapp: 'WhatsApp',
        email: 'hello@risesitelab.com',
      },
      legal: {
        privacy: 'Politique de Confidentialité',
        terms: 'Conditions d\'Utilisation',
        refund: 'Politique de Remboursement',
      },
    },
  },
  it: {
    translation: {
      nav: {
        home: 'Home',
        work: 'Lavori',
        about: 'Chi Siamo',
        contact: 'Contatti',
      },
      hero: {
        pretitle: 'GrowthSite Lab',
        title: 'Creare\nCapolavori Digitali',
        subtitle: 'Creiamo esperienze digitali immersive all\'intersezione di design, tecnologia e arte.',
        cta: 'Scopri i Lavori',
        secondaryCta: 'Il Nostro Approccio',
      },
      about: {
        label: 'Chi Siamo',
        title: 'Dove la Visione Incontra la Precisione',
        description: 'Siamo un collettivo di designer, sviluppatori e tecnologi creativi che credono che le esperienze digitali debbano essere sentite, non solo viste. Ogni pixel è intenzionale. Ogni interazione è coreografata.',
        stat1Value: '150+',
        stat1Label: 'Progetti Consegnati',
        stat2Value: '12',
        stat2Label: 'Anni di Mestiere',
        stat3Value: '40+',
        stat3Label: 'Premi Globali',
      },
      gallery: {
        label: 'I Nostri Lavori',
        title: 'Una Collezione Curata',
        subtitle: 'Ogni progetto rappresenta una sfida unica, meticolosamente risolta attraverso design e tecnologia.',
        viewProject: 'Vedi Progetto',
        filterAll: 'Tutti',
      },
      featured: {
        label: 'In Primo Piano',
        title: 'Progetti Selezionati',
        description: 'Uno sguardo più da vicino al lavoro che ha ridefinito i confini di ciò che il digitale può far sentire.',
      },
      contact: {
        label: 'Contattaci',
        title: 'Creiamo Qualcosa\ndi Straordinario',
        subtitle: 'Hai un progetto in mente? Contattaci e realizziamolo.',
        button: 'Chatta su WhatsApp',
      },
      footer: {
        tagline: 'Creare esperienze digitali che trascendono l\'ordinario.',
        copyright: '© 2024 GrowthSite Lab. Tutti i diritti riservati.',
        whatsapp: 'WhatsApp',
        email: 'hello@risesitelab.com',
      },
      legal: {
        privacy: 'Privacy Policy',
        terms: 'Termini di Servizio',
        refund: 'Politica di Rimborso',
      },
    },
  },
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
