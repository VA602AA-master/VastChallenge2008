<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import crossfilter from 'crossfilter'
import MC1Counter from './MC1.Counter.vue'

let cf;
let dYear, dVesselType, dRecordType;
const reports = ref([])

let totalReports = 0;
let totalPassengers = 0;
let totalDeaths = 0;

const year = ref({
    value: 2001,
    options: [2000, 2001, 2002, 2003, 2004],
})

const boatType = ref({
    value: 'sailboat',
    options: ['sailboat', 'motorboat', 'yacht'],
})

const recordType = ref({
    value: 'interdiction',
    options: ['interdiction', 'landing'],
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

            // Example of grouping and counting
            // console.log('years', dYear.group().reduceCount().all());
            // console.log('recordType', dRecordType.group().reduceCount().all());
            // console.log('vesselType', dVesselType.group().reduceCount().all());

            // Linking select boxes to data
            year.value.options = dYear.group().reduceCount().all().map(d => d.key);
            boatType.value.options = dVesselType.group().reduceCount().all().map(d => d.key);
            recordType.value.options = dRecordType.group().reduceCount().all().map(d => d.key);

            year.value.value = year.value.options[0];
            boatType.value.value = boatType.value.options[0];
            recordType.value.value = recordType.value.options[0];

                    // select count(*) from migrants where VesselType=="Rustic”
            // dVesselType.filter("Go Fast");
            console.log('num reports (Go Fast)', cf.groupAll().reduceCount());
            // select sum(Passengers) from migrants where VesselType=="Rustic”
            console.log('num passengers (Go Fast)', cf.groupAll().reduceSum(d => d.Passengers).value());
            // select sum(NumDeaths) from migrants where VesselType=="Rustic”
            console.log('num deaths (Go Fast)', cf.groupAll().reduceSum(d => d.NumDeaths));
            // select VesselType, count(*) from migrants group by VesselType
            const countVesselType = dVesselType.group().reduceCount();
            console.log(countVesselType.all());

            // how many report?
            // select count(*) from migrants
            console.log('num reports', cf.groupAll().reduceCount().value());

            // select sum(Passengers) from migrants
            console.log('num passengers', cf.groupAll().reduceSum(d => d.Passengers).value());

            // select sum(NumDeaths) from migrants
            console.log('num deaths', cf.groupAll().reduceSum(d => d.NumDeaths).value());
        })
})

function refreshCounters() {
  totalReports = cf.groupAll().reduceCount().value();
  totalPassengers = cf.groupAll().reduceSum(d => d.Passengers).value();
  totalDeaths = cf.groupAll().reduceSum(d => d.NumDeaths).value();
}

watch(
  () => year.value.value,
  (selectedYear) => {
    if (!dYear) return

    if (selectedYear === null || selectedYear === undefined || selectedYear === '') {
      dYear.filterAll()
      return
    }

    dYear.filterExact(+selectedYear);
    refreshCounters();
  }
)

watch(
  () => boatType.value.value,
  (selectedBoatType) => {
    if (!dVesselType) return

    if (selectedBoatType === null || selectedBoatType === undefined || selectedBoatType === '') {
      dVesselType.filterAll()
      return
    }

    dVesselType.filterExact(selectedBoatType);
    refreshCounters();
  }
)

watch(
  () => recordType.value.value,
  (selectedRecordType) => {
    if (!dRecordType) return

    if (selectedRecordType === null || selectedRecordType === undefined || selectedRecordType === '') {
      dRecordType.filterAll()
      return
    }

    dRecordType.filterExact(selectedRecordType);
    refreshCounters();
  }
)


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

    <main class="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
      <section class="rounded-lg border-2 border-dashed border-gray-200 bg-gray-50/60" />

      <aside class="flex flex-col gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
        <MC1Counter measure="Reports" :value="totalReports" />
        <MC1Counter measure="Passengers" :value="totalPassengers" />
        <MC1Counter measure="Deaths" :value="totalDeaths" />
      </aside>
    </main>

    <footer class="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <article class="h-44 rounded-lg border-2 border-dashed border-gray-200 bg-white" />
      <article class="h-44 rounded-lg border-2 border-dashed border-gray-200 bg-white" />
      <article class="h-44 rounded-lg border-2 border-dashed border-gray-200 bg-white" />
    </footer>
  </section>
</template>
