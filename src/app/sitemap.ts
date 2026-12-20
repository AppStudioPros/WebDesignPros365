import type { MetadataRoute } from 'next';
import { getPublishedBlogPosts } from '@/lib/blog';

export const revalidate = 60;

// Update this date whenever site content meaningfully changes
const SITE_LAST_MODIFIED = '2026-10-13';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedBlogPosts();
  const baseUrl = 'https://www.webdesignpros365.com';
  const lastModified = new Date(SITE_LAST_MODIFIED).toISOString();

  return [
    { url: baseUrl, priority: 1.0, changeFrequency: 'weekly', lastModified },
    { url: `${baseUrl}/services`, priority: 0.9, changeFrequency: 'weekly', lastModified },
    { url: `${baseUrl}/business-applications`, priority: 0.8, changeFrequency: 'monthly', lastModified: '2026-11-23T00:00:00.000Z' },
    { url: `${baseUrl}/media`, priority: 0.9, changeFrequency: 'weekly', lastModified },
    { url: `${baseUrl}/contact`, priority: 0.9, changeFrequency: 'weekly', lastModified },
    { url: `${baseUrl}/pricing`, priority: 0.9, changeFrequency: 'weekly', lastModified },
    { url: `${baseUrl}/about`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/portfolio`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/faq`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    ...posts.map((post) => ({ url: `${baseUrl}/blog/${post.slug}`, priority: 0.7, changeFrequency: "monthly" as const, lastModified: new Date(post.publishedAt || post.date).toISOString() })),
    { url: `${baseUrl}/blog`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/methodology`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/partnerships`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/case-studies`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/platform-engineering`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/services/ai-visibility`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/services/custom-ai`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/services/ai-saas-platforms`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/services/aci-platform`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/services/program-creation`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/services/ai-ready-seo`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/verticals/real-estate`, priority: 0.7, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/verticals/real-estate-financial`, priority: 0.7, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/verticals/federal-contracting`, priority: 0.7, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/verticals/marketing-agencies`, priority: 0.7, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/verticals/saas-founders`, priority: 0.7, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/verticals/wordpress-migration`, priority: 0.7, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/denver-web-design`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/denver-nextjs-development`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/denver-ai-web-design`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/denver-ai-seo`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/denver-generative-engine-optimization`, priority: 0.8, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/benefits`, priority: 0.7, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/partnerprogram`, priority: 0.7, changeFrequency: 'monthly', lastModified },
    { url: `${baseUrl}/privacy`, priority: 0.3, changeFrequency: 'yearly', lastModified },
  ];
}
