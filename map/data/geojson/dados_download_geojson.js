    // Rede VT 2016

    function popup_redeVT2016(feature, layer) {
        var popupContent = '<table>\
                    <tr>\
                        <td colspan="2"><strong>Nome do Ponto: </strong>' + (feature.properties['ID_PONTO'] !== null ? Autolinker.link(String(feature.properties['ID_PONTO'])) : '') + '</td>\
                    </tr>\
                    <tr>\
                        <td colspan="2"><strong>Período de Medição: </strong>' + (feature.properties['PERIODO_MEDICAO'] !== null ? Autolinker.link(String(feature.properties['PERIODO_MEDICAO'])) : '') + '</td>\
                    </tr>\
                    <tr>\
                        <td colspan="2"><strong>Tipo de Materialização: </strong>' + (feature.properties['MATERIALIZACAO'] !== null ? Autolinker.link(String(feature.properties['MATERIALIZACAO'])) : '') + '</td>\
                    </tr>\
                    <tr>\
                        <td colspan="2"><strong>Situação: </strong>' + (feature.properties['SITUACAO'] !== null ? Autolinker.link(String(feature.properties['SITUACAO'])) : '') + '</td>\
                    </tr>\
                    <tr>\
                        <td colspan="2"><strong>Foto: </strong>' + (feature.properties['LINK_FOTO'] !== null ? Autolinker.link(String(feature.properties['LINK_FOTO'])) : '') + '</td>\
                    </tr>\
                    <tr>\
                        <td colspan="2"><strong>Link da Monografia: </strong>' + (feature.properties['LINK_MONOGRAFIA'] !== null ? Autolinker.link(String(feature.properties['LINK_MONOGRAFIA'])) : '') + '</td>\
                    </tr>\
                    <tr>\
                        <td colspan="2"><strong>Roteirização via: </strong>' + (feature.properties['LINK_GOOGLE'] !== null ? Autolinker.link(String(feature.properties['LINK_GOOGLE'])) : '') + '</td>\
                    </tr>\
                </table>';
        layer.bindPopup(popupContent, { maxHeight: 400, maxWidth: 400 });
    }

    function style_redeVT2016() {
        return {
            pane: 'pane_redeVT2016',
            shape: 'triangle',
            radius: 6.000000000000002,
            opacity: 1,
            color: 'rgba(35,35,35,1.0)',
            dashArray: '',
            lineCap: 'butt',
            lineJoin: 'miter',
            weight: 1,
            fill: true,
            fillOpacity: 1,
            fillColor: 'rgba(255,255,0,1.0)',
        }
    }
    map.createPane('pane_redeVT2016');
    map.getPane('pane_redeVT2016').style.zIndex = 500;
    map.getPane('pane_redeVT2016').style['mix-blend-mode'] = 'normal';
    var layer_redeVT2016 = new L.geoJson(geojson_redeVT_2016, {
        attribution: '',
        pane: 'pane_redeVT2016',
        onEachFeature: popup_redeVT2016,
        pointToLayer: function(feature, latlng) {
            var context = {
                feature: feature,
                variables: {}
            };
            return L.shapeMarker(latlng, style_redeVT2016(feature));
        },
    });


///////////////////

// Rede VT 2021

function popup_redeVT2021(feature, layer) {
    var popupContent = '<table>\
                <tr>\
                    <td colspan="2"><strong>Nome do Ponto: </strong>' + (feature.properties['ID_PONTO'] !== null ? Autolinker.link(String(feature.properties['ID_PONTO'])) : '') + '</td>\
                </tr>\
                <tr>\
                    <td colspan="2"><strong>Período de Medição: </strong>' + (feature.properties['PERIODO_MEDICAO'] !== null ? Autolinker.link(String(feature.properties['PERIODO_MEDICAO'])) : '') + '</td>\
                </tr>\
                <tr>\
                    <td colspan="2"><strong>Tipo de Materialização: </strong>' + (feature.properties['MATERIALIZACAO'] !== null ? Autolinker.link(String(feature.properties['MATERIALIZACAO'])) : '') + '</td>\
                </tr>\
                <tr>\
                    <td colspan="2"><strong>Situação: </strong>' + (feature.properties['SITUACAO'] !== null ? Autolinker.link(String(feature.properties['SITUACAO'])) : '') + '</td>\
                </tr>\
                <tr>\
                    <td colspan="2"><strong>Foto: </strong>' + (feature.properties['LINK_FOTO'] !== null ? Autolinker.link(String(feature.properties['LINK_FOTO'])) : '') + '</td>\
                </tr>\
                <tr>\
                    <td colspan="2"><strong>Link da Monografia: </strong>' + (feature.properties['LINK_MONOGRAFIA'] !== null ? Autolinker.link(String(feature.properties['LINK_MONOGRAFIA'])) : '') + '</td>\
                </tr>\
                <tr>\
                    <td colspan="2"><strong>Roteirização via: </strong>' + (feature.properties['LINK_GOOGLE'] !== null ? Autolinker.link(String(feature.properties['LINK_GOOGLE'])) : '') + '</td>\
                </tr>\
            </table>';
    layer.bindPopup(popupContent, { maxHeight: 400, maxWidth: 400 });
}

function style_redeVT2021() {
    return {
        pane: 'pane_redeVT2021',
        shape: 'triangle',
        radius: 6.000000000000002,
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1,
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(255,255,0,1.0)',
    }
}
map.createPane('pane_redeVT2021');
map.getPane('pane_redeVT2021').style.zIndex = 500;
map.getPane('pane_redeVT2021').style['mix-blend-mode'] = 'normal';
var layer_redeVT2021 = new L.geoJson(geojson_redeVT_2021, {
    attribution: '',
    pane: 'pane_redeVT2021',
    onEachFeature: popup_redeVT2021,
    pointToLayer: function(feature, latlng) {
        var context = {
            feature: feature,
            variables: {}
        };
        return L.shapeMarker(latlng, style_redeVT2021(feature));
    },
});

///////////////////

    //Geojson limite campus download
    function popup_campus_limite(feature, layer) {
        var popupContent = '<table>\
                <tr>\
                    <td><b>Campus: </b>' + (feature.properties['Campus'] !== null ? Autolinker.link(feature.properties['Campus'].toLocaleString()) : '') + '</td>\
                </tr>\
                <tr>\
                    <td>' + (feature.properties['Imagem'] !== null ? Autolinker.link(feature.properties['Imagem'].toLocaleString()) : '') + '</td>\
                </tr>\
                <tr>\
                    <td>' + (feature.properties['DadosV'] !== null ? Autolinker.link(feature.properties['DadosV'].toLocaleString()) : '') + '</td>\
                </tr>\
                <tr>\
                    <td>' + (feature.properties['DadosM'] !== null ? Autolinker.link(feature.properties['DadosM'].toLocaleString()) : '') + '</td>\
                </tr>\
            </table>';
        layer.bindPopup(popupContent, { maxHeight: 400 });
    }

    function style_campus_limite() {
        return {
            pane: 'pane_campus_limite',
            opacity: 1,
            color: 'rgba(35,35,35,1)',
            dashArray: '',
            lineCap: 'butt',
            lineJoin: 'miter',
            weight: 1.0,
            fill: true,
            fillOpacity: 1,
            fillColor: 'rgba(114,155,111,0.75)',
            interactive: true,
        }
    }
    map.createPane('pane_campus_limite');
    map.getPane('pane_campus_limite').style.zIndex = 400;
    map.getPane('pane_campus_limite').style['mix-blend-mode'] = 'normal';
    var layer_campus_limite = new L.geoJson(geojson_campus_limite, {
        attribution: '',
        interactive: true,
        dataVar: 'geojson_campus_limite',
        layerName: 'layer_campus_limite',
        pane: 'pane_campus_limite',
        onEachFeature: popup_campus_limite,
        style: style_campus_limite,
    });



    //Cluster vt 2016
    var cluster_redeVT2016 = new L.MarkerClusterGroup({
        showCoverageOnHover: false,
        spiderfyDistanceMultiplier: 2
    });
    cluster_redeVT2016.addLayer(layer_redeVT2016);

    //Cluster vt 2021
    var cluster_redeVT2021 = new L.MarkerClusterGroup({
        showCoverageOnHover: false,
        spiderfyDistanceMultiplier: 2
    });
    cluster_redeVT2021.addLayer(layer_redeVT2021);


    //rotulo vt 2016

    var i = 0;
    layer_redeVT2016.eachLayer(function(layer) {
        var context = {
            feature: layer.feature,
            variables: {}
        };
        layer.bindTooltip((layer.feature.properties['ID_PONTO'] !== null ? String('<div style="color: #000000; font-size: 10pt; font-family: \'Calibri\', sans-serif;">' + layer.feature.properties['ID_PONTO']) + '</div>' : ''), { permanent: true, offset: [-0, -8], className: 'css_RedeVT_0_1' });
        labels.push(layer);
        totalMarkers += 1;
        layer.added = true;
        addLabel(layer, i);
        i++;
    });

     //rotulo vt 2021

        var i = 0;
        layer_redeVT2021.eachLayer(function(layer) {
            var context = {
                feature: layer.feature,
                variables: {}
            };
            layer.bindTooltip((layer.feature.properties['ID_PONTO'] !== null ? String('<div style="color: #000000; font-size: 10pt; font-family: \'Calibri\', sans-serif;">' + layer.feature.properties['ID_PONTO']) + '</div>' : ''), { permanent: true, offset: [-0, -8], className: 'css_RedeVT_0_1' });
            labels.push(layer);
            totalMarkers += 1;
            layer.added = true;
            addLabel(layer, i);
            i++;
        });