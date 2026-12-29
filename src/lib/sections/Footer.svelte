<script lang="ts">
  import { reveal } from '#lib/motion/reveal';
  import Icon from '#lib/components/Icon.svelte';
  import Logo from '#lib/components/Logo.svelte';

  const year = new Date().getFullYear();
</script>

<footer class="footer">
  <div class="brand-accent"></div>
  <div class="footer-content" data-reveal-at-edge {@attach reveal}>
    <a class="logo-link" href="#home" data-sveltekit-replacestate aria-label="ABW home"><Logo width={96} alt="" /></a>
    <p>© {year}</p>
    <a class="back-to-top" href="#home" data-sveltekit-replacestate>Back to Top <Icon name="arrow-up" size={16} /></a>
  </div>
</footer>

<style>
  .footer { background: var(--color-surface); color: var(--color-ink); }
  .footer-content {
    display: flex;
    max-width: var(--container-max);
    flex-direction: column;
    align-items: center;
    gap: var(--space-3);
    margin-inline: auto;
    padding: var(--space-6);
  }
  .logo-link { display: inline-flex; min-height: 44px; align-items: center; }
  p { font-size: 0.875rem; line-height: 1.2; }
  .back-to-top {
    display: inline-flex;
    min-height: 44px;
    align-items: center;
    gap: var(--space-2);
    color: var(--color-ink);
    font-weight: 600;
    text-decoration: none;
  }
  .back-to-top :global(svg) { color: var(--color-primary); }
  .back-to-top:hover { color: var(--color-primary); text-decoration: underline; }
  .back-to-top:active { color: var(--color-action-active); }

  @media (min-width: 768px) {
    .footer-content {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: var(--space-4);
      padding: var(--space-6) 48px;
    }
    .logo-link { justify-self: start; }
    .back-to-top { justify-self: end; }
  }

  @media (min-width: 1024px) {
    .footer-content { padding-inline: 96px; }
  }
</style>
