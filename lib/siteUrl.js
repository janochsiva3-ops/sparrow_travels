// Public address of the website. Set NEXT_PUBLIC_SITE_URL (for example
// https://www.example.com) in your hosting settings. Vercel is detected automatically.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'http://localhost:3000'
).replace(/\/$/, '');
