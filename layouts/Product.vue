<template>
  <div class="min-h-screen bg-gray-50 text-gray-800">
    <header class="bg-white shadow-sm">
      <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <NuxtLink
          :to="isList ? '/' : '/products'"
          class="inline-block bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded"
        >
          {{ isList ? 'Home' : 'Back to products' }}
        </NuxtLink>
        <NuxtLink to="/products" class="font-bold text-emerald-600">My store</NuxtLink>
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-4 py-8">
      <slot />
    </main>
  </div>
</template>

<script setup>
const route = useRoute()
// true sur /products, false sur /products/:id
const isList = computed(() => route.path.replace(/\/$/, '') === '/products')
</script>
