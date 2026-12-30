<script lang="ts">
  import { useI18n } from '#lib/i18n/context';
  const i18n = useI18n();
  import type { Project, ProjectImage } from '#lib/types/portfolio';
  import Button from './Button.svelte';
  import IconButton from './IconButton.svelte';

  let { project, onClose, returnFocus = null }: {
    project: Project | null;
    onClose: () => void;
    returnFocus?: HTMLElement | null;
  } = $props();

  const titleId = $props.id();
  let dialog = $state<HTMLDialogElement>();
  let closeButton = $state<HTMLButtonElement>();
  let closing = $state(false);

  function getLayoutFigures(project: Project) {
    const figures: { images: ProjectImage[]; description: string; grouped: boolean; group?: string }[] = [];
    for (const image of project.layouts) {
      const group = image.group && project.layoutGroups?.[image.group] ? image.group : undefined;
      const existing = group ? figures.find((figure) => figure.group === group) : undefined;
      if (existing) {
        existing.images.push(image);
      } else {
        figures.push({
          images: [image],
          description: group ? project.layoutGroups?.[group] ?? '' : image.description ?? '',
          grouped: Boolean(group),
          group
        });
      }
    }
    return figures;
  }

  let layoutFigures = $derived(project ? getLayoutFigures(project) : []);

  $effect(() => {
    if (!dialog || !project) return;

    const element = dialog;
    const focusTarget = returnFocus ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    element.showModal();
    closeButton?.focus({ preventScroll: true });

    return () => {
      if (element.open) element.close();
      document.body.style.overflow = previousOverflow;
      focusTarget?.focus();
    };
  });

  function handleCancel(event: Event) {
    event.preventDefault();
    requestClose();
  }

  function requestClose() {
    if (closing) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }
    closing = true;
  }

  function handleAnimationEnd(event: AnimationEvent) {
    if (event.target !== dialog || !closing) return;
    closing = false;
    onClose();
  }

  function handleBackdrop(event: PointerEvent) {
    if (event.target !== dialog || !dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) requestClose();
  }
</script>

<dialog bind:this={dialog} class={{ closing }} aria-labelledby={titleId} oncancel={handleCancel}
  onpointerdown={handleBackdrop} onanimationend={handleAnimationEnd}>
  {#if project}
    <div class="modal-content">
      <header>
        <h2 id={titleId}>{project.title}</h2>
        <IconButton bind:element={closeButton} variant="ghost" size="m" icon="xmark" label={i18n.messages.actions.closeProject} onclick={requestClose} />
      </header>

      <!-- The scrollable region needs keyboard focus. -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="details" role="region" aria-label={i18n.messages.modal.information} tabindex="0">
        <section>
          <h3>{i18n.messages.modal.overview}</h3>
          <p>{project.description}</p>
        </section>

        {#if project.features.length}
          <section>
            <h3>{i18n.messages.modal.features}</h3>
            <ul>
              {#each project.features as feature}
                <li>{feature}</li>
              {/each}
            </ul>
          </section>
        {/if}

        <section>
          <h3>{i18n.messages.modal.layout}</h3>
          {#if project.layouts.length}
            <div class="layouts">
              {#each layoutFigures as figure}
                <figure>
                  <div class={figure.grouped ? 'phone-group' : undefined}>
                    {#each figure.images as layout}
                      <img src={layout.src} alt={layout.alt} loading="lazy" />
                    {/each}
                  </div>
                  {#if figure.description}<figcaption>{figure.description}</figcaption>{/if}
                </figure>
              {/each}
            </div>
          {:else}
            <div class="placeholder">
              <svg width="48" height="40" viewBox="0 0 48 40" aria-hidden="true">
                <rect x="2" y="3" width="44" height="33" rx="4" fill="none" stroke="currentColor" stroke-width="2" />
                <circle cx="34" cy="13" r="3" fill="currentColor" />
                <path d="M5 32 17 20l8 8 6-6 12 10Z" fill="currentColor" />
              </svg>
              <span>{i18n.messages.modal.placeholder}</span>
            </div>
          {/if}
          <p>{project.layoutDescription}</p>
        </section>

        {#if project.technologies.length}
          <section>
            <h3>{i18n.messages.modal.tools}</h3>
            <p>{project.technologies.join(', ')}</p>
          </section>
        {/if}
      </div>

      <footer>
        <Button onclick={requestClose}>{i18n.messages.actions.close}</Button>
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

  dialog[open] { animation: modal-enter 200ms ease-out both; }
  dialog::backdrop { background: rgb(11 44 61 / 65%); }
  dialog[open]::backdrop { animation: backdrop-enter 200ms ease-out both; }
  dialog[open].closing { animation: modal-exit 160ms ease-in both; }
  dialog[open].closing::backdrop { animation: backdrop-exit 160ms ease-in both; }

  @keyframes modal-enter {
    from { opacity: 0; transform: translateY(12px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes modal-exit {
    from { opacity: 1; transform: translateY(0) scale(1); }
    to { opacity: 0; transform: translateY(8px) scale(0.98); }
  }
  @keyframes backdrop-enter {
    from { background: rgb(11 44 61 / 0%); }
    to { background: rgb(11 44 61 / 65%); }
  }
  @keyframes backdrop-exit {
    from { background: rgb(11 44 61 / 65%); }
    to { background: rgb(11 44 61 / 0%); }
  }

  @media (prefers-reduced-motion: reduce) {
    dialog[open], dialog[open]::backdrop { animation: none; }
  }
  .modal-content {
    display: flex;
    max-height: calc(100dvh - 32px);
    flex-direction: column;
    padding: var(--space-6);
  }

  header {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    padding-bottom: var(--space-3);
    border-bottom: 1px solid var(--color-border);
  }

  h2 { font-size: var(--font-size-modal); font-weight: 700; line-height: 1.2; }
  h3 { color: var(--color-primary); font-size: 1rem; font-weight: 600; line-height: 1.2; }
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
  .layouts { display: flex; flex-direction: column; gap: var(--space-6); }
  .layouts figure { width: 100%; margin: 0; }
  .layouts img { display: block; width: 100%; height: auto; border-radius: var(--radius-panel); }
  .phone-group { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: var(--space-3); }
  .phone-group img { flex: 1 1 130px; width: 0; max-width: 220px; min-width: min(130px, 100%); }
  .layouts figcaption { margin-top: var(--space-2); color: var(--color-muted); }
  footer {
    display: flex;
    flex: none;
    justify-content: flex-end;
    padding-top: var(--space-3);
    border-top: 1px solid var(--color-border);
  }

  @media (max-width: 600px) {
    .modal-content { padding: var(--space-4); }
    h2 { font-size: 1.5rem; }
    .placeholder { min-height: 120px; }
  }
</style>
