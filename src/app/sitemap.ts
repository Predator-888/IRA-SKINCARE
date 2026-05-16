import { MetadataRoute } from 'next';
import { client, isSanityConfigured } from '@/sanity/client';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://ira-skincare.com';

  // Fetch blog posts
  const postsQuery = `*[_type == "post"] {
    "slug": slug.current,
    publishedAt,
    _updatedAt
  }`;
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let posts: any[] = [];
  
  if (isSanityConfigured) {
    try {
      posts = await client.fetch(postsQuery);
    } catch (error) {
      console.warn('Failed to fetch Sanity posts for sitemap. Using empty array.', error instanceof Error ? error.message : error);
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const blogUrls = posts.map((post: any) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post._updatedAt || post.publishedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Add more dynamic routes like products here later

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/shop`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...blogUrls,
  ];
}
