export type Locale = "en" | "id";

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteDictionary {
  locale: Locale;
  htmlLang: string;
  meta: {
    siteTitle: string;
    siteTitleTemplate: string;
    defaultDescription: string;
  };
  nav: {
    items: NavItem[];
    ctaConsultation: string;
    whatsappLabel: string;
    switchLabel: string;
    switchShort: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
    responseBadge: string;
    experienceBadge: string;
    foreignCounselBadge: string;
    metrics: {
      value: string;
      label: string;
      detail: string;
    }[];
  };
  trustStrip: {
    eyebrow: string;
    items: {
      code: string;
      label: string;
    }[];
  };
  about: {
    eyebrow: string;
    title: string;
    philosophyTitle: string;
    philosophyBody: string;
    introductionBody1: string;
    introductionBody2: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabCore: string;
    tabSpecialized: string;
    viewAllCta: string;
    exploreService: string;
    statutoryBasisLabel: string;
    protectionTermLabel: string;
  };
  processSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      description: string;
      timeline: string;
    }[];
  };
  lawMatrix: {
    eyebrow: string;
    title: string;
    subtitle: string;
    updatedBadge: string;
    columns: {
      ipRight: string;
      statute: string;
      term: string;
      keyHighlights: string;
    };
    guideCta: string;
  };
  teamSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    leadershipHeading: string;
    specialistsHeading: string;
    trademarkTeamHeading: string;
    credentialsLabel: string;
    careerLabel: string;
    viewTeamCta: string;
  };
  faqSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allCategory: string;
    viewAllCta: string;
  };
  ctaBanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    whatsappCta: string;
    whatsappPrefill: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    officeHeading: string;
    hoursLabel: string;
    directChannelsHeading: string;
    foreignCounselNoteTitle: string;
    foreignCounselNoteBody: string;
    form: {
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      clientTypeLabel: string;
      clientTypes: { value: string; label: string }[];
      serviceLabel: string;
      phoneLabel: string;
      phonePlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      whatsappDirectLabel: string;
      privacyNote: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errorGeneric: string;
    };
  };
  pages: {
    services: {
      eyebrow: string;
      title: string;
      subtitle: string;
      coreHeading: string;
      specializedHeading: string;
    };
    serviceDetail: {
      backToServices: string;
      scopeHeading: string;
      legalBasisHeading: string;
      termHeading: string;
      foreignCounselHeading: string;
      keyDeliverablesHeading: string;
      relatedServicesHeading: string;
      inquireCta: string;
      whatsappCta: string;
    };
    ipGuide: {
      eyebrow: string;
      title: string;
      subtitle: string;
      quickSummaryTitle: string;
      quickSummaryBody: string;
      foreignFilingTitle: string;
      foreignFilingPoints: {
        title: string;
        detail: string;
      }[];
      recentReformsTitle: string;
      recentReforms: {
        statute: string;
        year: string;
        summary: string;
      }[];
    };
    team: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
  };
  footer: {
    tagline: string;
    practiceHeading: string;
    firmHeading: string;
    contactHeading: string;
    rightsReserved: string;
    disclaimer: string;
    llmsLinkLabel: string;
  };
  whatsappFloat: {
    tooltip: string;
    ariaLabel: string;
    prefillMessage: string;
  };
}
