<script lang="ts">
  import { fly } from 'svelte/transition';

  interface Toast {
    id: number;
    message: string;
    type: 'success' | 'error' | 'info';
    duration: number;
  }

  let toasts = $state<Toast[]>([]);

  let nextId = 1;

  $effect(() => {
    const handler = (e: CustomEvent<Partial<Toast> & { message: string }>) => {
      const { message, type = 'info', duration = 3000 } = e.detail;
      const id = nextId++;

      toasts = [...toasts, { id, message, type, duration }];

      setTimeout(() => {
        toasts = toasts.filter((t) => t.id !== id);
      }, duration);
    };
    window.addEventListener('toast', handler as EventListener);
    return () => window.removeEventListener('toast', handler as EventListener);
  });
</script>

<style>
  .toast-container {
    position: fixed;
    top: 1rem;
    right: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    z-index: 9999;
  }
  .toast {
    padding: 0.75rem 1rem;
    border-radius: 0.375rem;
    color: white;
    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  :global(.success) {
    background: #38a169
  }
  :global(.error) {
    background: #e53e3e
  }
  :global(.info) {
    background: #3182ce
  }
  .close {
    background: transparent;
    border: none;
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
  }
</style>

<div class="toast-container">
  {#each toasts as toast (toast.id)}
    <div
      class="toast {toast.type}"
      in:fly={{ x: 200, duration: 300 }}
      out:fly={{ x: 200, duration: 300 }}
    >
      <span>{toast.message}</span>
      <button class="close" onclick={() => {
        toasts = toasts.filter((t) => t.id !== toast.id);
      }}>×</button>
    </div>
  {/each}
</div>
