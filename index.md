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
  - excerpt: 'Across these research areas, we make fundamental advances in some important application domains. Here are a few of those.'
application_areas:
  - image_path: "https://images.unsplash.com/photo-1597765654525-5cb60d312ef6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
    title: "Additive Manufacturing"
    excerpt: "We help designers capitalize on the new capabilities provided by additive manufacturing and 3D printing."
    image_caption: "[**Tom Claes**](https://unsplash.com/@tomspentys) on [*Unsplash*](https://unsplash.com)"
  - image_path: "https://images.unsplash.com/photo-1512772452758-275f069da6bf?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1770&q=80"
    title: "Marine Renewable Energy"
    excerpt: "As climate change continues to impact our world, we design new ways to generate electricity from the power of the ocean."
    image_caption: "[**Matt Power**](https://unsplash.com/@thisispower) on [*Unsplash*](https://unsplash.com)"
  - image_path: "https://images.unsplash.com/photo-1508444845599-5c89863b1c44?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1769&q=80"
    title: "Unmanned Aerial Vehicles"
    excerpt: "Using unmanned aerial vehicles, or drones, we search for new opportunities to deliver goods and services to the people who need them most."
    image_caption: "[**Alession Soggetti**](https://unsplash.com/@asoggetti) on [*Unsplash*](https://unsplash.com)"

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
