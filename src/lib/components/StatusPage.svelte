<script lang="ts">
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';
  import Logo from './Logo.svelte';
  import { profile } from '#lib/data/index';

  let { kind }: { kind: 'maintenance' | 'not-found' | 'error' } = $props();

  const messages = {
    maintenance: {
      title: 'Back soon.',
      description: 'The portfolio is taking a short break for updates. Thanks for your patience.'
    },
    'not-found': {
      title: 'Page not found.',
      description: 'The page you’re looking for may have moved. Head back to the portfolio to keep exploring.'
    },
    error: {
      title: 'Something went wrong.',
      description: 'An unexpected issue interrupted the page. Return to the portfolio and try again.'
    }
  };
  let message = $derived(messages[kind]);
</script>

<svelte:head>
  <title>{message.title} | Adhitya Bagus Wicaksono</title>
  <meta name="robots" content="noindex, follow" />
</svelte:head>

<main class="status-page">
  <div class={['status-content', { generic: kind === 'error' }]}>
    <div class="brand"><Logo width={96} alt="ABW" /></div>
    <div class="status-icon">
      <Icon name={kind === 'maintenance' ? 'screwdriver-wrench' : 'triangle-exclamation'} size={64} />
    </div>
    <h1>{message.title}</h1>
    <p>{message.description}</p>
    <div class="actions">
      {#if kind === 'maintenance'}
        <Button href="mailto:{profile.email}" iconLeft="envelope">Email me</Button>
        <Button href={profile.linkedin} target="_blank" iconLeft="linkedin-in">LinkedIn</Button>
        <Button href={profile.github} target="_blank" iconLeft="github">GitHub</Button>
      {:else}
        <Button href="/" iconLeft="house">Back to home</Button>
      {/if}
    </div>
  </div>
</main>

<style>
  .status-page {
    position: relative;
    display: flex;
    min-height: 100vh;
    min-height: 100svh;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 100px 24px;
    background: var(--color-surface);
    color: var(--color-ink);
    text-align: center;
  }

  .status-page::before, .status-page::after {
    position: absolute;
    right: 0;
    left: 0;
    height: 5px;
    background: var(--gradient-brand);
    content: '';
  }
  .status-page::before { top: 0; }
  .status-page::after { bottom: 0; }
  .brand { display: flex; justify-content: center; margin-bottom: 24px; }
  .status-content { display: flex; width: min(100%, 600px); flex-direction: column; align-items: center; }
  .status-content.generic { width: min(100%, 720px); }
  .status-icon {
    display: grid;
    width: 88px;
    height: 88px;
    flex: none;
    place-items: center;
    margin-bottom: 20px;
    border-radius: 50%;
    background: var(--color-surface-ice);
  }
  .status-icon :global(svg) { width: 48px; height: 48px; }
  h1 { font-size: 2.25rem; font-weight: 700; line-height: var(--line-height-tight); }
  .generic h1 { font-size: 2rem; }
  p { max-width: 600px; margin-top: 12px; color: var(--color-muted); font-size: 1rem; line-height: var(--line-height-tight); }
  .actions { display: flex; flex-direction: column; align-items: center; gap: var(--space-3); margin-top: 28px; }

  @media (min-width: 768px) {
    .status-page { padding-block: 112px; }
    .status-icon { width: 112px; height: 112px; }
    .status-icon :global(svg) { width: 64px; height: 64px; }
    h1, .generic h1 { font-size: 3.5rem; }
    p { font-size: 1.25rem; }
    .actions { flex-direction: row; }
  }
</style>
