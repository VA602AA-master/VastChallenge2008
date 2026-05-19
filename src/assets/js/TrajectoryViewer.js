import * as d3 from 'd3';

export default function TrajectoryViewer() {
    const cellSize = 8.4;

    let paths; // this store the d3 selectiono of the paths, to update the time window

    const x = d3.scaleLinear()
        .domain([0, 91])
        .range([cellSize * 0.5, cellSize * 91 + (cellSize * 0.5)]);
    
    const y = d3.scaleLinear()
        .domain([0, 60])
        .range([cellSize * 60 + (cellSize * 0.5), cellSize * 0.5]);

    const path = d3.line()
        .x(d => x(d.x))
        .y(d => y(d.y));

    let timeExtent = [0, 837]; // the time window to display, in clock units (0-837)

    function me(selection) {
        paths = selection.selectAll('path')
            .data(selection.datum(), d => d.person)
            .join('path')
            .attr('fill', 'none')
            .attr('stroke', 'steelblue')
            .attr('stroke-width', 1.5)
            .attr('d', d => `${path(d.values.slice(timeExtent[0], timeExtent[1]))}m -2, 0 a 2, 2 0 1, 0 4, 0 a 2, 2 0 1, 0 -4, 0`);
    }

    return me;
}