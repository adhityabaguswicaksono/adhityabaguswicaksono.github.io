<script lang="ts">
  import { icons, type IconName } from '#lib/icons';

  let {
    name,
    size = 24,
    label
  }: { name: IconName; size?: number; label?: string } = $props();
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox={icons[name].viewBox}
  width={size}
  height={size}
  fill="currentColor"
  role={label ? 'img' : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : 'true'}
  focusable="false"
>
  <path d={icons[name].path} />
</svg>

<style>
  svg {
    display: inline-block;
    flex: none;
    vertical-align: middle;
  }
</style>
