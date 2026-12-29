<script lang="ts">
  import { useI18n } from '#lib/i18n/context';
  const i18n = useI18n();
  import { reveal } from '#lib/motion/reveal';
  import Logo from '#lib/components/Logo.svelte';
  import type { PortfolioProfile } from '#lib/types/portfolio';

  let { profile }: { profile: PortfolioProfile } = $props();
</script>

<section id="about" tabindex="-1" class="about surface-ice" aria-labelledby="about-title">
  <div class="about-content portfolio-container">
    <div class="heading" {@attach reveal}>
      <Logo variant="ink" width={100} alt="" />
      <h2 id="about-title" class="type-about">{i18n.messages.sections.about}</h2>
    </div>

    <div class="copy" style:--reveal-delay="80ms" {@attach reveal}>
      {#each profile.about as paragraph, index}
        <p class={index === 0 ? 'lead' : undefined}>{paragraph}</p>
      {/each}
    </div>
  </div>
</section>

<style>
  .about {
    display: grid;
    min-height: calc(100vh - var(--navigation-height));
    min-height: calc(100svh - var(--navigation-height));
    align-items: center;
    padding-block: 40px 64px;
  }

  .about-content {
    display: grid;
    gap: var(--space-8);
    padding-inline: 24px;
  }

  .heading {
    display: grid;
    justify-items: start;
    gap: var(--space-3);
  }

  .copy {
    display: grid;
    gap: var(--space-5);
    color: var(--color-muted);
    font-size: 1rem;
    line-height: var(--line-height-body);
  }

  .lead {
    color: var(--color-ink);
    font-size: 1.25rem;
    font-weight: var(--font-weight-semibold);
  }

  @media (min-width: 768px) {
    .about-content { padding-inline: var(--grid-margin); }
    .copy { font-size: 1.125rem; }
  }

  @media (min-width: 1024px) {
    .about {
      padding-block: var(--space-16);
    }
    .about-content {
      grid-template-columns: minmax(0, 1fr) minmax(0, 58%);
      align-items: center;
      gap: var(--space-6);
    }
    .copy { font-size: 1.25rem; }
    .lead { font-size: 1.5rem; }
  }
</style>
