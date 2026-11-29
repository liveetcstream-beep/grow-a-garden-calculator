import { MetadataRoute } from 'next'

// Allowlist: only Google, Bing and Ahrefs may crawl the site.
// Every other bot is blocked — SEO-tool crawlers were burning Vercel
// ISR Reads / CDN Requests without sending real visitors.
// Google-InspectionTool is Google's own Search Console live-test crawler.
// Mediapartners-Google is Google's AdSense crawler: it reviews the site for
// AdSense approval and checks pages before serving ads. AdsBot-Google checks
// landing pages for AdWords/AdSense. Both MUST stay allowed — while they are
// blocked, AdSense cannot review the site at all (Nov 2026: the site was
// rejected for "low value content" while these two were still blocked).
const ALLOWED_BOTS = [
  'Googlebot',
  'Google-InspectionTool',
  'Mediapartners-Google',
  'AdsBot-Google',
  'Bingbot',
  'AhrefsBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ALLOWED_BOTS,
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      {
        userAgent: '*',
        disallow: '/',
      },
    ],
    sitemap: 'https://growagardencalcs.com/sitemap.xml',
  }
}
