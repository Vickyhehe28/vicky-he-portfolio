// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  // Your domain
  // It's used for canonical URLs and social share images.
  site: 'https://vickyhe.com',
  trailingSlash: 'ignore',
  integrations: [mdx()],
});
