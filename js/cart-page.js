import { cart } from "./cart.js";
import { formatPrice } from "./data.js";
import { lineHTML, subtotal, bindLineControls, progressHTML, FREE_DELIVERY } from "./components/cart-drawer.js";

const $ = (sel) => document.querySelector(sel);
const DELIVERY_FEE = 15;
const CODES = { WELCOME10: 0.1 };          // demo code: 10% off
let discountCode = null;

function render() {
  const items = cart.items;
  const sub = subtotal();
  const delivery = sub >= FREE_DELIVERY || sub === 0 ? 0 : DELIVERY_FEE;
  const discount = discountCode ? Math.round(sub * CODES[discountCode]) : 0;

  $("[data-cart-layout]").hidden = items.length === 0;
  $("[data-empty]").hidden = items.length > 0;
  $("[data-lines]").innerHTML = items.map((i) => lineHTML(i)).join("");
  $("[data-progress]").innerHTML = items.length ? progressHTML(sub) : "";
  $("[data-subtotal]").textContent = formatPrice(sub);
  $("[data-delivery]").textContent = delivery ? formatPrice(delivery) : "Complimentary";
  $("[data-discount-row]").hidden = !discount;
  $("[data-discount-code]").textContent = discountCode ? `(${discountCode})` : "";
  $("[data-discount]").textContent = `−${formatPrice(discount)}`;
  $("[data-total]").textContent = formatPrice(sub + delivery - discount);
}

bindLineControls($("[data-lines]"));
document.addEventListener("cart:change", render);

$("[data-promo]").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = e.currentTarget.code;
  const code = input.value.trim().toUpperCase();
  const msg = $("#promo-msg");
  if (CODES[code]) {
    discountCode = code;
    msg.textContent = `${code} applied — ${CODES[code] * 100}% off.`;
    input.setAttribute("aria-invalid", "false");
  } else {
    discountCode = null;
    msg.textContent = code ? "That code isn't valid." : "Enter a code first.";
    input.setAttribute("aria-invalid", "true");
  }
  render();
});

render();
