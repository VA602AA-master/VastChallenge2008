<script setup>
import { onMounted, reactive, ref } from 'vue'
import * as d3 from 'd3';
import BuildingBitmap from '../assets/js/BuildingBitmap';

const buildingMap = ref(null);
const persons = ref([]);

onMounted(() => {
  console.log('Mini Challenge 4 mounted');

  fetch('/public/data/building_map.txt')
    .then(response => response.text())
    .then(data => {
      const aMap = data.split('\n').map(line => line.trim().split(' ').map(Number));
      console.log('Building Map Data:', aMap);
      const buildingBitmap = BuildingBitmap();
      d3.select(buildingMap.value).datum(aMap).call(buildingBitmap);

    })
    .catch(error => {
      console.error('Error fetching building map data:', error);
    });

  fetch('/data/rfid_assignments.txt')
    .then((response) => response.text())
    .then((text) => {
      const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);

      if (lines.length === 0) {
        persons.value = [];
        return;
      }

      // Skip TSV header row, then parse each data row.
      const dataLines = lines.slice(1);

      const parsedPersons = dataLines
        .map((line) => line.split('\t'))
        .filter((entries) => {
          // ignore rows with missing/invalid id.
          return entries[0] && entries[0].trim().length > 0 && !Number.isNaN(+entries[0]);
        })
        .map((entries) => ({
          id: +entries[0],
          person: (entries[1] ?? '').trim(),
        }));

      persons.value = parsedPersons;
    })
    .catch((error) => {
      console.error('Error fetching RFID assignments:', error);
    });
})

</script>

<template>
  <section class="flex min-h-[70vh] flex-col gap-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
    <header class="grid items-center gap-4 md:grid-cols-1">
      <h2 class="text-2xl font-semibold tracking-tight text-gray-900">Mini Challenge 4</h2>
    </header>

    <main class="flex flex-1 gap-4">
      <div class="flex-1 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50/60">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="h-150 w-full buildingMap" ref="buildingMap" >
          
        </svg>
      </div>
      <div class="persons h-150 w-50 shrink-0 overflow-y-auto rounded-lg border-2 border-dashed border-gray-200 bg-gray-50/60 p-4">
        <ul class="max-w-md divide-y divide-gray-200">
          <li
            v-for="(entry, index) in persons"
            :key="entry.id"
            class="py-3 sm:py-4"
            :class="{
              'pt-0': index === 0,
              'pb-0': index === persons.length - 1,
            }"
          >
            <div class="flex items-center space-x-4">
              <div class="inline-flex items-center text-base font-semibold text-gray-900">
                ID {{ entry.id }}
              </div>
              <div class="flex-1 min-w-0">
                <p class="truncate text-sm font-medium text-gray-900">
                  {{ entry.person || `Person ${entry.id}` }}
                </p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </main>

    <footer>
      <article class="h-44 w-full rounded-lg border-2 border-dashed border-gray-200 bg-white" />
    </footer>
  </section>
</template>
