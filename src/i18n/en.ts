// English copy for every page. id.ts must have the same shape (TypeScript
// checks it). Wrap words in *asterisks* to set them in the accent
// colour (italic in body text, upright in headings); see rich() in src/components/Rich.tsx.
//
// Blog posts, case studies and the client logos are not here: they live in
// /content and are edited in Keystatic (/keystatic).

export const en = {
  meta: {
    siteName: "Bliss Digital",
    home: {
      title: "Digital Marketing Agency Jakarta & Bali, Google Partner | Bliss Digital",
      description:
        "Google Partner agency in South Jakarta, working with businesses in Jakarta and Bali. We run Google Ads, websites and social media, and check your tracking before any ad spend.",
    },
    about: {
      title: "About Us",
      description:
        "Bliss Digital is a Google Partner marketing agency in South Jakarta. We run Google Ads and websites for businesses in Jakarta and Bali that would rather focus on their work.",
    },
    services: {
      title: "Digital Marketing Services in Jakarta & Bali",
      description:
        "Google Ads management, consultation and training, website creation and social media management in Jakarta and Bali. One team, and your ad accounts stay in your name.",
    },
    cases: {
      title: "Case Studies",
      description: "How Bliss Digital helps businesses reach the right people, at the right time, with the right message.",
    },
    blog: {
      title: "Blog",
      description: "Plain-word guides to Google Ads, tracking and websites from the Bliss Digital team.",
    },
    contact: {
      title: "Contact Us",
      description: "Tell us about your business and we’ll be in touch within 24–48 hours.",
    },
    privacy: {
      title: "Privacy Policy",
      description: "How Bliss Digital collects, uses and protects the information you share with us.",
    },
    googleAds: {
      title: "Google Ads Agency in Jakarta & Bali, Google Partner",
      description:
        "Google Partner agency for Jakarta and Bali. We plan and run your Google Ads, check tracking before any spend, and report in plain words. Your account stays yours.",
    },
    website: {
      title: "Website Design and Development in Jakarta & Bali",
      description:
        "We plan, write, design and build websites in Jakarta and Bali that Google and AI tools like ChatGPT can read, with tracking set up at launch.",
    },
    social: {
      title: "Social Media Management in Jakarta & Bali",
      description:
        "Instagram and TikTok management in Jakarta and Bali: a monthly content plan, captions, design, posting, replies and a monthly report from Bliss Digital.",
    },
    roas: {
      title: "Free ROAS Calculator for Google and Meta Ads",
      description:
        "Work out what your Google and Meta ads bring back in rupiah: your ROAS, your break-even ROAS and your profit. Free, no sign-up.",
    },
    tracking: {
      title: "Free Tracking Checker: GA4, Google Ads, Meta and TikTok Pixel",
      description:
        "Check which tracking tags your page loads: Google Tag Manager, GA4, Google Ads conversions, Meta Pixel and TikTok Pixel, plus your phone, WhatsApp and form links. Free, no sign-up.",
    },
  },

  nav: {
    home: "Bliss Digital, home",
    about: "About Us",
    services: "Services",
    cases: "Case Studies",
    blog: "Blog",
    // Services menu in the navbar (names only)
    serviceList: [
      { href: "/en/services", name: "All Services" },
      { href: "/en/services/google-ads", name: "Google Ads" },
      { href: "/en/services/website", name: "Website Creation" },
      { href: "/en/services/social-media", name: "Social Media" },
    ],
    // Free tools, in the navbar's Tools menu. Each is one English page under /tools.
    tools: "Tools",
    toolList: [
      { href: "/en/tools/ai-readiness", name: "AI Readiness Check", note: "Can AI read your website? Free check." },
      { href: "/en/tools/roas-calculator", name: "ROAS Calculator", note: "Are your ads paying for themselves? Free calculator." },
      { href: "/en/tools/tracking-checker", name: "Tracking Checker", note: "Are your GA4, Google Ads and pixels set up? Free check." },
    ],
    contact: "Contact Us",
    cta: "Let’s Chat",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    main: "Main",
    language: "Language",
    chooseLanguage: "Choose language",
    backToTop: "Back to top",
  },

  footer: {
    copyright: "© 2026 Bliss Digital Agency. All rights reserved.",
    // Followed by the month the site was last built (src/lib/updated.ts)
    updated: "Last updated",
    links: "Footer",
    homeLink: "Home",
    privacy: "Privacy Policy",
    cookieSettings: "Cookie Settings",
    newTab: "opens in a new tab",
  },

  // Cookie banner (src/components/consent.tsx). Shown until the visitor chooses.
  consent: {
    label: "Cookie Choice",
    text: "With your permission, we use Google Analytics and the Meta Pixel to see how visitors use this site and to measure our ads. Nothing loads until you choose.",
    policy: "Privacy Policy",
    accept: "Accept",
    decline: "Decline",
  },

  common: {
    letsChat: "Let’s Chat",
    startProject: "Start Your Project",
    ourServices: "Our Services",
    viewMore: "View More",
    partnerAlt: "Google Partner (opens in a new tab)",
    whatsappUs: "WhatsApp Us",
    // Floating WhatsApp button: its label for screen readers, and the message it starts
    whatsappFloat: "Chat with us on WhatsApp",
    whatsappGreeting: "Hi Bliss, I’d like to know more about your services.",
    sampleCases: "Sample content · replace before launch",
    sampleCase: "Sample case study · replace before launch",
    draftPosts: "Draft articles · review before launch",
    draftPost: "Draft article · review before launch",
    nextCase: "Next Case Study",
    allCases: "All Case Studies",
    nextPost: "Next Article",
    allPosts: "All Articles",
    minRead: "min read",
  },

  // Burgundy opening screen with the logo (homepage)
  intro: {
    name: "Bliss",
    nameEm: "Digital",
  },

  hero: {
    // Part of the page's main heading (h1), so it says what we are and where
    pill: "Digital Marketing Agency in Jakarta & Bali",
    title: "Bliss",
    titleEm: "Digital",
    lede: "You focus on running your business. We make sure it reaches the right people, at the right time, with the right message.",
    // Decorative mock-ups of the kind of work we run (examples, not results)
    mock: {
      query: "dentist near me",
      sponsored: "Sponsored",
      clinic: "Sehat Dental Clinic",
      adTitle: "Gentle Dental Care in South Jakarta · Book Today",
      adDesc: "Same-day appointments, open 7 days. Check-ups, fillings and whitening by friendly dentists.",
      adLinks: "Book online · Prices · Location",
      rank: "Example · #1 on Google",
      order: "Order now",
      caption: "Your morning cup, ready before you are ☕",
      statsLabel: "Example · Bookings",
      speed: "Website speed",
      found: "Found on Google & AI answers",
    },
  },

  tagline: ["Right people.", "Right time.", "*Right message.*"],

  // Faint examples that float around the tagline as each line settles
  // (decorative, hidden from screen readers)
  taglineFloat: {
    audience: "Audience",
    audienceText: "Looking for what you sell",
    buyersCap: "Example · likely buyers among everyone online",
    location: "Location",
    locationText: "South Jakarta",
    season: "Season",
    seasonText: "Ramadan peak",
    hoursCap: "Example · searches by hour of the day",
    sponsored: "Sponsored",
    adTitle: "Rooms 5 minutes from the beach",
    adDesc: "Rated 4.8 by guests. Book on WhatsApp.",
    adKept: "Kept after testing",
    adCap: "Example ad",
  },

  clients: {
    eyebrow: "Our Clients",
    title: "Brands",
    titleEm: "we work with",
    lede: "Every logo here is a business we’ve looked after. Different industries, the same way of working: one goal, tracking first, and reports you can follow.",
  },

  // Homepage version of the About block
  aboutHome: {
    titleA: "A Google Partner agency",
    titleB: "*based in Indonesia*",
    text: "Bliss Digital is a Google Partner agency in South Jakarta. We run Google Ads, websites and social media for hotels, clinics, food brands, retailers and manufacturers in Jakarta and Bali. We *check the tracking before we spend*, and we explain every result in plain words. Your ad accounts stay in your name, and we look after them as if they were our own.",
  },

  about: {
    eyebrow: "About Us",
    titleA: "Built on",
    titleB: "a simple *belief*",
    text: "Bliss Digital started with one belief: good digital marketing starts with doing the *right things*, the *right way.*",
    imageAlt: "A smiling woman working on her laptop at home",
    stats: [
      { value: "3+", label: "Years of|experience" },
      { value: "50M+", label: "Audience reached|across all platforms" },
      { value: "100+", label: "Projects that grew|sales or traffic" },
    ],
  },

  services: {
    eyebrow: "Our Services",
    titleA: "Google Ads, websites",
    titleB: "*and social media*",
    lede: "Pick one service or combine them. The same team handles all of it.",
    railLabel: "Services",
    google: {
      title: "Google Ads",
      sub: "Let us run it for you, or choose a consultation or training.",
      tabsLabel: "Ways to work with us on Google Ads",
      tabs: [
        {
          id: "managed",
          tab: "Fully Managed",
          plan: "Fully Managed by Bliss",
          desc: "We plan, build, and run your campaigns every day. Monthly subscription.",
          button: "Ask About Full Management",
          service: "google-ads",
          items: [
            "Right people: audience and keyword research",
            "Right time: schedules, seasons, and budget pacing",
            "Right message: ad copy and creative testing",
            "Tracking check before any spend",
            "A monthly 360 review of your results",
          ],
        },
        {
          id: "consult",
          tab: "Consultation",
          plan: "In-Depth Consultation",
          desc: "For businesses that run Google Ads themselves and want an expert analysis. You get a written action plan.",
          button: "Ask About Consultation",
          service: "consultation",
          items: [
            "Conversion tracking check and setup",
            "GA4 setup and reports",
            "Campaign performance analysis",
            "Account structure and budget review",
          ],
        },
        {
          id: "training",
          tab: "Training",
          plan: "Google Ads Training",
          desc: "For company teams and individuals who want to run Google Ads themselves.",
          button: "Ask About Training",
          service: "training",
          items: [
            "Training for company teams",
            "Training for individuals",
            "Content matched to your level",
            "Practice on your own account where possible",
          ],
        },
      ],
    },
    web: {
      title: "Website Creation",
      sub: "A website that people and AI search tools can find, and that turns visitors into customers.",
      plan: "Fully Built by Bliss",
      desc: "We set your website up so Google and AI tools, such as ChatGPT, Gemini, and Google AI Overviews, can read it clearly.",
      button: "Ask About a New Website",
      items: [
        "Plan, write, design, and build every page",
        "Found on Google (SEO): fast pages, clear structure, and the right search words",
        "Found in AI answers (GEO): clear answers and business details that AI tools can read",
        "A clear path to WhatsApp, booking, or a form",
        "GA4 and conversion tracking set up at launch",
        "Every page tested before we put the website live",
      ],
    },
    social: {
      title: "Social Media Management",
      sub: "Instagram and TikTok, planned and posted for you by Bliss.",
      plan: "Planned and Posted by Bliss",
      desc: "We plan, write, design and post your Instagram and TikTok content every month. Monthly subscription.",
      button: "Ask About Social Media",
      items: [
        "A monthly content plan built around your goals and seasons",
        "Copywriting and captions in your brand’s voice",
        "Post, carousel and short video design",
        "Scheduling and posting",
        "Replies to comments and messages",
        "A monthly report on reach, engagement and what to post next",
      ],
    },
  },

  why: {
    eyebrow: "Why Us",
    titleA: "You run the business.",
    titleB: "We run the marketing.",
    lede: "One team handles your ads, website, and social media. We take care of the daily work, and we explain every result in plain words.",
    example: "Example",
    people: {
      label: "Right People",
      title: "We find the people most likely to buy",
      body: "We study your customers: what they search for, what they like, and where they spend time. Then we show your ads to those people.",
      rows: ["Everyone online", "Looking for what you sell", "Ready to buy"],
      sig: "The right *people.*",
    },
    time: {
      label: "Right Time",
      title: "We reach them when they are ready",
      body: "We plan around the hours, days, and seasons when your customers decide. More of your budget goes to those moments.",
      days: ["M", "T", "W", "T", "F", "S", "S"],
      hours: ["AM", "Noon", "PM", "Night"],
      note: "Example · dark = when customers decide",
      sig: "The right *time.*",
    },
    message: {
      label: "Right Message",
      title: "We say what makes them choose you",
      body: "We write ads that answer your customer’s real questions. We test them, keep the messages that work, and replace the ones that don’t.",
      a: "Ad message A",
      aText: "Price and offer first",
      b: "Ad message B",
      bText: "Location and reviews first",
      replace: "Replace",
      keep: "Keep",
      sig: "The right *message.*",
    },
    numbers: {
      label: "Clear Numbers",
      title: "We count what matters to your business",
      body: "Before any spend, we agree on one goal, such as sales, leads, or bookings. Then we check that it is tracked correctly. If we can’t install tracking ourselves, we tell you what we can and can’t see.",
      chips: [
        ["Goal", "Leads"],
        ["1", "Check the tracking"],
        ["2", "Test one real action"],
        ["Go", "Turn on the ads"],
      ],
      sig: "Tracking *first.*",
    },
    reports: {
      label: "Honest Reports",
      title: "We tell you when it isn’t working",
      body: "Our monthly 360 review looks at your ads, tracking, website, content, and budget together. When something doesn’t work, we tell you early and show you what we will change.",
      now: "Now",
      nowText: "Result is below target",
      next: "Next",
      nextText: "New ad message, ready to test",
      needsChange: "Needs change",
      ready: "Ready",
      sig: "Honest results, *clear next steps.*",
    },
    ownership: {
      label: "Your Ownership",
      title: "Your accounts stay yours",
      body: "Your Google Ads and Analytics accounts are in your name. You pay ad spend directly to the platform, and you can log in at any time.",
      owner: "Owner on every account: your business",
      key: "Your data, *your access*",
    },
  },

  cases: {
    eyebrow: "Case Studies",
    title: "Case",
    titleEm: "studies",
    lede: "How we work with businesses like yours: the goal we agreed on, the plan, and the numbers that changed.",
    pageTitle: "Results we helped *build*",
    pageLede: "Real problems, clear plans, and the numbers that changed. See how we work with businesses like yours.",
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions clients *ask us*",
    lede: "Can’t find your answer?",
    ledeLink: "Message us on WhatsApp.",
    items: [
      {
        q: "What does “fully managed” include?",
        a: [
          "For Google Ads, we plan, build, and run your campaigns every day. We find the right people, choose the right time, and write and test the right message. Before any spend, we check your tracking. We review your results every month and make changes early when something doesn’t work.",
        ],
      },
      {
        q: "How much of my time will this take?",
        a: [
          "Very little. After the first call and the setup, we handle the daily work. We need you for the monthly review and to approve new offers or ad messages.",
        ],
      },
      {
        q: "How do we start?",
        a: [
          "Message us on WhatsApp or through the contact form. We will have a short call to learn about your business, your customers, and your goals. After that, we send a proposal with the plan, the timeline, and the fee.",
        ],
      },
      {
        q: "How much does it cost?",
        a: [
          "Our fee depends on the service you choose and the size of the work. Your ad budget is separate, and you pay it directly to Google.",
          "We share the full price in the proposal before you commit.",
        ],
      },
      {
        q: "How do you report results?",
        a: [
          "We agree on one goal with you first, such as sales, leads, or bookings. We then run a full 360 review of your results every month. It covers your ads, tracking, website, content, and budget. We present it to you and explain it in plain words.",
        ],
      },
      {
        q: "What happens if the results aren’t good?",
        a: ["We tell you clearly and early. We explain what we think went wrong, and we show you what we will change."],
      },
    ],
  },

  cta: {
    title: "Let’s find your next customers.",
    titleEm: "Start with a short call.",
    servicesTitle: "Not sure which service you need?",
    servicesTitleEm: "Tell us your goal. We’ll suggest a plan.",
  },

  contact: {
    eyebrow: "Contact Us",
    title: "Let’s talk about",
    titleEm: "your business",
    lede: "Fill out the form below and tell us what you need help with.",
    name: "Name*",
    namePlaceholder: "John Doe",
    nameError: "Please add your name.",
    whatsapp: "WhatsApp number (optional)",
    whatsappPlaceholder: "+62 812-3456-7890",
    email: "Email*",
    emailPlaceholder: "name@email.com",
    emailError: "Please add a valid email.",
    website: "Company website",
    websitePlaceholder: "companysite.com",
    service: "I need help with*",
    servicePlaceholder: "Select service",
    serviceError: "Please choose a service.",
    // value = what the team sees in the Google Form; key = #service= links
    services: [
      { key: "google-ads", label: "Google Ads" },
      { key: "website", label: "Website" },
      { key: "social-media", label: "Social media" },
      { key: "consultation", label: "Google Ads consultation or training" },
      { key: "not-sure", label: "Not sure yet" },
    ],
    message: "How can we help?",
    messagePlaceholder: "Describe your project...",
    submit: "Submit",
    sending: "Sending...",
    sent: "Thank you, {name}. We’ll be in touch within 24–48 hours.",
    failed: "We couldn’t send your message. Please try again, or email us at admin@blissdigital.id.",
    eta: "We’ll be in touch within 24–48 hours.",
    privacyA: "We only use your details to reply to you.",
    privacyB: "See our",
    privacyLink: "Privacy Policy",
  },

  aboutPage: {
    eyebrow: "About Us",
    // "|" starts a new line: one sentence per line
    title: "You own it. |*We run it like it’s ours.*",
    lede: "Bliss Digital is a Google Partner agency in Jakarta, working with businesses in Jakarta and Bali. We take the same responsibility for your accounts as we would for our own. Your accounts stay in your name, and you can log in at any time. We do the work, and you always know what we’re doing and the reason behind it.",
    storyEyebrow: "Our Story",
    storyText:
      "Bliss Digital started with one belief: do the right things, the right way. Most business owners don’t have time to learn ad platforms, read dashboards and rewrite their website. Bliss Digital does that work for them, every day, and explains the results in plain words. The agency is a Google Partner based in South Jakarta and works with businesses in Jakarta, Bali and across Indonesia: hotels, clinics, food brands, retailers and manufacturers. Each client works with the same small team the whole time.",
    mvEyebrow: "Vision and Mission",
    mvTitle: "Why we *do this*",
    mission: "Our Mission",
    missionText:
      "Bliss Digital’s mission is to run marketing that clients can check for themselves. Every engagement starts with one goal agreed before any spend: sales, leads or bookings. Tracking is tested with one real action before the ads go live, results are reported in plain words, and Google Ads and Analytics accounts stay in the client’s name.",
    vision: "Our Vision",
    visionText:
      "Bliss Digital’s vision is that every business we work with knows exactly what its marketing brings back. We assess every campaign, website and post by the sales, leads or bookings it produces, and we report those numbers so they’re easy to understand.",
    beliefsEyebrow: "How We Work",
    beliefsTitle: "Four things we *always do*",
    beliefsLink: "See Why Clients Choose Us",
    beliefs: [
      ["One clear goal first", "Sales, leads or bookings. We agree on it before any spend, so every decision has a reason."],
      ["Tracking before ads", "We check that every result is counted correctly, and test it with one real action."],
      ["Reports you can follow", "A monthly 360 review of your ads, tracking, website, content and budget, explained without jargon."],
      ["Your accounts, your name", "Google Ads and Analytics stay in your business’s name. You pay ad spend to the platform directly."],
    ],
    clientsLede: "Every logo here is a business we’ve looked after. Different industries, the same way of working: one goal, tracking first, and reports you can follow.",
    visitEyebrow: "Visit Us",
    visitTitle: "Based in *South Jakarta*",
    visitLede: "We work with businesses in Jakarta, Bali and across Indonesia. Most meetings happen on a call, and you’re welcome at the office too. Message us first so we’re there.",
    maps: "Open in Google Maps",
    copyAddress: "Copy Address",
    copied: "Copied",
    phoneLabel: "WhatsApp and Phone",
    emailLabel: "Email",
    instagramLabel: "Instagram",
  },

  servicesPage: {
    eyebrow: "Our Services",
    title: "Digital marketing services *in Jakarta and Bali*",
    lede: "Google Ads, website creation and social media management for businesses in Jakarta, Bali and across Indonesia. Pick one service or combine them, and the same team handles all of it.",
    jump: { google: "Google Ads", web: "Website Creation", social: "Social Media" },
    google: {
      title: "Google Ads",
      lede: "Show up when people search for what you sell. Bliss Digital builds Google Ads campaigns around the words your customers actually type, then turns those searches into calls, WhatsApp chats and bookings. Before any money is spent, the team checks that every result is tracked correctly in Google Ads and GA4. After launch, the team adjusts bids, keywords and ads every day. In a monthly 360 review, you hear in plain words what worked, what didn’t and what comes next. Your Google Ads account stays in your business’s name, and you pay ad spend to Google directly.",
      button: "Ask About Google Ads",
      imageAlt: "Google search open on a laptop",
      waysTitle: "Three ways to work with us",
      // Each way: name, description, contact link, contact form key, and the
      // heading over its checklist. The checklists for Consultation and
      // Training come from services.google.tabs.
      ways: [
        ["Fully Managed", "We plan, build and run your campaigns every day. Monthly subscription.", "Ask About Full Management", "google-ads", "What full management includes"],
        ["Consultation", "You run Google Ads yourself and want an expert review. You get a written action plan.", "Ask About Consultation", "consultation", "What a consultation includes"],
        ["Training", "For company teams and individuals who want to run Google Ads themselves.", "Ask About Training", "training", "What training includes"],
      ],
      includedTitle: "What full management includes",
      included: [
        "Right people: audience and keyword research",
        "Right time: schedules, seasons and budget pacing",
        "Right message: ad copy and creative testing",
        "Conversion tracking and GA4 checked before any spend",
        "Daily checks and changes to bids, keywords and ads",
        "A monthly 360 review of your results",
      ],
      tagsTitle: "Campaign types we run",
      tags: ["Search", "Performance Max", "Display", "Demand Gen", "YouTube", "Local and Maps"],
    },
    web: {
      title: "Website Creation",
      lede: "A fast website that people, Google and AI search tools can find, with a clear next step: WhatsApp, a booking or a form. Bliss Digital plans, writes, designs and builds every page. Each page is built to be found on Google (SEO) and to give clear answers that ChatGPT, Gemini and Google AI Overviews can read (GEO). GA4 and conversion tracking are set up at launch, and every page is tested on phones and computers before it goes live.",
      button: "Ask About a New Website",
      imageAlt: "An app design open in Figma on a desktop monitor",
      includedTitle: "What’s included",
      included: [
        "Plan, write, design and build every page",
        "Found on Google (SEO): fast pages, clear structure and the right search words",
        "Found in AI answers (GEO): clear answers and business details that ChatGPT, Gemini and Google AI Overviews can read",
        "A clear path to WhatsApp, booking or a form",
        "GA4 and conversion tracking set up at launch",
        "Every page tested on phones and computers before launch",
      ],
      tagsTitle: "Design work",
      tags: ["Web design", "Mobile UI", "Wireframes", "Prototypes", "Design systems"],
    },
    social: {
      title: "Social Media Management",
      lede: "Bliss Digital plans, writes, designs and posts your Instagram and TikTok content. Each month starts with a content plan built around your goals and seasons. The team writes captions in your brand’s voice, designs posts, carousels and short videos, schedules everything and replies to comments and messages. A monthly report shows your reach and engagement, and what to post next.",
      button: "Ask About Social Media",
      includedTitle: "What’s included",
      included: [
        "A monthly content plan built around your goals and seasons",
        "Copywriting and captions in your brand’s voice",
        "Post, carousel and short video design",
        "Scheduling and posting",
        "Replies to comments and messages",
        "A monthly report on reach, engagement and what to post next",
      ],
      tagsTitle: "Platforms",
      tags: ["Instagram", "TikTok"],
    },
    stepsEyebrow: "How We Start",
    stepsTitle: "Five steps to *get started*",
    stepsLede: "After the setup, we handle the daily work. We need you for the monthly review and to approve new offers or ad messages.",
    steps: [
      ["First call", "We learn about your business, your customers and your goals.", "Call or WhatsApp"],
      ["Proposal", "You get the plan, the timeline and the fee, in writing, before you commit.", "In writing"],
      ["Tracking check", "We agree on one goal and make sure it is counted correctly.", "Before any spend"],
      ["Launch", "Campaigns, website or content go live, and we watch them daily.", "Checked daily"],
      ["360 review", "We go through your ads, tracking, website, content and budget, and agree on the next steps.", "In plain words"],
    ],
  },

  blogPage: {
    eyebrow: "Blog",
    title: "Practical Guides |*Ads & Websites*",
    lede: "Short guides from our team on ads, tracking and websites. What works, what to check, and what to ask your agency.",
    empty: "The first articles are on their way. Check back soon, or ask us anything on WhatsApp in the meantime.",
  },

  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    lede: "How we collect, use and protect the information you share with us.",
    updated: "Last updated:",
    updatedValue: "11 November 2026",
    // Each section: heading, then paragraphs; a paragraph that is an array is a bullet list
    sections: [
      {
        h: "Who we are",
        p: [
          "This website is run by PT Blissindo Kreasi Digital (“Bliss Digital”, “we”), Epiwalk Office Suite Lt. 5 Unit A501, Kawasan Rasuna Epicentrum, Jl. HR Rasuna Said, Jakarta Selatan, DKI Jakarta 12940, Indonesia. We handle personal data in line with Indonesia’s Personal Data Protection Law (Law No. 27 of 2022).",
        ],
      },
      {
        h: "What we collect",
        p: [
          "When you send us the contact form, we collect:",
          ["your name and email address", "your WhatsApp number and company website, if you give them", "the service you’re interested in and your message"],
          "When you message us on WhatsApp, by email or by phone, we keep the details you share in that conversation.",
        ],
      },
      {
        h: "How we use it",
        p: [
          "We use your information only to reply to your enquiry, prepare a proposal, and, if you become a client, run the work we agreed. We don’t sell your data, and we don’t add you to a mailing list without asking.",
        ],
      },
      {
        h: "Who else sees it",
        p: [
          "Form submissions are stored with Google, which provides the form and spreadsheet we use. If we work together, people on our team who run your account can see your details. When you visit this site, Google and Meta also receive information about your visit, as described under “Cookies and analytics”. Otherwise, we share data with others only when the law requires it.",
        ],
      },
      {
        h: "How long we keep it",
        p: [
          "We keep enquiries for 180 days, and client records for as long as the law requires for business and tax purposes.",
        ],
      },
      {
        h: "Cookies and analytics",
        p: [
          "This site uses the following tools, which set cookies in your browser when you visit:",
          [
            "Google Analytics 4, loaded through Google Tag Manager and the Google tag, to count visits, see which pages people use, and measure our Google Ads",
            "the Meta Pixel, to measure our ads on Facebook and Instagram",
          ],
          "You can stop or limit this tracking at any time: block or clear cookies in your browser’s settings, use Google’s Analytics opt-out browser add-on (tools.google.com/dlpage/gaoptout), turn off ad personalisation in Google’s My Ad Center (myadcenter.google.com), or change your ad preferences in Meta’s Accounts Center.",
        ],
      },
      {
        h: "Your rights",
        p: [
          "You can ask us to show you the data we hold about you, correct it, or delete it. You can also withdraw your consent at any time. Email admin@blissdigital.id and we will reply within the time the law requires.",
        ],
      },
      {
        h: "Changes to this policy",
        p: ["If we change this policy, we will update the date at the top of this page."],
      },
    ] as { h: string; p: (string | string[])[] }[],
  },

  // Google Ads service page (/services/google-ads). The intro, the three ways,
  // the campaign types and the button come from servicesPage.google.
  googleAdsPage: {
    crumbs: { home: "Home", services: "Services", current: "Google Ads" },
    eyebrow: "Google Ads",
    title: "Google Ads *by a Google Partner*",
    lede: "Bliss Digital is a Google Partner agency in South Jakarta. We plan, build and run Google Ads campaigns for hotels, clinics, food brands, retailers and manufacturers in Jakarta, Bali and across Indonesia. You can hand us the whole account, ask for a one-off review, or have your own team trained.",
    howTitle: "How we run your campaigns",
    tracking: {
      eyebrow: "Tracking First",
      title: "We check the tracking *before we spend*",
      lede: "Google Ads only helps when every sale, lead or booking is counted correctly. Before your budget goes live, we run the same four steps on every account.",
      steps: [
        ["Agree on one goal", "Sales, leads or bookings. Every later decision is measured against it.", "Before setup"],
        ["Check the tracking", "We confirm the goal is recorded in Google Ads and GA4. If we can’t install tracking ourselves, we tell you what we can and can’t see.", "Google Ads and GA4"],
        ["Test one real action", "We send a real form, call or booking through and check that it shows up.", "One test, end to end"],
        ["Turn on the ads", "Only then does the budget start. From launch, we check bids, keywords and ads every day.", "Checked daily"],
      ],
    },
    review: {
      eyebrow: "Monthly 360 Review",
      title: "Results, explained in *plain words*",
      lede: "Every month, we go through your account with you: the ads, and everything that decides whether a click becomes a customer.",
      items: [
        "Ads: which searches, keywords and messages brought results",
        "Tracking: whether every result is still counted correctly",
        "Website: whether visitors can call, chat or book easily",
        "Content: which offers and messages to test next",
        "Budget: where to spend more, and where to stop",
      ],
      note: "When something isn’t working, we tell you early and show you what we’ll change.",
    },
    ownership: {
      title: "Your account stays *yours*",
      text: "Your Google Ads and Google Analytics accounts are set up in your business’s name. You pay ad spend directly to Google, and you can log in at any time. If you stop working with us, the account, its history and its data stay with you.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Google Ads *questions*",
      items: [
        {
          q: "How much does Google Ads management cost?",
          a: [
            "Our fee depends on how you work with us and the size of the account. Your ad budget is separate, and you pay it directly to Google.",
            "You get the full price in a written proposal before you commit.",
          ],
        },
        {
          q: "Is the Google Ads account in my name?",
          a: ["Yes. Your Google Ads and Analytics accounts are in your business’s name. You pay ad spend to Google directly and can log in at any time."],
        },
        {
          q: "Is Bliss Digital a Google Partner?",
          a: ["Yes. Bliss Digital is a Google Partner agency based in South Jakarta. You can check Bliss Digital’s Google Partner status [here](https://www.google.com/partners/agency?id=3691602641)."],
        },
        {
          q: "Should I choose full management, a consultation or training?",
          a: [
            "Choose full management if you want us to run your campaigns every day. Choose a consultation if your team runs Google Ads and wants an expert review with a written action plan. Choose training if you or your team want to learn to run Google Ads yourselves.",
          ],
        },
        {
          q: "Which campaign types do you run?",
          a: ["Search, Performance Max, Display, Demand Gen, YouTube, and Local and Maps campaigns. We pick the mix that fits your goal and budget."],
        },
        {
          q: "How do you report results?",
          a: [
            "We agree on one goal with you first, such as sales, leads or bookings. Then we run a monthly 360 review of your ads, tracking, website, content and budget, and explain the results in plain words.",
          ],
        },
        {
          q: "How much of my time will this take?",
          a: ["Very little. After the first call and the setup, we handle the daily work. We need you for the monthly review and to approve new offers or ad messages."],
        },
      ],
    },
    // Link to this page from the Services overview and the homepage card
    more: "See the full Google Ads service",
    cta: { title: "Spending on Google Ads?", titleEm: "Let’s make it count." },
  },

  // Website service page (/services/website). The long intro, the checklist,
  // the design tags, the photo and the button come from servicesPage.web.
  websitePage: {
    crumbs: { current: "Website Creation" },
    title: "Websites *built to be found*",
    lede: "Bliss Digital plans, writes, designs and builds websites for businesses in Jakarta, Bali and across Indonesia. Every page is built to be found on Google and read by AI tools such as ChatGPT, Gemini and Google AI Overviews.",
    howTitle: "What a new website includes",
    steps: {
      eyebrow: "How a Project Runs",
      title: "Five steps to launch, *every page tested*",
      lede: "We handle every step, and every page is tested on phones and computers before the website goes live.",
      items: [
        ["Plan", "We agree on who the website is for and what visitors should do: call, chat on WhatsApp, book or fill in a form.", "Before any design"],
        ["Write", "We write every page in plain words, using the search words your customers type.", "SEO and GEO"],
        ["Design", "We design each page for phones and computers.", "Phone and desktop"],
        ["Build", "We build fast pages with a clear structure that Google and AI tools can read.", "Fast pages"],
        ["Test and launch", "Every page is tested on phones and computers. GA4 and conversion tracking go live with the website.", "Tracked from day one"],
      ],
    },
    found: {
      eyebrow: "SEO and GEO",
      title: "Found on Google *and in AI answers*",
      lede: "We build every page so Google can rank it and AI tools can read it.",
      items: [
        "Business details marked up, so Google and AI tools know your name, address and services",
        "Fast pages on phones, which Google takes into account when it ranks pages",
        "Headings and short answers that AI tools can quote when someone asks about businesses like yours",
      ],
      boxTitle: "How does AI read *your website now?*",
      boxText: "Run our free AI Readiness Check on your current website. It grades how well Google AI Overviews, Gemini, ChatGPT and Meta AI can read the page, with a fix for each result.",
      boxLink: "Run the free check",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Website *questions*",
      items: [
        {
          q: "How much does a new website cost?",
          a: ["The price depends on the number of pages and what the website needs to do. You get the full price in a written proposal before you commit."],
        },
        {
          q: "What does a new website include?",
          a: [
            "Planning, writing, design and build for every page. Each page is set up to be found on Google and read by AI tools, with a clear path to WhatsApp, booking or a form. GA4 and conversion tracking are set up at launch.",
          ],
        },
        {
          q: "Is SEO included?",
          a: ["Yes. Every page is built to be found on Google, with fast pages, a clear structure and the search words your customers type."],
        },
        {
          q: "Can ChatGPT and Google AI read my website?",
          a: [
            "We set up every page so ChatGPT, Gemini and Google AI Overviews can read it clearly. To see how AI reads your current website, run our free AI Readiness Check.",
          ],
        },
        {
          q: "Do you set up tracking?",
          a: ["Yes. GA4 and conversion tracking are set up at launch, so you can see which visitors call, chat, book or fill in a form."],
        },
        {
          q: "Will the website work on phones?",
          a: ["Yes. Every page is designed for phones and computers, and tested on both before the website goes live."],
        },
      ],
    },
    more: "See the full website service",
    cta: { title: "No website yet, or one nobody visits?", titleEm: "Let’s talk." },
  },

  // Social media service page (/services/social-media). The long intro, the
  // checklist, the platforms and the button come from servicesPage.social.
  socialPage: {
    crumbs: { current: "Social Media" },
    title: "Instagram and TikTok *that stay active*",
    lede: "Bliss Digital runs Instagram and TikTok for hotels, clinics, food brands and retailers in Jakarta, Bali and across Indonesia. One team handles the whole month, and a report at the end shows what worked.",
    howTitle: "What social media management includes",
    steps: {
      eyebrow: "Every Month",
      title: "The same five steps, *every month*",
      lede: "At the end of each month, the report shows how it went.",
      items: [
        ["Plan", "A monthly content plan built around your goals and seasons.", "Monthly plan"],
        ["Write", "Captions and copy in your brand’s voice.", "Your brand’s voice"],
        ["Design", "Posts, carousels and short videos.", "Posts and videos"],
        ["Post and reply", "We schedule and post everything, and reply to comments and messages.", "Scheduled ahead"],
        ["Report", "A monthly report on reach, engagement and what to post next.", "Every month"],
      ],
    },
    report: {
      eyebrow: "Monthly Report",
      title: "What the monthly report *shows*",
      lede: "Every month you see how your accounts did and what we will post next.",
      items: [
        "Reach: how many people saw your posts",
        "Engagement: likes, comments, shares and saves",
        "What worked: the posts and formats that did best",
        "Next month: what to post next, and why",
      ],
      boxTitle: "One team for *ads, website and social*",
      boxText: "The team that runs your social media can also run your Google Ads and build your website, so your message is the same everywhere your customers look.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Social media *questions*",
      items: [
        {
          q: "How much does social media management cost?",
          a: ["The fee depends on how much content you need each month. You get the full price in a written proposal before you commit."],
        },
        {
          q: "Which platforms do you manage?",
          a: ["Instagram and TikTok."],
        },
        {
          q: "Do you reply to comments and messages?",
          a: ["Yes. Replies to comments and messages are part of the monthly work."],
        },
        {
          q: "What does the monthly report show?",
          a: ["Your reach and engagement, which posts did best, and what to post next."],
        },
      ],
    },
    more: "See the full social media service",
    cta: { title: "Accounts gone quiet?", titleEm: "Let’s get them posting again." },
  },

  // Free ROAS Calculator (/tools/roas-calculator): the standard formula only.
  // {n}, {m}, {o}, {v} and {t} are filled in with numbers.
  roas: {
    eyebrow: "ROAS Calculator",
    // Followed by the month the site was last built
    updated: "Updated",
    title: "Are your ads *paying for themselves?*",
    lede: "ROAS (return on ad spend) is how much your ads bring back in sales for every rupiah you spend. Enter your ad spend and the sales it brought in, and this free calculator works out your ROAS. Add your profit margin to see whether your Google or Meta ads make a profit or lose money. If the numbers worry you, we can look at your ads with you.",
    actions: { primary: "Get Help With Your Ads", secondary: "Our Services" },
    private: "Your browser does the math. We don’t see or save your numbers.",
    form: {
      title: "Your numbers",
      spend: "Ad spend",
      spendHint: "What you paid Google or Meta for the period.",
      sales: "Sales from ads",
      salesHint: "Revenue from customers who came through your ads.",
      calcOpen: "Work out the total from your orders",
      calcClose: "Enter the total instead",
      orders: "Orders from ads",
      aov: "Average order value",
      calcLine: "{o} orders × {v} = {t} in sales",
      margin: "Profit margin",
      marginHint: "Optional. What you keep from each sale after product and staff costs. Add it to see your profit.",
      // Shown as greyed-out hints in the empty fields
      placeholders: { spend: "10000000", sales: "40000000", orders: "80", aov: "500000", margin: "25" },
    },
    results: {
      title: "Your Results",
      empty: "Enter your ad spend and sales to see your ROAS.",
      roas: "ROAS",
      roasSub: "Rp{n} in sales for every Rp1 spent on ads",
      breakEven: "Break-even ROAS",
      breakEvenSub: "At a {m}% margin",
      profit: "Profit from ads",
      profitSub: "After the ad spend",
      // One message per result: loss, break-even (profit within 10% of the ad
      // spend either way) or profit; see roasOutcome in src/lib/roas.ts. The
      // button opens WhatsApp with the message below, filled with their numbers
      // ({r} = ROAS, {b} = break-even ROAS). Without a margin, the general button
      // and the shorter message (noMargin) show instead.
      outcome: {
        loss: { text: "Your ads lose money at this margin. We can check where your budget goes and what to fix first.", button: "Check my ads" },
        even: { text: "Your ads cover their cost but make no profit yet. We can find what to change so the same budget brings more sales.", button: "Find ways to improve" },
        profit: { text: "Your ads make a profit. We can check how much more budget they can take and still stay profitable.", button: "Check if I can spend more" },
      },
      whatsapp: "Hi Bliss, I used your ROAS calculator. My ROAS is {r}x and my break-even ROAS is {b}x. Can you help me with my ads?",
      noMargin: { button: "Get help with my ads", whatsapp: "Hi Bliss, I used your ROAS calculator. My ROAS is {r}x. Can you help me with my ads?" },
      newTab: "opens WhatsApp in a new tab",
      addMargin: "Add your profit margin to see if the ads make a profit.",
    },
    explain: {
      title: "How the numbers work",
      lede: "ROAS (return on ad spend) shows how much your ads sell for each rupiah you put in.",
      items: [
        { name: "ROAS", formula: "Sales from ads ÷ ad spend", example: "Rp40,000,000 in sales from Rp10,000,000 of ads is a 4x ROAS." },
        { name: "Break-even ROAS", formula: "1 ÷ profit margin", example: "With a 25% margin, each Rp1 of ads has to bring in Rp4 of sales before you make any money." },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "ROAS questions",
      items: [
        {
          q: "What is a good ROAS?",
          a: [
            "It depends on your profit margin. A good ROAS is one above your break-even ROAS, which is 1 ÷ your margin.",
            "With a 25% margin you need more than 4x. With a 50% margin, more than 2x is enough.",
          ],
        },
        {
          q: "What’s the difference between ROAS and ROI?",
          a: [
            "ROAS compares sales with ad spend. ROI first takes product and staff costs out of your sales, then compares the profit left with what you spent.",
            "At a 25% margin, a 3x ROAS loses money, because every Rp1 of ads brings in Rp3 of sales and only Rp0.75 of profit.",
          ],
        },
        {
          q: "Where do I find my numbers?",
          a: [
            "Ad spend is the Cost column in Google Ads and Amount spent in Meta Ads Manager. Take sales from your shop, booking system or CRM, for the same dates.",
          ],
        },
      ],
    },
    cta: { title: "We’ll check your tracking,", titleEm: "so you can trust these numbers.", button: "Let’s Chat" },
  },

  // Tracking Checker (/tools/tracking-checker). Report text uses {x} slots that
  // src/components/tracking-checker.tsx fills in; the engine is tracking-checker/lib/scan.js.
  tracking: {
    eyebrow: "Tracking Checker",
    // Followed by the month the site was last built
    updated: "Updated",
    title: "Can your website *count your customers?*",
    lede: "Ads learn from the results your website reports back. Enter a page and this free checker shows which tracking tags load (Google Tag Manager, GA4, Google Ads, Meta Pixel and TikTok Pixel), whether Google Ads has a conversion set up, and how visitors can call, chat or send a form.",
    actions: { primary: "Get Your Tracking Checked", secondary: "Our Services" },
    form: {
      label: "Page address",
      placeholder: "yoursite.com/your-page",
      button: "Check My Tracking",
      busy: "Checking…",
      note: "Free. No sign-up. Takes about 10 seconds.",
      chips: "What we check",
    },
    errors: {
      invalid: "Enter a valid website address.",
      scheme: "This tool checks secure sites only. Enter an address that starts with https://.",
      credentials: "Remove the user name and password from the address, then try again.",
      port: "Enter the address without a port number, such as example.com.",
      private: "Enter a public website address. This tool can’t check private or local networks.",
      notFound: "We couldn’t find that website. Check the spelling of the address and try again.",
      timeout: "The site didn’t answer in time. Try again in a moment.",
      certificate: "The site’s security certificate isn’t valid, so we stopped. Browsers show a warning for this site too.",
      refused: "The site’s server didn’t accept the connection. Check that the site is online.",
      connect: "The site closed the connection before sending the page. Try again in a moment.",
      blocked: "The site blocks automated checks like this one, so we couldn’t read it. Send us the address and we’ll check it by hand.",
      redirects: "The address redirects too many times, so we stopped. Try the final address you land on in your browser.",
      status: "The page answered with error {s}. Check the address and try again.",
      notHtml: "That address isn’t a web page. Enter the address of a page on your site.",
      throttled: "One check every 15 seconds, please. Try again shortly.",
      failed: "The check failed. Please try again.",
    },
    report: {
      checked: "Checked {d}",
      read: "Read: the page, {c} Google tag file(s) and {s} site script(s)",
      verdict: {
        secret: { title: "A secret key is exposed. |*Fix this first.*", text: "Anyone who opens your page can copy it. Then work through the rest of the report." },
        noTags: { title: "We found no tracking tags. |*Ads can’t learn from this page.*", text: "Without tags, Google, Meta and TikTok can’t see who visits or who gets in touch, so they can’t find more people like your customers." },
        noConversion: { title: "Ads can see visitors, |*but not every enquiry.*", text: "Your tags load, but Google Ads has no conversion to learn from. Start with the items marked red." },
        problems: { title: "Your tags load, |*with a few things to fix.*", text: "Start with the items marked red, then check the ones marked yellow." },
        clean: { title: "Your tags are in place. |*Test one real enquiry to be sure.*", text: "Everything we can see looks right. The last step is to send one test enquiry and check that each platform records it." },
      },
      tiles: { found: "tags found", problems: "problems to fix", checks: "to check by hand" },
      sections: { tags: "Tracking tags", contact: "Ways to get in touch" },
      status: {
        secret: "Key exposed",
        found: "Found",
        missing: "Not found",
        unclear: "Unclear",
        noConversion: "No conversion",
        twice: "Loads twice",
        several: "{n} IDs",
        legacy: "Old code",
        empty: "Empty message",
        some: "Some empty",
        check: "Check by hand",
      },
      where: { page: "in the page", gtm: "inside Tag Manager", both: "in the page and inside Tag Manager" },
      fixLabel: "Fix:",
      checkLabel: "Check:",
      secrets: {
        title: "Exposed keys",
        intro: "We found a secret key in code that anyone can read. Treat it as already copied.",
        detail: "{preview}, {where}.",
        where: { page: "in the page’s code", gtm: "inside Tag Manager container {file}", script: "in the script file {file}" },
        fix: "Remove it, publish the change, then revoke the key in that platform and create a new one. Keys like this belong on a server, never in a page or Tag Manager.",
        note: "We show only the start and end of each key, so this report doesn’t spread it further.",
        types: {
          metaToken: "Meta access token (Conversions API)",
          ga4Secret: "GA4 Measurement Protocol secret",
          tiktokToken: "TikTok Events API token",
          stripeKey: "Stripe secret key",
          awsKey: "AWS access key",
          privateKey: "Private key",
          slackToken: "Slack token",
          githubToken: "GitHub token",
          sendgridKey: "SendGrid API key",
          openaiKey: "OpenAI API key",
          telegramToken: "Telegram bot token",
          genericSecret: "Access token or secret key",
        },
      },
      tags: {
        gtm: {
          name: "Google Tag Manager",
          found: "Container {ids} loads on this page.",
          read: "We read it to find the tags inside.",
          unread: "We couldn’t read it, so tags set up inside it may be missing from this report.",
          missing: "No Tag Manager container on this page. That’s fine if your tags are added another way.",
        },
        ga4: {
          name: "Google Analytics 4",
          found: "Measurement ID {ids}, {where}.",
          missing: "No GA4 measurement ID found.",
          missingFix: "Install GA4, ideally through Tag Manager, so you can see which visitors become enquiries.",
          legacyFix: "Old Universal Analytics code is still on the page. Google stopped collecting data with it in July 2024, so it can be removed.",
        },
        ads: {
          name: "Google Ads",
          found: "Tag {ids}, {where}, with a conversion set up.",
          noConversion: "Tag {ids} loads, {where}, but we found no conversion action in the page or in Tag Manager.",
          noConversionFix: "Add a Google Ads conversion for your main enquiry, such as a booking, a form or a WhatsApp click, so Google can learn which searches bring customers. Without one, automated bidding can only aim for clicks.",
          missing: "No Google Ads tag found. Only needed if you run Google Ads.",
        },
        meta: {
          name: "Meta Pixel",
          found: "Pixel {ids}, {where}.",
          events: "Sends: {events}.",
          unclear: "Meta’s code is on the page, but we couldn’t find a pixel ID. The pixel may be switched off, or get its ID later.",
          missing: "Not found in the page, Tag Manager or the site’s scripts. Only needed if you advertise on Facebook or Instagram.",
        },
        tiktok: {
          name: "TikTok Pixel",
          found: "Pixel {ids}, {where}.",
          events: "Sends: {events}.",
          unclear: "TikTok’s code is on the page, but we couldn’t find a pixel ID. The pixel may be switched off, or get its ID later.",
          missing: "Not found in the page, Tag Manager or the site’s scripts. Only needed if you advertise on TikTok.",
        },
        twiceFix: "{ids} loads twice, in the page and inside Tag Manager, which can count every visit twice. Keep one, usually the one in Tag Manager.",
        severalFix: "{n} different IDs load on this page. That’s fine if they belong to different accounts on purpose. Otherwise, remove the ones you don’t use.",
        unclearFix: "Open the page with Meta Pixel Helper or TikTok Pixel Helper (free browser extensions) to see whether the pixel fires.",
      },
      contact: {
        none: "We found no phone link, WhatsApp link or form on this page. Visitors need an easy way to get in touch before any enquiry can be counted.",
        phone: {
          name: "Tap-to-call phone number",
          found: "{n} link(s), to {numbers}.",
          missing: "No tap-to-call link. On phones, a number people can tap gets more calls.",
        },
        whatsapp: {
          name: "WhatsApp button",
          yes: "{n} link(s) to {numbers}, with a message filled in.",
          some: "{n} links to {numbers}. Some fill in a message and some open an empty chat.",
          no: "{n} link(s) to {numbers}, with no message filled in.",
          noFix: "Add a short pre-filled message, like “Hi, I’d like to ask about prices”. People start the chat faster, and you can tell which chats came from the website.",
          unknown: "{n} short link(s). We can’t see the message behind them.",
          script: "A WhatsApp chat button is added by a script.",
          missing: "No WhatsApp link found.",
        },
        forms: {
          name: "Enquiry form",
          found: "{n} form(s) on this page.",
          embedded: "{names} form embedded on this page.",
          missing: "No enquiry form on this page.",
        },
        counted: {
          name: "Is each enquiry counted?",
          text: "We can see the buttons and forms, but not whether a click or a sent form reaches Google Ads, GA4, Meta or TikTok. That only shows when someone uses them.",
          fix: "Send one test enquiry and confirm it appears in Google Ads, GA4 and your pixels’ event tools.",
        },
      },
      limits: {
        title: "What this check can’t see",
        consent: "Tags that load only after a visitor accepts cookies. This page has a cookie banner, so some tags may be waiting for consent.",
        consentGeneric: "Tags that load only after a visitor accepts cookies.",
        platform: "Pixels added through {platform} apps, which load after the page opens.",
        apps: "Tags an app or plugin adds after the page opens, as Shopify, Wix and similar builders do.",
        server: "Server-side tracking, such as Meta’s Conversions API, TikTok’s Events API or server-side Tag Manager.",
        fire: "Whether events actually fire. We read the code; we don’t click your buttons.",
        lateLoad: "This page builds most of its content with JavaScript, and we found no tags in its code. They may be added after the page opens. Test with Google Tag Assistant, Meta Pixel Helper or TikTok Pixel Helper.",
      },
      cta: {
        text: "Want certainty? We’ll test your tracking with one real enquiry and show you what each platform records.",
        button: "Send This Report on WhatsApp",
        whatsapp: "Hi Bliss, I checked {url} with your Tracking Checker: {f} of 5 tags found and {p} problem(s) to fix. Can you check my tracking?",
        again: "Check another page",
        newTab: "opens WhatsApp in a new tab",
      },
    },
    faq: {
      eyebrow: "FAQ",
      title: "Tracking questions",
      items: [
        {
          q: "Is it safe to check my website?",
          a: ["Yes. The checker downloads your page the way a browser does. It doesn’t log in, change anything or send forms, and we don’t keep a copy of the report."],
        },
        {
          q: "Is it a problem that the report shows my tag and pixel IDs?",
          a: [
            "No. Tag and pixel IDs are written into every page so browsers can send data, and anyone can see them with “View page source”. They say where data goes, but they don’t give access to your accounts.",
            "What must stay hidden are server keys, such as a Conversions API access token. If one is in your page or Tag Manager, the report warns you.",
          ],
        },
        {
          q: "It says a tag is missing, but I installed it. Why?",
          a: [
            "Some tags only load after a visitor accepts cookies, or are added by an app after the page opens. The checker reads the page’s code without running it, so it can miss those.",
            "To test the live page, use Google Tag Assistant, Meta Pixel Helper or TikTok Pixel Helper. They are free browser extensions.",
          ],
        },
        {
          q: "What is a Google Ads conversion, and why does it matter?",
          a: [
            "A conversion is the action you want from a visitor, such as a booking, a sent form or a WhatsApp chat. When Google Ads records it, it learns which searches and ads bring customers.",
            "Without a conversion, automated bidding can only aim for clicks, and you can’t see what your budget actually brings in.",
          ],
        },
        {
          q: "Do I need all five tags?",
          a: [
            "No. For Google Ads you need GA4 and a Google Ads tag with a conversion. The Meta and TikTok pixels only matter if you advertise there. Tag Manager is optional, but it keeps all your tags in one place.",
          ],
        },
      ],
    },
    cta: { title: "Stop paying for clicks you can’t count.", titleEm: "We’ll set up the tracking that does.", button: "Let’s Chat" },
  },

  // Placeholder for sections that aren't ready (see src/lib/launch.ts)
  comingSoon: {
    badge: "Coming Soon",
    home: "Back to Home",
    contact: "Let’s Chat",
    cases: {
      title: "Case studies are *coming soon*",
      text: "We’re writing up real results from the brands we work with. In the meantime, we’re happy to walk you through them on a call.",
    },
    blog: {
      title: "Our blog is *coming soon*",
      text: "Plain-word guides on ads, tracking and websites are on the way. Have a question now? Ask us directly.",
    },
  },

  notFound: {
    title: "Page Not Found",
    text: "This page may have moved, or the link has a typo.",
    home: "Back to Home",
    contact: "Contact Us",
  },
};

export type Dictionary = typeof en;
