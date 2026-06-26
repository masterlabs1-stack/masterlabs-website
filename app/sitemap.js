import { SITE } from "@/lib/seo";

// Generates /sitemap.xml automatically. Submit this URL to Google Search
// Console once the site is deployed at the real domain.

export default function sitemap() {
  const routes = [
    { path: "/",              priority: 1.0, changeFrequency: "monthly" },
    { path: "/services",      priority: 0.9, changeFrequency: "monthly" },
    { path: "/vinylcutting",  priority: 0.9, changeFrequency: "monthly" },
    { path: "/vinylpressing", priority: 0.7, changeFrequency: "monthly" },
    { path: "/vinyltemplates", priority: 0.6, changeFrequency: "yearly"  },
    { path: "/equipment",     priority: 0.7, changeFrequency: "yearly"  },
    { path: "/clients",       priority: 0.6, changeFrequency: "monthly" },
    { path: "/pricing",       priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact",       priority: 0.8, changeFrequency: "yearly"  },
  ];

  const now = new Date("2026-06-26");

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
