<script setup>
const { data } = await useFetch('/api/currency/EUR')
</script>

<template>
  <div>
    <h1>This is about the Nuxt Testing Project</h1>
    <p>This project is a simple demonstration of how to build a basic Nuxt 3 application with routing and styling.</p>
    <div>{{ data }}</div>
  </div>
</template>
