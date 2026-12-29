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
      paths: { relative: false },
      adapter: adapter({
        pages: 'build',
        assets: 'build',
        strict: true
      })
    })
  ]
});
