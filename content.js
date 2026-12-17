// All the text on the site lives in this one file.
// Edit it here and the whole portfolio updates.

export const profile = {
  name: "Saif Ullah Habib Awan",
  // The live address of the site, used for SEO (canonical URL, sitemap,
  // social previews). Change it if you move to a custom domain.
  siteUrl: "https://saifullahhabib.github.io",
  title: "Organic Growth Lead & CRO Strategist",
  subtitle: "Technical SEO, GEO & AEO Expert",
  // Job titles recruiters search for. Used in the schema (one Occupation
  // per role). Not shown on the page. Edit freely.
  targetRoles: [
    "Senior SEO Specialist",
    "SEO Lead",
    "SEO Manager",
    "Technical SEO Specialist",
    "E-commerce SEO Specialist",
    "E-commerce SEO Team Lead",
    "Shopify SEO Specialist",
    "SaaS SEO Expert",
    "Local SEO Expert",
    "GEO Specialist",
    "AI Search (AEO) Specialist",
    "SEO Strategist",
    "SEO Consultant",
  ],
  // The page title and description shown in Google results.
  seoTitle: "Senior SEO Specialist & GEO Specialist | Saif Ullah Habib Awan",
  seoDescription:
    "Senior SEO Specialist and SEO Lead with 7+ years in technical, e-commerce and AI search (GEO) SEO. Open to remote SEO roles and projects worldwide.",
  location: "Islamabad, Pakistan",
  email: "saifullahawantech@gmail.com",
  linkedin: "https://www.linkedin.com/in/saifullahhabib/",
  linkedinLabel: "linkedin.com/in/saifullahhabib",
  // Put your resume PDF in the /public folder with this exact name.
  resumeFile: "Saif-Ullah-Habib-Awan-Senior-SEO-GEO-Specialist-Resume.pdf",
  // Your photo: put a square image in /public (for example photo.jpg) and
  // write its name here, like photo: "photo.jpg". Leave empty to show initials.
  photo: "",
  initials: "SA",
  yearsExperience: "7+",
  aiAnswer:
    "Saif Ullah Habib Awan is an SEO and performance marketer with 7+ years across B2B, B2C and D2C brands. He grows revenue through technical SEO, CRO and CTR work, and helps brands get cited by AI search through GEO, AEO and LLM visibility.",
  summary:
    "I help brands rank in search and get recommended by AI. My work connects technical SEO, content and conversion optimization to the numbers a business cares about: leads, sales and revenue. I automate SEO workflows and reporting, and I have led SEO teams across e-commerce, SaaS, e-learning and local services.",
};

// The "Career impact" section.
// - stats: the big animated numbers at the top. Edit or add one any time.
//   A stat can also have `chips` (shown under it) or `groups` (a popover).
// - The career trajectory chart is drawn from the `experience` list below:
//   add a new job there with a `highlight` and it appears on the chart.
// - industries / surfaces: the tag lists at the bottom.
// Tools shown in the "tools used hands-on" popover, in groups.
// The big number on that stat is counted from this list automatically.
const toolGroups = [
  {
    name: "SEO",
    items: [
      "Google Search Console", "Bing Webmaster Tools", "PageSpeed Insights",
      "Ahrefs", "Semrush", "Screaming Frog", "Moz",
    ],
  },
  {
    name: "Analytics and CRO",
    items: ["GA4", "Google Tag Manager", "Looker Studio", "Hotjar", "Microsoft Clarity", "HubSpot"],
  },
  {
    name: "E-commerce, ads and automation",
    items: [
      "Google Merchant Center", "Microsoft Merchant Center", "Google Ads",
      "n8n", "Python", "BigQuery",
    ],
  },
];

export const career = {
  heading: "A career built on search growth",
  intro:
    "Seven years, seven roles, one direction: from SEO intern to senior strategist, growing traffic, rankings and revenue along the way.",
  stats: [
    { value: 7, suffix: "+", label: "years in SEO and digital marketing" },
    {
      value: 8,
      suffix: "",
      label: "CMS and JavaScript platforms optimized",
    },
    {
      value: toolGroups.reduce((n, g) => n + g.items.length, 0),
      suffix: "",
      label: "SEO, analytics and automation tools used hands-on",
      // Shown in a popover on hover, keyboard focus or tap.
      groups: toolGroups,
    },
    { value: 8, suffix: "", label: "industries across B2B, B2C and D2C" },
  ],
  industries: [
    "SaaS", "E-commerce", "E-learning", "Local services",
    "Marketplaces", "IT services", "Agencies", "Transportation",
  ],
  surfaces: [
    "Google organic", "Local & Maps", "Merchant Center", "Google Ads",
    "App stores", "ChatGPT", "Gemini", "Perplexity", "Copilot",
    "AI Overviews", "AI Mode",
  ],
};

// Detailed stories behind the biggest results.
export const caseStudies = [
  {
    client: "Zeunex",
    kind: "US e-commerce store on Magento",
    problem:
      "A 357-product cable store with Magento’s technical SEO limits, malware-affected links hurting ads and SEO, and no clear view of AI search traffic.",
    work: [
      "Rebuilt the Google Merchant Center XML feed and product data.",
      "Fixed URL structure, multiple sitemaps, indexing, duplication and crawl budget.",
      "Cleaned malware-affected links and rebuilt internal linking and anchor text.",
      "Structured content for GEO and AEO, backed by Product and Organization schema.",
      "Measured AI assistant traffic as its own GA4 channel.",
      "Directed a content writer, graphic designer and web developer.",
    ],
    outcome: [
      "94% of active users from organic search, 110K+ users in total",
      "$25.9K revenue from organic search",
      "99.4% Merchant Center approval and the Top Quality Store badge",
      "AI assistant visitors were the highest-engagement channel (1m 01s per session)",
    ],
  },
  {
    client: "Illumeo",
    kind: "US e-learning (LMS) platform",
    query: "cpa cpe courses",
    rank: "#2",
    problem:
      "A course platform that needed more buyer-intent traffic and a way to prove SEO’s value beyond rankings.",
    work: [
      "Targeted commercial and transactional course keywords.",
      "Built pillar pages and topic clusters around CPE credit types (NASBA, SHRM, HRCI, ISACA).",
      "Tracked SEO-driven demo bookings, subscription comparisons and catalog requests in HubSpot.",
      "Tested landing pages with Hotjar and improved Google Ads landing pages for Quality Score.",
    ],
    outcome: [
      "US ranking keywords grew from 5.4K to 6.2K (+15%) in 6 months",
      "“CPA CPE courses” ranked #2",
    ],
  },
  {
    client: "RecruitBPM",
    kind: "B2B SaaS, applicant tracking software",
    query: "ats features",
    rank: "#1",
    problem: "A SaaS product competing for high-intent software searches.",
    work: [
      "Ran full-funnel SEO on demo, trial and pricing keywords.",
      "Optimized landing pages for conversion and Core Web Vitals.",
      "Built high-authority backlinks through digital PR, communities and review platforms.",
      "Set up GTM, GA4 and Search Console for conversion tracking.",
    ],
    outcome: [
      "#1 for “applicant tracking system”, “ats features” and “talent acquisition roadmap”",
    ],
  },
  {
    client: "Fresh Tracks Transportation",
    kind: "US local transportation",
    query: "keystone to breckenridge",
    rank: "#1",
    problem: "A local shuttle company that needed to win city-to-city route searches.",
    work: [
      "Ran local SEO: NAP, citations and Google Maps.",
      "Built high-authority backlinks.",
      "Created high-converting landing pages for route keywords.",
    ],
    outcome: [
      "9.1K monthly organic visits and a 25% US traffic share",
      "#1 for routes such as “breckenridge to vail” and “shuttle from denver airport to keystone”",
    ],
  },
  {
    client: "Tripvantura",
    kind: "Tours and activities store on Shopify (Dubai and Turkey), remote",
    problem:
      "A brand-new Shopify travel store that needed a search-friendly structure for trips and tours across Dubai and Turkey, in more than one language, before it could compete for tour searches.",
    work: [
      "Planned the semantic site structure: collections by destination, city and tour type.",
      "Researched keywords for collection and tour pages, and mapped them to the structure.",
      "Listed trips and tours across Dubai and Turkey with search-friendly titles, descriptions and URLs.",
      "Set up multilingual tour listings so each language version could rank on its own.",
      "Fixed technical SEO issues on the Shopify store before and during launch.",
      "Built a guest post outreach list for link building.",
    ],
    outcome: [
      "19.7K ranking keywords by December 2024, 1,040 of them on page one",
      "142 keywords in the top 3 positions",
    ],
  },
];

export const experience = [
  {
    role: "Senior SEO & AI Visibility Strategist (SEO Developer)",
    short: "Senior SEO & AI Strategist",
    // Shown on the career trajectory chart: a real number (`figure`) and a
    // line of `text`. Roles without a highlight are left off the chart.
    highlight: { figure: "94%", text: "of 110K+ users from organic search, $25.9K revenue" },
    company: "Zeunex",
    dates: "Aug 2025 – Present",
    note: "E-commerce SEO, GEO and AEO, Merchant Center, Google Ads search, team direction.",
  },
  {
    role: "SEO Team Lead",
    short: "SEO Team Lead",
    highlight: { figure: "15+", text: "e-commerce products led across 4 platforms" },
    company: "Uforia Infotech",
    dates: "Oct 2023 – Jul 2025",
    note: "Led SEO for 15+ e-commerce marketplace products across Shopify, WordPress, Magento and PrestaShop.",
  },
  {
    role: "SEO Analyst",
    short: "SEO Analyst",
    highlight: { figure: "+15%", text: "US ranking keywords in 6 months" },
    company: "Illumeo",
    dates: "Apr 2023 – Sep 2023",
    note: "E-learning SEO, topic clusters, HubSpot conversion tracking, CRO with Hotjar.",
  },
  {
    role: "Search Engine Optimisation Expert",
    short: "SEO Expert",
    company: "NCRI BPO Services",
    dates: "Oct 2022 – Apr 2023",
    note: "Local SEO for NCRI Canada, technical audits with Micronox, schema and video SEO.",
  },
  {
    role: "Digital Marketing Executive",
    short: "Digital Marketing Exec.",
    highlight: { figure: "#1", text: "rankings for multiple high-intent B2B SaaS keywords" },
    company: "RecruitBPM",
    dates: "Feb 2021 – Sep 2022",
    note: "Full-funnel B2B SaaS SEO, landing page CRO, digital PR and analytics setup.",
  },
  {
    role: "Search Engine Optimisation Executive",
    short: "SEO Executive",
    highlight: { figure: "9.1K", text: "monthly organic visits for a local brand" },
    company: "Hybrid IT Services",
    dates: "Sep 2019 – Jan 2021",
    note: "SEO for local and SaaS clients, including NEMT Cloud Dispatch and Fresh Tracks Transportation.",
  },
  {
    role: "SEO Intern",
    short: "SEO Intern",
    company: "Direct2Success",
    dates: "Feb 2019 – Aug 2019",
    note: "On-page SEO and link building for e-commerce and local clients.",
  },
];

export const expertise = [
  {
    area: "Technical SEO",
    items:
      "Site audits, crawl and indexation, crawl budget, canonicals, faceted navigation, JavaScript rendering, Core Web Vitals, log files, hreflang, AI crawler access",
  },
  {
    area: "AI search (GEO and AEO)",
    items:
      "AI visibility tracking across ChatGPT, Gemini, Perplexity, Copilot, AI Overviews and AI Mode; entity SEO, E-E-A-T, answer-first content",
  },
  {
    area: "Structured data",
    items: "JSON-LD at template level: Product, Offer, Review, Organization, LocalBusiness, FAQ",
  },
  {
    area: "Content and authority",
    items:
      "Keyword clustering, intent mapping, programmatic SEO, topical authority, digital PR, white-hat link building",
  },
  {
    area: "Analytics and CRO",
    items:
      "Funnels, event tracking, heatmaps (Hotjar, Clarity), attribution, GA4, GTM, Looker Studio, HubSpot",
  },
  {
    area: "E-commerce and feeds",
    items: "Google and Microsoft Merchant Center, XML product feeds, free listings, Top Quality Store",
  },
  {
    area: "Paid search",
    items: "Google Ads search campaigns, conversion tracking, landing pages for Quality Score",
  },
  {
    area: "Automation",
    items: "n8n workflows, Python, SQL and BigQuery, LLM-assisted content workflows, automated reporting",
  },
  {
    area: "Platforms",
    items:
      "Shopify, Magento, WordPress, Drupal, React, Next.js; Search Console, Ahrefs, Semrush, Screaming Frog",
  },
];

export const credentials = [
  { name: "Google Analytics Certification", issuer: "Google", year: "2022" },
  { name: "SEO Fundamentals Certification", issuer: "Semrush Academy", year: "2022" },
  { name: "Google Tag Manager Certification", issuer: "Google", year: "2023" },
  {
    name: "Google Ads Diploma",
    issuer: "Alison",
    year: "2026",
    // Optional: a verification link makes the card clickable; score is shown under it.
    url: "https://alison.com/verify/d20a1fce92",
    score: "88%",
  },
  { name: "BS in Software Engineering", issuer: "COMSATS University", year: "2015–2019" },
];

// Screenshots from real dashboards. Client URLs, account names and
// product names are blurred. Files live in /public/proof.
export const proof = [
  {
    file: "ga4-acquisition.webp",
    title: "Organic search drives 94% of users",
    caption: "GA4 traffic acquisition, Zeunex e-commerce store, Aug 2025 \u2013 Nov 2026.",
    project: "Zeunex",
  },
  {
    file: "mc-products.webp",
    title: "355 of 357 products approved",
    caption: "Google Merchant Center: 99.4% approval and the Top Quality Store badge.",
    project: "Zeunex",
  },
  {
    file: "mc-quality.webp",
    title: "Exceptional store quality score",
    caption: "Google Merchant Center quality score, United States.",
    project: "Zeunex",
  },
  {
    file: "ga4-business-profile.webp",
    title: "1K+ Google Business Profile interactions",
    caption: "868 direction requests, 126 website clicks and 40 calls.",
    project: "Zeunex",
  },
  {
    file: "illumeo-apr-2023.webp",
    title: "Start: 5.4K US keywords",
    caption: "April 2023, the month I joined Illumeo. Domain blurred.",
    project: "Illumeo",
  },
  {
    file: "illumeo-sep-2023.webp",
    title: "End: 6.2K US keywords",
    caption: "September 2023, six months later. Domain blurred.",
    project: "Illumeo",
  },
  {
    file: "illumeo-ga4-channels.webp",
    title: "300K+ sessions, 80.6K from organic search",
    caption: "GA4 traffic acquisition for Illumeo, June 2023 to May 2024: organic search drove 26.8% of sessions. My SEO work there ran April to September 2023.",
    project: "Illumeo",
  },
  {
    file: "illumeo-organic-impressions.webp",
    title: "100K+ Google impressions per top page",
    caption: "Organic Google Search impressions by landing page for Illumeo, from GA4 with Search Console.",
    project: "Illumeo",
  },
  {
    file: "recruitbpm-keywords.webp",
    title: "#1 for ATS keywords",
    caption: "Top organic keywords for RecruitBPM. Brand term blurred.",
    project: "RecruitBPM",
  },
  {
    file: "freshtracks-jan-2021.webp",
    title: "9.1K monthly organic visits",
    caption: "January 2021, a 25% US traffic share. Domain blurred.",
    project: "Fresh Tracks",
  },
  {
    file: "freshtracks-rankings.webp",
    title: "#1 for city-to-city routes",
    caption: "Organic rankings for route keywords. Page URLs blurred.",
    project: "Fresh Tracks",
  },
  {
    file: "tripvantura-semrush-sep-2024.webp",
    title: "19.9K monthly organic visits",
    caption: "Semrush Domain Overview for Tripvantura, September 2024.",
    project: "Tripvantura",
  },
  {
    file: "tripvantura-serp-dec-2024.webp",
    title: "19.7K ranking keywords, 1,040 on page one",
    caption: "Semrush SERP positions for Tripvantura on December 10, 2024.",
    project: "Tripvantura",
  },
  {
    file: "tripvantura-drive-files.webp",
    title: "My working files for the project",
    caption: "SEO strategy, collections keyword research, keyword list and guest post outreach, Oct to Nov 2024.",
    project: "Tripvantura",
  },
];

// Tools shown in the scrolling strip.
export const tools = [
  "Google Search Console", "GA4", "Google Tag Manager", "Looker Studio", "Google Merchant Center",
  "Google Ads", "HubSpot", "Hotjar", "Microsoft Clarity", "Ahrefs", "Semrush", "Screaming Frog",
  "n8n", "Python", "BigQuery", "Shopify", "Magento", "WordPress", "Next.js",
];
