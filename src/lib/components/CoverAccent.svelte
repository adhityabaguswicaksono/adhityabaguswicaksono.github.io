<script lang="ts">
  import type { CoverAccent } from '#lib/project-covers';

  let { variant }: { variant: CoverAccent } = $props();
</script>

<svg class="accent" viewBox="0 0 150 142" width="150" height="142" aria-hidden="true" focusable="false">
  {#if variant === 'circles'}
    <circle cx="75" cy="71" r="55" opacity=".06" />
    <circle cx="75" cy="71" r="43" opacity=".095" />
    <circle cx="75" cy="71" r="31" opacity=".13" />
  {:else if variant === 'stack'}
    <rect x="26" y="30" width="70" height="44" rx="8" opacity=".08" />
    <rect x="38" y="42" width="70" height="44" rx="8" opacity=".115" />
    <rect x="50" y="54" width="70" height="44" rx="8" opacity=".15" />
  {:else}
    <rect x="18" y="42" width="114" height="8" rx="4" opacity=".09" />
    <rect x="18" y="60" width="114" height="8" rx="4" opacity=".125" />
    <rect x="18" y="78" width="114" height="8" rx="4" opacity=".16" />
  {/if}
</svg>

<style>
  .accent {
    display: block;
    flex: none;
    fill: white;
  }
</style>
