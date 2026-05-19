import * as d3 from 'd3';

export default function TrajectoryViewer() {
    const cellSize = 8.4;

    let paths; // this store the d3 selectiono of the paths, to update the time window

    let container; // this stores the d3 selection of the container, for brush reference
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

    const brush = d3.brush()
        .on('brush end', brushended);

    const dispatcher = d3.dispatch('areaSelected');

    function renderPaths() {
        paths
        .classed('selected', d => d.selected)
        .attr('d', d => `${path(d.values.slice(timeExtent[0], timeExtent[1]))}m -2, 0 a 2, 2 0 1, 0 4, 0 a 2, 2 0 1, 0 -4, 0`);
    }


    function brushended(event) {
        if (!event.selection) {
            console.log('no selection');
            return;
        }

        const extent = event.selection.map(c => [x.invert(c[0]), y.invert(c[1])]);

        // retrieve the list of paths and persons
        const list = [];
        container.datum().forEach(p => {
            const lastPoint = p.values[timeExtent[1] -1];
            console.log(lastPoint, extent, isWithin(lastPoint, extent));
            if (isWithin(lastPoint, extent)) {
                list.push({
                    id: p.person,
                });
            }
        });
        dispatcher.call('areaSelected', null, list);
    }

    function isWithin(point, extent) {
        return (point.x >= extent[0][0] && point.x <= extent[1][0]) 
        && (point.y >= extent[1][1] && point.y <= extent[0][1]);
    }


    function me(selection) {
        paths = selection.selectAll('path')
            .data(selection.datum(), d => d.person)
            .join('path')
            .attr('fill', 'none')
            .attr('stroke', 'steelblue')
            .attr('stroke-width', 1.5);

        renderPaths();

        
        container = selection;
        container.selectAll('g.brush')
            .data([null])
            .join('g')
            .attr('class', 'brush')
            .call(brush);

        dispatcher.on('areaSelected.trajs', (selectedIds) => {
            const ids = selectedIds.map(d => d.id);
            const persons = selection.datum();

            persons.forEach(p => {
                p.selected = ids.includes(p.person);
            });

            renderPaths();
        });
    }

    me.setTimeRange = function(range) {
        timeExtent = range;
        if (paths) {
            renderPaths();
        }
        return me;
    };

    me.on = function(event, handler) {
        dispatcher.on(event, handler);
        return me;
    };

    return me;
}