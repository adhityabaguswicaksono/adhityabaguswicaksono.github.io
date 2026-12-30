<script lang="ts">
  import { useI18n } from '#lib/i18n/context';
  const i18n = useI18n();
  import { reveal } from '#lib/motion/reveal';
  import Logo from '#lib/components/Logo.svelte';
  import ProjectCard from '#lib/components/ProjectCard.svelte';
  import ProjectModal from '#lib/components/ProjectModal.svelte';
  import type { Project } from '#lib/types/portfolio';

  let { projects }: { projects: Project[] } = $props();
  let orderedProjects = $derived([...projects].reverse());
  let selected = $state<Project | null>(null);
  let trigger = $state<HTMLButtonElement | null>(null);

  function openProject(project: Project, button: HTMLButtonElement) {
    trigger = button;
    selected = project;
  }
</script>

<section id="projects" tabindex="-1" class="projects surface-ice" aria-labelledby="projects-title">
  <div class="portfolio-container">
    <div class="heading" {@attach reveal}>
      <Logo variant="ink" width={100} alt="" />
      <h2 id="projects-title">{i18n.messages.sections.projects}</h2>
    </div>

    <div class="project-grid">
      {#each orderedProjects as project, index (project.id)}
        <div class={['grid-item', { wide: [3, 4, 8, 9].includes(index % 10) }]}
          style:--reveal-delay="{(index % 3) * 70}ms" {@attach reveal}>
          <ProjectCard {project} {index} onOpen={openProject} />
        </div>
      {/each}
    </div>
  </div>
</section>

<ProjectModal project={selected} returnFocus={trigger} onClose={() => { selected = null; }} />

<style>
  .projects { padding-block: 24px; }
  .projects :global(.portfolio-container) { padding-inline: 24px; }
  .heading { display: grid; justify-items: start; gap: var(--space-2); margin-bottom: var(--space-6); }
  h2 { font-size: 2.25rem; font-weight: 700; line-height: var(--line-height-tight); }
  .project-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-6); }
  .grid-item { min-width: 0; }

  @media (min-width: 768px) {
    .projects { padding-block: var(--space-8); }
    .projects :global(.portfolio-container) { padding-inline: var(--grid-margin); }
    h2 { font-size: 2.5rem; }
    .project-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }

  @media (min-width: 1024px) {
    .projects { padding-block: var(--space-16); }
    .heading { margin-bottom: var(--space-8); }
    h2 { font-size: 3rem; }
    .project-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); }
    .grid-item { grid-column: span 4; }
    .grid-item.wide { grid-column: span 6; }
  }
</style>
