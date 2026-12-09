import { PRODUCTS, CATEGORIES, COLOURS, findProduct, formatPrice } from "./data.js";
import { cart } from "./cart.js";
import "./components/product-card.js";
import "./components/cart-drawer.js";

const params = new URLSearchParams(location.search);
const p = findProduct(params.get("id"));
const $ = (sel) => document.querySelector(sel);

if (!p) {
  document.querySelector(".product__layout").hidden = true;
  document.querySelector(".related").hidden = true;
  $("[data-not-found]").hidden = false;
} else {
  render();
}

function render() {
  const state = {
    colour: p.colours.includes(params.get("colour")) ? params.get("colour") : p.colours[0],
    size: p.sizes?.[Math.floor(p.sizes.length / 2)] ?? null,
    image: 0,
  };
  const cat = CATEGORIES.find((c) => c.id === p.category);

  document.title = `${p.name} — Hollis & Rowe`;
  $("[data-crumb]").textContent = p.name;
  $("[data-crumb-category]").textContent = cat.name;
  $("[data-crumb-category]").href = `shop.html?category=${cat.id}`;
  $("[data-name]").textContent = p.name;
  $("[data-price]").textContent = formatPrice(p.price);
  $("[data-description]").textContent = p.description;
  $("[data-details]").innerHTML = p.details.map((d) => `<li>${d}</li>`).join("");
  if (p.badge) Object.assign($("[data-badge]"), { hidden: false, textContent: p.badge });

  // Colour swatches are real radio buttons, so arrow keys and screen readers just work.
  $("[data-colours]").innerHTML = p.colours.map((c) => `
    <label class="option__swatch" style="--swatch:${COLOURS[c].swatch}">
      <input type="radio" name="colour" value="${c}" ${c === state.colour ? "checked" : ""}>
      <span class="visually-hidden">${COLOURS[c].name}</span>
    </label>`).join("");

  if (p.sizes) {
    $("[data-size-field]").hidden = false;
    $("[data-sizes]").innerHTML = p.sizes.map((s) => `
      <label class="option__size"><input type="radio" name="size" value="${s}" ${s === state.size ? "checked" : ""}>${s}</label>`).join("");
    $("[data-size-guide-text]").textContent = p.id === "classic-belt"
      ? "Choose the size you normally wear in trousers, plus 5 cm. Belts are measured from the buckle pin to the middle hole."
      : "Measure the gap between your watch lugs in millimetres; most men's watches are 20 mm.";
  }

  const mainImg = $("[data-main-image]");
  const paintGallery = () => {
    const images = p.images[state.colour];
    mainImg.src = images[state.image];
    mainImg.alt = `${p.name} in ${COLOURS[state.colour].name}${state.image ? ", second view" : ""}`;
    $("[data-thumbs]").innerHTML = images.map((src, i) => `
      <button class="gallery__thumb" type="button" aria-label="View image ${i + 1}" aria-pressed="${i === state.image}" data-index="${i}">
        <img src="${src}" alt="" width="1000" height="1000">
      </button>`).join("");
    $("[data-colour-name]").textContent = COLOURS[state.colour].name;
  };
  paintGallery();

  $("[data-thumbs]").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-index]");
    if (!btn) return;
    state.image = Number(btn.dataset.index);
    document.startViewTransition ? document.startViewTransition(paintGallery) : paintGallery();
  });

  const form = $("[data-buy-form]");
  form.addEventListener("change", (e) => {
    if (e.target.name === "colour") {
      state.colour = e.target.value; state.image = 0;
      history.replaceState(null, "", `?id=${p.id}&colour=${state.colour}`);
      document.startViewTransition ? document.startViewTransition(paintGallery) : paintGallery();
    }
    if (e.target.name === "size") state.size = e.target.value;
  });

  // Add to cart — with a short "Adding… / Added ✓" state on every button that triggered it.
  const addButtons = [$("[data-add]"), $("[data-sticky-add]")];
  const label = `Add to cart — ${formatPrice(p.price)}`;
  addButtons.forEach((b) => (b.textContent = label));
  const add = () => {
    cart.add({ id: p.id, colour: state.colour, size: state.size });
    addButtons.forEach((b) => { b.textContent = "Added ✓"; b.disabled = true; });
    setTimeout(() => addButtons.forEach((b) => { b.textContent = label; b.disabled = false; }), 1200);
  };
  form.addEventListener("submit", (e) => { e.preventDefault(); add(); });
  $("[data-sticky-add]").addEventListener("click", add);

  // Sticky buy bar on phones. Modern browsers slide it in with a CSS scroll-driven animation
  // (see .sticky-buy in styles.css); older ones get this small scroll listener instead.
  $("[data-sticky-name]").textContent = p.name;
  $("[data-sticky-price]").textContent = formatPrice(p.price);
  if (!CSS.supports("animation-timeline: view()")) {
    const bar = $("[data-sticky-buy]");
    const button = $("[data-add]");
    const check = () => bar.classList.toggle("is-visible", button.getBoundingClientRect().bottom < 64);
    addEventListener("scroll", check, { passive: true });
    check();
  }

  // Related: same category first, then the rest.
  const related = [...PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id),
                   ...PRODUCTS.filter((x) => x.category !== p.category)].slice(0, 4);
  $("[data-related]").innerHTML = related.map((x) => `<li><product-card product-id="${x.id}"></product-card></li>`).join("");
}
