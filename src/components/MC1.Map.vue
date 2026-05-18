<script setup>
import { onMounted, ref, watch } from 'vue';
import * as d3 from 'd3';
import LayeredMap from '../assets/js/layeredMap';

const world = ref(null);
const reports = ref(null);
const map = LayeredMap().featureClass('RecordType'); // specify the property name to be used as class in the features
const props = defineProps({
    featureCollection: {
      type: Object,
      default: () => ({
        type: 'FeatureCollection',
        features: [
          {
            type: 'Feature',
            properties: {
              name: 'Default point',
            },
            geometry: {
              type: 'Point',
              coordinates: [0, 0],
            },
          },
        ],
      }),
    },
});

onMounted(() => {
  const gWorld = d3.select(world.value);
  const gReports = d3.select(reports.value);

  if (gWorld.empty() || gReports.empty()) {
    return;
  }

    d3.json('/data/world.geojson').then(worldData => {
        const filteredData = {
            ...worldData,
            features: worldData.features.filter(feature => feature.properties.CNTR_ID !== 'AQ')
        };

        gWorld.datum(filteredData).call(map);
    });
    gReports.datum(props.featureCollection).call(map);
});

watch(() => props.featureCollection, (newData) => {
    const gReports = d3.select(reports.value);
  if (!gReports.empty() && Array.isArray(newData?.features) && newData.features.length > 0) {
        const extentX = d3.extent(newData.features, d => d.geometry.coordinates[0]);
        const extentY = d3.extent(newData.features, d => d.geometry.coordinates[1]);
        const centroid = [(extentX[0] + extentX[1]) / 2, (extentY[0] + extentY[1]) / 2];

        map.center(centroid).scale(3000);

        gReports.datum(newData).call(map);
        d3.select(world.value).call(map);
    }
}, { deep: true });


</script>
<template>
    <svg ref="mapContainer" class="map-container" width="100%" height="400">
        <g ref="world" class="world"></g>
        <g ref="reports" class="reports"></g>
    </svg>
</template>
<style>
  svg.map-container {
    background-color: lightskyblue;
  }

  g.world path {
    fill: lightgray;
    stroke: white;
    stroke-width: 0.5px;
  }

  g.reports path{
    fill: red;
    fill-opacity: 0.5;
      stroke: red;
      stroke-width: 0.5px;
  }

  g.reports path.Landing {
    fill: green;
    stroke: green;
  }
</style>