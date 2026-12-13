// Client-side event search and category filtering for the starter event dataset.
document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("event-search");
  const category = document.getElementById("event-category");
  const cards = [...document.querySelectorAll(".event-item")];
  const count = document.getElementById("event-count");

  function filterEvents() {
    const term = search.value.trim().toLowerCase();
    const selectedCategory = category.value;
    let visible = 0;

    cards.forEach((card) => {
      const matchesText = card.textContent.toLowerCase().includes(term);
      const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
      const show = matchesText && matchesCategory;
      card.classList.toggle("d-none", !show);
      if (show) visible += 1;
    });

    count.textContent = `Showing ${visible} of ${cards.length} sample events.`;
  }

  search.addEventListener("input", filterEvents);
  category.addEventListener("change", filterEvents);
});
