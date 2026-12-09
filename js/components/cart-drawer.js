// <cart-drawer> — a native <dialog> that slides in from the right whenever something is added.
import { cart } from "../cart.js";
import { findProduct, formatPrice, COLOURS } from "../data.js";

export const FREE_DELIVERY = 250;

export const lineHTML = (item, { compact = false } = {}) => {
  const p = findProduct(item.id);
  if (!p) return "";
  const key = cart.lineKey(item);
  const variant = [COLOURS[item.colour]?.name, item.size].filter(Boolean).join(" · ");
  return `
    <li class="line${compact ? " line--compact" : ""}" data-key="${key}">
      <a class="line__media" href="product.html?id=${p.id}&colour=${item.colour}">
        <img src="${p.images[item.colour][0]}" alt="" width="1000" height="1000" loading="lazy">
      </a>
      <div class="line__info">
        <a class="line__name" href="product.html?id=${p.id}&colour=${item.colour}">${p.name}</a>
        <p class="line__variant">${variant}</p>
        <div class="qty" role="group" aria-label="Quantity of ${p.name}">
          <button type="button" data-qty="-1" aria-label="Decrease quantity">−</button>
          <output aria-live="polite">${item.qty}</output>
          <button type="button" data-qty="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="line__end">
        <p class="line__price">${formatPrice(p.price * item.qty)}</p>
        <button type="button" class="line__remove" data-remove>Remove</button>
      </div>
    </li>`;
};

export const subtotal = () => cart.items.reduce((sum, i) => sum + (findProduct(i.id)?.price ?? 0) * i.qty, 0);

// One click handler for − / + / Remove, used by the drawer and the cart page.
export const bindLineControls = (root) => {
  root.addEventListener("click", (e) => {
    const line = e.target.closest("[data-key]");
    if (!line) return;
    const item = cart.items.find((i) => cart.lineKey(i) === line.dataset.key);
    if (!item) return;
    if (e.target.closest("[data-qty]")) cart.setQty(line.dataset.key, item.qty + Number(e.target.closest("[data-qty]").dataset.qty));
    if (e.target.closest("[data-remove]")) cart.remove(line.dataset.key);
  });
};

class CartDrawer extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <dialog class="drawer" aria-labelledby="drawer-title" closedby="any">
        <header class="drawer__head">
          <h2 id="drawer-title">Your cart (<span data-cart-count>${cart.count}</span>)</h2>
          <button class="icon-button" type="button" data-close aria-label="Close cart">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </header>
        <div class="drawer__progress" data-progress></div>
        <ul class="drawer__lines" data-lines></ul>
        <div class="drawer__empty" data-empty>
          <p>Your cart is empty.</p>
          <a class="button button--outline" href="shop.html">Shop the collection</a>
        </div>
        <footer class="drawer__foot" data-foot>
          <p class="drawer__subtotal"><span>Subtotal</span><span data-subtotal></span></p>
          <p class="drawer__note">Delivery and taxes are calculated in the cart.</p>
          <a class="button button--dark button--block" href="cart.html">Go to cart</a>
          <button class="button button--outline button--block" type="button" data-close>Continue shopping</button>
        </footer>
      </dialog>`;
    this.dialog = this.querySelector("dialog");
    this.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => this.dialog.close()));
    // Fallback for browsers without closedby="any": a click on the backdrop closes the dialog.
    this.dialog.addEventListener("click", (e) => { if (e.target === this.dialog) this.dialog.close(); });
    bindLineControls(this.querySelector("[data-lines]"));

    document.addEventListener("cart:change", () => this.render());
    document.addEventListener("cart:added", () => this.open());
    // The header "Cart (n)" link opens the drawer instead of leaving the page (the link still works without JS).
    document.querySelectorAll('a[href="cart.html"]').forEach((a) => {
      if (a.closest("cart-drawer")) return;
      a.addEventListener("click", (e) => { e.preventDefault(); this.open(); });
    });
    this.render();
  }

  open() { this.render(); if (!this.dialog.open) this.dialog.showModal(); }

  render() {
    const items = cart.items;
    const total = subtotal();
    this.querySelector("[data-lines]").innerHTML = items.map((i) => lineHTML(i, { compact: true })).join("");
    this.querySelector("[data-subtotal]").textContent = formatPrice(total);
    this.querySelector("[data-cart-count]").textContent = cart.count;
    this.querySelector("[data-empty]").hidden = items.length > 0;
    this.querySelector("[data-foot]").hidden = items.length === 0;
    this.querySelector("[data-progress]").innerHTML = items.length ? progressHTML(total) : "";
  }
}

export const progressHTML = (total) => {
  const left = Math.max(0, FREE_DELIVERY - total);
  return `
    <p>${left ? `You are <strong>${formatPrice(left)}</strong> away from complimentary delivery.` : "Your order ships free."}</p>
    <progress max="${FREE_DELIVERY}" value="${Math.min(total, FREE_DELIVERY)}" aria-label="Progress to free delivery"></progress>`;
};

customElements.define("cart-drawer", CartDrawer);
