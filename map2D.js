let map2D;
const countryByName = {};

function getCountryStyle(feature) {
  const countryName = feature.properties.name;

  if (countryByName[countryName] != null) {
    return {
      fillColor: countryByName[countryName]["color"],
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
        <b>${countryName}</b>
      `);
  }

}

async function colorCountries(countries, conflicts) {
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

  for (let i = 0; i < countries.length; i++) {

    if (CountriesName[countries[i]["name"]] == null) {
      let marker = L.circleMarker([countries[i]["lat"], countries[i]["lng"]], {
        radius: 5,
        fillColor: countries[i]["color"],
        color: "#ffffff",
        weight: 0.5,
        fillOpacity: 0.6
      }).addTo(map2D);

      marker.bindPopup(`
        <b>${countries[i]["name"]}</b>
      `);
    }

  }

}

function drawConflictLine(countries, conflicts) {

  for (let i = 0; i < conflicts.length; i++) {
    const start = countryByName[conflicts[i].country1];
    const end = countryByName[conflicts[i].country2];

    L.polyline(
      [[start["lat"], start["lng"]], [end["lat"], end["lng"]]],
      { color: "#ef4444", weight: 1.5, opacity: 0.7, dashArray: "6 4" }
    ).addTo(map2D);
  }
}

function create2DMap(countries, conflicts) {
  map2D = L.map("map2D").setView([20, 12], 2);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: "© OpenStreetMap © CARTO"
  }).addTo(map2D);

  for(let i=0; i<countries.length; i++)
  {
    countryByName[countries[i]["name"]] = countries[i];
  }

  colorCountries(countries, conflicts);
  drawConflictLine(countries, conflicts);
}

