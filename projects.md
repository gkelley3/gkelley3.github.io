---
layout: default
title: Projects
permalink: /projects/
---

# Engineering Projects

A collection of academic, research, and personal engineering projects.

{% assign sorted_projects = site.projects | sort: "date" | reverse %}

{% for project in sorted_projects %}

<div class="project-list-item">

  <h2>
    <a href="{{ project.url | relative_url }}">
      {{ project.title }}
    </a>
  </h2>

  <p>{{ project.summary }}</p>

  <p>
    <strong>Categories:</strong>
    {{ project.categories | join: ", " }}
  </p>

  <p>
    <strong>Date:</strong>
    {{ project.date | date: "%B %Y" }}
  </p>

</div>

<hr>

{% endfor %}

## Featured Projects

{% assign featured_projects = site.projects
  | where: "featured", true
  | sort: "date"
  | reverse %}

{% for project in featured_projects %}

### [{{ project.title }}]({{ project.url | relative_url }})

{{ project.summary }}

{% endfor %}

[View all projects]({{ "/projects/" | relative_url }})
