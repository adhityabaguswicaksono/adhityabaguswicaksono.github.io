<script lang="ts">
  import { useI18n } from '#lib/i18n/context';
  const i18n = useI18n();
  import Button from '#lib/components/Button.svelte';
  import Logo from '#lib/components/Logo.svelte';
  import type { PortfolioProfile } from '#lib/types/portfolio';

  let { profile }: { profile: PortfolioProfile } = $props();
  let nameParts = $derived(profile.name.split(' '));
</script>

<section id="home" tabindex="-1" class="introduction surface-dark brand-grid" aria-labelledby="intro-title">
  <div class="intro-content portfolio-container">
    <Logo variant="white" width={200} alt="" />
    <div class="intro-copy">
      <h1 id="intro-title" class="type-display">
        <span>{nameParts.slice(0, -1).join(' ')}</span>{' '}<span>{nameParts.at(-1)}</span>
      </h1>
      <p class="type-role">{profile.roles.join(' & ')}</p>
      <p class="summary type-intro">{profile.introduction}</p>
      <div class="actions">
        <Button href="#projects">{i18n.messages.actions.viewProjects}</Button>
        <Button href="#contact" variant="inverse">{i18n.messages.actions.contactMe}</Button>
      </div>
    </div>
  </div>
</section>

<style>
  .introduction {
    --brand-grid-size: 24px;
    display: grid;
    min-height: calc(100vh - var(--navigation-height));
    min-height: calc(100svh - var(--navigation-height));
    align-items: center;
    padding-block: 96px 80px;
    text-align: center;
  }

  .intro-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-6);
  }

  .intro-content :global(img), .intro-copy > * {
    animation: intro-appear 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .intro-copy h1 { animation-delay: 80ms; }
  .intro-copy .type-role { animation-delay: 160ms; }
  .intro-copy .summary { animation-delay: 220ms; }
  .intro-copy .actions { animation-delay: 280ms; }

  @keyframes intro-appear {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .intro-copy {
    display: grid;
    justify-items: center;
    gap: var(--space-4);
    width: 100%;
  }

  h1 span { display: block; }
  .type-role, .summary { color: var(--color-surface-ice); }
  .summary { max-width: 382px; }

  .actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-3);
    margin-top: var(--space-4);
  }

  @media (min-width: 768px) {
    .introduction {
      --brand-grid-size: 32px;
      padding-block: var(--space-12);
    }
    h1 span { display: inline; }
    .summary { max-width: 560px; }
  }

  @media (min-width: 1024px) {
    .introduction {
      --brand-grid-size: 48px;
    }
    .summary { max-width: 680px; }
  }
</style>
