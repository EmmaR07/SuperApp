// Shared JavaScript: footer year and simple saved-event feedback.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Event delegation handles save buttons added to the event list.
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".save-event");
    if (!button) return;

    const eventName = button.dataset.event;
    const savedEvents = JSON.parse(localStorage.getItem("campusconnect-saved-events") || "[]");

    if (!savedEvents.includes(eventName)) {
      savedEvents.push(eventName);
      localStorage.setItem("campusconnect-saved-events", JSON.stringify(savedEvents));
      button.textContent = "Saved";
      button.disabled = true;
      button.setAttribute("aria-label", `${eventName} saved`);
    }
  });
});
