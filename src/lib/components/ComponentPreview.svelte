<script lang="ts">
  import { projects } from '#lib/data/index';
  import type { Project } from '#lib/types/portfolio';
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';
  import IconButton from './IconButton.svelte';
  import Logo from './Logo.svelte';
  import Pill from './Pill.svelte';
  import ProjectCard from './ProjectCard.svelte';
  import ProjectModal from './ProjectModal.svelte';

  let selected = $state<Project | null>(null);
  let trigger = $state<HTMLElement | null>(null);

  function openProject(project: Project, button: HTMLButtonElement) {
    trigger = button;
    selected = project;
  }
</script>

<div class="preview portfolio-container">
  <h2 class="type-section">UI components</h2>
  <div class="samples">
    <Logo width={120} />
    <div class="dark-logo"><Logo variant="white" width={120} /></div>
    <Icon name="arrow-up" />
    <Icon name="linkedin-in" />
    <Icon name="envelope" />
  </div>
  <div class="samples">
    <IconButton icon="arrow-right" label="Primary icon button" variant="primary" size="s" />
    <IconButton icon="arrow-right" label="Secondary icon button" variant="secondary" />
    <IconButton icon="arrow-right" label="Ghost icon button" size="l" />
    <IconButton icon="arrow-right" label="Disabled icon button" disabled />
  </div>
  <div class="samples">
    <Button size="lg" iconRight="arrow-right">Primary</Button>
    <Button variant="secondary" iconLeft="envelope">Secondary</Button>
    <Button variant="ghost" iconLeft="arrow-left" iconRight="arrow-right">Ghost</Button>
    <div class="dark-logo"><Button variant="inverse">Inverse</Button></div>
    <Button size="sm" disabled>Disabled</Button>
    <Pill label="UI Design" />
    <Pill label="HTML" variant="skill" />
  </div>
  <div class="cards">
    {#each projects.slice(0, 3) as project, index (project.id)}
      <ProjectCard {project} {index} onOpen={openProject} />
    {/each}
  </div>
</div>

<ProjectModal project={selected} returnFocus={trigger} onClose={() => { selected = null; }} />

<style>
  .preview { display: grid; gap: var(--space-6); padding-block: var(--space-12); }
  .samples { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-4); }
  .dark-logo { padding: var(--space-4); border-radius: var(--radius-panel); background: var(--color-ink); }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: var(--space-4); }
</style>
