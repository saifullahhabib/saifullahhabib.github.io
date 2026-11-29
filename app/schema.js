import { profile, experience, expertise, credentials, caseStudies } from "../content";

// Structured data (JSON-LD) for search engines and AI assistants.
// Everything is built from content.js, so it stays in sync with the page.
// Test it at https://search.google.com/test/rich-results and
// https://validator.schema.org after each deploy.

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const pageUrl = `${profile.siteUrl}${base}/`;

const ids = {
  person: `${pageUrl}#person`,
  website: `${pageUrl}#website`,
  page: `${pageUrl}#profilepage`,
  cases: `${pageUrl}#case-studies`,
};

// "Senior SEO & AI Visibility Strategist (SEO Developer)" -> without the bracket.
const cleanRole = (role) => role.replace(/\s*\(.*\)$/, "");

// Skills: the expertise area names plus every item listed under them.
const skills = Array.from(
  new Set(
    expertise.flatMap((x) => [x.area, ...x.items.split(/[,;]\s*/)]).map((s) => s.trim()).filter(Boolean)
  )
);

const current = experience[0];
const pastEmployers = Array.from(new Set(experience.slice(1).map((e) => e.company)));

const degree = credentials.find((c) => /^BS|^BSc|^MS|^MBA|Bachelor|Master/i.test(c.name));
const certificates = credentials.filter((c) => c !== degree);

const imageUrl = profile.photo ? `${pageUrl}${profile.photo}` : `${pageUrl}og-image.png`;

const person = {
  "@type": "Person",
  "@id": ids.person,
  name: profile.name,
  url: pageUrl,
  image: { "@type": "ImageObject", url: imageUrl },
  description: profile.aiAnswer,
  jobTitle: [profile.title, profile.subtitle],
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  homeLocation: { "@type": "City", name: "Islamabad", containedInPlace: { "@type": "Country", name: "Pakistan" } },
  sameAs: [profile.linkedin, "https://github.com/saifullahhabib"],
  worksFor: { "@type": "Organization", name: current.company },
  hasOccupation: {
    "@type": "Occupation",
    name: profile.title,
    // O*NET-SOC code for search marketing strategists.
    occupationalCategory: "13-1161.01 Search Marketing Strategists",
    description: profile.summary,
    occupationLocation: { "@type": "City", name: "Islamabad" },
    skills: skills.join(", "),
    experienceRequirements: `${profile.yearsExperience} years`,
  },
  knowsAbout: [
    "Search Engine Optimization",
    "Generative Engine Optimization",
    "Answer Engine Optimization",
    "AI search visibility",
    "Large language model optimization",
    "Conversion Rate Optimization",
    "Click-through rate optimization",
    ...skills,
  ].filter((v, i, a) => a.indexOf(v) === i),
  alumniOf: [
    ...(degree ? [{ "@type": "CollegeOrUniversity", name: degree.issuer }] : []),
    ...pastEmployers.map((name) => ({ "@type": "Organization", name })),
  ],
  hasCredential: [
    ...(degree
      ? [
          {
            "@type": "EducationalOccupationalCredential",
            name: degree.name,
            credentialCategory: "degree",
            educationalLevel: "Bachelor's degree",
            recognizedBy: { "@type": "CollegeOrUniversity", name: degree.issuer },
          },
        ]
      : []),
    ...certificates.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: c.issuer },
      ...(/^\d{4}$/.test(c.year) ? { dateCreated: c.year } : {}),
    })),
  ],
};

const website = {
  "@type": "WebSite",
  "@id": ids.website,
  url: pageUrl,
  name: profile.name,
  description: `Portfolio of ${profile.name}, ${profile.title}.`,
  inLanguage: "en",
  publisher: { "@id": ids.person },
  author: { "@id": ids.person },
};

const caseList = {
  "@type": "ItemList",
  "@id": ids.cases,
  name: "SEO case studies",
  itemListElement: caseStudies.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: `${c.client}: SEO case study`,
      about: { "@type": "Organization", name: c.client, description: c.kind },
      description: `${c.problem} Results: ${c.outcome.join("; ")}.`,
      abstract: c.work.join(" "),
      author: { "@id": ids.person },
      url: `${pageUrl}#case-studies`,
      inLanguage: "en",
    },
  })),
};

const page = {
  "@type": "ProfilePage",
  "@id": ids.page,
  url: pageUrl,
  name: `${profile.name} | ${profile.title}`,
  description: profile.aiAnswer,
  inLanguage: "en",
  isPartOf: { "@id": ids.website },
  about: { "@id": ids.person },
  mainEntity: { "@id": ids.person },
  primaryImageOfPage: { "@type": "ImageObject", url: imageUrl },
  hasPart: { "@id": ids.cases },
  dateCreated: "2026-11-25T21:51:38Z",
  // Set at build time, so it moves forward with every deploy.
  dateModified: new Date().toISOString(),
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [page, website, person, caseList],
};
