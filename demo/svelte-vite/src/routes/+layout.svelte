<script lang="ts">
  import '../app.css';
  import { page } from '$app/state';
  import Toaster from '$lib/components/Toaster.svelte';
  import Nav from '$lib/components/Nav.svelte';
  
  const { children } = $props();
  let currentPath = $derived(page.url.pathname);
</script>

<Toaster />

<div class="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
  <Nav {currentPath} />

  <main class="container mx-auto px-4 py-8">
    {@render children?.()}
  </main>
</div>

<style>
  :global(body) {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
</style>
