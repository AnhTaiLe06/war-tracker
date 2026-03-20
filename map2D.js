let map2D;

function getCountryStyle(feature) {
  const countryName = feature.properties.name;

  if (countryByName[countryName] != null) {
    return {
      fillColor: ALLIANCE_COLORS[countryByName[countryName].alliance], // same allience will have the same color
      fillOpacity: 0.6,
      color: "#000000",
      weight: 0.5,
    };
  }

  return {
    fillColor: "#000000",
    fillOpacity: 0,        // invisible
    color: "#000000",
    weight: 0.3,
  };
}

function addDescribtion(feature, layer) {
  const countryName = feature.properties.name;

  if (countryByName[countryName] != null) {
    layer.bindPopup(`
        <b>${countryByName[countryName].name}</b><br>
        Alliance: ${countryByName[countryName].alliance}
      `);
  }

}

async function colorCountries() {
  const url = "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson";

  const response = await fetch(url);
  const data = await response.json();

  L.geoJSON(data, {
    style: getCountryStyle,
    onEachFeature: addDescribtion
  }).addTo(map2D);

  const CountriesName = {};
  for (let i = 0; i < data.features.length; i++)
    CountriesName[data.features[i].properties.name] = true;

  for (let i = 0; i < COUNTRIES.length; i++) {

    if (CountriesName[COUNTRIES[i].name] == null) {
      let marker = L.circleMarker([COUNTRIES[i].lat, COUNTRIES[i].lng], {
        radius: 5,
        fillColor: ALLIANCE_COLORS[COUNTRIES[i].alliance],
        color: "#ffffff",
        weight: 0.5,
        fillOpacity: 0.6
      }).addTo(map2D);

      marker.bindPopup(`
        <b>${COUNTRIES[i].name}</b><br>
        Alliance: ${COUNTRIES[i].alliance}
      `);
    }

  }

}

function drawConflictLine() {

  for (let i = 0; i < CONFLICTS.length; i++) {
    const start = countryByName[CONFLICTS[i].from];
    const end = countryByName[CONFLICTS[i].to];

    L.polyline(
      [[start.lat, start.lng], [end.lat, end.lng]],
      { color: "#ef4444", weight: 1.5, opacity: 0.7, dashArray: "6 4" }
    ).addTo(map2D);
  }
}

function create2DMap() {
  map2D = L.map("map2D").setView([20, 12], 2);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: "© OpenStreetMap © CARTO"
  }).addTo(map2D);

  colorCountries();
  drawConflictLine();
}

create2DMap();