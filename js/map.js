// Leaflet + OpenStreetMap starter map. Replace sample coordinates with verified campus coordinates.
document.addEventListener("DOMContentLoaded", () => {
  // Do not initialize the map on pages without a map container or if Leaflet failed to load.
  const mapElement = document.getElementById("campus-map");
  if (!mapElement || typeof L === "undefined") return;

  // Set the initial map view to the sample campus area.
  const campusCenter = [34.2765, -81.6187];
  const map = L.map("campus-map").setView(campusCenter, 16);

  // Add OpenStreetMap tiles as the map background and display required attribution.
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  // Create a marker for each location button using its latitude, longitude, and name.
  const markers = {};
  document.querySelectorAll(".place-item").forEach((button) => {
    const point = [Number(button.dataset.lat), Number(button.dataset.lng)];
    const marker = L.marker(point).addTo(map).bindPopup(button.dataset.name);
    markers[button.dataset.name] = marker;

    // Selecting a location in the list zooms the map to the matching marker.
    button.addEventListener("click", () => {
      map.setView(point, 18);
      marker.openPopup();
    });
  });

  // Filter the location buttons by their visible text as the visitor types.
  const search = document.getElementById("place-search");
  search.addEventListener("input", () => {
    const term = search.value.toLowerCase();
    document.querySelectorAll(".place-item").forEach((button) => {
      button.classList.toggle("d-none", !button.textContent.toLowerCase().includes(term));
    });
  });
});
