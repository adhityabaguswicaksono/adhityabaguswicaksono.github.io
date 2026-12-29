<script lang="ts">
  import { useI18n } from '#lib/i18n/context';
  const i18n = useI18n();
  import { reveal } from '#lib/motion/reveal';
  import Button from '#lib/components/Button.svelte';
  import Logo from '#lib/components/Logo.svelte';
  import type { PortfolioProfile } from '#lib/types/portfolio';

  let { profile }: { profile: PortfolioProfile } = $props();
</script>

<section id="contact" tabindex="-1" class="contact surface-dark brand-grid" aria-labelledby="contact-title">
  <div class="portfolio-container content" {@attach reveal}>
    <Logo variant="white" width={100} alt="" />
    <h2 id="contact-title">{i18n.messages.sections.contact}</h2>
    <p>{profile.contactMessage}</p>
    <div class="actions">
      <Button variant="inverse" href="mailto:{profile.email}" iconLeft="envelope">{i18n.messages.actions.email}</Button>
      <Button variant="inverse" href={profile.linkedin} target="_blank" iconLeft="linkedin-in">{i18n.messages.actions.linkedin}</Button>
      <Button variant="inverse" href={profile.github} target="_blank" iconLeft="github">{i18n.messages.actions.github}</Button>
    </div>
  </div>
</section>

<style>
  .contact {
    --brand-grid-size: 48px;
    display: grid;
    min-height: calc(100vh - var(--navigation-height));
    min-height: calc(100svh - var(--navigation-height));
    align-items: center;
    padding-block: 40px;
    text-align: center;
  }
  .content { display: grid; justify-items: center; gap: var(--space-6); }
  h2 { font-size: 2.5rem; font-weight: 700; line-height: var(--line-height-tight); }
  p { max-width: 600px; font-size: 1.125rem; line-height: 1.2; }
  .actions { display: flex; flex-direction: column; align-items: center; gap: var(--space-3); }

  @media (min-width: 768px) {
    .contact { padding-block: var(--space-12); }
    h2 { font-size: 3.5rem; }
    .actions { flex-direction: row; }
  }

  @media (min-width: 1024px) {
    .contact { padding-block: var(--space-16); }
  }
</style>
