<script lang="ts">
  import { goto } from '$app/navigation';
  import CTA from '$lib/components/CTA.svelte';

  let isLoaded = $state(false);

  $effect(() => {
    // Simulate loading animation
    const timer = setTimeout(() => {
      isLoaded = true;
    }, 100);

    return () => clearTimeout(timer);
  });
</script>

<div class={`transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
  <div class="text-center max-w-4xl mx-auto">
    <h1 class="text-5xl font-bold text-white mb-8">
      Welcome to the @strapi/client demo!
    </h1>

    <p class="text-xl text-gray-300 mb-12 leading-relaxed">
      The goal of this project is to showcase the features offered by the
      <code class="bg-white/20 px-3 py-1 rounded text-orange-300">@strapi/client</code>
      SDK in the context of a <strong class="text-purple-300">Svelte</strong> application,
      including collection type managers, files management, and advanced query options.
    </p>

    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <CTA
        value="Explore Collections"
        onclick={() => goto('/collections')}
        class="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
      />
      <CTA
        value="Manage Files"
        onclick={() => goto('/files')}
        class="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
      />
    </div>
  </div>
</div>
