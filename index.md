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
    title: "AI/ML Supporting Design"
    excerpt: "By building ML systems in response to human needs, we can give problem solvers computational superpowers."
    image_caption: "[**ThisisEngineering**](https://unsplash.com/@thisisengineering) on [*Unsplash*](https://unsplash.com)"
  - image_path: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
    title: "Human-AI Collaboration"
    excerpt: "We elevate AI as a partner in the problem-solving process, helping teams achieve breakthrough solutions to wicked problems."
    image_caption: "[**Adi Golstein**](https://unsplash.com/@adigold1) on [*Unsplash*](https://unsplash.com)"
application_intro:
  - title: Application Domains
application_areas:
  - image_path: "https://images.unsplash.com/photo-1760360324472-3c833eaf2d1e?auto=format&fit=crop&w=900&h=600&q=80"
    alt: "A red construction crane against a glass and steel building façade"
    title: "Buildings and Infrastructure"
    excerpt: "We develop AI tools for low-carbon building design and model occupant behavior and community resilience."
    image_caption: "[**Hiroya Nakashima**](https://unsplash.com/photos/construction-crane-against-modern-glass-building-1gOkzgOIWIA) on [*Unsplash*](https://unsplash.com)"
  - image_path: "https://images.unsplash.com/photo-1795625090818-b7cf5364797c?auto=format&fit=crop&w=900&h=600&q=80"
    alt: "A technician working on a large production machine"
    title: "Advanced Manufacturing"
    excerpt: "We develop tools for material selection, additive manufacturing, and process simulation, and study how people work with production equipment."
    image_caption: "[**Donald Wu**](https://unsplash.com/photos/person-working-on-large-industrial-machine-CvXTmQC4NB4) on [*Unsplash*](https://unsplash.com)"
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
