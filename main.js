function show2D(btn) {
  document.getElementById("map2D").style.display = "block";
  document.getElementById("map3D").style.display = "none";

  document.querySelectorAll(".toggle-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  leaflet2D.invalidateSize();
}

function show3D(btn) {
  document.getElementById("map2D").style.display = "none";
  document.getElementById("map3D").style.display = "block";

  document.querySelectorAll(".toggle-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}