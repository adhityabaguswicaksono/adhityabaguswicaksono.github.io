<script lang="ts">
  import type { Project } from '#lib/types/portfolio';
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';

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
    if (event.target !== dialog || !dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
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

      <!-- The scrollable region needs keyboard focus. -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="details" role="region" aria-label="Project information" tabindex="0">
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
              <svg width="48" height="40" viewBox="0 0 48 40" aria-hidden="true">
                <rect x="2" y="3" width="44" height="33" rx="4" fill="none" stroke="currentColor" stroke-width="2" />
                <circle cx="34" cy="13" r="3" fill="currentColor" />
                <path d="M5 32 17 20l8 8 6-6 12 10Z" fill="currentColor" />
              </svg>
              <span>Image placeholder</span>
            </div>
          {/if}
          <p>{project.layoutDescription}</p>
        </section>

        {#if project.technologies.length}
          <section>
            <h3>Tools</h3>
            <p>{project.technologies.join(', ')}</p>
          </section>
        {/if}
      </div>

      <footer>
        <Button onclick={onClose}>Close</Button>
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
    overflow: hidden;
    border: 0;
    border-radius: var(--radius-card);
    background: var(--color-surface);
    color: var(--color-ink);
  }

  dialog::backdrop { background: rgb(11 44 61 / 65%); }
  .modal-content {
    display: flex;
    max-height: calc(100dvh - 32px);
    flex-direction: column;
    padding: var(--space-6);
  }

  header {
    display: flex;
    flex: none;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-4);
    padding-bottom: var(--space-3);
    border-bottom: 1px solid var(--color-border);
  }

  h2 { font-size: var(--font-size-modal); font-weight: 700; line-height: 1.2; }
  h3 { color: var(--color-primary); font-size: 1rem; font-weight: 600; line-height: 1.2; }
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
  .details {
    display: grid;
    min-height: 0;
    gap: var(--space-4);
    padding-block: var(--space-3);
    overflow-y: auto;
    overscroll-behavior: contain;
    color: var(--color-muted);
  }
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
    font-size: 0.875rem;
    font-weight: 500;
  }

  .placeholder svg { color: #7097ae; }
  .layouts { display: flex; flex-wrap: wrap; gap: var(--space-2); }
  .layouts img { width: 100%; height: auto; border-radius: var(--radius-panel); }
  footer {
    display: flex;
    flex: none;
    justify-content: flex-end;
    padding-top: var(--space-3);
    border-top: 1px solid var(--color-border);
  }
  footer :global(.control) { min-width: 148px; }

  @media (max-width: 600px) {
    .modal-content { padding: var(--space-4); }
    h2 { font-size: 1.5rem; }
    .placeholder { min-height: 120px; }
  }
</style>
