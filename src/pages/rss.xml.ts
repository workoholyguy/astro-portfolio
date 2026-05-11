import rss from '@astrojs/rss';
import type { MarkdownInstance } from 'astro';

import { siteConfig } from '@/data/site-config';
import { getPostSlug, getPublishedPosts, type BlogFrontmatter } from '@/utils/Posts';

const posts = Object.values(
  import.meta.glob<MarkdownInstance<BlogFrontmatter>>('./blog/*.md', {
    eager: true,
  })
);

export const prerender = true;

export const GET = async () => {
  const feed = await rss({
    title: `${siteConfig.name} Blog`,
    description:
      'Practical web design, SEO, and website strategy articles for Georgia small businesses.',
    site: import.meta.env.SITE ?? siteConfig.url,
    items: getPublishedPosts(posts).map((post) => ({
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      pubDate: new Date(post.frontmatter.pubDate),
      link: `/blog/${getPostSlug(post)}/`,
    })),
    customData: `<language>en-us</language>`,
  });

  return new Response(feed.body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
