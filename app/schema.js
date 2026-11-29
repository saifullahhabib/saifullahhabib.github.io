import { profile, experience, expertise, credentials } from "../content";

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
  // Available to work remotely for clients in any country.
  workLocation: { "@type": "Place", name: "Remote, worldwide" },
  knowsLanguage: [{ "@type": "Language", name: "English", alternateName: "en" }],
  homeLocation: { "@type": "City", name: "Islamabad", containedInPlace: { "@type": "Country", name: "Pakistan" } },
  sameAs: [profile.linkedin, "https://github.com/saifullahhabib"],
  worksFor: { "@type": "Organization", name: current.company },
  // The main occupation first, then every role in profile.targetRoles,
  // so search engines can match job-title searches to this profile.
  hasOccupation: [profile.title, ...profile.targetRoles]
    .filter((v, i, a) => a.indexOf(v) === i)
    .map((name, i) => ({
      "@type": "Occupation",
      name,
      // O*NET-SOC code for search marketing strategists.
      occupationalCategory: "13-1161.01 Search Marketing Strategists",
      // Remote work for clients in any country, from a home base in Islamabad.
      occupationLocation: [
        { "@type": "AdministrativeArea", name: "Worldwide (remote)" },
        { "@type": "City", name: "Islamabad" },
      ],
      ...(i === 0
        ? { description: profile.summary, skills: skills.join(", "), experienceRequirements: `${profile.yearsExperience} years` }
        : {}),
    })),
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

const page = {
  "@type": "ProfilePage",
  "@id": ids.page,
  url: pageUrl,
  name: profile.seoTitle,
  description: profile.seoDescription,
  inLanguage: "en",
  isPartOf: { "@id": ids.website },
  about: { "@id": ids.person },
  mainEntity: { "@id": ids.person },
  primaryImageOfPage: { "@type": "ImageObject", url: imageUrl },
  dateCreated: "2026-11-25T21:51:38Z",
  // Set at build time, so it moves forward with every deploy.
  dateModified: new Date().toISOString(),
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [page, website, person],
};
