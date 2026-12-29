<script lang="ts">
  import { page } from '$app/state';
  import StatusPage from '#lib/components/StatusPage.svelte';
</script>

<StatusPage kind={page.status === 404 ? 'not-found' : 'error'} />
