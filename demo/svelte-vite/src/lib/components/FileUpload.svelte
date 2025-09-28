<script lang="ts">
  import {pushToast} from "$lib/utils/toast.ts";

  const {
    onUpload,
    isUploading = false
  }: {
    onUpload: (files: globalThis.File[]) => Promise<void>;
    isUploading?: boolean;
  } = $props();

  const ACCEPTED_FILE_TYPES = {
    'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'],
    'video/*': ['.mp4', '.avi', '.mov'],
    'audio/*': ['.mp3', '.wav'],
  };

  const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

  let selectedFiles = $state<globalThis.File[]>([]);
  let isDragging = $state(false);
  let fileInputRef = $state<HTMLInputElement>();

  const hasFiles = $derived(selectedFiles.length > 0);
  const totalSize = $derived(
    selectedFiles.reduce((sum, file) => sum + file.size, 0)
  );

  function validateFile(file: globalThis.File): boolean {
    if (file.size > MAX_FILE_SIZE) {
      pushToast(`File "${file.name}" is too large. Maximum size is 50MB.`, 'error', 5000);
      return false;
    }

    const fileType = file.type;
    const isValidType = Object.keys(ACCEPTED_FILE_TYPES).some((acceptedType) => {
      if (acceptedType.endsWith('/*')) {
        return fileType.startsWith(acceptedType.slice(0, -1));
      }
      return fileType === acceptedType;
    });

    if (!isValidType) {
      pushToast(`File type "${fileType}" is not supported.`, 'error', 5000);
      return false;
    }

    return true;
  }

  function handleFiles(files: FileList | null) {
    if (!files) return;

    const validFiles: globalThis.File[] = [];
    const fileArray = Array.from(files);

    fileArray.forEach((file) => {
      if (validateFile(file)) {
        validFiles.push(file);
      }
    });

    if (validFiles.length > 0) {
      selectedFiles = [...selectedFiles, ...validFiles];
      pushToast(`${validFiles.length} file(s) selected for upload.`, 'success');
    }
  }

  function handleFileInputChange(e: Event) {
    const target = e.target as HTMLInputElement;
    handleFiles(target.files);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    isDragging = false;
    handleFiles(e.dataTransfer?.files || null);
  }

  function handleDragOver(e: DragEvent) {
    e.preventDefault();
    isDragging = true;
  }

  function handleDragLeave(e: DragEvent) {
    e.preventDefault();
    isDragging = false;
  }

  async function handleUpload() {
    if (selectedFiles.length === 0) {
      pushToast('Please select files to upload.', 'error', 5000);
      return;
    }

    try {
      await onUpload(selectedFiles);
      selectedFiles = [];
      if (fileInputRef) {
        fileInputRef.value = '';
      }
    } catch (error) {
      console.error('Upload failed:', error);
    }
  }

  function removeFile(indexToRemove: number) {
    selectedFiles = selectedFiles.filter((_, index) => index !== indexToRemove);
  }

  function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  }
</script>

<div class="w-full max-w-2xl mx-auto">
  <div class="bg-white/10 backdrop-blur-md rounded-lg p-6">
    <h2 class="text-2xl font-bold mb-6 text-center text-white">Upload Files</h2>

    <!-- Drop Zone -->
    <div
      class={`
        border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 cursor-pointer
        ${isDragging ? 'border-purple-400 bg-purple-500/20' : 'border-gray-400 bg-white/5'}
        ${hasFiles ? 'border-green-400 bg-green-500/20' : ''}
        hover:border-purple-400 hover:bg-purple-500/10
      `}
      role="button"
      tabindex="0"
      ondrop={handleDrop}
      ondragover={handleDragOver}
      ondragleave={handleDragLeave}
      onclick={() => fileInputRef?.click()}
      onkeydown={(e) => e.key === 'Enter' && fileInputRef?.click()}
    >
      <div class="text-4xl mb-4">
        {isDragging ? '🎯' : hasFiles ? '✅' : '📁'}
      </div>

      <div class="text-lg mb-2 text-white">
        {isDragging
          ? 'Drop files here!'
          : hasFiles
            ? `${selectedFiles.length} file(s) selected`
            : 'Drag and drop files here or click to select'
        }
      </div>

      <div class="text-sm text-gray-300 mb-4">
        <div>Supported: Images, Videos, Audio</div>
        <div>Maximum file size: 50MB</div>
      </div>

      <button
        type="button"
        class="bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded transition-colors"
        disabled={isUploading}
      >
        Select Files
      </button>
    </div>

    <input
      bind:this={fileInputRef}
      type="file"
      multiple
      accept={Object.keys(ACCEPTED_FILE_TYPES).join(',')}
      onchange={handleFileInputChange}
      class="hidden"
    />

    <!-- Selected Files List -->
    {#if hasFiles}
      <div class="mt-6">
        <h3 class="text-lg font-semibold mb-3 text-white">
          Selected Files ({selectedFiles.length})
        </h3>

        <div class="text-sm text-gray-300 mb-3">
          Total size: {formatFileSize(totalSize)}
        </div>

        <div class="space-y-2 max-h-48 overflow-y-auto">
          {#each selectedFiles as file, index (file.name + file.size)}
            <div class="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
              <div class="flex-1 min-w-0">
                <div class="font-medium text-white truncate">{file.name}</div>
                <div class="text-sm text-gray-400">
                  {formatFileSize(file.size)} • {file.type}
                </div>
              </div>
              <button
                onclick={() => removeFile(index)}
                class="text-red-400 hover:text-red-300 ml-3 p-1"
                disabled={isUploading}
                title="Remove file"
              >
                ✕
              </button>
            </div>
          {/each}
        </div>
      </div>

      <div class="mt-6 text-center">
        <button
          onclick={handleUpload}
          disabled={isUploading}
          class="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? 'Uploading...' : `Upload ${selectedFiles.length} File(s)`}
        </button>
      </div>
    {/if}
  </div>
</div>
