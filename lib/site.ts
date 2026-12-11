/** Public origin of the deployed site, used for canonical URLs, the sitemap and share cards. */
export const siteUrl = (() => {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
    'http://localhost:3000';
  return raw.replace(/\/+$/, '');
})();

export const routes = ['/', '/saga', '/saga/timeline', '/houses', '/worlds', '/messiah', '/trial'] as const;
