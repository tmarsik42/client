<script lang="ts">
  const {
    value,
    onclick,
    disabled = false,
    class: className = '',
    type = 'button'
  }: {
    value: string;
    onclick: () => void;
    disabled?: boolean;
    class?: string;
    type?: 'button' | 'submit';
  } = $props();
</script>

<button
  {type}
  {disabled}
  {onclick}
  class={`
    px-6 py-3 rounded-lg font-semibold text-white transition-all duration-200
    bg-gradient-to-r from-purple-500 to-pink-500
    hover:from-purple-600 hover:to-pink-600
    hover:scale-105 hover:shadow-lg
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
    focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900
    ${className}
  `}
>
  {value}
</button>
