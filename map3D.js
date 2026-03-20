
function buildNewConflictArray() {

  const arr = [];
  for (let i = 0; i < CONFLICTS.length; i++) {
    const from = CONFLICTS[i].from;
    const to = CONFLICTS[i].to;

    arr.push({
      startLat: countryByName[from].lat,
      startLng: countryByName[from].lng,
      endLat: countryByName[to].lat,
      endLng: countryByName[to].lng,
      label: CONFLICTS[i].label,
    });
  }

  return arr;
}

function getCountryColor(feature) {
  const countryName = feature.properties.name;

  if (countryByName[countryName] != null)
    return ALLIANCE_COLORS[countryByName[countryName].alliance];

  return "#000000";
}

function isConflictCountry(feature) {
  const countryName = feature.properties.name;

  if (countryByName[countryName] == null)
    return false;
  return true;
}

async function create3DMap() {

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
            const c = countryByName[feature.properties.name];
            return `<b>${c.name}</b><br>Alliance: ${c.alliance}`;
          });
  
  const dotCountries = [];
  const countriesName = {};
  for(let i=0; i<data.features.length; i++)
  {
    countriesName[data.features[i].properties.name] = true;
  }

  for(let i=0; i<COUNTRIES.length; i++)
  {
    if(countriesName[COUNTRIES[i].name] == null)
      dotCountries.push(COUNTRIES[i]);
  }

  myGlobe.pointsData(dotCountries)
         .pointLat("lat")
         .pointLng("lng")
         .pointColor(color => ALLIANCE_COLORS[color.alliance])
         .pointLabel(c => `<b>${c.name}</b><br>Alliance: ${c.alliance}`);

  //create conflict lines
  myGlobe.arcsData(buildNewConflictArray())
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

create3DMap();