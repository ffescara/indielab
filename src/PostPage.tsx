import type { ComponentType } from 'react';
import BookingLink from './components/BookingLink';
import { ArrowUpRightIcon } from './components/Icons';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import { formatDate, posts, postUrl } from './data/posts';
import BuildSummary from './posts/BuildSummary';
import FoggBehaviorModel from './posts/FoggBehaviorModel';

const bodies: Record<string, ComponentType> = {
  'fogg-behavior-model': FoggBehaviorModel,
  'build-tony-fadell': BuildSummary,
};

export default function PostPage({ slug }: { slug: string }) {
  const post = posts.find((item) => item.slug === slug);
  const Body = bodies[slug];
  if (!post || !Body) throw new Error(`Unknown post: ${slug}`);
  const others = posts.filter((item) => item.slug !== slug);

  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader current="blog" />

      <main id="main-content" className="post">
        <article>
          <header className="post-header">
            <a className="post-back" href="/blog/">All articles</a>
            <h1>{post.title}</h1>
            <p className="post-meta"><time dateTime={post.date}>{formatDate(post.date)}</time><span>{post.minutes} min read</span></p>
          </header>
          <div className="post-body"><Body /></div>
        </article>

        <aside className="post-end" aria-label="More from Indielab">
          {others.map((item) => (
            <div key={item.slug}><p>Read next</p><a href={postUrl(item.slug)}>{item.title}</a></div>
          ))}
          <div><p>Building something people need to use every day?</p><BookingLink className="button button-primary">Talk it through with us <ArrowUpRightIcon /></BookingLink></div>
        </aside>
      </main>

      <SiteFooter />
    </div>
  );
}
