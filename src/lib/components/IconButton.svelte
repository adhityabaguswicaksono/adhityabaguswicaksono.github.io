<script lang="ts">
  import type { IconName } from '#lib/icons';
  import Icon from './Icon.svelte';

  let {
    icon,
    label,
    variant = 'ghost',
    size = 'm',
    disabled = false,
    expanded,
    controls,
    element = $bindable<HTMLButtonElement>(),
    onclick
  }: {
    icon: IconName;
    label: string;
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 's' | 'm' | 'l';
    disabled?: boolean;
    expanded?: boolean;
    controls?: string;
    element?: HTMLButtonElement;
    onclick?: (event: MouseEvent) => void;
  } = $props();
</script>

<button bind:this={element} type="button" class="icon-button {variant} {size}"
  aria-label={label} aria-expanded={expanded} aria-controls={controls} {disabled} {onclick}>
  <Icon name={icon} size={size === 'l' ? 24 : 16} />
</button>

<style>
  .icon-button {
    display: inline-grid;
    flex: none;
    place-items: center;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-control);
    cursor: pointer;
    transition: color var(--motion-duration) var(--motion-easing),
      background-color var(--motion-duration) var(--motion-easing),
      border-color var(--motion-duration) var(--motion-easing),
      transform var(--motion-duration) var(--motion-easing);
  }
  .s { width: 40px; height: 40px; }
  .m { width: 48px; height: 48px; }
  .l { width: 56px; height: 56px; }
  .primary { background: var(--color-primary); color: var(--color-on-primary); }
  .primary:hover:not(:disabled) { background: var(--color-action-hover); }
  .primary:active:not(:disabled) { background: var(--color-action-active); }
  .secondary { border-color: var(--color-primary); color: var(--color-primary); background: transparent; }
  .secondary:hover:not(:disabled) { background: var(--color-surface-ice); }
  .ghost { border: 0; color: var(--color-primary); background: transparent; }
  .ghost:hover:not(:disabled) { color: var(--color-action-hover); background: transparent; }
  .ghost:active:not(:disabled) { color: var(--color-action-active); }
  .icon-button:disabled { opacity: 0.55; cursor: not-allowed; }
  @media (prefers-reduced-motion: no-preference) {
    .icon-button:active:not(:disabled) { transform: scale(0.97); }
  }
</style>
