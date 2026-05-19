<script setup>
import { onMounted, reactive } from 'vue'

onMounted(() => {
  console.log('Mini Challenge 4 mounted');

  fetch('/public/data/building_map.txt')
    .then(response => response.text())
    .then(data => {
      const aMap = data.split('\n').map(line => line.trim().split(' ').map(Number));
      console.log('Building Map Data:', aMap);
    })
    .catch(error => {
      console.error('Error fetching building map data:', error);
    });
})


</script>

<template>
  <section class="flex min-h-[70vh] flex-col gap-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
    <header class="grid items-center gap-4 md:grid-cols-1">
      <h2 class="text-2xl font-semibold tracking-tight text-gray-900">Mini Challenge 4</h2>
    </header>

    <main class="flex flex-1 gap-4">
      <div class="flex-1 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50/60" />
      <div class="w-64 shrink-0 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50/60" />
    </main>

    <footer>
      <article class="h-44 w-full rounded-lg border-2 border-dashed border-gray-200 bg-white" />
    </footer>
  </section>
</template>
