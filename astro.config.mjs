// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://clement.xn--l3hx3c.ws',
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
