<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { IconName } from '#lib/icons';
  import Icon from './Icon.svelte';

  let {
    children,
    variant = 'primary',
    size = 'md',
    iconLeft,
    iconRight,
    href,
    target,
    replaceState = false,
    ariaLabel,
    ariaHaspopup,
    disabled = false,
    type = 'button',
    onclick
  }: {
    children: Snippet;
    variant?: 'primary' | 'secondary' | 'inverse' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    iconLeft?: IconName;
    iconRight?: IconName;
    href?: string;
    target?: '_self' | '_blank';
    replaceState?: boolean;
    ariaLabel?: string;
    ariaHaspopup?: 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid';
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    onclick?: (event: MouseEvent) => void;
  } = $props();
</script>

{#snippet content()}
  {#if iconLeft}
    <Icon name={iconLeft} size={16} />
  {/if}
  {@render children()}
  {#if iconRight}
    <Icon name={iconRight} size={16} />
  {/if}
{/snippet}

{#if href && !disabled}
  <a class="control {variant} {size}" {href} {target} data-sveltekit-replacestate={replaceState ? '' : undefined} aria-label={ariaLabel} aria-haspopup={ariaHaspopup} rel={target === '_blank' ? 'noopener noreferrer' : undefined} {onclick}>
    {@render content()}
  </a>
{:else}
  <button class="control {variant} {size}" {type} {disabled} aria-label={ariaLabel} aria-haspopup={ariaHaspopup} {onclick}>
    {@render content()}
  </button>
{/if}

<style>
  .control {
    display: inline-flex;
    width: fit-content;
    max-width: 100%;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    min-height: 44px;
    border: 1px solid transparent;
    border-radius: var(--radius-control);
    font-weight: var(--font-weight-semibold);
    line-height: var(--line-height-tight);
    text-decoration: none;
    cursor: pointer;
    transition: color var(--motion-duration) var(--motion-easing),
      background-color var(--motion-duration) var(--motion-easing),
      border-color var(--motion-duration) var(--motion-easing),
      transform var(--motion-duration) var(--motion-easing);
  }
  @media (prefers-reduced-motion: no-preference) {
    .control:active:not(:disabled) { transform: scale(0.97); }
  }

  .sm { padding: 8px var(--space-3); font-size: 0.875rem; }
  .md { min-height: 48px; padding: 10px var(--space-3); font-size: 1rem; }
  .lg { min-height: 56px; padding: 12px var(--space-3); font-size: 1.25rem; }
  .primary { background: var(--color-primary); color: var(--color-on-primary); }
  .primary:hover:not(:disabled) { background: var(--color-action-hover); }
  .primary:active:not(:disabled) { background: var(--color-action-active); }
  .secondary { border-color: var(--color-primary); color: var(--color-primary); background: transparent; }
  .secondary:hover:not(:disabled) { background: var(--color-surface-ice); }
  .inverse { border-color: currentColor; color: var(--color-on-primary); background: transparent; --focus-color: white; }
  .inverse:hover:not(:disabled) { background: rgb(255 255 255 / 15%); }
  .inverse:active:not(:disabled) { background: rgb(255 255 255 / 25%); }
  .ghost {
    position: relative;
    min-height: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    color: var(--color-primary);
    background: transparent;
  }
  .ghost::after {
    position: absolute;
    inset: -14px 0;
    content: '';
  }
  .ghost:hover:not(:disabled) {
    color: var(--color-action-hover);
    background: transparent;
  }
  .ghost:active:not(:disabled) { color: var(--color-action-active); }
  .control:disabled { opacity: 0.55; cursor: not-allowed; }
</style>
