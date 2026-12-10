<template>
  <section class="grid gap-10 md:grid-cols-2 items-start">
    <div class="flex justify-center bg-white p-6 rounded-lg">
      <img :src="product.image" :alt="product.title" class="max-h-96 object-contain" />
    </div>

    <div>
      <h1 class="text-2xl mb-4">{{ product.title }}</h1>
      <p class="text-sm mb-4">Price - ${{ product.price }}</p>
      <p class="text-sm mb-4">Product category : {{ product.category }}</p>
      <h2 class="text-xs font-bold border-b pb-2 mb-3">Product description :</h2>
      <p class="text-xs leading-relaxed">{{ product.description }}</p>
    </div>
  </section>
</template>

<script setup>
defineProps({
  product: { type: Object, required: true },
})
</script>
