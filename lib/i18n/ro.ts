import type { LocaleContent } from "./types";

export const ro: LocaleContent = {
  siteConfig: {
    name: "Sinar Lazăr Alexandru",
    title: "Antrenor Personal",
    location: "Cluj-Napoca",
    tagline: "Transformă-ți corpul. Transformă-ți viața.",
    description:
      "Antrenor personal certificat în Cluj-Napoca. Personal training și plan alimentar la 18GYM Park Lake.",
    gymAddress: "Strada Galați 6, Cartierul Park Lake",
  },
  stats: [
    { value: "13+", label: "Ani de sport" },
    { value: "5+", label: "Ani antrenor" },
    { value: "4", label: "Certificări" },
  ],
  navLinks: [
    { href: "#despre", label: "Despre" },
    { href: "#servicii", label: "Servicii" },
    { href: "#preturi", label: "Prețuri" },
    { href: "#rezultate", label: "Rezultate" },
    { href: "#locatie", label: "Locație" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ],
  aboutContent: {
    intro:
      "Sunt pasionat de a îmbunătăți viața oamenilor din jur, atât fizic cât și psihic. Prin flexibilitatea acumulată în lunga perioadă de activitate, reușesc să mă pliez și să lucrez cu caractere diferite, obiective diferite, dar același scop — să devenim mai buni.",
    story:
      "Sportul pentru mine a fost un refugiu psihic. Încă din adolescență mă apăram de toate conflictele și problemele familiei prin sport — pot spune că a fost un viciu pozitiv. Practic sport de peste 13 ani și antrenez persoane de mai bine de 5 ani.",
    audience: [
      "Începători și amatori de forță",
      "Persoane care vor să se simtă mai bine în corpul lor",
      "Cei care vor să scape de dureri articulare",
      "Persoane care își doresc un corp armonios, puternic și flexibil",
    ],
  },
  certifications: [
    {
      title: "Tehnician Nutriționist",
      description: "Planuri alimentare personalizate pentru obiectivele tale",
    },
    {
      title: "Tehnician Maseur",
      description: "Recuperare musculară și prevenirea accidentărilor",
    },
    {
      title: "Antrenor Personal",
      description: "Certificat 18GYM Academy",
    },
    {
      title: "Mentorat Biomecanică",
      description: "Coach Petrican — tehnică corectă și sigură",
    },
  ],
  services: [
    {
      title: "Personal Training",
      description:
        "Antrenamente la 18GYM Park Lake, adaptate nivelului și obiectivelor tale.",
      icon: "dumbbell",
    },
    {
      title: "Online Coaching",
      description:
        "Plan de antrenament personalizat și suport între ședințe. Antrenamentele se fac la sală, nu online.",
      icon: "monitor",
    },
    {
      title: "Plan Alimentar",
      description: "Nutriție personalizată inclusă în pachetele de antrenament.",
      icon: "utensils",
    },
    {
      title: "Plan de Antrenament",
      description: "Programe structurate pentru progres constant și măsurabil.",
      icon: "clipboard",
    },
    {
      title: "Consultații",
      description: "Evaluare inițială, setare obiective și strategie personalizată.",
      icon: "message",
    },
  ],
  pricing: [
    {
      sessions: 8,
      price: 300,
      currency: "lei",
      features: ["Plan alimentar inclus", "Antrenamente personalizate", "Suport între ședințe"],
      popular: false,
    },
    {
      sessions: 12,
      price: 450,
      currency: "lei",
      features: [
        "Plan alimentar inclus",
        "Antrenamente personalizate",
        "Suport între ședințe",
        "Evaluare progres lunară",
      ],
      popular: true,
    },
    {
      sessions: 16,
      price: 600,
      currency: "lei",
      features: [
        "Plan alimentar inclus",
        "Antrenamente personalizate",
        "Suport între ședințe",
        "Evaluare progres lunară",
        "Prioritate la programări",
      ],
      popular: false,
    },
  ],
  results: [
    {
      category: "Slăbit",
      title: "-19 kg în 2,5 luni",
      description:
        "Adolescent de 16 ani — transformare completă prin disciplină și plan personalizat.",
      metric: "-19 kg",
    },
    {
      category: "Slăbit",
      title: "-20 kg în 1 an",
      description:
        "Doamnă de 55 ani — dovadă că vârsta nu e o barieră când ai motivația potrivită.",
      metric: "-20 kg",
    },
    {
      category: "Creștere în forță",
      title: "60 kg → 130 kg la împins",
      description:
        "Începător — progres remarcabil în 6 luni. Geneticul joacă un rol important.",
      metric: "+70 kg",
    },
    {
      category: "Creștere în greutate",
      title: "+10 kg masă musculară",
      description: "De la 43 kg la 53 kg în 5 luni — corp armonios și puternic.",
      metric: "+10 kg",
    },
  ],
  testimonials: [
    {
      name: "Maria",
      text: "La 55 de ani credeam că e târziu. Alex m-a convins de contrariu — am slăbit 20 de kg într-un an, fără să mă simt înfometată, și am mai multă energie decât aveam la 40.",
      rating: 5,
    },
    {
      name: "Andrei",
      text: "Am venit fără experiență. În 6 luni am ajuns de la 60 kg la 130 kg la împins. Alex explică totul clar și nu te lasă să abandonezi.",
      rating: 5,
    },
    {
      name: "Ioana",
      text: "Eram la 43 kg și nu știam de unde să încep. Planul alimentar plus antrenamentele m-au adus la 53 kg, cu un corp pe care în sfârșit îl recunosc.",
      rating: 5,
    },
  ],
  faq: [
    {
      question: "Cum funcționează prima ședință?",
      answer:
        "Prima ședință include o evaluare completă: discutăm obiectivele tale, facem măsurători, testăm mobilitatea și stabilim un plan personalizat. E momentul să ne cunoaștem și să văd exact de unde pleci.",
    },
    {
      question: "Planul alimentar e inclus în preț?",
      answer:
        "Da! Toate pachetele de antrenament includ plan alimentar personalizat, adaptat obiectivelor și stilului tău de viață.",
    },
    {
      question: "Lucrezi cu începători?",
      answer:
        "Absolut. Lucrez atât cu începători completi, cât și cu amatori de forță. Fiecare program e construit de la zero, adaptat nivelului tău.",
    },
    {
      question: "Oferi antrenamente online?",
      answer:
        "Nu. Toate antrenamentele se desfășoară la 18GYM Park Lake. Pot oferi plan de antrenament și suport între ședințe, dar nu antrenamente live online.",
    },
    {
      question: "Cât durează o ședință?",
      answer:
        "O ședință standard durează aproximativ 60 de minute, incluzând încălzirea, antrenamentul propriu-zis și stretching-ul de final.",
    },
    {
      question: "Cum mă programez?",
      answer:
        "Scrie-mi la 0757 304 261 sau folosește secțiunea de contact de pe site. Răspund în maxim 24 de ore.",
    },
  ],
  ui: {
    hero: {
      ctaContact: "Contactează-mă",
      ctaServices: "Servicii",
      scrollAbout: "Scroll la secțiunea Despre",
    },
    about: {
      label: "Despre mine",
      title: "Pasiunea care schimbă vieți",
      storyTitle: "Povestea mea",
      audienceTitle: "Public țintă",
      certificationsTitle: "Certificări",
    },
    services: {
      label: "Servicii",
      title: "Tot ce ai nevoie pentru progres",
      description:
        "De la antrenamente personalizate la planuri alimentare — totul adaptat obiectivelor tale.",
    },
    pricing: {
      label: "Prețuri",
      title: "Pachete de antrenament",
      description:
        "Plan alimentar inclus în toate pachetele. Alege varianta potrivită pentru tine.",
      sessions: "ședințe",
      popular: "Cel mai popular",
      choosePlan: "Alege pachetul",
      footnote: "Pentru ședință de probă sau pachete personalizate,",
      contactMe: "contactează-mă",
    },
    results: {
      label: "Rezultate",
      title: "Povești de succes reale",
      description:
        "Fiecare transformare e unică. Iată câteva rezultate de care sunt cel mai mândru.",
      beforeAfterTitle: "Transformări Before & After",
      beforeAfterText:
        "Transformări reale ale clienților. Fețele sunt protejate pentru confidențialitate.",
      comingSoon: "În curând",
    },
    gallery: {
      label: "Antrenor",
      title: "Alex în sală",
      description:
        "Portrete din 18GYM Park Lake — disciplină, focus, prezență.",
    },
    testimonials: {
      label: "Testimoniale",
      title: "Ce spun clienții",
      description:
        "Experiențe reale de la clienți care și-au atins obiectivele.",
    },
    location: {
      label: "Locație",
      title: "Unde mă găsești",
      description: "Antrenamente la 18GYM Park Lake, Cluj-Napoca.",
      openMaps: "Deschide în Google Maps",
      mapTitle: "Locație 18GYM Park Lake, Strada Galați 6, Cluj-Napoca",
    },
    faq: {
      label: "FAQ",
      title: "Întrebări frecvente",
      description:
        "Răspunsuri la cele mai comune întrebări despre antrenamente și servicii.",
    },
    contact: {
      label: "Contact",
      title: "Hai să discutăm",
      description: "Sună-mă sau scrie-mi pe Instagram. Răspund în maxim 24 de ore.",
      phone: "Telefon",
      instagram: "Instagram",
      location: "Locație",
      scheduleNote: "Programul se stabilește individual, în funcție de disponibilitate.",
    },
    footer: {
      rights: "Toate drepturile rezervate.",
      certified: "Antrenor personal certificat",
    },
    nav: {
      openMenu: "Deschide meniul",
      closeMenu: "Închide meniul",
    },
  },
};
