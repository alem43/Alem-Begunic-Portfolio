interface Service {
  title: string;
  body: string;
  items: string[];
}

interface Step {
  title: string;
  body: string;
}

interface Offer {
  title: string;
  body: string;
  includes: string[];
}

interface TimelineEntry {
  when: string;
  what: string;
  where: string;
  note: string;
}

export interface UI {
  meta: { title: string; description: string; locale: string };
  nav: {
    home: string;
    work: string;
    services: string;
    about: string;
    contact: string;
    menu: string;
    close: string;
    toLight: string;
    toDark: string;
    skip: string;
    cv: string;
    language: string;
  };
  hero: { ledeBefore: string; ledeEm: string; ledeAfter: string; work: string; contact: string };
  facts: { label: string; values: { value: string; label: string }[] };
  work: { titleBefore: string; titleEm: string; caseStudy: string; also: string };
  services: {
    title: string;
    label: string;
    rail: string;
    items: Service[];
    processTitle: string;
    steps: Step[];
    offersTitle: string;
    offersIntro: string;
    offers: Offer[];
    offerCta: string;
    offerPrefix: string;
  };
  about: {
    title: string;
    rail: string;
    statement: string;
    paragraphs: string[];
    timelineTitle: string;
    timeline: TimelineEntry[];
    skillsTitle: string;
    skills: { group: string; items: string }[];
    quoteLabel: string;
    quoteBy: string;
    portraitAlt: string;
  };
  contact: {
    kicker: string;
    rail: string;
    booking: string;
    bookingNote: string;
    titleBefore: string;
    titleEm: string;
    copy: string;
    copied: string;
    copyFailed: string;
    copiedStatus: string;
    notes: { upwork: string; linkedin: string; github: string; cv: string };
    form: {
      title: string;
      name: string;
      email: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      subject: string;
      privacyNote: string;
      privacyLink: string;
    };
  };
  footer: {
    builtWith: string;
    source: string;
    top: string;
    now: string;
    accessibility: string;
    audit: string;
    privacy: string;
  };
  now: { updated: string; text: string };
  caseStudy: {
    back: string;
    role: string;
    stack: string;
    hosting: string;
    links: string;
    live: string;
    source: string;
    newTab: string;
    idea: string;
    built: string;
    decisions: string;
    result: string;
    next: string;
    liveSite: string;
    localBuild: string;
    status: string;
    statuses: { building: string; prelaunch: string };
  };
  cv: {
    title: string;
    description: string;
    print: string;
    profileTitle: string;
    profile: string;
    experienceTitle: string;
    projectsTitle: string;
    skillsTitle: string;
    location: string;
  };
  audit: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    label: string;
    placeholder: string;
    submit: string;
    running: string;
    errorInvalid: string;
    errorFailed: string;
    errorQuota: string;
    resultFor: string;
    metricsTitle: string;
    fixesTitle: string;
    noFixes: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
    source: string;
    screenshotAlt: string;
  };
  a11y: {
    title: string;
    description: string;
    intro: string;
    sections: { title: string; items: string[] }[];
    contactTitle: string;
    contactBefore: string;
    contactAfter: string;
    updated: string;
  };
  privacy: {
    title: string;
    description: string;
    intro: string;
    sections: { title: string; items: string[] }[];
    contactTitle: string;
    contactBefore: string;
    contactAfter: string;
    updated: string;
  };
  scores: { performance: string; accessibility: string; bestPractices: string; seo: string; short: string[] };
}
