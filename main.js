function show2D(btn) {
  document.getElementById("map2D").style.display = "block";
  document.getElementById("map3D").style.display = "none";

  document.querySelectorAll(".toggle-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  map2D.invalidateSize();
}

function show3D(btn) {
  document.getElementById("map2D").style.display = "none";
  document.getElementById("map3D").style.display = "block";

  document.querySelectorAll(".toggle-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

async function loadData() 
{
  try {
    const ans = [];
    const response = await fetch('/api/conflicts');
    if (!response.ok)
      throw new Error(`Conflict data request failed with HTTP ${response.status}.`);
    const data = await response.json();

    colors = coloringGraph(data.conflicts);
    const keys = Object.keys(colors);

    for(let i=0; i<keys.length; i++)
    {
      const name = keys[i];
      const color = COLORS[colors[keys[i]]];
      const tmp = await getCoordinates(name);
      const lat = tmp["lat"];
      const lng = tmp["lng"];
      ans.push({"name": name, "lat": lat, "lng": lng, "color": color});
    }

    create2DMap(ans, data.conflicts);
    create3DMap(ans, data.conflicts);
  } catch (error) {
    console.error('Unable to load conflict maps:', error);
    document.getElementById('loadError').textContent = error.message;
  }

}

loadData();