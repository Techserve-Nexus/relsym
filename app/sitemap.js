export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://relsym.com';
  return ['', '/fabs', '/fabless', '/dtco', '/technology', '/resources', '/about'].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
  }));
}
