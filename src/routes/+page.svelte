<script lang="ts">
  import { page } from '$app/state';
  import ComponentPreview from '#lib/components/ComponentPreview.svelte';
  import { profile } from '#lib/data/index';
  import About from '#lib/sections/About.svelte';
  import Introduction from '#lib/sections/Introduction.svelte';
  import Navigation from '#lib/sections/Navigation.svelte';
</script>

<svelte:head>
  <title>{profile.name} | Portfolio</title>
  <meta name="description" content="Portfolio of Adhitya Bagus Wicaksono, Front End Web Developer and UI/UX Designer." />
</svelte:head>

<Navigation />

<main>
  <Introduction {profile} />
  <About {profile} />
</main>

{#if import.meta.env.DEV && page.url.searchParams.has('components')}
  <ComponentPreview />
{/if}
