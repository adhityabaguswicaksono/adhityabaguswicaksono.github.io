<script lang="ts">
  import type { Project } from '#lib/types/portfolio';
  import { projectCovers } from '#lib/project-covers';
  import CoverAccent from './CoverAccent.svelte';
  import Icon from './Icon.svelte';
  import Pill from './Pill.svelte';

  let { project, index, onOpen }: {
    project: Project;
    index: number;
    onOpen: (project: Project, trigger: HTMLButtonElement) => void;
  } = $props();

  let cover = $derived(projectCovers[project.id] ?? {
    title: project.title,
    colors: ['#0b2c3d', '#174d75'] as [string, string],
    accent: 'circles' as const
  });
</script>

<article class="card">
  <div class="cover" style:--cover-start={cover.colors[0]} style:--cover-end={cover.colors[1]} aria-hidden="true">
    <div class="cover-text">
      <span class="index">PORTFOLIO / {String(index + 1).padStart(2, '0')}</span>
      <span class="brand">{cover.title}</span>
    </div>
    <CoverAccent variant={cover.accent} />
  </div>
  <div class="information">
    <h3>{project.title}</h3>
    <div class="categories">
      {#each project.categories as category}
        <Pill label={category} />
      {/each}
    </div>
    <button type="button" class="view" aria-haspopup="dialog" aria-label="View project: {project.title}"
      onclick={(event) => onOpen(project, event.currentTarget)}>
      View project <Icon name="arrow-right" size={16} />
    </button>
  </div>
</article>

<style>
  .card {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-width: 0;
    overflow: hidden;
    border-radius: var(--radius-card);
    background: var(--color-surface);
    color: var(--color-ink);
  }

  .cover {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 144px;
    overflow: hidden;
    padding-left: var(--space-6);
    color: white;
    background: linear-gradient(to bottom right, var(--cover-start), var(--cover-end));
  }

  .cover-text {
    position: relative;
    z-index: 1;
    display: grid;
    gap: var(--space-2);
    min-width: 0;
  }

  .index { font-size: 0.75rem; font-weight: 600; line-height: 1.2; }
  .brand { font-size: clamp(1.5rem, 3vw, 2.25rem); font-weight: 700; line-height: 1.1; }

  .information {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
    padding: var(--space-4) var(--space-6);
  }

  h3 { font-size: var(--font-size-project); font-weight: 600; line-height: 1.2; }
  .categories { display: flex; flex-wrap: wrap; gap: var(--space-2); }

  .view {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    min-height: 44px;
    margin-top: auto;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--color-primary);
    font-weight: 600;
    cursor: pointer;
  }

  .view:hover { color: var(--color-action-hover); text-decoration: underline; }
  .view:active { color: var(--color-action-active); }

  @media (max-width: 480px) {
    .cover { padding-left: var(--space-4); }
    .information { padding-inline: var(--space-4); }
    .cover :global(.accent) { margin-right: -24px; }
  }
</style>
