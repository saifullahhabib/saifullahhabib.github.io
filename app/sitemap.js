import { profile } from "../content";

export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Builds /sitemap.xml for the one-page site.
export default function sitemap() {
  return [
    {
      url: `${profile.siteUrl}${base}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
