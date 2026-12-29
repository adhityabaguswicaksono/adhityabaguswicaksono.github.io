<script lang="ts">
  import { reveal } from '#lib/motion/reveal';
  import Logo from '#lib/components/Logo.svelte';
  import type { Experience } from '#lib/types/portfolio';

  let { experience }: { experience: Experience[] } = $props();

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let entries = $derived([...experience].sort((a, b) => b.startDate.localeCompare(a.startDate)));

  function formatMonth(value: string) {
    const [year, month] = value.split('-').map(Number);
    return `${months[month - 1]} ${year}`;
  }
</script>

<section id="experience" tabindex="-1" class="experience surface-ice" aria-labelledby="experience-title">
  <div class="portfolio-container">
    <div class="heading" {@attach reveal}>
      <Logo variant="ink" width={100} alt="" />
      <h2 id="experience-title">Work Experience</h2>
    </div>

    <div class="entries">
      {#each entries as entry (entry.id)}
        <article class="entry" {@attach reveal}>
          <div class="period">
            <p class="dates">{formatMonth(entry.startDate)} – {entry.endDate ? formatMonth(entry.endDate) : 'Present'}</p>
            <p class="employment">{entry.employmentType}</p>
          </div>

          <div class="card">
            <h3>{entry.role}</h3>
            <p class="company">{entry.company}</p>
            <ul>
              {#each entry.highlights as highlight}
                <li>{highlight}</li>
              {/each}
            </ul>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .experience { padding-block: 24px; }
  .experience :global(.portfolio-container) { padding-inline: 24px; }
  .heading { display: grid; justify-items: start; gap: var(--space-2); margin-bottom: var(--space-6); }
  h2 { font-size: 2.25rem; font-weight: 700; line-height: var(--line-height-tight); }
  .entries { display: grid; gap: var(--space-6); }
  .entry { display: grid; gap: var(--space-3); }
  .period { display: grid; gap: var(--space-1); align-content: start; }
  .dates { font-size: 1.125rem; font-weight: 600; line-height: 1.2; }
  .employment { font-size: 0.875rem; line-height: 1.2; }
  .card {
    display: grid;
    gap: 10px;
    padding: var(--space-6);
    border-radius: var(--radius-card);
    background: var(--color-surface);
  }
  h3 { font-size: 1.5rem; font-weight: 700; line-height: 1.2; }
  .company { color: var(--color-primary); font-size: 1.125rem; font-weight: 500; line-height: 1.2; }
  ul { margin: 0; padding: 0; list-style: none; color: var(--color-muted); }
  li { position: relative; padding-left: 0.75em; }
  li::before { position: absolute; left: 0; content: '•'; }

  @media (min-width: 768px) {
    .experience { padding-block: var(--space-8); }
    .experience :global(.portfolio-container) { padding-inline: var(--grid-margin); }
    h2 { font-size: 2.5rem; }
  }

  @media (min-width: 1024px) {
    .experience { padding-block: var(--space-16); }
    h2 { font-size: 3rem; }
    .entry {
      grid-template-columns: 180px minmax(0, 1fr);
      column-gap: var(--space-4);
    }
  }
</style>
