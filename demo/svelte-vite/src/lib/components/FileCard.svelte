<script lang="ts">
  import type { File } from '$lib/types';

  const { file }: { file: File } = $props();

  const isImage = $derived(file.mime.startsWith('image/'));
  const isVideo = $derived(file.mime.startsWith('video/'));
  const isAudio = $derived(file.mime.startsWith('audio/'));

  const fileSize = $derived(() => {
    if (file.size < 1024) return `${file.size} B`;
    if (file.size < 1024 * 1024) return `${(file.size / 1024).toFixed(1)} KB`;
    if (file.size < 1024 * 1024 * 1024) return `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    return `${(file.size / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  });

  const displayUrl = $derived(file.url || '/api/placeholder/300/200');

  function getFileIcon() {
    if (isImage) return '🖼️';
    if (isVideo) return '🎥';
    if (isAudio) return '🎵';
    return '📄';
  }
</script>

<div class="group bg-white/10 backdrop-blur-md rounded-lg overflow-hidden hover:bg-white/20 transition-all duration-300">
  <div class="relative aspect-video overflow-hidden">
    {#if isImage}
      <img
        src={displayUrl}
        alt={file.alternativeText || file.name}
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
    {:else}
      <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800">
        <span class="text-6xl">{getFileIcon()}</span>
      </div>
    {/if}

    <div class="absolute top-2 right-2">
      <span class="bg-black/70 text-white text-xs px-2 py-1 rounded">
        {file.ext.toUpperCase()}
      </span>
    </div>
  </div>

  <div class="p-4 space-y-2">
    <h3 class="font-semibold text-white truncate" title={file.name}>
      {file.name}
    </h3>

    {#if file.alternativeText}
      <p class="text-sm text-gray-300 line-clamp-2">
        {file.alternativeText}
      </p>
    {/if}

    <div class="flex items-center justify-between text-xs text-gray-400">
      <span>{fileSize()}</span>
      <span>{file.width && file.height ? `${file.width}×${file.height}` : ''}</span>
    </div>

    <div class="text-xs text-gray-500">
      {file.mime}
    </div>
  </div>
</div>
