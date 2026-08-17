import type { LocaleContent } from "./types";

export const en: LocaleContent = {
  siteConfig: {
    name: "Sinar Lazăr Alexandru",
    title: "Personal Trainer",
    location: "Cluj-Napoca",
    tagline: "Transform your body. Transform your life.",
    description:
      "Certified personal trainer in Cluj-Napoca. Personal training and meal plans at 18GYM Park Lake.",
    gymAddress: "6 Galați Street, Park Lake District",
  },
  stats: [
    { value: "13+", label: "Years in sport" },
    { value: "5+", label: "Years coaching" },
    { value: "4", label: "Certifications" },
  ],
  navLinks: [
    { href: "#despre", label: "About" },
    { href: "#servicii", label: "Services" },
    { href: "#preturi", label: "Pricing" },
    { href: "#rezultate", label: "Results" },
    { href: "#locatie", label: "Location" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ],
  aboutContent: {
    intro:
      "I'm passionate about improving people's lives — physically and mentally. Through years of experience, I adapt to different personalities and goals with one shared purpose: becoming better.",
    story:
      "Sport was my mental refuge. Since adolescence, I found peace through training — a positive addiction. I've been active for over 13 years and coaching clients for more than 5.",
    audience: [
      "Beginners and strength enthusiasts",
      "People who want to feel better in their body",
      "Those looking to reduce joint pain",
      "Anyone seeking a harmonious, strong and flexible physique",
    ],
  },
  certifications: [
    {
      title: "Nutrition Technician",
      description: "Personalized meal plans tailored to your goals",
    },
    {
      title: "Massage Technician",
      description: "Muscle recovery and injury prevention",
    },
    {
      title: "Personal Trainer",
      description: "Certified by 18GYM Academy",
    },
    {
      title: "Biomechanics Mentorship",
      description: "Coach Petrican — correct and safe technique",
    },
  ],
  services: [
    {
      title: "Personal Training",
      description:
        "Training sessions at 18GYM Park Lake, adapted to your level and goals.",
      icon: "dumbbell",
    },
    {
      title: "Online Coaching",
      description:
        "Custom training plan and support between sessions. Workouts happen at the gym, not online.",
      icon: "monitor",
    },
    {
      title: "Meal Plan",
      description: "Personalized nutrition included in training packages.",
      icon: "utensils",
    },
    {
      title: "Training Program",
      description: "Structured programs for steady, measurable progress.",
      icon: "clipboard",
    },
    {
      title: "Consultations",
      description: "Initial assessment, goal setting and personalized strategy.",
      icon: "message",
    },
  ],
  pricing: [
    {
      sessions: 8,
      price: 300,
      currency: "RON",
      features: ["Meal plan included", "Personalized workouts", "Support between sessions"],
      popular: false,
    },
    {
      sessions: 12,
      price: 450,
      currency: "RON",
      features: [
        "Meal plan included",
        "Personalized workouts",
        "Support between sessions",
        "Monthly progress review",
      ],
      popular: true,
    },
    {
      sessions: 16,
      price: 600,
      currency: "RON",
      features: [
        "Meal plan included",
        "Personalized workouts",
        "Support between sessions",
        "Monthly progress review",
        "Priority booking",
      ],
      popular: false,
    },
  ],
  results: [
    {
      category: "Weight loss",
      title: "-19 kg in 2.5 months",
      description:
        "16-year-old client — full transformation through discipline and a personalized plan.",
      metric: "-19 kg",
    },
    {
      category: "Weight loss",
      title: "-20 kg in 1 year",
      description:
        "55-year-old client — proof that age isn't a barrier with the right motivation.",
      metric: "-20 kg",
    },
    {
      category: "Strength gain",
      title: "60 kg → 130 kg bench press",
      description:
        "Beginner — remarkable progress in 6 months. Genetics play an important role.",
      metric: "+70 kg",
    },
    {
      category: "Weight gain",
      title: "+10 kg muscle mass",
      description: "From 43 kg to 53 kg in 5 months — a strong, balanced physique.",
      metric: "+10 kg",
    },
  ],
  testimonials: [
    {
      name: "Maria",
      text: "At 55 I thought it was too late. Alex proved me wrong — I lost 20 kg in a year without feeling starved, and I have more energy than I did at 40.",
      rating: 5,
    },
    {
      name: "Andrei",
      text: "I showed up with no experience. In 6 months I went from 60 kg to 130 kg on the bench. Alex explains everything clearly and doesn't let you quit.",
      rating: 5,
    },
    {
      name: "Ioana",
      text: "I was 43 kg and didn't know where to start. The meal plan plus training got me to 53 kg, with a body I finally recognize.",
      rating: 5,
    },
  ],
  faq: [
    {
      question: "How does the first session work?",
      answer:
        "The first session includes a full assessment: we discuss your goals, take measurements, test mobility and build a personalized plan. It's our chance to meet and see exactly where you're starting from.",
    },
    {
      question: "Is the meal plan included in the price?",
      answer:
        "Yes! All training packages include a personalized meal plan adapted to your goals and lifestyle.",
    },
    {
      question: "Do you work with beginners?",
      answer:
        "Absolutely. I work with complete beginners and strength enthusiasts alike. Every program is built from scratch for your level.",
    },
    {
      question: "Do you offer online training sessions?",
      answer:
        "No. All workouts take place at 18GYM Park Lake. I can provide a training plan and support between sessions, but not live online workouts.",
    },
    {
      question: "How long is a session?",
      answer:
        "A standard session lasts about 60 minutes, including warm-up, the workout itself and cool-down stretching.",
    },
    {
      question: "How do I book?",
      answer:
        "Call or message me at 0757 304 261, or use the contact section on this site. I reply within 24 hours.",
    },
  ],
  ui: {
    hero: {
      ctaContact: "Contact me",
      ctaServices: "Services",
      scrollAbout: "Scroll to About section",
    },
    about: {
      label: "About me",
      title: "Passion that changes lives",
      storyTitle: "My story",
      audienceTitle: "Who I work with",
      certificationsTitle: "Certifications",
    },
    services: {
      label: "Services",
      title: "Everything you need to progress",
      description:
        "From personalized training to meal plans — everything tailored to your goals.",
    },
    pricing: {
      label: "Pricing",
      title: "Training packages",
      description:
        "Meal plan included in all packages. Choose the option that fits you best.",
      sessions: "sessions",
      popular: "Most popular",
      choosePlan: "Choose package",
      footnote: "For a trial session or custom packages,",
      contactMe: "contact me",
    },
    results: {
      label: "Results",
      title: "Real success stories",
      description:
        "Every transformation is unique. Here are some results I'm most proud of.",
      beforeAfterTitle: "Before & After Transformations",
      beforeAfterText:
        "Real client transformations. Faces are protected for privacy.",
      comingSoon: "Coming soon",
    },
    gallery: {
      label: "Coach",
      title: "Alex in the gym",
      description:
        "Portraits from 18GYM Park Lake — discipline, focus, presence.",
    },
    testimonials: {
      label: "Testimonials",
      title: "What clients say",
      description: "Real experiences from clients who reached their goals.",
    },
    location: {
      label: "Location",
      title: "Where to find me",
      description: "Training at 18GYM Park Lake, Cluj-Napoca.",
      openMaps: "Open in Google Maps",
      mapTitle: "18GYM Park Lake, 6 Galați Street, Cluj-Napoca",
    },
    faq: {
      label: "FAQ",
      title: "Frequently asked questions",
      description: "Answers to the most common questions about training and services.",
    },
    contact: {
      label: "Contact",
      title: "Let's talk",
      description: "Call or message me on Instagram. I reply within 24 hours.",
      phone: "Phone",
      instagram: "Instagram",
      location: "Location",
      scheduleNote: "Schedule is set individually, based on availability.",
    },
    footer: {
      rights: "All rights reserved.",
      certified: "Certified personal trainer",
    },
    nav: {
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
  },
};
