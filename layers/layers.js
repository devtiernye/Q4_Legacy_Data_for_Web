var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_LegacyCropzones_1 = new ol.format.GeoJSON();
var features_LegacyCropzones_1 = format_LegacyCropzones_1.readFeatures(json_LegacyCropzones_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LegacyCropzones_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LegacyCropzones_1.addFeatures(features_LegacyCropzones_1);
var lyr_LegacyCropzones_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LegacyCropzones_1, 
                style: style_LegacyCropzones_1,
                popuplayertitle: 'Legacy Cropzones',
                interactive: true,
                title: '<img src="styles/legend/LegacyCropzones_1.png" /> Legacy Cropzones'
            });

lyr_OSMStandard_0.setVisible(true);lyr_LegacyCropzones_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_LegacyCropzones_1];
lyr_LegacyCropzones_1.set('fieldAliases', {'field ID': 'field ID', 'crop': 'crop', 'yield': 'yield', 'year': 'year', });
lyr_LegacyCropzones_1.set('fieldImages', {'field ID': 'Range', 'crop': 'TextEdit', 'yield': 'TextEdit', 'year': 'TextEdit', });
lyr_LegacyCropzones_1.set('fieldLabels', {'field ID': 'header label - always visible', 'crop': 'header label - always visible', 'yield': 'header label - always visible', 'year': 'header label - always visible', });
lyr_LegacyCropzones_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});