/**
 * ALL site content and settings live in this file.
 * Re-skinning for a new firm = edit this file, swap the photos in
 * src/assets/photos/, and adjust the design tokens at the top of
 * src/styles/global.css. Nothing else should need touching.
 */

export const site = {
  // ---------------------------------------------------------------
  // Firm identity
  // ---------------------------------------------------------------
  name: "Calder & Rowe",
  legalName: "Calder & Rowe Chartered Accountants",
  town: "Stockport",
  phone: "0161 496 0842",
  phoneHref: "tel:+441614960842",
  email: "hello@calderandrowe.co.uk",
  // Address is split so the JSON-LD and the display string both
  // come from one place.
  addressStreet: "4 St Petersgate",
  addressPostcode: "SK1 1EB",
  get address() {
    return `${this.addressStreet}, ${this.town} ${this.addressPostcode}`;
  },
  hours: "Monday to Friday, 9am to 5pm",
  foundedYear: 2011,
  companyNumber: "07651243",

  // ---------------------------------------------------------------
  // Integrations. Leave blank for demo behaviour.
  // formspreeEndpoint: e.g. "https://formspree.io/f/abcdwxyz"
  // cloudflareAnalyticsToken: from the Cloudflare Web Analytics dashboard
  // ---------------------------------------------------------------
  formspreeEndpoint: "https://formspree.io/f/xpqgvkep",
  cloudflareAnalyticsToken: "f1af168f27bf4001a6907df6176c0614",

  // Canonical URL once deployed, used for og tags and JSON-LD.
  url: "https://calder-rowe-demo.kylebriars.workers.dev",

  // ---------------------------------------------------------------
  // SEO
  // ---------------------------------------------------------------
  seo: {
    title: "Accountants in Stockport | Calder & Rowe Chartered Accountants",
    description:
      "Chartered accountants in Stockport for sole traders, landlords and small limited companies. Fixed fees agreed up front, free first consultation. We deal with HMRC so you don't have to.",
  },

  // ---------------------------------------------------------------
  // Top navigation. Anchor links to the sections below; the "/#id"
  // form (rather than "#id") means they also work from the privacy
  // page, which shares this header.
  // ---------------------------------------------------------------
  nav: [
    { label: "Services", href: "/#services" },
    { label: "Who we help", href: "/#who-we-help" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Fees", href: "/#fees" },
  ],

  // ---------------------------------------------------------------
  // Hero
  // ---------------------------------------------------------------
  hero: {
    headline: "Chartered accountants for sole traders and small limited companies in Stockport",
    subline:
      "Fixed fees agreed in writing before we start. Ask us anything, however small. We've been looking after Stockport businesses since 2011.",
    primaryCta: "Book a free consultation",
    // Quiet credentials line under the CTAs, instead of a separate
    // trust-bar band.
    credentials: [
      "ICAEW chartered accountants",
      "Registered HMRC agents",
      "Free first consultation",
    ],
    photo: {
      file: "hero.jpg",
      alt: "The Calder & Rowe office in Stockport, a tidy desk with a laptop and paperwork",
    },
  },

  // ---------------------------------------------------------------
  // Services (4 cards)
  // ---------------------------------------------------------------
  services: [
    {
      title: "Self Assessment",
      body: "Your tax return done properly and filed on time. We tell you what you owe well before January and claim every allowance you're due.",
    },
    {
      title: "Bookkeeping & VAT",
      body: "Tidy books without the shoebox of receipts. We work in Xero, QuickBooks and FreeAgent, and everything we do is Making Tax Digital ready.",
    },
    {
      title: "Payroll",
      body: "Everyone paid right and on time each month, whether that's one director or a team of twenty. Pensions and HMRC submissions included.",
    },
    {
      title: "Limited company accounts & tax",
      body: "Year end accounts and Corporation Tax done properly, with straight advice on the best way to pay yourself.",
    },
  ],

  // ---------------------------------------------------------------
  // Who we help (replaces the trades photo gallery)
  // ---------------------------------------------------------------
  whoWeHelp: {
    intro: "Most of our clients are one person or one family deep in their business. We know the questions before you ask them.",
    groups: [
      {
        title: "Sole traders",
        body: "From plumbers to wedding photographers. We sort the books and the return, and there's no such thing as a daft question.",
      },
      {
        title: "Landlords",
        body: "One property or a dozen. Making Tax Digital has now arrived for many landlords, and we'll get you set up on the right software before the penalties start.",
      },
      {
        title: "Contractors & CIS",
        body: "We track and reclaim your CIS deductions, and explain IR35 in a way that actually makes sense.",
      },
      {
        title: "Small limited companies",
        body: "Directors of companies up to about twenty staff. One person who actually knows your business, looking after the whole lot.",
      },
    ],
  },

  // ---------------------------------------------------------------
  // Client quotes (invented, plausible). Rather than one reviews
  // block, proof is woven through the page: a full-width pull quote
  // after services, a short one closing Who we help, and a final
  // nudge beside the contact form.
  // ---------------------------------------------------------------
  quotes: {
    band: {
      quote:
        "I rang in a panic two weeks before the January deadline. My return was filed within the week and the bill was exactly what they quoted on the phone.",
      name: "Priya",
      detail: "café owner, Heaton Moor",
    },
    whoWeHelp: {
      quote:
        "They quietly sorted out a VAT mess my old accountant had left behind. They were really patient explaining it all to me.",
      name: "Dan",
      detail: "electrician, Hazel Grove",
    },
    contact: {
      quote:
        "One fixed invoice a month covers the bookkeeping, the payroll, the lot. When I ring with a question I get a straight answer, usually the same day.",
      name: "Mark",
      detail: "joinery firm director, Bramhall",
    },
  },

  // ---------------------------------------------------------------
  // How it works (3 steps)
  // ---------------------------------------------------------------
  howItWorks: [
    {
      title: "A free chat about your situation",
      body: "Phone, video or a brew at our Stockport office. We'll take an honest look at what you need, and you can walk away if it's not for you.",
    },
    {
      title: "A fixed fee quote in writing",
      body: "You know exactly what it costs before we start. The price we quote is the price you pay.",
    },
    {
      title: "We handle HMRC, you run your business",
      body: "We track every deadline and deal with every HMRC letter. If something official lands on your doormat, forward it to us and get on with your day.",
    },
  ],

  // ---------------------------------------------------------------
  // Fees / reassurance
  // ---------------------------------------------------------------
  fees: {
    heading: "Straight talk about fees",
    points: [
      {
        title: "Fixed monthly fees, agreed in writing",
        body: "You get the full price before any work starts. Sole trader packages from £39 a month, limited companies from £95.",
      },
      {
        title: "Calls and emails are included",
        body: "There is no clock running. Ring as often as you like, it never adds a penny to your bill.",
      },
      {
        title: "No surprise invoices, ever",
        body: "If your needs change we agree a new fee first, in writing, with notice. Fees are reviewed once a year and never mid-job.",
      },
      {
        title: "Already have an accountant?",
        body: "Switching is easier than you'd think. You sign one letter and we handle the whole handover with your old firm.",
      },
    ],
    partnerQuote:
      "Nobody should be scared to ring their accountant. The meter is never running here.",
    partnerName: "Michael Calder",
    partnerRole: "Partner",
    photo: {
      file: "portrait.jpg",
      alt: "Michael Calder, partner at Calder & Rowe",
    },
  },

  // ---------------------------------------------------------------
  // Coverage (local SEO, real town names in text). Rendered inside
  // the contact section rather than as its own block; the towns
  // array also feeds the JSON-LD areaServed.
  // ---------------------------------------------------------------
  coverage: {
    heading: "Where we work",
    body: "Our office is on St Petersgate in Stockport town centre, five minutes from the station. We look after businesses in Cheadle, Bramhall, Marple, Hazel Grove, Poynton, Romiley and Heaton Moor, plus plenty across the UK we've never met in person. Phone, email and video suit us fine.",
    towns: [
      "Stockport",
      "Cheadle",
      "Bramhall",
      "Marple",
      "Hazel Grove",
      "Poynton",
      "Romiley",
      "Heaton Moor",
    ],
    photo: {
      file: "office.jpg",
      alt: "Meeting room at the Calder & Rowe office on St Petersgate, Stockport",
    },
  },

  // ---------------------------------------------------------------
  // Contact / booking
  // ---------------------------------------------------------------
  contact: {
    heading: "Book your free consultation",
    body: "Tell us a little about your business and we'll come back to you within one working day, usually from Michael or Eleanor directly. Prefer to talk? Give us a ring and you'll get straight through to one of us.",
    businessTypes: [
      "Sole trader",
      "Limited company",
      "Landlord",
      "Contractor / CIS",
      "Something else",
    ],
    privacyNote:
      "We only use your details to reply to your enquiry. Nothing goes on a marketing list. ",
    // Shown when no Formspree endpoint is configured.
    demoNotice:
      "This is a demo site, so the form isn't connected. On a live site your message would land straight in the firm's inbox.",
    thankYou: "Thanks, we've got your message. We'll be in touch within one working day.",
  },

  // ---------------------------------------------------------------
  // Footer
  // ---------------------------------------------------------------
  legal: {
    line: "Calder & Rowe Chartered Accountants Ltd is registered in England and Wales, company no. 07651243.",
    registeredOffice: "Registered office: 4 St Petersgate, Stockport SK1 1EB.",
  },
  credit: "Demo site by Kyle Briars",
};

export type Site = typeof site;
