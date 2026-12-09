# Hollis & Rowe — a luxury online store in plain HTML, CSS & JavaScript

**[Live demo](https://domvybe.com/demos/hollis-rowe/)** · Built step by step in the Code with Ulvi tutorial on YouTube

A complete shop front for a fictional leather-goods brand: home page, shop with filters and sorting, product pages,
a cart drawer and a cart page. No framework, no build step, no libraries — and a tour of the newest browser features:

- Popover API (mobile menu, size guide, demo checkout) and a native `<dialog>` cart drawer
- CSS-only carousels with `::scroll-button`, CSS anchor positioning and `anchor-scope`
- `:has()` for filter chips and form states, a customizable `<select>` (`appearance: base-select`)
- Cross-document View Transitions (the product photo morphs into the product page)
- Animated `<details>` accordions with `::details-content` + `interpolate-size`
- A scroll-driven sticky buy bar (`view-timeline`), Speculation Rules, Web Components, cascade layers

## Run it

ES modules need a server: in this folder run `python3 -m http.server 8000` and open http://127.0.0.1:8000/.

- `index.html`, `shop.html`, `product.html`, `cart.html` — the four pages
- `css/styles.css` — one stylesheet in cascade layers (design tokens at the top)
- `js/data.js` — the products; `js/cart.js` — the cart in localStorage
- `js/components/product-card.js`, `js/components/cart-drawer.js` — Web Components
- `js/home.js`, `js/shop.js`, `js/product.js`, `js/cart-page.js` — one script per page

Hollis & Rowe is a made-up brand; nothing is for sale and the checkout is a demo. The product and lifestyle photos
were generated with Higgsfield (Nano Banana Pro) for this demo.

Made by Ulvi (Code with Ulvi) · domvybe.com

## Licence

MIT — see [LICENSE](LICENSE). Use the code in your own projects, commercial ones included.
