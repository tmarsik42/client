<script lang="ts">
  import type { File } from '$lib/types';
  import FileCard from './FileCard.svelte';

  const { files }: { files: File[] } = $props();

  const fileCount = $derived(files.length);
  const hasFiles = $derived(fileCount > 0);
</script>

{#if hasFiles}
  <div class="space-y-6">
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {#each files as file (file.id)}
        <FileCard {file} />
      {/each}
    </div>

    <div class="text-center text-gray-400 text-sm">
      Showing {fileCount} file{fileCount !== 1 ? 's' : ''}
    </div>
  </div>
{:else}
  <div class="text-center py-12">
    <div class="text-6xl mb-4">📁</div>
    <h3 class="text-xl font-semibold text-white mb-2">No files found</h3>
    <p class="text-gray-400">Upload some files to get started!</p>
  </div>
{/if}
