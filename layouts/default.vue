<template>
  <div class="min-h-screen flex flex-col bg-gray-50 text-gray-800">
    <header class="bg-white shadow-sm">
      <nav class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <NuxtLink to="/" class="text-xl font-bold text-emerald-600">My store</NuxtLink>
        <ul class="flex gap-6 text-sm font-medium">
          <li><NuxtLink to="/" class="hover:text-emerald-600" active-class="text-emerald-600">Home</NuxtLink></li>
          <li><NuxtLink to="/products" class="hover:text-emerald-600" active-class="text-emerald-600">Products</NuxtLink></li>
          <li><NuxtLink to="/about" class="hover:text-emerald-600" active-class="text-emerald-600">About</NuxtLink></li>
        </ul>
      </nav>
    </header>

    <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-10">
      <slot />
    </main>

    <footer class="bg-white border-t text-center text-sm text-gray-500 py-4">
      © {{ new Date().getFullYear() }} My store – TP1 Nuxt 3, ENSA Safi
    </footer>
  </div>
</template>
