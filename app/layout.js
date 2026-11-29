import "@fontsource/geist-sans/400.css";
import "@fontsource/geist-sans/500.css";
import "@fontsource/geist-sans/600.css";
import "@fontsource/bricolage-grotesque/600.css";
import "@fontsource/bricolage-grotesque/800.css";
import "./globals.css";
import { profile } from "../content";
import { structuredData } from "./schema";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const pageUrl = `${profile.siteUrl}${base}/`;
const title = profile.seoTitle;
const ogImage = `${pageUrl}og-image.png`;
const [firstName, ...rest] = profile.name.split(" ");

export const metadata = {
  metadataBase: new URL(pageUrl),
  title,
  description: profile.seoDescription,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
  // Google Search Console ownership verification.
  verification: { google: "mY8guqED11BHaWhsXcplsE6VQl_R0VPFuplLQAKdmA4" },
  openGraph: {
    type: "profile",
    url: pageUrl,
    siteName: profile.name,
    title,
    description: profile.seoDescription,
    firstName,
    lastName: rest.join(" "),
    // Built by app/og-image.png/route.js.
    images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.seoDescription,
    images: [ogImage],
  },
};

export const viewport = {
  themeColor: "#f7f5f1",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
