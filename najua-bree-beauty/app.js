// SHOP SETUP: replace the number below with the client's WhatsApp number in international format, without + or spaces.
const SHOP = {
  whatsapp: "254748804805",
  name: "Najua Bree Beauty And Cosmetics",
};
let category = "All";
let cart = JSON.parse(localStorage.getItem("najuaBreeCart") || "[]");
const money = (n) => "KSh " + Number(n).toLocaleString("en-KE");
const grid = document.querySelector("#product-grid");
function renderProducts() {
  let list = window.PRODUCTS.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      `${p.name} ${p.category}`
        .toLowerCase()
        .includes(document.querySelector("#search").value.toLowerCase()),
  );
  const sort = document.querySelector("#sort").value;
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  grid.innerHTML = list
    .map(
      (p) =>
        `<article class="product-card"><div class="product-image"><img src="assets/${p.image}" alt="${p.name}" loading="lazy">${p.tag ? `<span class="tag">${p.tag}</span>` : ""}</div><div class="product-info"><span class="product-category">${p.category}</span><h3 class="product-name">${p.name}</h3><p class="product-desc">${p.description}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" onclick="addToCart(${p.id})">Add to bag +</button></div></div></article>`,
    )
    .join("");
  document.querySelector("#empty-state").hidden = !!list.length;
}
function save() {
  localStorage.setItem("najuaBreeCart", JSON.stringify(cart));
  renderCart();
}
function addToCart(id) {
  const item = cart.find((x) => x.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  save();
  openCart();
}
function changeQty(id, delta) {
  const item = cart.find((x) => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty < 1) cart = cart.filter((x) => x.id !== id);
  save();
}
function removeItem(id) {
  cart = cart.filter((x) => x.id !== id);
  save();
}
function renderCart() {
  const count = cart.reduce((s, x) => s + x.qty, 0);
  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#drawer-count").textContent = `(${count})`;
  const items = document.querySelector("#cart-items");
  if (!cart.length) {
    items.innerHTML =
      '<p class="empty-cart">Your bag is waiting for a little beauty ✧</p>';
  } else {
    items.innerHTML = cart
      .map((x) => {
        const p = PRODUCTS.find((y) => y.id === x.id);
        return `<div class="cart-row"><img src="assets/${p.image}" alt=""><div><b>${p.name}</b><small>${money(p.price)}</small><div class="quantity"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><button class="remove-item" onclick="removeItem(${p.id})" aria-label="Remove ${p.name}">×</button></div>`;
      })
      .join("");
  }
  document.querySelector("#cart-total").textContent = money(
    cart.reduce(
      (s, x) => s + PRODUCTS.find((p) => p.id === x.id).price * x.qty,
      0,
    ),
  );
}
function openCart() {
  document.querySelector("#cart-drawer").classList.add("open");
  document.querySelector("#overlay").classList.add("show");
  document.querySelector("#cart-drawer").setAttribute("aria-hidden", "false");
}
function closeCart() {
  document.querySelector("#cart-drawer").classList.remove("open");
  document.querySelector("#overlay").classList.remove("show");
  document.querySelector("#cart-drawer").setAttribute("aria-hidden", "true");
}
document.querySelector("#filters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-category]");
  if (!b) return;
  category = b.dataset.category;
  document
    .querySelectorAll(".filter")
    .forEach((x) => x.classList.toggle("active", x === b));
  renderProducts();
});
document.querySelector("#search").addEventListener("input", renderProducts);
document.querySelector("#sort").addEventListener("change", renderProducts);
document.querySelector("#open-cart").addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
document.querySelector("#overlay").addEventListener("click", closeCart);
document
  .querySelector("#menu-toggle")
  .addEventListener("click", () =>
    document.querySelector(".desktop-nav").classList.toggle("open"),
  );
function whatsappUrl(message) {
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;
}
document.querySelector("#checkout").addEventListener("click", () => {
  if (!cart.length) {
    alert("Your bag is empty. Add a product first.");
    return;
  }
  const lines = cart.map((x) => {
    const p = PRODUCTS.find((y) => y.id === x.id);
    return `${x.qty} x ${p.name} - ${money(p.price * x.qty)}`;
  });
  const total = cart.reduce(
    (s, x) => s + PRODUCTS.find((p) => p.id === x.id).price * x.qty,
    0,
  );
  const message = `Hello ${SHOP.name}, I would like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability and delivery details.`;
  window.open(whatsappUrl(message), "_blank", "noopener");
});
document.querySelector("#contact-whatsapp").href = whatsappUrl(
  "Hello Najua Bree, I would like to make an enquiry.",
);
document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
