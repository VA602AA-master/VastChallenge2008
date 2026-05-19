import * as d3 from 'd3';

export default function BuildingBitmap() {
    const cellSize = 8.4;

    const wallColor = d3.scaleOrdinal()
        .domain([0, 1])
        .range(['#eee', '#aaa']);


    function me(selection) {
        const gr = selection.selectAll('g.row')
            .data(selection.datum())
            .join('g')
            .classed('row', true)
            .attr('transform', (d, i) => `translate(0, ${i * cellSize})`);

        gr.selectAll('rect')
            .data(d => d)
            .join('rect')
            .attr('x', (d, i) => i * cellSize)
            .attr('width', cellSize)
            .attr('height', cellSize)
            .attr('fill', d => wallColor(d));
    }

    return me;
}   