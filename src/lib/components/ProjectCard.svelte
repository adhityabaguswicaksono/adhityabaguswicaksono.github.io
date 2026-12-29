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
    container: project-card / inline-size;
    display: flex;
    flex-direction: column;
    height: 100%;
    min-width: 0;
    overflow: hidden;
    border-radius: var(--radius-card);
    background: var(--color-surface);
    color: var(--color-ink);
    transition: transform 200ms ease-out, box-shadow 200ms ease-out;
  }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 26px rgb(11 44 61 / 15%);
    }
  }

  .cover {
    position: relative;
    flex: none;
    height: 144px;
    overflow: hidden;
    color: white;
    background: linear-gradient(to bottom right, var(--cover-start), var(--cover-end));
  }

  .cover-text {
    position: absolute;
    bottom: var(--space-6);
    left: var(--space-6);
    z-index: 1;
    display: grid;
    gap: 6px;
    min-width: 0;
  }

  .cover :global(.accent) {
    position: absolute;
    top: 8px;
    right: 8px;
  }

  .index { font-size: 0.75rem; font-weight: 600; line-height: 1.2; }
  .brand { font-size: 2.25rem; font-weight: 700; line-height: 1.2; }

  .information {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
    min-height: 156px;
    padding: var(--space-4);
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

  @container project-card (max-width: 320px) {
    .brand { font-size: 1.75rem; }
  }
</style>
