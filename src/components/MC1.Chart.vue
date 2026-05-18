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
        mark: 'bar',
        encoding: {
          y: { field: 'label', type: 'nominal', title: 'Category' },
          x: { field: 'value', type: 'quantitative', title: 'Value' }
        },
        width: 400,
        height: 300
      }

      vegaEmbed(this.$refs.vegaContainer, spec)
    }
  }
})
</script>

<style scoped>
.vega-chart-container {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
