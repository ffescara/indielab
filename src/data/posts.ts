export type PostMeta = { slug: string; title: string; description: string; date: string; minutes: number };

/**
 * Newest first. To add a post: add it here, add its body to `src/PostPage.tsx`,
 * copy one of the `blog/<slug>/index.html` files, add that file to `vite.config.ts`,
 * and list the URL in `public/sitemap.xml`.
 */
export const posts: PostMeta[] = [
  {
    slug: 'fogg-behavior-model',
    title: 'The Fogg Behavior Model: why people ignore good products',
    description: 'Motivation, ability, and a prompt have to meet at the same moment. How the model works, and how to use it to fix a product people ignore.',
    date: '2026-12-27',
    minutes: 5,
  },
  {
    slug: 'build-tony-fadell',
    title: 'Build by Tony Fadell: a summary for people who make products',
    description: 'The main ideas of Build: An Unorthodox Guide to Making Things Worth Making, part by part, from choosing a first job to running a company.',
    date: '2026-12-27',
    minutes: 6,
  },
];

export const postUrl = (slug: string) => `/blog/${slug}/`;

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
