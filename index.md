---
layout: splash
classes: wide solid-hero
permalink: /
header:
  og_image: "/assets/social-card.png"
  og_image_alt: "Carnegie Mellon University Design Research Collective"
  overlay_color: "#1e3f3e"
  actions:
    - label: "<i class=\"fas fa-users\"></i>   Meet Our Team"
      url: "/team/"
    - label: "<i class=\"fas fa-book-reader\"></i>   Read Our Work"
      url: "/publications/"
    - label: "<i class=\"fas fa-user-plus\"></i>   Join Our Team"
      url: "/join/"
research_intro:
  - title: Research Areas
  - excerpt: 'In the Design Research Collective, we explore research at the intersection of engineering design, psychology, and computer science to create superpowers for designers, engineers, and problem-solvers.'
research_areas:
  - image_path: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1770&q=80"
    title: "People Doing Design"
    excerpt: "Humans make things happen. We study individuals and teams as they create new products and systems."
    image_caption: "[**Marvin Meyer**](https://unsplash.com/@marvelous) on [*Unsplash*](https://unsplash.com)"
  - image_path: "https://images.unsplash.com/photo-1581094651181-35942459ef62?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
    title: "Computational Design Methods"
    excerpt: "We build tools that help designers generate new concepts, simulate how they will perform, and find better designs within real-world constraints."
    image_caption: "[**ThisisEngineering**](https://unsplash.com/@thisisengineering) on [*Unsplash*](https://unsplash.com)"
  - image_path: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
    title: "Human-AI Collaboration"
    excerpt: "We study how people and AI divide up design work, make decisions together, and check that the results hold up."
    image_caption: "[**Adi Golstein**](https://unsplash.com/@adigold1) on [*Unsplash*](https://unsplash.com)"
application_intro:
  - title: Application Domains
  - excerpt: 'We put these ideas to work in the places we live, the things we make, and the ways we get around, from city streets to outer space.'
application_areas:
  - image_path: "https://images.unsplash.com/photo-1786788684863-334f3ab273f9?auto=format&fit=crop&w=900&h=600&q=80"
    alt: "Exposed timber beams beneath a grid of skylights in an atrium"
    title: "Buildings and Infrastructure"
    excerpt: "We develop AI tools for low-carbon building design and model occupant behavior and community resilience."
    image_caption: "[**Mantas Sinkevičius**](https://unsplash.com/photos/wooden-building-interior-with-grid-skylight-kEqK3o9P730) on [*Unsplash*](https://unsplash.com)"
  - image_path: "https://images.unsplash.com/photo-1752614671052-92e18f534db1?auto=format&fit=crop&w=900&h=600&q=80"
    alt: "A yellow robotic arm in a factory workcell"
    title: "Advanced Manufacturing"
    excerpt: "We develop tools for material selection, additive manufacturing, and process simulation, and study how people work with production equipment."
    image_caption: "[**Oso-rio**](https://unsplash.com/photos/a-robot-arm-works-in-a-factory-setting-nM71nHjH4Vk) on [*Unsplash*](https://unsplash.com)"
  - image_path: "https://images.unsplash.com/photo-1777221673309-217738aba82c?auto=format&fit=crop&w=900&h=600&q=80"
    alt: "A small electric aircraft in flight"
    title: "Aerospace and Mobility"
    excerpt: "We study AI-assisted aircraft design and human–autonomy teaming in space, and model vehicle electrification and charging networks."
    image_caption: "[**Niklas Jonasson**](https://unsplash.com/photos/a-small-white-airplane-flying-in-a-clear-blue-sky-Scl-Ogip27U) on [*Unsplash*](https://unsplash.com)"

---

{% include feature_row id="research_intro" type="center" %}
{% include feature_row id="research_areas" %}
{% include feature_row id="application_intro" type="center" %}
{% include feature_row id="application_areas" %}

<section class="recent-publications" aria-labelledby="recent-publications-heading" data-recent-publications>
  <h2 id="recent-publications-heading">Recent publications</h2>
  {% include publications compact=true limit=5 link=true %}
  {% assign first_recent_year = site.time | date: "%Y" | minus: 1 %}
  {% assign publication_years = site.data.citations | map: "Year" | uniq | sort %}
  {% for publication_year in publication_years %}
    {% assign year_number = publication_year | plus: 0 %}
    {% if year_number >= first_recent_year %}
      {% capture candidates %}{% include publications compact=true year=publication_year link=true %}{% endcapture %}
      <template data-publication-year="{{ year_number }}">
        {{ candidates | normalize_whitespace }}
      </template>
    {% endif %}
  {% endfor %}
</section>
<script defer src="{{ '/assets/javascript/recent-publications.js' | relative_url }}"></script>
