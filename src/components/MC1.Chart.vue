<template>
  <div ref="vegaContainer" class="vega-chart-container"></div>
</template>

<script>
import { defineComponent } from 'vue'
import vegaEmbed from 'vega-embed'

export default defineComponent({
  name: 'MC1Chart',
  props: {
    data: {
      type: Object,
      required: true,
      description: 'Dictionary with key:value pairs to display as a bar chart'
    }
  },
  watch: {
    data: {
      handler() {
        this.renderChart()
      },
      deep: true
    }
  },
  mounted() {
    this.renderChart()
  },
  methods: {
    renderChart() {
      const transformedData = this.data.map((d) => ({
        label: d.key,
        value: parseFloat(d.value) || 0
      }))
      console.log('data', this.data)
      console.log('transformedData', transformedData)

      const spec = {
        $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
        description: 'Bar chart visualization',
        data: { values: transformedData },
        autosize: { type: 'fit-x', contains: 'padding' },
        mark: 'bar',
        encoding: {
          y: { field: 'label', type: 'nominal', title: 'Category' },
          x: { field: 'value', type: 'quantitative', title: 'Value' }
        },
        width: 'container',
        height: 200
      }

      vegaEmbed(this.$refs.vegaContainer, spec, { actions: false })
    }
  }
})
</script>

<style scoped>
.vega-chart-container {
  width: 100%;
}

.vega-chart-container :deep(.vega-embed),
.vega-chart-container :deep(svg),
.vega-chart-container :deep(canvas) {
  width: 100%;
}
</style>
