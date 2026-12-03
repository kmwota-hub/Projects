const PRODUCTS = [
  {
    "id": 1,
    "name": "Phone Case & Cover",
    "category": "Phone Accessories",
    "price": 650,
    "image": "assets/smartphone-case.webp",
    "description": "Protective everyday style for your phone.",
    "tag": "Popular"
  },
  {
    "id": 2,
    "name": "Wireless Earbuds",
    "category": "Phone Accessories",
    "price": 1850,
    "image": "assets/wireless-earbuds.webp",
    "description": "Compact wireless audio with a charging case.",
    "tag": "Trending"
  },
  {
    "id": 3,
    "name": "USB-C Fast Charger",
    "category": "Phone Accessories",
    "price": 950,
    "image": "assets/usb-c-charger.webp",
    "description": "A convenient fast-charging wall adapter and cable.",
    "tag": "Value pick"
  },
  {
    "id": 4,
    "name": "20,000mAh Power Bank",
    "category": "Phone Accessories",
    "price": 2450,
    "image": "assets/power-bank.webp",
    "description": "Extra power for busy days and travel.",
    "tag": "Bestseller"
  },
  {
    "id": 5,
    "name": "Stainless Electric Kettle",
    "category": "Home Appliances",
    "price": 2200,
    "image": "assets/electric-kettle.webp",
    "description": "Quick everyday boiling for your home or office.",
    "tag": "Popular"
  },
  {
    "id": 6,
    "name": "Countertop Blender",
    "category": "Home Appliances",
    "price": 3200,
    "image": "assets/blender.webp",
    "description": "Blend smoothies, sauces and more with ease.",
    "tag": "New"
  },
  {
    "id": 7,
    "name": "Steam Iron",
    "category": "Home Appliances",
    "price": 1850,
    "image": "assets/steam-iron.webp",
    "description": "Keep clothes looking neat with everyday steam care.",
    "tag": "Value pick"
  },
  {
    "id": 8,
    "name": "Pedestal Fan",
    "category": "Home Appliances",
    "price": 4800,
    "image": "assets/pedestal-fan.webp",
    "description": "Cooling airflow for home and workspace.",
    "tag": "Popular"
  },
  {
    "id": 9,
    "name": "Portable Bluetooth Speaker",
    "category": "Audio Accessories",
    "price": 2800,
    "image": "assets/bluetooth-speaker.webp",
    "description": "Take your playlists wherever the day goes.",
    "tag": "Trending"
  },
  {
    "id": 10,
    "name": "Wireless Over-Ear Headphones",
    "category": "Audio Accessories",
    "price": 2600,
    "image": "assets/wireless-headphones.webp",
    "description": "Comfortable listening for music and calls.",
    "tag": "Popular"
  },
  {
    "id": 11,
    "name": "Soundbar & Subwoofer",
    "category": "Audio Accessories",
    "price": 8900,
    "image": "assets/soundbar.webp",
    "description": "Bring fuller sound to your home entertainment.",
    "tag": "Featured"
  },
  {
    "id": 12,
    "name": "Wireless Microphone Set",
    "category": "Audio Accessories",
    "price": 5200,
    "image": "assets/wireless-microphone.webp",
    "description": "A practical wireless mic setup for events and presentations.",
    "tag": "New"
  },
  {
    "id": 13,
    "name": "Heavy-Duty Extension Cable",
    "category": "Electrical Accessories",
    "price": 1600,
    "image": "assets/extension-cable.webp",
    "description": "Extra reach for suitable household electrical devices.",
    "tag": "Popular"
  },
  {
    "id": 14,
    "name": "LED Bulb Set (2)",
    "category": "Electrical Accessories",
    "price": 500,
    "image": "assets/led-bulbs.webp",
    "description": "Energy-saving LED lighting for everyday spaces.",
    "tag": "Value pick"
  },
  {
    "id": 15,
    "name": "Switched Power Extension",
    "category": "Electrical Accessories",
    "price": 1350,
    "image": "assets/power-extension.webp",
    "description": "Multiple outlets with individual switches.",
    "tag": "Popular"
  },
  {
    "id": 16,
    "name": "Universal Travel Adapter",
    "category": "Electrical Accessories",
    "price": 1250,
    "image": "assets/universal-adapter.webp",
    "description": "A compact adapter for compatible plugs and devices.",
    "tag": "Travel"
  }
];
const CONFIG = window.NEEMA_CONFIG || { whatsappNumber: "254700000000", currency: "KSh" };
const money = n => `${CONFIG.currency || "KSh"} ${Number(n).toLocaleString("en-KE")}`;
let category = "All", query = "", cart = JSON.parse(localStorage.getItem("neema-cart") || "[]"), wishlist = [];
const grid = document.getElementById("productGrid"), cartCount = document.getElementById("cartCount");
function toast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function filteredProducts(){let list=PRODUCTS.filter(p=>(category==="All"||p.category===category)&&(`${p.name} ${p.category} ${p.description}`).toLowerCase().includes(query));const sort=document.getElementById("sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);return list}
function renderProducts(){const list=filteredProducts();document.getElementById("resultCount").textContent=`Showing ${list.length} product${list.length===1?"":"s"}`;grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><span class="tag">${p.tag}</span><img src="${p.image}" alt="${p.name}" loading="lazy"></div><div class="product-info"><span class="category-label">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><div class="price-row"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">＋ Add to cart</button></div></div></article>`).join("");document.getElementById("emptyState").hidden=list.length!==0}
function saveCart(){localStorage.setItem("neema-cart",JSON.stringify(cart));renderCart()}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();toast("Added to your cart")}
function renderCart(){cartCount.textContent=cart.reduce((s,x)=>s+x.qty,0);const items=document.getElementById("cartItems");if(!cart.length){items.innerHTML='<div class="empty-state">Your cart is empty.<br>Explore the collection and add something you like.</div>'}else{items.innerHTML=cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${money(p.price)}</small><div class="qty"><button data-qty="${p.id}" data-change="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-change="1">+</button></div></div><button class="remove" data-remove="${p.id}" aria-label="Remove">×</button></div>`}).join("")}document.getElementById("subtotal").textContent=money(cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0))}
function openCart(){document.getElementById("overlay").classList.add("show");document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("overlay").classList.remove("show");document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true")}
function selectCategory(value){category=value;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.category===value));renderProducts();document.getElementById("shop").scrollIntoView({behavior:"smooth"})}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add))});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b)selectCategory(b.dataset.category)});
document.getElementById("categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b)selectCategory(b.dataset.category)});
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();query=document.getElementById("searchInput").value.trim().toLowerCase();renderProducts();document.getElementById("shop").scrollIntoView({behavior:"smooth"})});
document.getElementById("searchInput").addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();renderProducts()});
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("viewAll").addEventListener("click",()=>{category="All";document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.category==="All"));renderProducts()});
document.getElementById("cartOpen").onclick=openCart;document.getElementById("cartClose").onclick=closeCart;document.getElementById("continueShopping").onclick=closeCart;document.getElementById("overlay").onclick=closeCart;
document.getElementById("cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const item=cart.find(x=>x.id===Number(q.dataset.qty));item.qty+=Number(q.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x!==item);saveCart()}if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));saveCart()}});
function whatsappUrl(message){return `https://wa.me/${String(CONFIG.whatsappNumber).replace(/\D/g,"")}?text=${encodeURIComponent(message)}`}
document.getElementById("checkoutBtn").onclick=()=>{if(!cart.length){toast("Your cart is empty");return}const lines=cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `• ${p.name} x${x.qty} — ${money(p.price*x.qty)}`});const total=cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);const message=`Hello Neema Electronics! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability and delivery/pickup details.`;window.open(whatsappUrl(message),"_blank","noopener");};
document.getElementById("contactWhatsApp").href=whatsappUrl("Hello Neema Electronics, I would like to make an enquiry.");
document.getElementById("accountBtn").onclick=()=>toast("Contact us on WhatsApp for assistance.");
document.getElementById("wishlistBtn").onclick=()=>toast("Wishlist feature can be enabled in the full store setup.");
document.getElementById("mobileMenu").onclick=()=>document.getElementById("nav").classList.toggle("show");
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();