import type { MarkdownInstance } from 'astro';

export interface BlogFrontmatter {
  title: string;
  description: string;
  pubDate: string;
  updatedDate?: string;
  image?: string;
  imageAlt?: string;
  tags: string[];
  draft?: boolean;
}

export type BlogPost = MarkdownInstance<BlogFrontmatter>;

export const sortByDate = <T extends BlogPost>(posts: T[]) => {
  return [...posts].sort(
    (a, b) =>
      new Date(b.frontmatter.pubDate).valueOf() -
      new Date(a.frontmatter.pubDate).valueOf()
  );
};

export const getPublishedPosts = <T extends BlogPost>(posts: T[]) => {
  return sortByDate(posts.filter((post) => !post.frontmatter.draft));
};

export const getPostSlug = (post: Pick<BlogPost, 'file' | 'url'>) => {
  if (post.url) {
    return post.url.replace(/^\/|\/$/g, '').split('/').pop() ?? '';
  }

  return post.file?.split('/').pop()?.replace(/\.md$/, '') ?? '';
};
