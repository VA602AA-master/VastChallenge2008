import * as d3 from 'd3';

export default function DistanceLineChart() {
    const margin = { top: 10, right: 30, bottom: 30, left: 20 },
        width = 780 - margin.left - margin.right,
        height = 150 - margin.top - margin.bottom;
    const fixedBrushWidth = 10;

    const x = d3.scaleLinear()
        .domain([0, 837])
        .range([0, width]);
    
    const y = d3.scaleLinear()
        .domain([0, 1])
        .range([height, 0]);

    const path = d3.line()
        .x((d, i) => x(i))
        .y((d) => y(d));

    const dispatcher = d3.dispatch('timeRangeSelected');


    const brush = d3.brushX()
        .extent([[0, 0], [width, height]])
        .on('brush end', brushed);

    let brushStart = x.domain()[0];
    let isAdjustingBrush = false;
    let brushGroup = null;

    function clampBrushStart(start) {
        const [domainMin, domainMax] = x.domain();
        const maxStart = domainMax - fixedBrushWidth;
        return Math.max(domainMin, Math.min(maxStart, start));
    }

    function brushSelectionFromStart(start) {
        const clampedStart = clampBrushStart(start);
        return [x(clampedStart), x(clampedStart + fixedBrushWidth)];
    }

    function moveBrushBy(delta) {
        if (!brushGroup || delta === 0) {
            return;
        }

        const nextStart = clampBrushStart(brushStart + delta);

        if (nextStart === brushStart) {
            return;
        }

        brushGroup.call(brush.move, brushSelectionFromStart(nextStart));
    }

    function handleBrushKeydown(event) {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            moveBrushBy(-1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            moveBrushBy(1);
        }
    }

    function brushed(event) {
        const currentBrushGroup = d3.select(this);

        if (isAdjustingBrush) {
            return;
        }

        if (!event.selection) {
            // Keep the brush always active by restoring the previous fixed selection.
            isAdjustingBrush = true;
            currentBrushGroup.call(brush.move, brushSelectionFromStart(brushStart));
            isAdjustingBrush = false;
            return;
        }

        const [s0, s1] = event.selection.map(x.invert);
        const center = (s0 + s1) / 2;
        const nextStart = clampBrushStart(center - (fixedBrushWidth / 2));
        const nextSelection = brushSelectionFromStart(nextStart);

        const needsCorrection = Math.abs(event.selection[0] - nextSelection[0]) > 0.5
            || Math.abs(event.selection[1] - nextSelection[1]) > 0.5;

        brushStart = nextStart;

        if (needsCorrection) {
            isAdjustingBrush = true;
            currentBrushGroup.call(brush.move, nextSelection);
            isAdjustingBrush = false;
        }

        const x0 = Math.round(brushStart);
        const x1 = Math.round(brushStart + fixedBrushWidth);
        dispatcher.call('timeRangeSelected', null, [x0, x1]);
    }
    
    function me(selection) {
        const distExtents = selection.datum().map(d => d3.extent(d.delta_s));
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
        brushGroup = selection.selectAll('.brush')
            .data([null])
            .join('g')
            .attr('class', 'brush')
            .attr('tabindex', 0)
            .attr('role', 'slider')
            .attr('aria-label', 'Time range selection')
            .on('keydown', handleBrushKeydown)
            .call(brush)
            .call(g => g.selectAll('.handle').style('display', 'none').style('pointer-events', 'none'))
            .call(brush.move, brushSelectionFromStart(brushStart));

        brushGroup
            .selectAll('.overlay')
            .attr('cursor', 'ew-resize');
    }
    
    me.on = function(event, listener) {
        dispatcher.on(event, listener);
        return me;
    };

    return me;
}