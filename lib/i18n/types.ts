export type Locale = "ro" | "en";

export type ServiceIcon = "dumbbell" | "monitor" | "utensils" | "clipboard" | "message";

export interface LocaleContent {
  siteConfig: {
    name: string;
    title: string;
    location: string;
    tagline: string;
    description: string;
    gymAddress: string;
  };
  stats: { value: string; label: string }[];
  navLinks: { href: string; label: string }[];
  aboutContent: {
    intro: string;
    story: string;
    audience: string[];
  };
  certifications: { title: string; description: string }[];
  services: { title: string; description: string; icon: ServiceIcon }[];
  pricing: {
    sessions: number;
    price: number;
    currency: string;
    features: string[];
    popular: boolean;
  }[];
  results: {
    category: string;
    title: string;
    description: string;
    metric: string;
  }[];
  faq: { question: string; answer: string }[];
  ui: {
    hero: {
      ctaContact: string;
      ctaServices: string;
      scrollAbout: string;
    };
    about: {
      label: string;
      title: string;
      storyTitle: string;
      audienceTitle: string;
      certificationsTitle: string;
    };
    services: {
      label: string;
      title: string;
      description: string;
    };
    pricing: {
      label: string;
      title: string;
      description: string;
      sessions: string;
      popular: string;
      choosePlan: string;
      footnote: string;
      contactMe: string;
    };
    results: {
      label: string;
      title: string;
      description: string;
      beforeAfterTitle: string;
      beforeAfterText: string;
      comingSoon: string;
    };
    gallery: {
      label: string;
      title: string;
      description: string;
      comingSoon: string;
      footnote: string;
    };
    testimonials: {
      label: string;
      title: string;
      descriptionPlaceholder: string;
      description: string;
      placeholderText: string;
    };
    location: {
      label: string;
      title: string;
      description: string;
      openMaps: string;
      mapTitle: string;
    };
    faq: {
      label: string;
      title: string;
      description: string;
    };
    contact: {
      label: string;
      title: string;
      description: string;
      phone: string;
      instagram: string;
      location: string;
      scheduleNote: string;
    };
    footer: {
      rights: string;
      certified: string;
    };
    nav: {
      openMenu: string;
      closeMenu: string;
    };
    whatsapp: {
      ariaLabel: string;
      message: string;
    };
  };
}
