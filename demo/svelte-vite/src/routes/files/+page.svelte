<script lang="ts">
  import { strapiClient } from '$lib/strapi';
  import type { File } from '$lib/types';
  import CTA from '$lib/components/CTA.svelte';
  import FileGallery from '$lib/components/FileGallery.svelte';
  import FileUpload from '$lib/components/FileUpload.svelte';
  import {pushToast} from "$lib/utils/toast.ts";

  let files = $state<File[]>([]);
  let isUploading = $state(false);

  async function fetchFiles() {
    try {
      const response = await strapiClient.files.find();
      files = response;
      pushToast(`${response.length} files fetched successfully`, 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : `${error}`;
      pushToast(message, 'error', 5000);
    }
  }

  async function handleUpload(filesToUpload: globalThis.File[]) {
    isUploading = true;
    const successfulUploads: string[] = [];
    const failedUploads: string[] = [];

    try {
      for (const file of filesToUpload) {
        try {
          await strapiClient.files.upload(file, {
            fileInfo: {
              name: file.name,
              alternativeText: `Uploaded file: ${file.name}`,
              caption: `File uploaded via Svelte demo - ${new Date().toLocaleString()}`,
            },
          });
          successfulUploads.push(file.name);
        } catch (error) {
          console.error(`Failed to upload ${file.name}:`, error);
          failedUploads.push(file.name);
        }
      }

      if (successfulUploads.length > 0) {
        pushToast(`Successfully uploaded ${successfulUploads.length} file(s)`, 'success');
      }

      if (failedUploads.length > 0) {
        pushToast(`Failed to upload ${failedUploads.length} file(s): ${failedUploads.join(', ')}`, 'error', 5000);
      }

      await fetchFiles();
    } catch (error) {
      pushToast('Upload process failed', 'error', 5000);
      console.error('Upload error:', error);
    } finally {
      isUploading = false;
    }
  }
</script>

<svelte:head>
  <title>Files Demo - Strapi Client</title>
</svelte:head>

<div class="space-y-8">
  <div class="text-center">
    <h1 class="text-4xl font-bold text-white mb-4">Files Management Demo</h1>
    <p class="text-gray-300">Upload and manage your Strapi media library</p>
  </div>

  <FileUpload onUpload={handleUpload} {isUploading} />

  <div class="flex justify-center">
    <CTA
      value={files.length ? `Reload Files (${files.length})` : 'Fetch Files'}
      onclick={fetchFiles}
    />
  </div>

  {#if files.length > 0}
    <div>
      <h2 class="text-2xl font-bold text-white mb-6 text-center">
        Media Library ({files.length} files)
      </h2>
      <FileGallery {files} />
    </div>
  {/if}
</div>
