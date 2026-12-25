import type { UI } from "./types";

export const en: UI = {
  meta: {
    title: "Alem Begunić | Full-Stack Web Developer · React, TypeScript, Node.js",
    description:
      "Full-stack web developer from Bosnia and Herzegovina. I build fast, accessible, search-ready websites and web apps with React, TypeScript and Node.js.",
    locale: "en_US",
  },
  nav: {
    home: "Alem Begunić, home",
    work: "Work",
    services: "Services",
    about: "About",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    skip: "Skip to content",
    cv: "CV",
    language: "Language",
  },
  hero: {
    ledeBefore: "Full-stack web developer. I build",
    ledeEm: "fast",
    ledeAfter: ", accessible, search-ready websites and web apps with React, TypeScript and Node.js.",
    work: "Selected work",
    contact: "Get in touch",
  },
  facts: {
    label: "At a glance",
    values: [
      { value: "99", label: "Lighthouse performance score of Kalora, measured on the live site" },
      { value: "6", label: "Projects shipped and live on the web" },
      { value: "5.0", label: "Client rating on Upwork (1 review)" },
      { value: "3", label: "Full-stack apps in production, frontend to database" },
    ],
  },
  work: {
    titleBefore: "4 live apps",
    titleEm: "of my own",
    caseStudy: "Case study",
    also: "Also built: {fillwright}, a browser extension that fills forms in one click. Practice builds from Figma Community designs: {furniro}, a furniture store, and {mntn}, a hiking guide.",
  },
  services: {
    title: "What I do",
    label: "Services",
    rail: "Expertise",
    items: [
      {
        title: "Full-stack web apps",
        body: "React and TypeScript frontends on Node.js APIs, with authentication, databases and deploys handled end to end.",
        items: ["React / TanStack", "Hono REST APIs", "Drizzle + SQL", "OAuth sign-in"],
      },
      {
        title: "Pixel-perfect front-ends",
        body: "Figma designs turned into responsive, maintainable code or Webflow builds that match the design down to the pixel.",
        items: ["Figma to code", "Webflow + CMS", "Responsive layouts", "Interactions"],
      },
      {
        title: "Performance and technical SEO",
        body: "Faster pages that search engines can read: measured before and after, so every change has a number behind it.",
        items: ["Core Web Vitals", "Image and font budgets", "Metadata + structured data", "Sitemaps"],
      },
      {
        title: "Accessibility",
        body: "Sites that work with a keyboard, a screen reader and reduced motion, built against WCAG 2.2 AA.",
        items: ["Semantic HTML", "Keyboard + focus", "Contrast", "Reduced motion"],
      },
    ],
    processTitle: "How a project runs",
    steps: [
      {
        title: "Brief and baseline",
        body: "We agree on goals. For an existing site I run a Lighthouse and code audit first, so we know where we start.",
      },
      {
        title: "Build in the open",
        body: "Typed, component-based code with preview links along the way, not one big reveal at the end.",
      },
      {
        title: "Measure",
        body: "Performance, accessibility and SEO are checked against the baseline before anything ships.",
      },
      {
        title: "Ship and hand over",
        body: "Deploy, short documentation and a video walkthrough of what was delivered.",
      },
    ],
    offersTitle: "Fixed offers",
    offersIntro: "Clear scope, clear deliverables. Tell me which one fits and I'll reply with a quote.",
    offers: [
      {
        title: "Performance audit",
        body: "A measured look at why your site is slow and what to fix first.",
        includes: [
          "Lighthouse and Core Web Vitals baseline, mobile and desktop",
          "Code and asset review",
          "Prioritized fix list with expected impact",
          "Optional: I implement the fixes and re-measure",
        ],
      },
      {
        title: "Landing page from Figma",
        body: "Your design, built pixel-perfect and fast.",
        includes: [
          "Responsive, semantic HTML and CSS or React",
          "Optimized images and fonts",
          "SEO metadata and social previews",
          "Deployed on Vercel or your hosting",
        ],
      },
      {
        title: "Webflow build",
        body: "A Webflow site your team can edit without a developer.",
        includes: [
          "Pixel-perfect build from Figma",
          "CMS collections set up",
          "Custom interactions",
          "Video walkthrough at handover",
        ],
      },
    ],
    offerCta: "Ask about this",
    offerPrefix: "I'm interested in",
  },
  about: {
    title: "About",
    rail: "Profile",
    statement:
      "I'm a software engineering student who would rather ship a real product than another tutorial.",
    paragraphs: [
      "I study Software Engineering at the Faculty of Information Technology in Mostar and build for the web alongside it. My main project, Kalora, went from an idea to a production app with real sign-ins, a database and a security review, all built by me.",
      "I care about the parts users feel but rarely see: how fast a page loads, whether it works with a keyboard, whether search engines can read it. I measure those things instead of guessing.",
      "I'm open to freelance projects and to frontend or full-stack internships in Bosnia and Herzegovina, Croatia, Slovenia or Austria, on-site, hybrid or remote.",
    ],
    timelineTitle: "Experience and education",
    timeline: [
      {
        when: "2026 -",
        what: "Freelance web developer and QA tester",
        where: "Upwork, remote",
        note: "Manual QA contract for a web app: end-to-end UI testing and a structured bug report. Rated 5.0.",
      },
      {
        when: "2026 -",
        what: "BSc Software Engineering",
        where: "Faculty of Information Technology, Džemal Bijedić University of Mostar",
        note: "Four-year programme, distance learning. Expected 2030.",
      },
      {
        when: "Jan 2026",
        what: "Webflow developer",
        where: "Marketing agency",
        note: "Pixel-perfect, responsive Webflow sites from Figma with CMS collections and custom interactions.",
      },
      { when: "2022 - 2026", what: "Computer technician", where: "Mješovita srednja škola Tešanj", note: "" },
    ],
    skillsTitle: "Skills",
    skills: [
      {
        group: "Frontend",
        items:
          "React, Next.js, TypeScript, JavaScript, HTML, CSS, SCSS, Tailwind CSS, TanStack Router / Start, Vite",
      },
      {
        group: "Backend and data",
        items: "Node.js, Hono, REST APIs, Drizzle ORM, PostgreSQL, SQLite / Turso, Zod, OAuth, webhooks",
      },
      {
        group: "Quality",
        items:
          "Vitest, Playwright end-to-end tests, Lighthouse, technical SEO, accessibility, manual testing and bug reports",
      },
      {
        group: "Tools",
        items: "Git, GitHub, Vercel, Render, Netlify, Figma, Webflow, Chrome extensions (MV3), Linux",
      },
      { group: "Also", items: "C, C++, C#" },
      { group: "Languages", items: "Bosnian, Croatian, Serbian (native), English (fluent)" },
    ],
    quoteLabel: "Client feedback",
    quoteBy: "Upwork client, manual QA contract",
    portraitAlt: "Portrait of Alem Begunić",
  },
  contact: {
    rail: "Connect",
    booking: "Book a call",
    bookingNote: "15 minutes, online",
    kicker: "Contact",
    titleBefore: "Let's build something",
    titleEm: "fast.",
    copy: "Copy email",
    copied: "Copied",
    copyFailed: "Copy failed",
    copiedStatus: "Email address copied to clipboard",
    notes: {
      upwork: "Hire me for a project",
      linkedin: "Internships and work history",
      github: "Code, including this site",
      cv: "One page, printable",
    },
    form: {
      title: "Or send a message",
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send message",
      sending: "Sending…",
      success: "Thanks, your message is on its way. I'll reply by email.",
      error: "Something went wrong. Please email me directly at",
      subject: "New message from your portfolio",
      privacyNote: "Your name, email and message are sent through Web3Forms so I can reply.",
      privacyLink: "Privacy policy",
    },
  },
  footer: {
    builtWith: "Built with Astro.",
    source: "Source on GitHub",
    top: "Back to top",
    now: "Now",
    accessibility: "Accessibility",
    audit: "Free performance check",
    privacy: "Privacy",
  },
  now: {
    updated: "December 2026",
    text: "Kalora and Pola, a group expense splitter, are both live. I'm looking for a frontend or full-stack internship while studying Software Engineering at FIT Mostar.",
  },
  caseStudy: {
    back: "All work",
    role: "Role",
    stack: "Stack",
    hosting: "Hosting",
    links: "Links",
    live: "Visit live site",
    source: "Source code",
    newTab: "(opens in a new tab)",
    idea: "The idea",
    built: "What I built",
    decisions: "Decisions",
    result: "Result",
    next: "Next project",
    liveSite: "Lighthouse, live site",
    localBuild: "Lighthouse, local build",
    status: "Status",
    statuses: { building: "In development", prelaunch: "Pre-launch" },
  },
  cv: {
    title: "CV - Alem Begunić",
    description:
      "One-page CV of Alem Begunić, full-stack web developer: experience, education, projects and skills.",
    print: "Save as PDF",
    profileTitle: "Profile",
    profile:
      "Software engineering student who designs, builds and deploys full-stack web applications. Shipped Kalora, a live nutrition-tracking app, and completed paid client work on Upwork with a 5.0 rating. Looking for a frontend or full-stack internship in Bosnia and Herzegovina, Croatia, Slovenia or Austria; open to relocation.",
    experienceTitle: "Experience and education",
    projectsTitle: "Projects",
    skillsTitle: "Skills",
    location: "Tešanj, Bosnia and Herzegovina · Open to relocation",
  },
  audit: {
    title: "Free performance check",
    description:
      "Check any website's Lighthouse scores and the top fixes, free. Powered by Google PageSpeed Insights.",
    heading: "How fast is your site?",
    intro:
      "Paste a URL and get Lighthouse scores for performance, accessibility, best practices and SEO, plus the fixes that matter most. It runs Google PageSpeed Insights on a mobile profile and takes 20 to 40 seconds.",
    label: "Website URL",
    placeholder: "example.com",
    submit: "Check my site",
    running: "Running Lighthouse… this takes 20 to 40 seconds.",
    errorInvalid: "That doesn't look like a valid URL.",
    errorFailed:
      "The check failed. The site may block automated tests, or the service is busy. Try again in a minute.",
    errorQuota: "Too many checks right now. Try again in a few minutes.",
    resultFor: "Results for",
    metricsTitle: "Key metrics",
    fixesTitle: "Top fixes",
    noFixes: "No major issues found. Nice work.",
    ctaTitle: "Want these fixed?",
    ctaBody:
      "I fix performance, SEO and accessibility issues and re-measure, so you see the difference in numbers.",
    ctaButton: "Get in touch",
    source: "Data from Google PageSpeed Insights, mobile.",
    screenshotAlt: "Screenshot of the tested page",
  },
  a11y: {
    title: "Accessibility statement",
    description: "How this site meets WCAG 2.2 AA, how it is tested and how to report a problem.",
    intro:
      "I want everyone to be able to use this site, whatever device, browser or assistive technology they use. This statement covers alem-begunic-portfolio.vercel.app.",
    sections: [
      {
        title: "Standard",
        items: ["The site aims to meet WCAG 2.2 at level AA."],
      },
      {
        title: "What's in place",
        items: [
          "Semantic HTML with landmarks, ordered headings and a skip link",
          "Everything works with a keyboard, with a visible focus outline",
          "Text and interface colours meet AA contrast in both themes",
          "Animations, smooth scrolling and the intro turn off when your system asks for reduced motion",
          "Images have text alternatives; decorative ones are hidden from screen readers",
          "Each page declares its language; the site is available in English, Bosnian and German",
        ],
      },
      {
        title: "How it's tested",
        items: [
          "Automated Lighthouse checks on every change, which must score 100 for accessibility",
          "Manual keyboard testing of navigation, the menu, forms and the theme switch",
        ],
      },
      {
        title: "Known limitations",
        items: [
          "Project screenshots show other websites; their text is described in the alt text, not reproduced",
          "Results in the free performance check come from Google PageSpeed Insights and may be partly in English",
          "Linked live projects are separate sites and are not covered by this statement",
        ],
      },
    ],
    contactTitle: "Report a problem",
    contactBefore: "If something doesn't work for you, email me at",
    contactAfter: "and I'll fix it as soon as I can.",
    updated: "Last reviewed: December 2026",
  },
  privacy: {
    title: "Privacy policy",
    description: "What personal data this site processes, why, who receives it and what your rights are.",
    intro:
      "This policy covers alem-begunic-portfolio.vercel.app. The site has no accounts, no analytics and no advertising, and it sets no cookies.",
    sections: [
      {
        title: "Who is responsible",
        items: [
          "Alem Begunić, Tešanj, Bosnia and Herzegovina, is the controller of the personal data processed through this site.",
        ],
      },
      {
        title: "Contact form",
        items: [
          "When you send a message, your name, email address and message go to Web3Forms, the service that receives the form, which forwards them to my email inbox.",
          "I use them only to reply to you and to talk about the work you ask about. The legal basis is steps you ask for before a possible contract (GDPR Art. 6(1)(b)), or otherwise my legitimate interest in answering messages (Art. 6(1)(f)).",
          "Web3Forms is run by Web3Creative, a business in Kerala, India. Its FAQ says it does not keep form submissions once it has passed them on. Messages stay in my inbox until I delete them; email me and I will delete yours.",
          "The form also has a hidden field that catches spam bots. Nothing else is collected.",
        ],
      },
      {
        title: "Free performance check",
        items: [
          "When you run the check, your browser sends the web address you entered to Google PageSpeed Insights, which tests that page and returns the results. Google also receives your IP address and browser details. The address is not sent to me or stored by this site.",
          "Please don't enter addresses that contain personal information.",
        ],
      },
      {
        title: "Hosting",
        items: [
          "The site is hosted by Vercel, which receives your IP address and browser details when you open a page and keeps them in request logs for as long as Vercel's privacy notice describes. The legal basis is my legitimate interest in running and securing the site (Art. 6(1)(f)).",
        ],
      },
      {
        title: "Stored in your browser",
        items: [
          "theme: your light or dark choice, if you switch it.",
          "country-best: your best streak in the country game on the 404 page.",
          "Both stay in your browser's local storage, are never sent to me, and can be cleared in your browser settings.",
        ],
      },
      {
        title: "Transfers",
        items: [
          "Vercel and Google are certified under the EU-US Data Privacy Framework, which covers transfers of your data to them in the United States. Web3Forms is run from India, which the EU has not recognised as providing an adequate level of data protection; its data processing agreement sets out how it handles the data.",
        ],
      },
      {
        title: "Your rights",
        items: [
          "You can ask for access to, correction or deletion of your data, ask me to restrict or stop processing it, and ask for a copy in a portable format.",
          "You can also complain to a data protection authority: in Bosnia and Herzegovina, the Personal Data Protection Agency; in the EU, the authority in the country where you live or work.",
        ],
      },
    ],
    contactTitle: "Contact",
    contactBefore: "For any privacy question or request, email me at",
    contactAfter: ". I reply within one month.",
    updated: "Last updated: 25 December 2026",
  },
  scores: {
    performance: "Performance",
    accessibility: "Accessibility",
    bestPractices: "Best practices",
    seo: "SEO",
    short: ["Perf", "A11y", "BP", "SEO"],
  },
};
