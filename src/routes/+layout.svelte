<script lang="ts">
  import '@fontsource-variable/outfit';
  import '#lib/styles/global.css';
  import type { Snippet } from 'svelte';
  import { page } from '$app/state';
  import { localeFromPath } from '#lib/i18n/locale';
  import { provideI18n } from '#lib/i18n/context';

  let { children }: { children: Snippet } = $props();

  provideI18n(() => localeFromPath(page.url.pathname));

  $effect(() => {
    document.documentElement.lang = localeFromPath(page.url.pathname);
  });
</script>

<svelte:head>
  <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 96x96" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <meta name="theme-color" content="#0b2c3d" />
</svelte:head>

{@render children()}
