import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import { formatDate, posts, postUrl } from './data/posts';

export default function BlogPage() {
  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader current="blog" />

      <main id="main-content">
        <section className="prints-hero">
          <div className="container">
            <h1>Blog</h1>
            <p className="hero-description">Notes on making products that people actually use.</p>
          </div>
        </section>

        <section className="section prints-section" aria-label="Articles">
          <ul className="container post-list">
            {posts.map((post) => (
              <li key={post.slug}>
                <p className="post-meta"><time dateTime={post.date}>{formatDate(post.date)}</time><span>{post.minutes} min read</span></p>
                <div>
                  <h2><a href={postUrl(post.slug)}>{post.title}</a></h2>
                  <p>{post.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
