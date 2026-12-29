import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
  css: {
    postcss: { plugins: [] }
  },
  plugins: [
    sveltekit({
      preprocess: vitePreprocess(),
      prerender: {
        handleMissingId: ({ id, path, referrers }) => {
          // Sections are being added incrementally in stages 6–8.
          const plannedSections = ['about', 'projects', 'experience', 'skills', 'contact'];
          if (path === '/' && plannedSections.includes(id)) return;
          throw new Error(`Missing anchor #${id} on ${path}, linked from ${referrers.join(', ')}`);
        }
      },
      adapter: adapter({
        pages: 'build',
        assets: 'build',
        strict: true
      })
    })
  ]
});
