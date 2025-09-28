<script lang="ts">
  const { currentPath }: { currentPath: string } = $props();

  const navItems = [
    { href: '/', label: 'Home', active: currentPath === '/' },
    { href: '/collections', label: 'Collections', active: currentPath === '/collections' },
    { href: '/files', label: 'Files', active: currentPath === '/files' }
  ];

  const activeItems = $derived(
    navItems.map(item => ({
      ...item,
      active: currentPath === item.href
    }))
  );
</script>

<nav class="bg-black/20 backdrop-blur-md border-b border-white/10">
  <div class="container mx-auto px-4">
    <div class="flex items-center justify-between h-16">
      <h1 class="text-xl font-bold text-white">@strapi/client Demo</h1>

      <div class="flex space-x-6">
        {#each activeItems as item(item.href)}
          <a
            href={item.href}
            class={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              item.active
                ? 'bg-white/20 text-white'
                : 'text-gray-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {item.label}
          </a>
        {/each}
      </div>
    </div>
  </div>
</nav>
