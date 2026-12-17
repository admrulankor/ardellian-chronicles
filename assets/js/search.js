import Fuse from "fuse.js";

(() => {
  const indexUrl = document.body?.dataset?.searchIndex || "/index.json";
  let fusePromise = null;

  function loadIndex() {
    if (!fusePromise) {
      fusePromise = fetch(indexUrl)
        .then((res) => {
          if (!res.ok) throw new Error(`Search index load failed: ${res.status}`);
          return res.json();
        })
        .then((docs) => {
          return new Fuse(docs, {
            keys: [
              { name: "title", weight: 0.45 },
              { name: "tags", weight: 0.25 },
              { name: "series", weight: 0.15 },
              { name: "summary", weight: 0.1 },
              { name: "content", weight: 0.05 },
            ],
            threshold: 0.35,
            ignoreLocation: true,
            minMatchCharLength: 2,
          });
        })
        .catch(() => null);
    }
    return fusePromise;
  }

  function renderResults(container, results, query) {
    container.replaceChildren();
    const trimmed = query.trim();
    if (!trimmed) {
      container.classList.add("hidden");
      return;
    }

    container.classList.remove("hidden");

    if (!results || results.length === 0) {
      const empty = document.createElement("p");
      empty.className = "px-4 py-6 text-sm text-neutral-500 dark:text-neutral-400 text-center";
      empty.textContent = `No chronicles matching "${trimmed}".`;
      container.appendChild(empty);
      return;
    }

    const list = document.createElement("ul");
    list.className = "divide-y divide-neutral-200 dark:divide-neutral-800";

    for (const hit of results.slice(0, 8)) {
      const item = hit.item;
      const li = document.createElement("li");

      const link = document.createElement("a");
      link.href = item.permalink;
      link.className =
        "block px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-800/70 transition-colors text-left";

      const topRow = document.createElement("div");
      topRow.className = "flex items-center justify-between gap-3";

      const title = document.createElement("span");
      title.className = "font-display text-base text-neutral-900 dark:text-neutral-100";
      title.textContent = item.title;
      topRow.appendChild(title);

      const meta = document.createElement("span");
      meta.className =
        "shrink-0 text-xs uppercase tracking-wider px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300";
      meta.textContent = item.section || "post";
      topRow.appendChild(meta);

      link.appendChild(topRow);

      if (item.summary) {
        const summary = document.createElement("p");
        summary.className = "mt-1 text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2";
        summary.textContent = item.summary;
        link.appendChild(summary);
      }

      li.appendChild(link);
      list.appendChild(li);
    }

    container.appendChild(list);
  }

  function wireSearchInput(input, resultsContainer, { hideOnOutsideClick = false } = {}) {
    if (!input || !resultsContainer) return;

    let timer = null;

    input.addEventListener("focus", () => {
      loadIndex();
      if (input.value.trim()) {
        runQuery();
      }
    });

    async function runQuery() {
      const q = input.value;
      if (!q.trim()) {
        renderResults(resultsContainer, [], "");
        return;
      }
      const fuse = await loadIndex();
      if (!fuse) return;
      const matches = fuse.search(q.trim());
      renderResults(resultsContainer, matches, q);
    }

    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(runQuery, 120);
    });

    if (hideOnOutsideClick) {
      document.addEventListener("click", (e) => {
        if (!input.contains(e.target) && !resultsContainer.contains(e.target)) {
          resultsContainer.classList.add("hidden");
        }
      });
    }
  }

  wireSearchInput(
    document.querySelector("[data-hero-search-input]"),
    document.querySelector("[data-hero-search-results]"),
    { hideOnOutsideClick: true }
  );

  wireSearchInput(
    document.querySelector("[data-modal-search-input]"),
    document.querySelector("[data-modal-search-results]")
  );
})();
