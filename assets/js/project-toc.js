document.addEventListener("DOMContentLoaded", () => {

  const content = document.getElementById("project-content");
  const toc = document.querySelector(".project-toc");
  const list = document.getElementById("project-toc-list");

  if (!content || !toc || !list) return;

  const headings = Array.from(
    content.querySelectorAll("h2, h3")
  );

  if (headings.length < 2) return;

  const links = new Map();

  headings.forEach((heading, index) => {

    // Kramdown normally generates heading IDs.
    // Supply a fallback if one is missing.

    if (!heading.id) {
      let id = `section-${index + 1}`;

      while (document.getElementById(id)) {
        id += "-section";
      }

      heading.id = id;
    }

    const item = document.createElement("li");
    const link = document.createElement("a");

    item.classList.add(
      heading.tagName === "H3"
        ? "toc-level-3"
        : "toc-level-2"
    );

    link.href = `#${encodeURIComponent(heading.id)}`;
    link.textContent = heading.textContent.trim();

    item.appendChild(link);
    list.appendChild(item);

    links.set(heading, link);

  });

  toc.hidden = false;

  toc.closest(".project-body")
    .classList.add("has-toc");


  // Highlight the current section while scrolling.

  function updateActiveSection() {

    let current = headings[0];

    for (const heading of headings) {

      if (heading.getBoundingClientRect().top <= 120) {
        current = heading;
      } else {
        break;
      }

    }

    links.forEach((link, heading) => {

      const active = heading === current;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

    });

  }

  let scheduled = false;

  window.addEventListener("scroll", () => {

    if (scheduled) return;

    scheduled = true;

    window.requestAnimationFrame(() => {

      updateActiveSection();
      scheduled = false;

    });

  }, { passive: true });

  updateActiveSection();

});
