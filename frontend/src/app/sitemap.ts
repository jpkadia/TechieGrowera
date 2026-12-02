import type { MetadataRoute } from 'next';
import { absolute, site } from '@/lib/site';

// Cache sitemap for 1 hour; instant response for search crawlers
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable) return [];

  const today = new Date('2026-12-02T18:20:00+05:30');

  return [
    {
      url: absolute('/'),
      lastModified: today,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        absolute('/brand/logo.png'),
        absolute('/team/parth.webp'),
        absolute('/team/kush.webp'),
      ],
    },
  ];
}
