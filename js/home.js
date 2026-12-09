import { PRODUCTS, CATEGORIES } from "./data.js";
import "./cart.js";
import "./components/product-card.js";
import "./components/cart-drawer.js";

const card = (p) => `<li class="rail__item"><product-card product-id="${p.id}"></product-card></li>`;

// Product rails
const newest = [...PRODUCTS].sort((a, b) => b.isNew - a.isNew).slice(0, 8);
document.querySelector('[data-rail="new"]').innerHTML = newest.map(card).join("");
document.querySelector('[data-rail="bestsellers"]').innerHTML =
  PRODUCTS.filter((p) => p.bestseller).map(card).join("");

// Category tiles
document.querySelector("[data-categories]").innerHTML = CATEGORIES.map((c) => `
  <a class="category" href="shop.html?category=${c.id}">
    <img src="${c.image}" alt="" width="928" height="1152" loading="lazy">
    <span class="category__name">${c.name}</span>
    <span class="category__link">Shop now</span>
  </a>`).join("");

// Rail arrows: modern browsers draw them in CSS (::scroll-button). Others get two small buttons.
if (!CSS.supports("selector(::scroll-button(*))")) {
  document.querySelectorAll(".rail").forEach((rail) => {
    const nav = document.createElement("div");
    nav.className = "rail-nav";
    nav.innerHTML = `<button aria-label="Previous">←</button><button aria-label="Next">→</button>`;
    const [prev, next] = nav.children;
    const step = () => rail.clientWidth * 0.8;
    prev.onclick = () => rail.scrollBy({ left: -step(), behavior: "smooth" });
    next.onclick = () => rail.scrollBy({ left: step(), behavior: "smooth" });
    rail.closest("section").querySelector(".section-head").append(nav);
  });
}

// Newsletter: no network in this demo, just an honest inline confirmation.
document.querySelector(".newsletter form").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.reportValidity()) return;
  form.replaceWith(Object.assign(document.createElement("p"), {
    className: "newsletter__done", role: "status",
    textContent: "Thank you — this is a demo store, so no email was sent.",
  }));
});
