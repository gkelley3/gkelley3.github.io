---
layout: default
title: Projects
permalink: /projects/
---

# Engineering Projects

A collection of academic, research, and personal engineering
projects spanning robotics, controls, electronics,
mechatronics, and digital fabrication.

{% assign sorted_projects = site.projects
  | sort: "date"
  | reverse %}

{% assign categories = site.projects
  | map: "categories"
  | join: "|"
  | split: "|"
  | uniq
  | sort %}

<div class="project-filters"
     role="group"
     aria-label="Filter projects by category"
     hidden>

  <button
    type="button"
    class="filter-button active"
    data-filter="all"
    aria-pressed="true"
  >
    All Projects
  </button>

  {% for category in categories %}

    {% unless category == "" %}

      <button
        type="button"
        class="filter-button"
        data-filter="{{ category | escape }}"
        aria-pressed="false"
      >
        {{ category | escape }}
      </button>

    {% endunless %}

  {% endfor %}

</div>

<p id="project-count"
   class="project-count"
   aria-live="polite">

  Showing {{ sorted_projects.size }} projects

</p>

<div class="project-grid" id="project-gallery">

  {% for project in sorted_projects %}

    {% include project-card.html project=project %}

  {% endfor %}

</div>

<p id="no-projects" hidden>
  No projects are currently available in this category.
</p>

<script
  src="{{ '/assets/js/project-filter.js' | relative_url }}"
  defer>
</script>
