import * as d3 from 'd3';

export default function DistanceLineChart() {
    const margin = { top: 10, right: 30, bottom: 30, left: 20 },
        width = 780 - margin.left - margin.right,
        height = 150 - margin.top - margin.bottom;

    const x = d3.scaleLinear()
        .domain([0, 837])
        .range([0, width]);
    
    const y = d3.scaleLinear()
        .domain([0, 1])
        .range([height, 0]);

    const path = d3.line()
        .x((d, i) => x(i))
        .y((d) => y(d));

    const brush = d3.brushX()
        .extent([[0, 0], [width, height]])
        .on('brush end', brushed);

    function brushed(event) {
        if (!event.selection) {
            console.log('no selection');
            return;
        }

        const [x0, x1] = event.selection.map(x.invert).map(d => Math.round(d));
        console.log('selected time range:', x0, x1);
    }
    
    function me(selection) {
        const distExtents = selection.datum().map(d => d3.extent(d.delta_s));
        console.log('distance extents', distExtents);
        const maxDist = d3.max(distExtents, d => d[1]);
        y.domain([0, maxDist]);

        selection
            .attr('transform', `translate(${margin.left},${margin.top})`);

        selection.selectAll('path')
            .data(selection.datum(), d => d.person)
            .join('path')
            .attr('fill', 'none')
            .attr('stroke', 'steelblue')
            .attr('stroke-opacity', 0.2)
            .attr('d', (d) => path(d.delta_s));

        // add a horizontal axis
        const xAxis = d3.axisBottom(x)
            .ticks(10)
            .tickFormat(d => `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`);
        
        selection.selectAll('.x-axis')
            .data([null])
            .join('g')
            .attr('class', 'x-axis')
            .attr('transform', `translate(0, ${y.range()[0]})`)
            .call(xAxis);

        // add a brush
        selection.selectAll('.brush')
            .data([null])
            .join('g')
            .attr('class', 'brush')
            .call(brush);
    }
    
    return me;
}