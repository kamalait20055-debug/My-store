<template>
  <div>
    <div v-if="pending" class="text-center text-gray-500 py-20">Loading products…</div>

    <div v-else-if="error" class="text-center text-red-600 py-20">
      Could not load the products. Check your connection and reload the page.
    </div>

    <div v-else class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'product' })
useHead({ title: 'Products – My store' })

const { data: products, pending, error } = await useFetch('https://fakestoreapi.com/products')
</script>
