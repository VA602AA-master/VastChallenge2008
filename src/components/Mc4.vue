<script setup>
import { onMounted, ref, watch } from 'vue'
import * as d3 from 'd3';
import BuildingBitmap from '../assets/js/BuildingBitmap';
import TrajectoryViewer from '../assets/js/TrajectoryViewer';
import DistanceLineChart from '../assets/js/DistanceLineChart';

const buildingMap = ref(null);
const trajectories = ref(null);
const distanceLineChart = ref(null);
const persons = ref([]);
const timeInterval = ref([0, 10]);

const trajectoryViewer = TrajectoryViewer()
  .on('areaSelected.list', (selectedIds) => {
    console.log('Selected IDs from trajectory viewer:', selectedIds);
    // You can add additional logic here to react to area selections in the Vue component.
    const ids = selectedIds.map(d => d.id);
    persons.value = persons.value.map(p => ({
      ...p,
      selected: ids.includes(p.id),
    }))
    .sort((a, b) => a.id - b.id)
    .sort((a, b) => b.selected - a.selected);
  });
const distanceChart = DistanceLineChart()
  .on('timeRangeSelected', (range) => {
    timeInterval.value = range;
  });

function euclideanDistance(a, b) {
  return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
}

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

  fetch('/data/rfid_pathway.txt')
    .then((response) => response.text())
    .then((text) => {
      const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);

      if (lines.length <= 1) {
        d3.select(trajectories.value).datum([]).call(TrajectoryViewer());
        return;
      }

      const header = lines[0].split('\t').map((h) => h.trim());
      const personIdx = header.indexOf('Person');
      const timeIdx = header.indexOf('Time');
      const xIdx = header.indexOf('xcor');
      const yIdx = header.indexOf('ycor');

      if ([personIdx, timeIdx, xIdx, yIdx].some((idx) => idx === -1)) {
        throw new Error('rfid_pathway.txt is missing one or more required TSV columns.');
      }

      const paths = lines
        .slice(1)
        .map((line) => line.split('\t'))
        .map((entries) => ({
          person: +entries[personIdx],
          time: +entries[timeIdx],
          x: +entries[xIdx],
          y: +entries[yIdx],
        }))
        .filter((p) => ![p.person, p.time, p.x, p.y].some(Number.isNaN));

      const trajs = Array.from(d3.group(paths, (d) => d.person), ([person, values]) => ({
        key: String(person),
        values,
      }));

      const trs = trajs.map((d) => {
        const pl = d.values.map((p, i) => {
          if (i === 0) return 0;
          return euclideanDistance(p, d.values[i - 1]);
        });

        return {
          person: +d.key,
          values: d.values.map((p) => ({ x: p.x, y: p.y })),
          path_length: pl.reduce((a, b) => a + b, 0),
          delta_s: pl,
        };
      });

      d3.select(trajectories.value)
        .datum(trs)
        .call(trajectoryViewer);

      d3.select(distanceLineChart.value)
        .datum(trs)
        .call(distanceChart);
    })
    .catch((error) => {
      console.error('Error fetching RFID pathway data:', error);
    });
})

watch(timeInterval, (newInterval) => {
  trajectoryViewer.setTimeRange(newInterval);
});

</script>

<template>
  <section class="flex min-h-[70vh] flex-col gap-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
    <header class="grid items-center gap-4 md:grid-cols-1">
      <h2 class="text-2xl font-semibold tracking-tight text-gray-900">Mini Challenge 4</h2>
    </header>

    <main class="flex flex-1 gap-4">
      <div class="flex-1 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50/60">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-120 w-full buildingMap">
          <g ref="buildingMap" class="buildingMap"/>
          <g ref="trajectories" class="trajectories"/>
        </svg>
        <svg class="h-40 w-full">
          <g ref="distanceLineChart" class="distanceLineChart"/>
          <g ref="distanceLineChartAxes" class="distanceLineChartAxes"/>
          <g ref="distanceLineChartBrushing" class="distanceLineChartBrushing"/>
        </svg>
        <div>
            Selected Time Interval: {{ timeInterval[0] }} to {{ timeInterval[1] }}
        </div>
      </div>
      <div class="persons h-150 w-50 shrink-0 overflow-y-auto rounded-lg border-2 border-dashed border-gray-200 bg-gray-50/60 p-4">
        <ul class="max-w-md divide-y divide-gray-200">
          <li
            v-for="(entry, index) in persons"
            :key="entry.id"
            class="py-1.5 sm:py-2"
            :class="{
              'pt-0': index === 0,
              'pb-0': index === persons.length - 1,
            }"
            :style="{
              backgroundColor: entry.selected ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
            }"
          >
            <div class="flex items-center space-x-2">
              <div class="inline-flex items-center rounded-full bg-gray-200 px-2 py-0.5 text-xs font-semibold text-gray-800">
                {{ entry.id }}
              </div>
              <div class="flex-1 min-w-0">
                <p class="truncate text-xs font-medium text-gray-900">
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

<style>
svg g.trajectories path {
  fill: none;
  stroke: steelblue;
  stroke-width: 1.5px;
  opacity: 0.7;
}

svg g.trajectories path.selected {
  stroke: orange;
  stroke-width: 2.5px;
  opacity: 1;
}

</style>