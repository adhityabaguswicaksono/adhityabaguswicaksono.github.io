<script lang="ts">
  import { page } from '$app/state';
  import ComponentPreview from '#lib/components/ComponentPreview.svelte';
  import { profile } from '#lib/data/index';
  import Navigation from '#lib/sections/Navigation.svelte';
</script>

<svelte:head>
  <title>{profile.name} | Portfolio</title>
  <meta name="description" content="Portfolio of Adhitya Bagus Wicaksono, Front End Web Developer and UI/UX Designer." />
</svelte:head>

<Navigation />

<main id="home" tabindex="-1" class="surface-dark brand-grid foundation-preview">
  <div class="portfolio-container">
    <h1 class="type-display">{profile.name}</h1>
    <p class="type-role">{profile.roles.join(' & ')}</p>
  </div>
</main>

{#if import.meta.env.DEV && page.url.searchParams.has('components')}
  <ComponentPreview />
{/if}

<style>
  .foundation-preview {
    display: grid;
    min-height: 24rem;
    align-items: center;
    text-align: center;
  }

  p {
    margin-top: var(--space-4);
  }
</style>
