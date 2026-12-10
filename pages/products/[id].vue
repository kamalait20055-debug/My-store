<template>
  <div>
    <div v-if="pending" class="text-center text-gray-500 py-20">Loading product…</div>

    <div v-else-if="error || !product" class="text-center text-red-600 py-20">
      Product not found.
    </div>

    <ProductDetails v-else :product="product" />
  </div>
</template>

<script setup>
definePageMeta({ layout: 'product' })

const route = useRoute()
const { data: product, pending, error } = await useFetch(
  `https://fakestoreapi.com/products/${route.params.id}`
)

useHead({ title: () => (product.value ? `${product.value.title} – My store` : 'Product – My storeFake Store') })
</script>
