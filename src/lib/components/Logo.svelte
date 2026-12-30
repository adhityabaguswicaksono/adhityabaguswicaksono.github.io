<script lang="ts">
  let {
    variant = 'blue',
    width = 96,
    alt = 'ABW'
  }: { variant?: 'blue' | 'white' | 'ink'; width?: number; alt?: string } = $props();
</script>

<img src="/logos/abw-{variant}.svg" {alt} {width} class="logo" />

<style>
  .logo {
    display: block;
    height: auto;
    flex-shrink: 0;
  }
</style>
