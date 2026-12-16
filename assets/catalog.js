import { r as React, m as area, t as title } from "./index-DSwxsKp-.js";

const storageKey = "floravie.favorites";
const h = (...args) => React.createElement(...args);
const euros = (n) => "€ " + Math.round(n).toLocaleString("de-DE");
const priced = (unit) => unit.status !== "sold" && unit.price_eur != null;
export const perMeter = (unit) =>
  priced(unit) ? euros(unit.price_eur / unit.living_area_m2) + "/m²" : "–";

export function useFavorites() {
  const [ids, setIds] = React.useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (Array.isArray(saved)) return saved;
    } catch {}
    return [];
  });
  return {
    ids,
    toggle(id) {
      const next = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
      setIds(next);
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
    },
  };
}

export function Favorite({ unit, favorites }) {
  const saved = favorites.ids.includes(unit.id);
  return h(
    "button",
    {
      className: "favorite",
      "aria-pressed": saved,
      "aria-label": title(unit) + (saved ? " entfernen" : " merken"),
      onClick: () => favorites.toggle(unit.id),
    },
    h("span", { "aria-hidden": true }, saved ? "♥" : "♡"),
    h("span", null, saved ? "Gemerkt" : "Merken"),
  );
}

export function Catalog({ data, onPick, onClose, favorites, initialCompare }) {
  const dialog = React.useRef(null);
  const [rooms, setRooms] = React.useState("");
  const [budget, setBudget] = React.useState("");
  const [available, setAvailable] = React.useState(false);
  const [outdoor, setOutdoor] = React.useState(false);
  const [compare, setCompare] = React.useState(initialCompare && favorites.ids.length > 0);
  React.useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);
  const units = data.units.filter((u) =>
    compare
      ? favorites.ids.includes(u.id)
      : (!rooms || u.rooms === +rooms) &&
        (!available || u.status === "available") &&
        (!budget || (priced(u) && u.price_eur <= +budget)) &&
        (!outdoor || u.outdoor.length),
  );
  const select = (name, value, set, options, label) =>
    h(
      "select",
      { "aria-label": name, value, onChange: (event) => set(event.target.value) },
      h("option", { value: "" }, name),
      options.map((n) => h("option", { key: n, value: n }, label(n))),
    );
  const check = (name, value, set) =>
    h(
      "label",
      null,
      h("input", { type: "checkbox", checked: value, onChange: (event) => set(event.target.checked) }),
      name,
    );
  const fields = [
    ["Geschoß", (u) => u.level_label_de],
    ["Zimmer", (u) => u.rooms],
    ["Wohnfläche", (u) => area(u.living_area_m2)],
    ["Kaufpreis", (u) => (priced(u) ? euros(u.price_eur) : "–")],
    ["Pro m²", perMeter],
    ["Freifläche", (u) => u.outdoor.map((s) => s.label_de + " " + area(s.area_m2)).join(" · ") || "–"],
    ["Status", (u) => data.project.status_labels_de[u.status]],
  ];
  return h(
    "dialog",
    {
      className: "catalog",
      ref: dialog,
      "aria-label": "Wohnungen",
      onCancel: onClose,
      onClick: (event) => {
        if (event.target === dialog.current) onClose();
      },
    },
    h(
      "div",
      { className: "catalog-card" },
      h(
        "header",
        null,
        h("h2", null, compare ? "Vergleich" : "Alle Wohnungen"),
        h(
          "button",
          { className: "compare-toggle", onClick: () => setCompare(!compare) },
          compare ? "Alle anzeigen" : "♡ Vergleich (" + favorites.ids.length + ")",
        ),
        h("button", { className: "close", "aria-label": "Schließen", onClick: onClose }, "×"),
      ),
      !compare &&
        h(
          "div",
          { className: "filters" },
          select("Zimmer", rooms, setRooms, [1, 2, 3, 4], (n) => n + " Zimmer"),
          select(
            "Kaufpreis",
            budget,
            setBudget,
            [250000, 300000, 350000, 400000, 500000, 650000, 750000],
            (n) => "bis " + euros(n),
          ),
          check("Nur verfügbar", available, setAvailable),
          check("Mit Freifläche", outdoor, setOutdoor),
        ),
      !units.length
        ? h(
            "p",
            { className: "catalog-empty", role: "status" },
            compare
              ? "Mit dem Herz können Sie Wohnungen für den Vergleich merken."
              : "Keine Treffer. Bitte ändern Sie die Filter.",
          )
        : h(
            "div",
            { className: "catalog-scroll", key: compare ? "saved" : "all" },
            compare
              ? h(
                  "table",
                  { className: "comparison" },
                  h(
                    "thead",
                    null,
                    h(
                      "tr",
                      null,
                      h("th", null, "Wohnung"),
                      units.map((u) =>
                        h(
                          "th",
                          { key: u.id },
                          h(
                            "button",
                            { onClick: () => onPick(u.id) },
                            title(u),
                            h("img", { src: "./" + u.floorplan, alt: "Grundriss " + title(u) }),
                          ),
                        ),
                      ),
                    ),
                  ),
                  h(
                    "tbody",
                    null,
                    fields.map(([name, render]) =>
                      h(
                        "tr",
                        { key: name },
                        h("th", { scope: "row" }, name),
                        units.map((u) => h("td", { key: u.id }, render(u))),
                      ),
                    ),
                    h(
                      "tr",
                      null,
                      h("th", null),
                      units.map((u) => h("td", { key: u.id }, h(Favorite, { unit: u, favorites }))),
                    ),
                  ),
                )
              : h(
                  "div",
                  null,
                  h(
                    "div",
                    { className: "catalog-head", "aria-hidden": true },
                    ["Top", "Geschoß", "Zimmer", "Wohnfläche", "Kaufpreis", "Status"].map((t) =>
                      h("span", { key: t }, t),
                    ),
                  ),
                  units.map((u) =>
                    h(
                      "div",
                      { className: "catalog-item", key: u.id },
                      h(
                        "button",
                        { className: "list-row " + u.status, onClick: () => onPick(u.id) },
                        h("span", { className: "c-top" }, title(u)),
                        h(
                          "span",
                          { className: "c-meta" },
                          h("span", null, u.level_label_de),
                          h("span", null, u.rooms, h("i", null, " Zimmer")),
                          h("span", null, area(u.living_area_m2)),
                        ),
                        h(
                          "span",
                          { className: "c-price" },
                          priced(u) ? euros(u.price_eur) : "–",
                          priced(u) && h("small", null, perMeter(u)),
                        ),
                        h(
                          "span",
                          { className: "c-status" },
                          h(
                            "span",
                            { className: "status " + u.status },
                            data.project.status_labels_de[u.status],
                          ),
                        ),
                      ),
                      h(Favorite, { unit: u, favorites }),
                    ),
                  ),
                ),
          ),
    ),
  );
}
