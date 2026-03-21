
function buildNewConflictArray(conflicts) {

  const arr = [];
  for (let i = 0; i < conflicts.length; i++) {
    const from = conflicts[i].country1;
    const to = conflicts[i].country2;

    arr.push({
      startLat: countryByName[from]["lat"],
      startLng: countryByName[from]["lng"],
      endLat: countryByName[to]["lat"],
      endLng: countryByName[to]["lng"],
      label: conflicts[i].label,
    });
  }

  return arr;
}

function getCountryColor(feature) {
  const countryName = feature.properties.name;

  if (countryByName[countryName] != null)
    return countryByName[countryName]["color"];

  return "#000000";
}

function isConflictCountry(feature) {
  const countryName = feature.properties.name;

  if (countryByName[countryName] == null)
    return false;
  return true;
}

async function create3DMap(countries, conflicts) {

  //get the earth
  const myGlobe = Globe()(document.getElementById("map3D"));
  myGlobe.globeImageUrl("https://unpkg.com/three-globe/example/img/earth-night.jpg");

  //color the countries
  const url = "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson";

  const response = await fetch(url);
  const data = await response.json();

  myGlobe.polygonsData(data.features.filter(isConflictCountry))
         .polygonAltitude(0.01)
         .polygonCapColor(getCountryColor)
         .polygonSideColor(() => "rgba(0,0,0,0)")
         .polygonStrokeColor(() => "#ffffff")
         .polygonLabel(feature => {
            return `<b>${feature.properties.name}</b>`;
          });
  
  const dotCountries = [];
  const countriesName = {};
  for(let i=0; i<data.features.length; i++)
  {
    countriesName[data.features[i].properties.name] = true;
  }

  for(let i=0; i<countries.length; i++)
  {
    if(countriesName[countries[i]["name"]] == null)
      dotCountries.push(countries[i]);
  }

  myGlobe.pointsData(dotCountries)
         .pointLat("lat")
         .pointLng("lng")
         .pointColor(x => x["color"])
         .pointLabel(c => `<b>${c.name}</b>`);

  //create conflict lines
  myGlobe.arcsData(buildNewConflictArray(conflicts))
         .arcStartLat("startLat")
         .arcStartLng("startLng")
         .arcEndLat("endLat")
         .arcEndLng("endLng")
         .arcColor(() => "#ef4444")
         .arcAltitude(0.3)
         .arcDashLength(0.6)
         .arcDashGap(0.2)
         .arcDashAnimateTime(2000)
         .arcLabel("label");

  myGlobe.controls().autoRotate = true;
  myGlobe.controls().autoRotateSpeed = 0.5;

}