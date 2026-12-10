<template>
  <article class="bg-white rounded-lg shadow p-4 flex flex-col items-center">
    <div class="h-28 w-full flex items-center justify-center mb-4">
      <img :src="product.image" :alt="product.title" class="max-h-full max-w-full object-contain" loading="lazy" />
    </div>

    <h2 class="text-xs font-semibold text-gray-600 w-full truncate text-center mb-3" :title="product.title">
      {{ product.title }}
    </h2>

    <NuxtLink
      :to="`/products/${product.id}`"
      class="mt-auto w-full text-center bg-emerald-500 hover:bg-emerald-600 text-white text-xs py-1.5 rounded"
    >
      View details
    </NuxtLink>
  </article>
</template>

<script setup>
defineProps({
  product: { type: Object, required: true },
})
</script>
