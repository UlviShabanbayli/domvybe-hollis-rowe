// The cart lives in localStorage so it survives reloads and is shared by every page.
const KEY = "ostrell-cart";

const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? []; } catch { return []; }
};
const write = (items) => {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* private mode: keep in memory */ }
  memory = items;
  document.dispatchEvent(new CustomEvent("cart:change", { detail: { items } }));
};
let memory = read();

const lineKey = ({ id, colour, size }) => `${id}|${colour}|${size ?? ""}`;

export const cart = {
  get items() { return memory; },
  get count() { return memory.reduce((n, item) => n + item.qty, 0); },

  add(line) {
    const items = [...memory];
    const existing = items.find((item) => lineKey(item) === lineKey(line));
    if (existing) existing.qty += line.qty ?? 1;
    else items.push({ ...line, qty: line.qty ?? 1 });
    write(items);
    document.dispatchEvent(new CustomEvent("cart:added", { detail: { line } }));
  },
  setQty(key, qty) {
    write(memory.map((item) => (lineKey(item) === key ? { ...item, qty } : item)).filter((item) => item.qty > 0));
  },
  remove(key) { write(memory.filter((item) => lineKey(item) !== key)); },
  lineKey,
};

// Every element with data-cart-count shows the live total.
const paintCount = () => {
  document.querySelectorAll("[data-cart-count]").forEach((el) => { el.textContent = cart.count; });
};
document.addEventListener("cart:change", paintCount);
// Another tab changed the cart.
window.addEventListener("storage", (e) => { if (e.key === KEY) { memory = read(); paintCount(); } });
paintCount();
