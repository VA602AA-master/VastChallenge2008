import * as d3 from 'd3';

export default function LayeredMap() {
    let projection = d3.geoMercator();
    let scale = 150; 
    let center = [0, 0];

    let path = d3.geoPath();

    function me(selection){
        console.log("map", selection.datum());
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

    me.scale = function(value) {
        if (!arguments.length) return scale;
        scale = value;
        return me;
    };
    
    me.center = function(value) {
        if (!arguments.length) return center;
        center = value;
        return me;
    };

    return me;
}