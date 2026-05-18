<script>
import { defineComponent, onMounted, ref } from 'vue';
import * as d3 from 'd3';
import LayeredMap from '../assets/js/layeredMap';

export default defineComponent({
    name: 'MC1Map',
    setup() {
        const world = ref(null);
        const map = LayeredMap();

        onMounted(() => {
            const gWorld = d3.select(world.value);

            d3.json('/data/world.geojson').then(worldData => {
                const filteredData = {
                    ...worldData,
                    features: worldData.features.filter(feature => feature.properties.name !== 'Antarctica')
                };

                gWorld.datum(filteredData).call(map);
            });
        });

        return {
            world
        };
    }
});
</script>
<template>
    <svg ref="mapContainer" class="map-container" width="100%" height="400">
        <g ref="world" class="world-map"></g>
        <g ref="reports" class="reports"></g>
    </svg>
</template>