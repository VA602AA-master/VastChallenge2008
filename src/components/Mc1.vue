<script setup>
import { onMounted, ref, watch } from 'vue'
import crossfilter from 'crossfilter'
import MC1Counter from './MC1.Counter.vue'
import MC1Chart from './MC1.Chart.vue'
import MC1Map from './MC1.Map.vue'

let cf;
let dYear, dVesselType, dRecordType;
const reports = ref([])

const totalReports = ref(0)
const totalPassengers = ref(0)
const totalDeaths = ref(0)

const recordsPerYear = ref([])
const recordsPerVesselType = ref([])
const recordsPerRecordType = ref([])

const year = ref({
  value: null,
    options: [2000, 2001, 2002, 2003, 2004],
})

const boatType = ref({
  value: null,
    options: ['sailboat', 'motorboat', 'yacht'],
})

const recordType = ref({
  value: null,
    options: ['interdiction', 'landing'],
})

const pointCollection = ref({
  type: 'FeatureCollection',
  features: [
     {
            type: 'Feature',
            properties: {
              name: 'Default point',
            },
            geometry: {
              type: 'Point',
              coordinates: [1, 1],
            },
          },
  ]
})

onMounted(() => {
  fetch('/data/migrant.json')
        .then(response => response.json())
        .then(data => {
      reports.value = data.map((d) => ({
                ...d,
                EncounterDate: d.EncounterDate,
                NumDeaths: +d.NumDeaths,
                Passengers: +d.Passengers,
                RecordNotes: d.RecordNotes,
                RecordType: d.RecordType,
                USCG_Vessel: d.USCG_Vessel,
                VesselType: d.VesselType,
                year: +d.EncounterDate.split('-')[0], 
                EncounterCoords: [+d.EncounterCoords[0], +d.EncounterCoords[1]],
                LaunchCoords: [+d.LaunchCoords[0], +d.LaunchCoords[1]],
            }))
              cf = crossfilter(reports.value)
            dYear = cf.dimension(d => d.year);
            dVesselType = cf.dimension(d => d.VesselType);
            dRecordType = cf.dimension(d => d.RecordType);

            // Linking select boxes to data
            year.value.options = dYear.group().reduceCount().all().map(d => d.key);
            boatType.value.options = dVesselType.group().reduceCount().all().map(d => d.key);
            recordType.value.options = dRecordType.group().reduceCount().all().map(d => d.key);

            year.value.value = null;
            boatType.value.value = null;
            recordType.value.value = null;
            refreshCounters();
            refreshCharts();
            refreshmap(dYear);
            })
})

function refreshCounters() {
  totalReports.value = cf.groupAll().reduceCount().value();
  totalPassengers.value = cf.groupAll().reduceSum(d => d.Passengers).value();
  totalDeaths.value = cf.groupAll().reduceSum(d => d.NumDeaths).value();

}

function refreshCharts() {
    recordsPerYear.value = dYear.group().reduceCount().all();
    recordsPerVesselType.value = dVesselType.group().reduceCount().all();
    recordsPerRecordType.value = dRecordType.group().reduceCount().all();
}

function refreshmap(cfDimension) {
  const filteredData = cfDimension.top(Infinity);
  pointCollection.value = getGeoJsonFromReports(filteredData);
}

function getGeoJsonFromReports(reports) {
      const fc = {
        type: 'FeatureCollection',
        features: reports
          .map((d) => { // for each entry in Museums dictionary
            if (d.EncounterCoords) {
              return {
                type: 'Feature',
                properties: {
                  EncounterDate: d.EncounterDate,
                  NumDeaths: +d.NumDeaths,
                  Passengers: +d.Passengers,
                  RecordNotes: d.RecordNotes,
                  RecordType: d.RecordType,
                  USCG_Vessel: d.USCG_Vessel,
                  VesselType: d.VesselType,
                  year: d.year,
                },
                geometry: {
                  type: 'Point',
                  coordinates: d.EncounterCoords,
                },
              };
            }

            return null;
          })
          .filter(Boolean),
      };
      return fc;
    }

watch(
  () => year.value.value,
  (selectedYear) => {
    if (!dYear) return

    if (selectedYear === null || selectedYear === undefined || selectedYear === '') {
      dYear.filterAll()
      refreshCounters();
      refreshCharts();
      refreshmap(dYear);
      return
    }

    dYear.filterExact(+selectedYear);
    refreshCounters();
    refreshCharts();
    refreshmap(dYear);
  }
)

watch(
  () => boatType.value.value,
  (selectedBoatType) => {
    if (!dVesselType) return

    if (selectedBoatType === null || selectedBoatType === undefined || selectedBoatType === '') {
      dVesselType.filterAll()
      refreshCounters();
      refreshCharts();
      refreshmap(dVesselType);
      return
    }

    dVesselType.filterExact(selectedBoatType);
    refreshCounters();
    refreshCharts();
    refreshmap(dVesselType);
  }
)

watch(
  () => recordType.value.value,
  (selectedRecordType) => {
    if (!dRecordType) return

    if (selectedRecordType === null || selectedRecordType === undefined || selectedRecordType === '') {
      dRecordType.filterAll()
      refreshCounters();
      refreshCharts();
      refreshmap(dRecordType);
      return
    }

    dRecordType.filterExact(selectedRecordType);
    refreshCounters();
    refreshCharts();
    refreshmap(dRecordType);

  }
)


</script>

<template>
  <section class="flex min-h-[70vh] flex-col gap-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
    <header class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div class="flex flex-col gap-1 rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-700">
        <span class="font-medium">Year</span>
        <div role="radiogroup" aria-label="Year filter" class="mt-1 grid w-full grid-flow-col auto-cols-fr gap-1">
          <button
            type="button"
            role="radio"
            :aria-checked="year.value === null"
            @click="year.value = null"
            :class="[
              'w-full rounded-md border px-2 py-1.5 text-xs font-medium transition',
              year.value === null
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
            ]"
          >
            All
          </button>
          <button
            v-for="option in year.options"
            :key="option"
            type="button"
            role="radio"
            :aria-checked="year.value === option"
            @click="year.value = option"
            :class="[
              'w-full rounded-md border px-2 py-1.5 text-xs font-medium transition',
              year.value === option
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
            ]"
          >
            {{ option }}
          </button>
        </div>
        <span class="text-xs text-gray-500">value: {{ year.value }}</span>
      </div>

      <div class="flex flex-col gap-1 rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-700">
        <span class="font-medium">Boat Type</span>
        <div role="radiogroup" aria-label="Boat type filter" class="mt-1 grid w-full grid-flow-col auto-cols-fr gap-1">
          <button
            type="button"
            role="radio"
            :aria-checked="boatType.value === null"
            @click="boatType.value = null"
            :class="[
              'w-full rounded-md border px-2 py-1.5 text-xs font-medium transition',
              boatType.value === null
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
            ]"
          >
            All
          </button>
          <button
            v-for="option in boatType.options"
            :key="option"
            type="button"
            role="radio"
            :aria-checked="boatType.value === option"
            @click="boatType.value = option"
            :class="[
              'w-full rounded-md border px-2 py-1.5 text-xs font-medium transition',
              boatType.value === option
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
            ]"
          >
            {{ option }}
          </button>
        </div>
        <span class="text-xs text-gray-500">value: {{ boatType.value }}</span>
      </div>

      <div class="flex flex-col gap-1 rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-700">
        <span class="font-medium">Record Type</span>
        <div role="radiogroup" aria-label="Record type filter" class="mt-1 grid w-full grid-flow-col auto-cols-fr gap-1">
          <button
            type="button"
            role="radio"
            :aria-checked="recordType.value === null"
            @click="recordType.value = null"
            :class="[
              'w-full rounded-md border px-2 py-1.5 text-xs font-medium transition',
              recordType.value === null
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
            ]"
          >
            All
          </button>
          <button
            v-for="option in recordType.options"
            :key="option"
            type="button"
            role="radio"
            :aria-checked="recordType.value === option"
            @click="recordType.value = option"
            :class="[
              'w-full rounded-md border px-2 py-1.5 text-xs font-medium transition',
              recordType.value === option
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
            ]"
          >
            {{ option }}
          </button>
        </div>
        <span class="text-xs text-gray-500">value: {{ recordType.value }}</span>
      </div>
    </header>

    <main class="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
      <section class="rounded-lg border-2 border-dashed border-gray-200 bg-gray-50/60" >
        <MC1Map :featureCollection="pointCollection" />
      </section>

      <aside class="flex flex-col gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
        <MC1Counter measure="Reports" :value="totalReports" />
        <MC1Counter measure="Passengers" :value="totalPassengers" />
        <MC1Counter measure="Deaths" :value="totalDeaths" />
      </aside>
    </main>

    <footer class="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <article class="rounded-lg border border-gray-200 bg-white p-3">
        <h3 class="mb-2 text-sm font-semibold text-gray-700">Records Per Year</h3>
        <MC1Chart :data="recordsPerYear" />
      </article>

      <article class="rounded-lg border border-gray-200 bg-white p-3">
        <h3 class="mb-2 text-sm font-semibold text-gray-700">Records Per Vessel Type</h3>
        <MC1Chart :data="recordsPerVesselType" />
      </article>

      <article class="rounded-lg border border-gray-200 bg-white p-3">
        <h3 class="mb-2 text-sm font-semibold text-gray-700">Records Per Record Type</h3>
        <MC1Chart :data="recordsPerRecordType" />
      </article>
    </footer>
  </section>
</template>
