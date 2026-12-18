document.addEventListener("DOMContentLoaded", () => {

  const filters = document.querySelector(".project-filters");
  const gallery = document.getElementById("project-gallery");
  const count = document.getElementById("project-count");
  const emptyMessage = document.getElementById("no-projects");

  if (!filters || !gallery) return;

  const buttons = Array.from(
    filters.querySelectorAll(".filter-button")
  );

  const cards = Array.from(
    gallery.querySelectorAll(".project-card")
  );

  filters.hidden = false;

  function applyFilter(category, updateURL = true) {

    let visibleCount = 0;

    cards.forEach(card => {

      const categories = (card.dataset.categories || "")
        .split("|")
        .map(value => value.trim());

      const visible =
        category === "all" ||
        categories.includes(category);

      card.hidden = !visible;

      if (visible) {
        visibleCount++;
      }

    });

    buttons.forEach(button => {

      const active = button.dataset.filter === category;

      button.classList.toggle("active", active);

      button.setAttribute(
        "aria-pressed",
        String(active)
      );

    });

    if (count) {

      const noun = visibleCount === 1
        ? "project"
        : "projects";

      count.textContent =
        `Showing ${visibleCount} of ${cards.length} ${noun === "project" && cards.length === 1 ? "project" : "projects"}`;

    }

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount !== 0;
    }

    if (updateURL) {

      const url = new URL(window.location.href);

      if (category === "all") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", category);
      }

      window.history.replaceState({}, "", url);

    }

  }

  buttons.forEach(button => {

    button.addEventListener("click", () => {
      applyFilter(button.dataset.filter);
    });

  });

  // Apply category supplied in the URL.

  const params = new URLSearchParams(
    window.location.search
  );

  const initialCategory = params.get("category") || "all";

  applyFilter(initialCategory, false);

});
