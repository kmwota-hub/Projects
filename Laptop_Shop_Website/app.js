const cfg = window.STORE_CONFIG,
  items = window.PRODUCTS;
let cart = [];
const money = (n) => `${cfg.currency} ${Number(n).toLocaleString("en-KE")}`;
const $ = (id) => document.getElementById(id);
function wa(text) {
  return cfg.whatsappNumber
    ? `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(text)}`
    : "#";
}
function setup() {
  document.title = cfg.businessName + " | Laptops & Tech";
  ["brand-name", "footer-brand"].forEach(
    (id) =>
      ($(id).innerHTML =
        cfg.businessName.toUpperCase() + "<small>TECH THAT MOVES YOU</small>"),
  );
  $("footer-name").textContent = cfg.businessName;
  $("phone").textContent = cfg.phoneDisplay;
  $("location").textContent = cfg.location;
  $("hours").textContent = cfg.openingHours;
  ["top-wa", "help-wa", "contact-wa"].forEach(
    (id) => ($(id).href = wa(cfg.defaultMessage)),
  );
}
function list() {
  let q = $("query").value.toLowerCase().trim(),
    cat = $("category").value,
    cond = $("condition").value,
    sort = $("sort").value;
  let a = items.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      (cond === "All" || p.condition === cond) &&
      `${p.brand} ${p.name} ${p.processor} ${p.generation} ${p.ram} ${p.storage}`
        .toLowerCase()
        .includes(q),
  );
  if (sort === "low") a.sort((x, y) => x.price - y.price);
  if (sort === "high") a.sort((x, y) => y.price - x.price);
  return a;
}
function render() {
  let a = list();
  $("products").innerHTML = a.length
    ? a
        .map(
          (p) =>
            `<article class="card"><div class="product-image" data-view="${p.id}"><span class="badge">${p.condition}</span><img src="${p.image}" alt="${p.brand} ${p.name}"></div><div class="brandline">${p.brand}</div><h3 class="pname">${p.name}</h3><div class="specs"><span>${p.processor}</span><span>${p.ram}</span><span>${p.storage}</span></div><div class="sub">${p.category} • ${p.display}</div><div class="bottom"><b class="price">${money(p.price)}</b><button class="view" data-view="${p.id}">View details</button></div></article>`,
        )
        .join("")
    : '<p class="emptyresults">No matching laptops. Try changing your search or filters.</p>';
}
function detail(id) {
  let p = items.find((x) => x.id === id);
  if (!p) return;
  $("modal-body").innerHTML =
    `<div class="modalgrid"><img src="${p.image}" alt="${p.brand} ${p.name}"><div><label>${p.brand} • ${p.condition}</label><h2>${p.name}</h2><p>${p.description}</p><div class="price">${money(p.price)}</div><div class="specs">${[p.processor, p.generation, p.ram, p.storage, p.display].map((x) => `<span>${x}</span>`).join("")}</div><p>Please confirm availability, condition, battery health and warranty before paying.</p><button class="btn full" data-add="${p.id}">Add to cart +</button></div></div>`;
  $("modal").classList.add("open");
}
function add(id) {
  let p = items.find((x) => x.id === id),
    i = cart.find((x) => x.id === id);
  if (i) i.qty++;
  else cart.push({ ...p, qty: 1 });
  update();
  $("modal").classList.remove("open");
}
function update() {
  $("cart-count").textContent = cart.reduce((s, x) => s + x.qty, 0);
  $("total").textContent = money(cart.reduce((s, x) => s + x.price * x.qty, 0));
  $("cart-lines").innerHTML = cart.length
    ? cart
        .map(
          (x) =>
            `<div class="cartline"><div><b>${x.brand} ${x.name}</b><small>${money(x.price)} each · Qty ${x.qty}</small></div><div><button data-dec="${x.id}">−</button> <button data-inc="${x.id}">+</button> <button data-remove="${x.id}">Remove</button></div></div>`,
        )
        .join("")
    : "<p>Your cart is empty. Add a laptop to get started.</p>";
}
$("products").addEventListener("click", (e) => {
  let id = e.target.closest("[data-view]")?.dataset.view;
  if (id) detail(id);
});
document.addEventListener("click", (e) => {
  let id = e.target.closest("[data-add]")?.dataset.add;
  if (id) add(id);
});
["query", "category", "condition", "sort"].forEach((id) =>
  $(id).addEventListener(id === "query" ? "input" : "change", render),
);
$("cart-open").onclick = () => $("cart").classList.add("open");
$("cart-close").onclick = () => $("cart").classList.remove("open");
$("cart").addEventListener("click", (e) => {
  if (e.target.id === "cart") $("cart").classList.remove("open");
});
$("modal-close").onclick = () => $("modal").classList.remove("open");
$("modal").addEventListener("click", (e) => {
  if (e.target.id === "modal") $("modal").classList.remove("open");
});
$("cart-lines").addEventListener("click", (e) => {
  let inc = e.target.dataset.inc,
    dec = e.target.dataset.dec,
    rem = e.target.dataset.remove;
  if (inc) {
    let x = cart.find((x) => x.id === inc);
    x.qty++;
  }
  if (dec) {
    let x = cart.find((x) => x.id === dec);
    x.qty--;
    if (x.qty < 1) cart = cart.filter((x) => x.id !== dec);
  }
  if (rem) cart = cart.filter((x) => x.id !== rem);
  update();
});
$("checkout").onclick = () => {
  if (!cart.length) return alert("Add a laptop to your cart first.");
  if (!cfg.whatsappNumber)
    return alert(
      "Add the shop WhatsApp number in config.js to activate checkout.",
    );
  let lines = cart
      .map((x) => `- ${x.brand} ${x.name} x${x.qty}: ${money(x.price * x.qty)}`)
      .join("\n"),
    total = money(cart.reduce((s, x) => s + x.price * x.qty, 0));
  window.open(
    wa(
      `Hello ${cfg.businessName}, I would like to enquire about:\n${lines}\nEstimated total: ${total}\nPlease confirm availability, condition, warranty and delivery/payment details.`,
    ),
    "_blank",
  );
};
$("menu").onclick = () => $("nav").classList.toggle("open");
document
  .querySelectorAll("nav a")
  .forEach((a) => (a.onclick = () => $("nav").classList.remove("open")));
$("search-jump").onclick = () => {
  $("shop").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => $("query").focus(), 400);
};
$("year").textContent = new Date().getFullYear();
setup();
render();
update();
