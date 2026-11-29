import { MetadataRoute } from 'next'

// 30 Nov 2026 — elora: block hata do, kisi bot/crawler ko mat roko.
// Pehle allowlist thi (sirf Google/Bing/Ahrefs allowed, baqi sab blocked).
// Ab koi block nahi — har bot/crawler site crawl kar sakta hai.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://growagardencalcs.com/sitemap.xml',
  }
}
