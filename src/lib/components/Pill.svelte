<script lang="ts">
  let { label, variant = 'category' }: {
    label: string;
    variant?: 'category' | 'skill';
  } = $props();
</script>

<span class="pill {variant}">{label}</span>

<style>
  .pill {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    max-width: 100%;
    border-radius: var(--radius-pill);
    background: var(--color-surface-ice);
    color: var(--color-ink);
    font-weight: var(--font-weight-medium);
    line-height: var(--line-height-tight);
    overflow-wrap: anywhere;
    transition: background-color 180ms ease-out, color 180ms ease-out;
  }
  @media (hover: hover) {
    .pill:hover { background: #c7eafa; }
  }

  .category { min-height: 28px; padding: 4px 12px; font-size: 0.875rem; }
  .skill { min-height: 32px; padding: 6px 12px; font-size: 1rem; }
</style>
