// next-sitemap.config.js
// Per spec: MDX slugs must be included via additionalPaths — not automatic.
// The Velite output (.velite/) is read at sitemap generation time (postbuild).
// Note: .velite/index.js uses ES module syntax, so we require the JSON files directly.
const blog = require("./.velite/blog.json");
const changelog = require("./.velite/changelog.json");
const docs = require("./.velite/docs.json");

/** Strip the leading collection-folder segment from a Velite path slug. */
function bareSlug(veliteSlug) {
  const parts = veliteSlug.split("/");
  return parts.length > 1 ? parts.slice(1).join("/") : veliteSlug;
}

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://myproduct.com",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: "/api/" },
    ],
  },
  additionalPaths: async (config) => {
    const blogPaths = blog
      .filter((p) => !p.draft)
      .map((p) => ({ loc: `/blog/${bareSlug(p.slug)}` }));
    const changelogPaths = changelog.map((c) => ({
      loc: `/changelog/${bareSlug(c.slug)}`,
    }));
    const docPaths = docs.map((d) => ({ loc: `/docs/${bareSlug(d.slug)}` }));
    return [...blogPaths, ...changelogPaths, ...docPaths];
  },
};
