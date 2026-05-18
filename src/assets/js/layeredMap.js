import d3, { path } from 'd3';

export default function layeredMap() {
    let projection = d3.geoMercator();
    let scale = 150; 
    let center = [0, 0];

    let geoPath = d3.geoPath();

    function me(selection){
        const boundaries = selection.node().parentNode.getBoundingClientRect(); // get the dimensions of the parent container
        projection
            .scale(scale)
            .center(center)
            .translate([boundaries.width / 2, boundaries.height / 2]); // center the map in the parent container

        path = d3.geoPath().projection(projection);

        selection.selectAll('path')
            .data(selection.datum().features)
            .join('path')
            .attr('d', path)
            .attr('fill', 'lightgray')
            .attr('stroke', 'white');
    }

    return me;
}