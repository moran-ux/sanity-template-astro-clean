import { dev } from 'astro';
import path from 'node:path';
const dir = path.resolve(process.cwd(), '__spring_canvas__');
const stub = path.join(dir, 'sanity-client-stub.mjs');
const postsFile = path.join(dir, 'posts.mjs');
const plugin = {
  name: 'spring-sanity-client-stub',
  enforce: 'pre',
  resolveId(id) { if (id === 'sanity:client') return stub; },
  transform(code, id) {
    if (id === stub) return code.replace('/__SPRING_POSTS__', postsFile);
  },
};
const port = Number(process.env.PORT || 4321);
await dev({ root: process.cwd(), server: { port, host: '127.0.0.1' }, vite: { plugins: [plugin] } });
