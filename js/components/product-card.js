// <product-card product-id="market-tote"> — a Web Component, no framework.
import { findProduct, formatPrice, COLOURS } from "../data.js";
import { cart } from "../cart.js";

const WISHLIST = "ostrell-wishlist";
const wishlist = () => { try { return new Set(JSON.parse(localStorage.getItem(WISHLIST)) ?? []); } catch { return new Set(); } };

class ProductCard extends HTMLElement {
  connectedCallback() {
    const p = findProduct(this.getAttribute("product-id"));
    if (!p) return;
    this.product = p;
    this.colour = p.colours[0];
    const href = `product.html?id=${p.id}`;
    const [front, alt] = p.images[this.colour];
    const saved = wishlist().has(p.id);

    this.innerHTML = `
      <article class="card">
        <a class="card__media" href="${href}" aria-label="${p.name}">
          <img class="card__img" src="${front}" alt="${p.name} in ${COLOURS[this.colour].name}" width="1000" height="1000" loading="lazy">
          <img class="card__img card__img--alt" src="${alt}" alt="" width="1000" height="1000" loading="lazy">
          ${p.badge ? `<span class="card__badge">${p.badge}</span>` : ""}
        </a>
        <button class="card__wish" aria-pressed="${saved}" aria-label="Save ${p.name} to wishlist">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>
        </button>
        <button class="card__quick">Quick add</button>
        <div class="card__info">
          <h3 class="card__name"><a href="${href}">${p.name}</a></h3>
          <p class="card__price">${formatPrice(p.price)}</p>
        </div>
        <div class="card__swatches" role="radiogroup" aria-label="Colour">
          ${p.colours.map((c, i) => `
            <button class="swatch" role="radio" aria-checked="${i === 0}" data-colour="${c}"
              style="--swatch:${COLOURS[c].swatch}" aria-label="${COLOURS[c].name}"></button>`).join("")}
        </div>
      </article>`;

    this.querySelector(".card__swatches").addEventListener("click", (e) => {
      const btn = e.target.closest(".swatch");
      if (btn) this.setColour(btn.dataset.colour);
    });
    this.querySelector(".card__wish").addEventListener("click", (e) => this.toggleWish(e.currentTarget));
    this.querySelector(".card__quick").addEventListener("click", (e) => this.quickAdd(e.currentTarget));
    // Name the image so the View Transition can morph it into the product page.
    // (Only one element per page may carry a name, so clear any left over from a back-navigation.)
    this.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      document.querySelectorAll(".card__img").forEach((img) => (img.style.viewTransitionName = ""));
      this.querySelector(".card__img").style.viewTransitionName = "product-image";
    }));
  }

  setColour(colour) {
    this.colour = colour;
    const [front, alt] = this.product.images[colour];
    const [img, imgAlt] = this.querySelectorAll(".card__img");
    img.src = front; img.alt = `${this.product.name} in ${COLOURS[colour].name}`;
    imgAlt.src = alt;
    this.querySelectorAll(".swatch").forEach((s) => s.setAttribute("aria-checked", s.dataset.colour === colour));
    // The product page opens in the colour the shopper picked here.
    this.querySelectorAll("a").forEach((a) => { a.href = `product.html?id=${this.product.id}&colour=${colour}`; });
  }

  toggleWish(btn) {
    const set = wishlist();
    set.has(this.product.id) ? set.delete(this.product.id) : set.add(this.product.id);
    try { localStorage.setItem(WISHLIST, JSON.stringify([...set])); } catch {}
    btn.setAttribute("aria-pressed", set.has(this.product.id));
  }

  quickAdd(btn) {
    const p = this.product;
    cart.add({ id: p.id, colour: this.colour, size: p.sizes?.[Math.floor(p.sizes.length / 2)] ?? null });
    btn.textContent = "Added ✓";
    btn.disabled = true;
    setTimeout(() => { btn.textContent = "Quick add"; btn.disabled = false; }, 1200);
  }
}

customElements.define("product-card", ProductCard);
