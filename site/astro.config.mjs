import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://marktoadvine.github.io',
  base: '/a11y.fieldnote.md',
  devToolbar: { enabled: false },
  vite: {
    server: {
      strictPort: true,
    },
  },
});
