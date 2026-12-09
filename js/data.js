// All products live here. In a real shop this would come from an API.
export const CATEGORIES = [
  { id: "bags", name: "Bags", image: "assets/img/lifestyle/cat-bags.webp" },
  { id: "small-leather-goods", name: "Small leather goods", image: "assets/img/lifestyle/cat-small-leather-goods.webp" },
  { id: "accessories", name: "Accessories", image: "assets/img/lifestyle/cat-accessories.webp" },
];

export const COLOURS = {
  cognac: { name: "Cognac", swatch: "#8b4a24" },
  black: { name: "Black", swatch: "#1d1a18" },
};

const product = (id, name, category, price, extra = {}) => ({
  id, name, category, price,
  colours: ["cognac", "black"],
  images: {
    cognac: [`assets/img/products/${id}-cognac.webp`, `assets/img/products/${id}-cognac-alt.webp`],
    black: [`assets/img/products/${id}-black.webp`, `assets/img/products/${id}-black-alt.webp`],
  },
  badge: null, isNew: false, bestseller: false, sizes: null,
  ...extra,
});

export const PRODUCTS = [
  product("market-tote", "The Market Tote", "bags", 420, {
    isNew: true, bestseller: true,
    description: "An unlined tote cut from a single hide, with an inner slip pocket and flat handles that soften with use.",
    details: ["38 × 30 × 14 cm", "Fits a 14-inch laptop", "Inner slip pocket"],
  }),
  product("arc-crossbody", "The Arc Crossbody", "bags", 340, {
    isNew: true, badge: "New",
    description: "A half-moon bag with a brass turn-lock and an adjustable strap, sized for the essentials.",
    details: ["22 × 15 × 6 cm", "Adjustable strap, 95–120 cm", "Solid brass turn-lock"],
  }),
  product("weekender", "The Weekender", "bags", 690, {
    badge: "Limited",
    description: "A roomy duffel with rolled handles, a full brass zip and a detachable shoulder strap.",
    details: ["52 × 28 × 26 cm", "Detachable shoulder strap", "Canvas-lined interior"],
  }),
  product("slim-brief", "The Slim Brief", "bags", 560, {
    bestseller: true,
    description: "A slim document bag with two compartments and a discreet brass closure.",
    details: ["39 × 29 × 7 cm", "Two compartments", "Fits a 15-inch laptop"],
  }),
  product("card-holder", "Card Holder", "small-leather-goods", 85, {
    bestseller: true,
    description: "Three slots and a centre pocket in a profile slim enough for a front pocket.",
    details: ["10 × 7.5 cm", "3 slots + centre pocket", "Hand-painted edges"],
  }),
  product("bifold-wallet", "Bifold Wallet", "small-leather-goods", 145, {
    isNew: true,
    description: "Six card slots and a full-length note compartment, saddle-stitched by hand.",
    details: ["11 × 9 cm closed", "6 card slots", "Note compartment"],
  }),
  product("zip-pouch", "Zip Pouch", "small-leather-goods", 120, {
    description: "A flat pouch for cables, cards or travel documents, with a brass zip and leather pull.",
    details: ["24 × 16 cm", "YKK brass zip", "Unlined"],
  }),
  product("passport-cover", "Passport Cover", "small-leather-goods", 110, {
    description: "Blind-debossed border, two inner sleeves and room for a boarding pass.",
    details: ["14 × 10 cm closed", "Two inner sleeves", "Fits all passports"],
  }),
  product("classic-belt", "Classic Belt", "accessories", 160, {
    bestseller: true, sizes: ["80", "85", "90", "95", "100"],
    description: "A 3 cm belt with a solid brushed-brass buckle that will outlast the leather.",
    details: ["Width 3 cm", "Solid brass buckle", "Sizes 80–100 cm"],
  }),
  product("key-loop", "Key Loop", "accessories", 55, {
    description: "A folded leather loop with a brass split ring and clasp.",
    details: ["12 cm", "Brass ring and clasp"],
  }),
  product("watch-strap", "Watch Strap", "accessories", 95, {
    isNew: true, badge: "New", sizes: ["18 mm", "20 mm", "22 mm"],
    description: "A padded strap with a brass pin buckle and quick-release spring bars.",
    details: ["Lug widths 18, 20, 22 mm", "Quick-release bars", "Brass pin buckle"],
  }),
  product("valet-tray", "Valet Tray", "accessories", 130, {
    description: "Snapped corners turn a flat piece of leather into a tray for keys and coins.",
    details: ["24 × 18 cm", "Four brass snaps", "Folds flat for travel"],
  }),
];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const formatPrice = (n) => `$${n.toLocaleString("en-US")}`;
