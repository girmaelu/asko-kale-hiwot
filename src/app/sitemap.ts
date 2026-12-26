import type {MetadataRoute} from 'next';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://askokalehiwotchurch.org.et';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/events', '/contact'];
  const locales = ['en', 'am'];

  return routes.flatMap((route) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${route}`,
          am: `${baseUrl}/am${route}`,
        },
      },
    }))
  );
}