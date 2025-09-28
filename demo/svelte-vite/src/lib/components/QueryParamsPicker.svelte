<script lang="ts">
  import type { QueryParam } from '$lib/types';

  const {
    queryParams,
    handleQueryChange
  }: {
    queryParams: Record<QueryParam, boolean>;
    handleQueryChange: (param: QueryParam, checked: boolean) => void;
  } = $props();

  const paramDescriptions = {
    populate: 'Include related data (like images)',
    sort: 'Sort by creation date (newest first)',
    fields: 'Only fetch specific fields (name)',
    filters: 'Filter items containing "e" in name',
  } as const;

  const activeCount = $derived(
    Object.values(queryParams).filter(Boolean).length
  );
</script>

<div class="bg-white/10 backdrop-blur-md rounded-lg p-6">
  <h3 class="text-xl font-bold text-white mb-4">
    Query Parameters
    {#if activeCount > 0}
      <span class="text-purple-300">({activeCount} active)</span>
    {/if}
  </h3>

  <div class="space-y-4">
    {#each Object.entries(queryParams) as [param, checked] (param)}
      {@const paramKey = param as QueryParam}
      <label class="flex items-start space-x-3 cursor-pointer group">
        <input
          type="checkbox"
          {checked}
          onchange={(e) => handleQueryChange(paramKey, e.currentTarget.checked)}
          class="mt-1 w-4 h-4 text-purple-600 bg-white/20 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
        />
        <div class="flex-1">
          <div class="text-white font-medium group-hover:text-purple-300 transition-colors">
            {param}
          </div>
          <div class="text-sm text-gray-400 mt-1">
            {paramDescriptions[paramKey]}
          </div>
        </div>
      </label>
    {/each}
  </div>

  {#if activeCount === 0}
    <div class="mt-4 p-3 bg-blue-500/20 border border-blue-500/30 rounded text-blue-200 text-sm">
      💡 Select parameters above to customize your query
    </div>
  {/if}
</div>
