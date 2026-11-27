import { profile } from "../content";

export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Builds /robots.txt: lets every crawler in, AI crawlers included,
// and points them to the sitemap.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${profile.siteUrl}${base}/sitemap.xml`,
  };
}
