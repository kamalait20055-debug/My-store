<template>
  <section class="max-w-2xl mx-auto">
    <h1 class="text-3xl font-bold mb-4">About</h1>
    <p class="text-gray-600 mb-3">
      This application is the first practical work (TP1) of the Specialized Platform
      Development module at ENSA Safi.
    </p>
    <ul class="list-disc pl-6 text-gray-600 space-y-1">
      <li>Nuxt 3 with file-based routing (<code>pages/</code>)</li>
      <li>Reusable layouts (<code>layouts/</code>)</li>
      <li>Components <code>ProductCard</code> and <code>ProductDetails</code></li>
      <li>Styling with Tailwind CSS</li>
      <li>Data from <a class="text-emerald-600 underline" href="https://fakestoreapi.com" target="_blank" rel="noopener">fakestoreapi.com</a></li>
      <li>Deployed on Netlify</li>
    </ul>
  </section>
</template>

<script setup>
useHead({ title: 'About – My store' })
</script>
 