<script lang="ts">
  const { query }: { query: Record<string, any> } = $props();

  const json = $derived(() => JSON.stringify(query, null, 2));
  const queryString = $derived(() => {
    const entries = Object.entries(query);
    if (!entries.length) return '';
    return '?' + new URLSearchParams(
      entries.map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)])
    ).toString();
  });
</script>

<div class="bg-white/10 p-4 rounded-lg">
  <h3 class="text-white font-semibold mb-2">Query Preview</h3>

  {#if Object.keys(query).length}
    <div class="mb-4">
      <pre class="bg-black/20 text-green-300 p-2 rounded text-sm overflow-x-auto">
{json()}
      </pre>
    </div>

    <div class="mb-4">
      <code class="bg-black/20 text-blue-300 p-2 rounded text-sm block overflow-x-auto">
        GET {queryString()}
      </code>
    </div>

    <div>
      <pre class="bg-black/20 text-yellow-300 p-2 rounded text-sm overflow-x-auto">
  const categories = strapiClient.collection('categories');
  const &#123; data &#125; = await categories.find(query);
  console.log(data);
      </pre>
    </div>
  {:else}
    <p class="text-gray-400 text-sm">Select parameters to preview the query.</p>
  {/if}
</div>
