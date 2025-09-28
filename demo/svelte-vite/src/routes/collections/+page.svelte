<script lang="ts">
  import { strapiClient } from '$lib/strapi';
  import type { Category, QueryParam } from '$lib/types';
  import { DEFAULT_COLLECTION_QUERIES } from '$lib/utils/constants';
  import CTA from '$lib/components/CTA.svelte';
  import CategoryCard from '$lib/components/CategoryCard.svelte';
  import QueryParamsPicker from '$lib/components/QueryParamsPicker.svelte';
  import QueryPreview from '$lib/components/QueryPreview.svelte';
  import {pushToast} from "$lib/utils/toast.ts";

  let categories = $state<Category[]>([]);
  let isLoading = $state(false);
  let queryParams = $state<Record<QueryParam, boolean>>({
    populate: false,
    sort: false,
    fields: false,
    filters: false,
  });

  // Derived state for query building
  let query = $derived(
    Object.entries(queryParams)
      .filter(([, enabled]) => enabled)
      .reduce(
        (acc, [param]) => ({
          ...acc,
          [param]: DEFAULT_COLLECTION_QUERIES[param as QueryParam]
        }),
        {}
      )
  );

  const categoriesCollection = strapiClient.collection('categories');

  async function fetchCategories() {
    isLoading = true;
    try {
      const { data } = await categoriesCollection.find(query);
      categories = data as unknown as Category[];
      pushToast(`${data.length} categories fetched successfully`, 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : `${error}`;
      pushToast(message, 'error', 5000);
    } finally {
      isLoading = false;
    }
  }

  function handleQueryChange(param: QueryParam, checked: boolean) {
    queryParams[param] = checked;
  }
</script>

<svelte:head>
  <title>Collections Demo - Strapi Client</title>
</svelte:head>

<div class="space-y-8">
  <div class="text-center">
    <h1 class="text-4xl font-bold text-white mb-4">Collection Type Demo</h1>
    <p class="text-gray-300">Explore Strapi's collection management features</p>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <QueryParamsPicker {queryParams} {handleQueryChange} />
    <QueryPreview {query} />
  </div>

  <div class="flex justify-center">
    <CTA
      value={categories.length ? 'Reload Categories' : 'Fetch Categories'}
      onclick={fetchCategories}
      disabled={isLoading}
      class={isLoading ? 'opacity-50 cursor-not-allowed' : ''}
    />
  </div>

  {#if categories.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each categories as category (category.id)}
        <div class="p-6 rounded-lg bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 hover:scale-105">
          <CategoryCard {category} />
        </div>
      {/each}
    </div>
  {/if}
</div>
