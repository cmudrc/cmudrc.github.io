(function () {
  "use strict";

  const section = document.querySelector("[data-recent-publications]");
  const list = section?.querySelector("ol");

  if (!list) {
    return;
  }

  const year = new Date().getFullYear();
  const recentByTitle = new Map();

  for (const template of section.querySelectorAll("template[data-publication-year]")) {
    const publicationYear = Number(template.dataset.publicationYear);

    if (publicationYear === year || publicationYear === year - 1) {
      for (const item of template.content.querySelectorAll("li")) {
        const title = item.querySelector("a").textContent.trim().toLowerCase().replace(/\s+/g, " ");
        recentByTitle.set(title, { item, year: publicationYear });
      }
    }
  }

  const recent = [...recentByTitle.values()];
  const currentYear = recent.filter(publication => publication.year === year);
  const pool = currentYear.length > 5 ? currentYear : recent;
  const sample = [];

  while (sample.length < 5 && pool.length > 0) {
    const index = Math.floor(Math.random() * pool.length);
    sample.push(pool.splice(index, 1)[0].item);
  }

  list.replaceChildren(...sample);
  section.hidden = sample.length === 0;
}());
