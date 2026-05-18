<script setup>
import { reactive } from 'vue'

const year = reactive({
    value: 2001,
    options: [2000, 2001, 2002, 2003, 2004],
})

const boatType = reactive({
    value: 'sailboat',
    options: ['sailboat', 'motorboat', 'yacht'],
})

const recordType = reactive({
    value: 'interdiction',
    options: ['interdiction', 'landing'],
})


</script>

<template>
  <section class="flex min-h-[70vh] flex-col gap-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
    <header class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <label class="flex flex-col gap-1 rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-700">
        <span class="font-medium">Year</span>
        <select v-model="year.value" class="rounded-md border border-gray-300 px-2 py-1.5">
          <option v-for="option in year.options" :key="option" :value="option">{{ option }}</option>
        </select>
        <span class="text-xs text-gray-500">value: {{ year.value }}</span>
      </label>

      <label class="flex flex-col gap-1 rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-700">
        <span class="font-medium">Boat Type</span>
        <select v-model="boatType.value" class="rounded-md border border-gray-300 px-2 py-1.5">
          <option v-for="option in boatType.options" :key="option" :value="option">{{ option }}</option>
        </select>
        <span class="text-xs text-gray-500">value: {{ boatType.value }}</span>
      </label>

      <label class="flex flex-col gap-1 rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-700">
        <span class="font-medium">Record Type</span>
        <select v-model="recordType.value" class="rounded-md border border-gray-300 px-2 py-1.5">
          <option v-for="option in recordType.options" :key="option" :value="option">{{ option }}</option>
        </select>
        <span class="text-xs text-gray-500">value: {{ recordType.value }}</span>
      </label>
    </header>

    <main class="flex-1 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50/60" />

    <footer class="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <article class="h-44 rounded-lg border-2 border-dashed border-gray-200 bg-white" />
      <article class="h-44 rounded-lg border-2 border-dashed border-gray-200 bg-white" />
      <article class="h-44 rounded-lg border-2 border-dashed border-gray-200 bg-white" />
    </footer>
  </section>
</template>
