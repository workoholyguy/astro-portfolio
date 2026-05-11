import type { BlogPost } from '@/utils/Posts';

type IRecentPostsProps = {
  postList: BlogPost[];
};

const RecentPosts = ({ postList }: IRecentPostsProps) => {
  const featuredPosts = postList.slice(0, 3);

  return (
    <section className="py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.24em] text-accent-primary">
              Latest Articles
            </p>
            <h2 className="text-3xl font-bold text-text md:text-4xl">
              Straight answers for small-business website decisions
            </h2>
          </div>

          <a
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent-primary transition-colors hover:text-accent-light"
          >
            View all articles
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredPosts.map((post) => {
            const href = post.url?.replace('/posts/', '/blog/') ?? '/blog';
            const formattedDate = new Date(
              post.frontmatter.pubDate
            ).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              timeZone: 'UTC',
            });

            return (
              <article
                key={href}
                className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-primary/40 hover:bg-white/[0.05]"
              >
                <div className="mb-5 flex flex-wrap gap-2">
                  {post.frontmatter.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-accent-primary/10 px-3 py-1 text-xs font-medium text-accent-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mb-3 text-sm text-text-subtle">{formattedDate}</p>

                <h3 className="mb-3 text-xl font-semibold leading-tight text-text">
                  <a href={href} className="transition-colors hover:text-accent-primary">
                    {post.frontmatter.title}
                  </a>
                </h3>

                <p className="mb-6 flex-1 leading-relaxed text-text-muted">
                  {post.frontmatter.description}
                </p>

                <a
                  href={href}
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent-primary transition-colors hover:text-accent-light"
                >
                  Read article
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export { RecentPosts };
