<script lang="ts">
  import type { Category } from '$lib/types';

  const { category }: { category: Category } = $props();

  const imageUrl = $derived(category.image?.url || '/api/placeholder/300/200');
  const formattedDate = $derived(
    new Date(category.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  );
</script>

<div class="group cursor-pointer">
  <div class="relative overflow-hidden rounded-lg mb-4">
    <img
      src={imageUrl}
      alt={category.image?.alternativeText || category.name}
      class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
      loading="lazy"
    />
    <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
  </div>

  <div class="space-y-2">
    <h3 class="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
      {category.name}
    </h3>

    <p class="text-sm text-gray-400 font-mono">
      /{category.slug}
    </p>

    <div class="flex items-center justify-between text-xs text-gray-500">
      <span>ID: {category.id}</span>
      <span>{formattedDate}</span>
    </div>
  </div>
</div>
