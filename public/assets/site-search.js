(() => {
  "use strict";

  const maxQueryLength = 100;
  const readQuery = (value) =>
    String(value || "")
      .trim()
      .slice(0, maxQueryLength);
  const normalize = (value) =>
    value
      .normalize("NFKD")
      .toLowerCase()
      .replace(/\p{M}/gu, "")
      .replace(/đ/gu, "d")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  const compact = (value) => value.replaceAll(" ", "");

  for (const form of document.querySelectorAll("form[data-site-search]")) {
    const field = form.elements.namedItem("q");
    if (!(field instanceof HTMLInputElement)) continue;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = readQuery(field.value);
      if (!query) return;
      const target = new URL(form.action);
      if (
        target.origin !== location.origin ||
        !/^\/(?:ko|en|vi)\/search\/$/.test(target.pathname)
      )
        return;

      // A same-origin GET navigation, not a native form submission. This
      // preserves form-action 'none' without changing the website's CSP.
      target.search = "";
      target.searchParams.set("q", query);
      location.assign(target.href);
    });
  }

  const results = document.querySelector("[data-site-search-results]");
  if (!results) return;
  const list = results.querySelector("[data-search-list]");
  const template = results.querySelector("template[data-search-index]");
  const status = results.querySelector("[data-search-status]");
  const field = results.querySelector("input[type=search][name=q]");
  if (!list || !template || !status || !field) return;

  const raw = readQuery(new URL(location.href).searchParams.get("q"));
  field.value = raw;
  if (!raw) return;

  const words = normalize(raw);
  const needle = compact(words);
  const terms = words.split(" ").filter(Boolean);
  const useWordFallback = !/\p{Script=Hangul}/u.test(words);
  const matches = [];

  if (needle) {
    for (const card of template.content.querySelectorAll(
      "[data-search-entry]",
    )) {
      const link = card.querySelector("h2 a[href]");
      if (!link) continue;
      const title = compact(normalize(link.textContent || ""));
      const body = compact(
        normalize((card.textContent || "") + " " + (card.dataset.terms || "")),
      );
      const score =
        title === needle
          ? 5
          : title.includes(needle)
            ? 4
            : body.includes(needle)
              ? 3
              : useWordFallback &&
                  terms.length > 1 &&
                  terms.every((term) => body.includes(term))
                ? 1
                : 0;
      if (score) matches.push({ score, card });
    }
  }

  matches.sort((a, b) => b.score - a.score);
  list.replaceChildren(...matches.map(({ card }) => card.cloneNode(true)));
  status.textContent = matches.length
    ? results.dataset.count.replace("{count}", String(matches.length))
    : results.dataset.none;
})();
