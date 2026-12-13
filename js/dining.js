// Dining page interactions: switch sample location details and filter menu items.
document.addEventListener("DOMContentLoaded", () => {
  // Get the location selector, its details region, and the meal filter controls.
  const locationSelect = document.getElementById("dining-location");
  const details = document.getElementById("location-details");
  const mealFilter = document.getElementById("meal-filter");
  const menuItems = [...document.querySelectorAll(".menu-item")];

  // Sample information displayed when a visitor chooses a dining location.
  // Replace this demonstration data with verified campus dining information.
  const locations = {
    main: {
      title: "Main Dining Hall",
      description: "Sample location details. Confirm actual location and hours with campus dining.",
      hours: ["Breakfast: 7–9 AM", "Lunch: 11 AM–2 PM", "Dinner: 5–7 PM"]
    },
    cafe: {
      title: "Campus Café",
      description: "Sample café information. Replace with verified campus details.",
      hours: ["Weekdays: 8 AM–4 PM", "Weekends: Check campus schedule"]
    }
  };

  // Rebuild the location details region whenever the selected location changes.
  locationSelect.addEventListener("change", () => {
    const selected = locations[locationSelect.value];
    details.replaceChildren();

    // Create text elements with textContent to insert the selected sample data safely.
    const heading = document.createElement("h3");
    heading.className = "h5";
    heading.textContent = selected.title;

    const paragraph = document.createElement("p");
    paragraph.className = "text-secondary";
    paragraph.textContent = selected.description;

    const list = document.createElement("ul");
    selected.hours.forEach((hour) => {
      const item = document.createElement("li");
      item.textContent = hour;
      list.appendChild(item);
    });

    details.append(heading, paragraph, list);
  });

  // Show all menu cards or only the cards that match the selected meal.
  mealFilter.addEventListener("change", () => {
    menuItems.forEach((item) => {
      const show = mealFilter.value === "all" || item.dataset.meal === mealFilter.value;
      item.classList.toggle("d-none", !show);
    });
  });
});
