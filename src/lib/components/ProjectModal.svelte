<script lang="ts">
  import type { Project } from '#lib/types/portfolio';
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';
  import Pill from './Pill.svelte';

  let { project, onClose, returnFocus = null }: {
    project: Project | null;
    onClose: () => void;
    returnFocus?: HTMLElement | null;
  } = $props();

  const titleId = $props.id();
  let dialog = $state<HTMLDialogElement>();
  let closeButton = $state<HTMLButtonElement>();

  $effect(() => {
    if (!dialog || !project) return;

    const element = dialog;
    const focusTarget = returnFocus ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    element.showModal();
    closeButton?.focus();

    return () => {
      if (element.open) element.close();
      document.body.style.overflow = previousOverflow;
      focusTarget?.focus();
    };
  });

  function handleCancel(event: Event) {
    event.preventDefault();
    onClose();
  }

  function handleBackdrop(event: PointerEvent) {
    if (event.target === dialog) onClose();
  }
</script>

<dialog bind:this={dialog} aria-labelledby={titleId} oncancel={handleCancel} onpointerdown={handleBackdrop}>
  {#if project}
    <div class="modal-content">
      <header>
        <h2 id={titleId}>{project.title}</h2>
        <button bind:this={closeButton} type="button" class="close-icon" aria-label="Close project details" onclick={onClose}>
          <Icon name="xmark" size={20} />
        </button>
      </header>

      <div class="details">
        <section>
          <h3>Overview</h3>
          <p>{project.description}</p>
        </section>

        {#if project.features.length}
          <section>
            <h3>Features</h3>
            <ul>
              {#each project.features as feature}
                <li>{feature}</li>
              {/each}
            </ul>
          </section>
        {/if}

        <section>
          <h3>Layout</h3>
          {#if project.layouts.length}
            <div class="layouts">
              {#each project.layouts as layout}
                <img src={layout.src} alt={layout.alt} loading="lazy" />
              {/each}
            </div>
          {:else}
            <div class="placeholder">
              <Icon name="image" size={24} />
              <span>Image placeholder</span>
            </div>
          {/if}
          <p>{project.layoutDescription}</p>
        </section>

        {#if project.technologies.length}
          <section>
            <h3>Tools</h3>
            <div class="tools">
              {#each project.technologies as technology}
                <Pill label={technology} variant="skill" />
              {/each}
            </div>
          </section>
        {/if}
      </div>

      <footer>
        <Button variant="secondary" onclick={onClose}>Close</Button>
      </footer>
    </div>
  {/if}
</dialog>

<style>
  dialog {
    position: fixed;
    inset: 0;
    width: min(640px, calc(100% - 32px));
    max-width: none;
    max-height: calc(100dvh - 32px);
    margin: auto;
    padding: 0;
    overflow: auto;
    border: 0;
    border-radius: var(--radius-card);
    background: var(--color-surface);
    color: var(--color-ink);
  }

  dialog::backdrop { background: rgb(11 44 61 / 65%); }
  .modal-content { padding: var(--space-6); }

  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-4);
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--color-border);
  }

  h2 { font-size: var(--font-size-modal); font-weight: 700; line-height: 1.2; }
  h3 { font-size: 1.125rem; font-weight: 600; line-height: 1.2; }
  .close-icon {
    display: grid;
    flex: none;
    width: 44px;
    height: 44px;
    place-items: center;
    margin: -8px -8px 0 0;
    border: 0;
    border-radius: var(--radius-control);
    background: transparent;
    cursor: pointer;
  }

  .close-icon:hover { background: var(--color-surface-ice); }
  .details { display: grid; gap: var(--space-5); padding-block: var(--space-5); }
  section { display: grid; gap: var(--space-2); }
  ul { margin: 0; padding-left: var(--space-6); }
  .placeholder {
    display: flex;
    min-height: 180px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    border-radius: var(--radius-panel);
    background: #eaf5fa;
    color: var(--color-muted);
  }

  .layouts, .tools { display: flex; flex-wrap: wrap; gap: var(--space-2); }
  .layouts img { width: 100%; height: auto; border-radius: var(--radius-panel); }
  footer { display: flex; justify-content: flex-end; }

  @media (max-width: 600px) {
    .modal-content { padding: var(--space-4); }
    h2 { font-size: 1.5rem; }
    .placeholder { min-height: 120px; }
  }
</style>
