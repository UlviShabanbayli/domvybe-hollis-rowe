import { PRODUCTS, CATEGORIES } from "./data.js";
import "./cart.js";
import "./components/product-card.js";
import "./components/cart-drawer.js";

const PAGE = 10;                                 // 10 cards + the 2-column editorial tile = 3 full rows
const INTROS = {
  all: "Every piece in the collection, cut from vegetable-tanned leather.",
  bags: "Totes, crossbodies and travel bags built around a single hide.",
  "small-leather-goods": "Wallets, card holders and pouches that slip into a pocket.",
  accessories: "Belts, straps and small things for the desk and the keys.",
};

const form = document.querySelector("[data-filters]");
const grid = document.querySelector("[data-grid]");
const more = document.querySelector("[data-more]");
let visible = PAGE;

// The URL is the source of truth, so a filtered page can be shared or reloaded.
const params = new URLSearchParams(location.search);
form.category.value = params.get("category") ?? "all";
form.price.value = params.get("price") ?? "";
form.sort.value = params.get("sort") ?? "featured";
for (const c of params.getAll("colour")) form.querySelector(`[name=colour][value=${c}]`).checked = true;

function readFilters() {
  const data = new FormData(form);
  return {
    category: data.get("category") ?? "all",
    colours: data.getAll("colour"),
    price: data.get("price"),
    sort: data.get("sort"),
  };
}

function apply(f) {
  let list = PRODUCTS.filter((p) =>
    (f.category === "all" || p.category === f.category) &&
    (!f.colours.length || f.colours.some((c) => p.colours.includes(c))) &&
    (!f.price || (([lo, hi]) => p.price >= lo && p.price < hi)(f.price.split("-").map(Number))));
  if (f.sort === "new") list = list.toSorted((a, b) => b.isNew - a.isNew);
  if (f.sort === "price-asc") list = list.toSorted((a, b) => a.price - b.price);
  if (f.sort === "price-desc") list = list.toSorted((a, b) => b.price - a.price);
  return list;
}

function render(animate = true) {
  const f = readFilters();
  const list = apply(f);
  const shown = list.slice(0, visible);

  const html = shown.map((p) => `<li><product-card product-id="${p.id}"></product-card></li>`);
  if (shown.length >= 5) html.splice(5, 0, document.querySelector("#editorial-tile").innerHTML);
  const update = () => {
    grid.innerHTML = html.join("");
    // A colour filter shows each card in that colour.
    if (f.colours.length === 1) grid.querySelectorAll("product-card").forEach((c) => c.setColour(f.colours[0]));
  };
  // Same-document View Transition on changes (not on first paint, so nothing jumps while the page loads).
  animate && document.startViewTransition ? document.startViewTransition(update) : update();

  document.querySelector("[data-count]").textContent = list.length;
  document.querySelector("[data-empty]").hidden = list.length > 0;
  more.hidden = list.length <= visible;

  const cat = CATEGORIES.find((c) => c.id === f.category);
  document.querySelector("[data-title]").textContent = cat?.name ?? "Shop all";
  document.querySelector("[data-intro]").textContent = INTROS[f.category];
  document.querySelector("[data-crumb]").textContent = cat?.name ?? "";
  document.querySelector("[data-crumb-sep]").hidden = !cat;
  document.title = `${cat?.name ?? "Shop all"} — Hollis & Rowe`;

  // Keep the URL in sync without adding a history entry per click.
  const next = new URLSearchParams();
  if (f.category !== "all") next.set("category", f.category);
  f.colours.forEach((c) => next.append("colour", c));
  if (f.price) next.set("price", f.price);
  if (f.sort !== "featured") next.set("sort", f.sort);
  history.replaceState(null, "", next.size ? `?${next}` : location.pathname);
}

form.addEventListener("change", () => { visible = PAGE; render(); });
form.addEventListener("reset", () => setTimeout(() => { visible = PAGE; render(); }));
document.querySelector("[data-clear]").addEventListener("click", () => form.reset());
more.addEventListener("click", () => { visible += PAGE; render(); });
render(false);
