import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/400-italic.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { profile } from "../content";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const pageUrl = `${profile.siteUrl}${base}/`;
const title = `${profile.name} | ${profile.title}`;
const ogImage = `${pageUrl}og-image.png`;
const [firstName, ...rest] = profile.name.split(" ");

export const metadata = {
  metadataBase: new URL(pageUrl),
  title,
  description: profile.aiAnswer,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: pageUrl,
    siteName: profile.name,
    title,
    description: profile.aiAnswer,
    locale: "en_US",
    firstName,
    lastName: rest.join(" "),
    // Built by app/og-image.png/route.js.
    images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.aiAnswer,
    images: [ogImage],
  },
};

export const viewport = {
  themeColor: "#ffffff",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: pageUrl,
  image: ogImage,
  description: profile.aiAnswer,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  sameAs: [profile.linkedin],
  knowsAbout: [
    "Search Engine Optimization",
    "Generative Engine Optimization",
    "Answer Engine Optimization",
    "Conversion Rate Optimization",
    "Technical SEO",
    "Google Analytics 4",
    "Google Merchant Center",
  ],
};

// Light is the default. Applies a saved dark/light choice before the page
// paints, so there is no flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
