import type { ReactNode } from 'react';
import type { BlogFrontmatter } from '@/utils/Posts';

type IBlogPostProps = {
  frontmatter: BlogFrontmatter;
  children: ReactNode;
};

const BlogPost = ({ frontmatter, children }: IBlogPostProps) => {
  const formattedDate = new Date(frontmatter.pubDate).toLocaleDateString(
    'en-US',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }
  );

  return (
    <article className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-text-muted">
          <time dateTime={frontmatter.pubDate}>{formattedDate}</time>
          {frontmatter.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-accent-primary/10 px-3 py-1 text-xs font-medium text-accent-primary"
            >
              {tag}
            </span>
          ))}
        </div>

        <header className="mb-10 space-y-4">
          <h1 className="text-4xl font-bold leading-tight text-text md:text-5xl">
            {frontmatter.title}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-text-muted">
            {frontmatter.description}
          </p>
        </header>

        <div className="prose prose-invert prose-lg max-w-none">{children}</div>
      </div>
    </article>
  );
};

export { BlogPost };
