
<template>
  <section class="text-center py-12">
    <h1 class="text-4xl font-bold mb-4">Welcome to My store</h1>
    <p class="text-gray-600 max-w-xl mx-auto mb-8">
      A small store built with Nuxt 3 and Tailwind CSS. The products come from the
      public FakeStoreAPI.
    </p>
    <NuxtLink
      to="/products"
      class="inline-block bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-6 py-3 rounded"
    >
      Browse products
    </NuxtLink>
  </section>
</template>

<script setup>
useHead({ title: 'Home – My store' })
</script>
