import type { MetadataRoute } from 'next'
import { getAllBlogIds } from '@/lib/markdown'

const baseUrl = 'https://profile-six-jet.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const blogIds = getAllBlogIds()

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogIds.map(({ id }) => ({
      url: `${baseUrl}/blogs/${id}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]

  return routes
}
