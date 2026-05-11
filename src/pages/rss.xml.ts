import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

import { siteConfig } from '@/data/site-config';

export const prerender = true;

export const GET = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: `${siteConfig.name} Blog`,
    description:
      'Practical web design, SEO, and website strategy articles for Georgia small businesses.',
    site: import.meta.env.SITE ?? siteConfig.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
};
