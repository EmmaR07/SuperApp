// Leaflet + OpenStreetMap starter map. Replace sample marker coordinates with verified campus coordinates.
document.addEventListener("DOMContentLoaded", () => {
  const mapElement = document.getElementById("campus-map");
  if (!mapElement || typeof L === "undefined") return;

  const campusCenter = [34.2765, -81.6187]; // Example center; update for your campus.
  const map = L.map("campus-map").setView(campusCenter, 16);

  // OpenStreetMap tiles are loaded over the network; follow the tile usage policy.
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const markers = {};
  document.querySelectorAll(".place-item").forEach((button) => {
    const point = [Number(button.dataset.lat), Number(button.dataset.lng)];
    const marker = L.marker(point).addTo(map).bindPopup(button.dataset.name);
    markers[button.dataset.name] = marker;

    // Clicking a location in the list centers the map on its marker.
    button.addEventListener("click", () => {
      map.setView(point, 18);
      marker.openPopup();
    });
  });

  // Search filters the location list by its visible text.
  const search = document.getElementById("place-search");
  search.addEventListener("input", () => {
    const term = search.value.toLowerCase();
    document.querySelectorAll(".place-item").forEach((button) => {
      button.classList.toggle("d-none", !button.textContent.toLowerCase().includes(term));
    });
  });
});
