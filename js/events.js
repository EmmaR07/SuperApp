// Client-side event search and category filtering for the sample event cards.
document.addEventListener("DOMContentLoaded", () => {
  // Cache the search controls and event cards once the document has loaded.
  const search = document.getElementById("event-search");
  const category = document.getElementById("event-category");
  const cards = [...document.querySelectorAll(".event-item")];
  const count = document.getElementById("event-count");

  // Apply both filters together so a card must match the text and selected category.
  function filterEvents() {
    const term = search.value.trim().toLowerCase();
    const selectedCategory = category.value;
    let visible = 0;

    cards.forEach((card) => {
      const matchesText = card.textContent.toLowerCase().includes(term);
      const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
      const show = matchesText && matchesCategory;

      // Bootstrap's d-none utility hides cards that do not match the current filters.
      card.classList.toggle("d-none", !show);
      if (show) visible += 1;
    });

    // Update the live status text so users know how many results remain visible.
    count.textContent = `Showing ${visible} of ${cards.length} sample events.`;
  }

  // The input event runs as the visitor types; change runs when the category is changed.
  search.addEventListener("input", filterEvents);
  category.addEventListener("change", filterEvents);
});
