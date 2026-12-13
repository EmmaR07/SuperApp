// Shared behavior used by every CampusConnect page.
document.addEventListener("DOMContentLoaded", () => {
  // Insert the current year into the footer when the page has a matching element.
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Use event delegation so one listener can handle all event-save buttons.
  // This also works if event cards are added to the page later with JavaScript.
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".save-event");
    if (!button) return; // Ignore clicks that did not originate from a save button.

    const eventName = button.dataset.event;
    // Read the saved event list, or start with an empty array for a first-time visitor.
    const savedEvents = JSON.parse(localStorage.getItem("campusconnect-saved-events") || "[]");

    // Avoid adding the same event name more than once.
    if (!savedEvents.includes(eventName)) {
      savedEvents.push(eventName);
      localStorage.setItem("campusconnect-saved-events", JSON.stringify(savedEvents));

      // Update the button to provide immediate visual and assistive-technology feedback.
      button.textContent = "Saved";
      button.disabled = true;
      button.setAttribute("aria-label", `${eventName} saved`);
    }
  });
});
