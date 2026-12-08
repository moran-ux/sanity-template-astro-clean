import { posts } from '/__SPRING_POSTS__';
export const sanityClient = {
  async fetch(query, params = {}) {
    if (query.includes('[0]')) return posts.find((p) => p.slug.current === params.slug) ?? null;
    return posts;
  },
};
