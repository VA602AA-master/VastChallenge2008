<script setup>
const props = defineProps({
  measure: {
    type: String,
    required: true,
  },
  value: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <div class="counter-card">
    <h3>{{ props.measure }}</h3>
    <h1>{{ props.value }}</h1>
  </div>
</template>