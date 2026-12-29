<script lang="ts">
  import { useI18n } from '#lib/i18n/context';
  const i18n = useI18n();
  import { reveal } from '#lib/motion/reveal';
  import Logo from '#lib/components/Logo.svelte';
  import Pill from '#lib/components/Pill.svelte';
  import type { SkillGroup } from '#lib/types/portfolio';

  let { skills }: { skills: SkillGroup[] } = $props();
</script>

<section id="skills" tabindex="-1" class="skills surface-ice" aria-labelledby="skills-title">
  <div class="portfolio-container">
    <div class="heading" {@attach reveal}>
      <Logo variant="ink" width={100} alt="" />
      <h2 id="skills-title">{i18n.messages.sections.skills}</h2>
    </div>

    <div class="groups">
      {#each skills as group, index (group.id)}
        <article class="group" data-group={group.id} style:--reveal-delay="{(index % 3) * 70}ms" {@attach reveal}>
          <h3>{group.label}</h3>
          <ul>
            {#each group.items as item}
              <li><Pill label={item} variant="skill" /></li>
            {/each}
          </ul>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .skills { padding-block: 24px; }
  .skills :global(.portfolio-container) { padding-inline: 24px; }
  .heading { display: grid; justify-items: start; gap: var(--space-2); margin-bottom: var(--space-6); }
  h2 { font-size: 2.25rem; font-weight: 700; line-height: var(--line-height-tight); }
  .groups { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-4); }
  .group {
    display: grid;
    align-content: start;
    gap: var(--space-3);
    min-height: 120px;
    padding: 20px;
    border-radius: var(--radius-card);
    background: var(--color-surface);
  }
  @media (hover: hover) {
    .group:hover { box-shadow: 0 8px 24px rgb(11 44 61 / 12%); }
  }
  h3 { font-size: 1.375rem; font-weight: 600; line-height: var(--line-height-tight); }
  ul { display: flex; flex-wrap: wrap; gap: var(--space-2); margin: 0; padding: 0; list-style: none; }
  li { display: flex; min-width: 0; max-width: 100%; }
  .group:is([data-group='languages'], [data-group='design-version-control'],
    [data-group='development-skills'], [data-group='design-skills']) { min-height: 156px; }
  .group[data-group='ui-libraries'] { min-height: 160px; }

  @media (min-width: 768px) {
    .skills { padding-block: var(--space-8); }
    .skills :global(.portfolio-container) { padding-inline: var(--grid-margin); }
    h2 { font-size: 2.5rem; }
    .groups { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); }
    .group { min-height: 156px; }
    .group[data-group='ui-libraries'] { min-height: 200px; }
    .group:is([data-group='development-skills'], [data-group='design-skills']) { min-height: 180px; }
    .group:last-child:nth-child(odd) { grid-column: 1 / -1; }
  }

  @media (min-width: 1024px) {
    .skills { padding-block: var(--space-16); }
    h2 { font-size: 3rem; }
    .heading { margin-bottom: var(--space-8); }
    .groups { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .group { min-height: 156px; }
    .group:nth-child(-n+3), .group:nth-child(n+7) { min-height: 180px; }
    .group:last-child:nth-child(odd) { grid-column: auto; }
  }
</style>
