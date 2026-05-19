import * as d3 from 'd3';

export default function LayeredMap() {
    let projection = d3.geoMercator();
    let scale = 150; 
    let center = [0, 0];
    let featureClass = 'feature'; // specify the property name to be used as class in the features

    let path = d3.geoPath();

    function me(selection){
        const datum = selection.datum();
        const features = Array.isArray(datum?.features) ? datum.features : [];

        const boundaries = selection.node().parentNode.getBoundingClientRect(); // get the dimensions of the parent container
        projection
            .scale(scale)
            .center(center)
            .translate([boundaries.width / 2, boundaries.height / 2]); // center the map in the parent container

        path = d3.geoPath().projection(projection);

        selection.selectAll('path')
            .data(features)
            .join('path')
            .attr('d', path)
            .attr('class', d => d.properties[featureClass] || 'feature'); // assign class based on the specified property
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

    me.featureClass = function(value) {
        if (!arguments.length) return featureClass;
        featureClass = value;   
        return me;
    };

    return me;
}