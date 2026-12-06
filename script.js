const products = [
  {
    id: 1,
    image:
      "image/headphone.jpg",
    name: "Wireless Headphones",
    category: "Tech",
    price: 2490,
    rating: 4.8,
    emoji: "🎧",
    desc: "Immersive sound and comfortable fit for everyday listening.",
  },
  {
    id: 2,
    image:
      "image/watch.jpeg",
    name: "Smart Watch",
    category: "Tech",
    price: 3990,
    rating: 4.7,
    emoji: "⌚",
    desc: "Track your day and stay connected with a sleek smartwatch.",
  },
  {
    id: 3,
    image:
      "image/sneakers.jpeg",
    name: "Classic Sneakers",
    category: "Fashion",
    price: 2890,
    rating: 4.6,
    emoji: "👟",
    desc: "Versatile everyday sneakers with a clean modern look.",
  },
  {
    id: 4,
    image:
      "image/beg.jpeg",
    name: "Minimal Backpack",
    category: "Accessories",
    price: 1850,
    rating: 4.5,
    emoji: "🎒",
    desc: "A lightweight backpack with room for all your essentials.",
  },
  {
    id: 5,
    image:
      "image/desk lamp.jpeg",
    name: "Desk Lamp",
    category: "Home",
    price: 1290,
    rating: 4.4,
    emoji: "💡",
    desc: "A warm, stylish light for your workspace or bedside.",
  },
  {
    id: 6,
    image:
      "image/coffe mug.jpeg",
    name: "Coffee Mug Set",
    category: "Home",
    price: 790,
    rating: 4.3,
    emoji: "☕",
    desc: "A simple and elegant set for your favorite daily drinks.",
  },
  {
    id: 7,
    image:
      "image/phone stand.jpeg",
    name: "Phone Stand",
    category: "Tech",
    price: 450,
    rating: 4.5,
    emoji: "📱",
    desc: "Adjustable stand for hands-free viewing and video calls.",
  },
  {
    id: 8,
    image:
      "image/sunglass.jpeg",
    name: "Travel Sunglasses",
    category: "Fashion",
    price: 990,
    rating: 4.2,
    emoji: "🕶️",
    desc: "Lightweight shades with a timeless design.",
  },
  {
    id: 9,
    image:
      "image/leather wallet.jpeg",
    name: "Leather Wallet",
    category: "Accessories",
    price: 1190,
    rating: 4.7,
    emoji: "👛",
    desc: "Compact wallet with smart storage and a premium finish.",
  },
  {
    id: 10,
    image:
      "image/speaker.jpeg",
    name: "Bluetooth Speaker",
    category: "Tech",
    price: 2190,
    rating: 4.6,
    emoji: "🔊",
    desc: "Portable speaker with big sound for your adventures.",
  },
  {
    id: 11,
    image:
      "image/Soft Cushion.jpeg",
    name: "Soft Cushion",
    category: "Home",
    price: 650,
    rating: 4.1,
    emoji: "🛋️",
    desc: "Add a cozy touch and a pop of color to your room.",
  },
  {
    id: 12,
    image:
      "image/tshirt.jpeg",
    name: "Classic T-Shirt",
    category: "Fashion",
    price: 850,
    rating: 4.4,
    emoji: "👕",
    desc: "Soft cotton comfort and a versatile everyday fit.",
  },
];
let cart = [],
  discount = 0;
const grid = document.getElementById("productGrid"),
  count = document.getElementById("cartCount"),
  panel = document.getElementById("cartPanel");
function money(n) {
  return "৳" + n.toLocaleString("en-BD");
}
function renderProducts() {
  let list = products.filter(
    (p) =>
      (document.getElementById("category").value === "all" ||
        p.category === document.getElementById("category").value) &&
      p.name
        .toLowerCase()
        .includes(document.getElementById("search").value.toLowerCase()),
  );
  let sort = document.getElementById("sort").value;
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  grid.innerHTML =
    list
      .map(
        (p) =>
          `<article class="product-card bg-white rounded-2xl p-4 shadow-sm border border-slate-100"><div class="bg-slate-100 rounded-xl h-44 overflow-hidden"><img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" loading="lazy" onerror="this.style.display='none';this.parentElement.innerHTML='${p.emoji}'"></div><div class="flex justify-between mt-4"><span class="text-xs text-indigo-600 font-bold">${p.category}</span><span class="text-xs">⭐ ${p.rating}</span></div><h3 class="font-bold mt-2">${p.name}</h3><p class="text-slate-500 text-sm mt-1">${p.desc}</p><div class="flex items-center justify-between mt-4"><b class="text-lg">${money(p.price)}</b><button onclick="addCart(${p.id})" class="bg-indigo-600 text-white rounded-lg px-4 py-2 text-sm font-bold">Add +</button></div></article>`,
      )
      .join("") || '<p class="text-slate-500">No products found.</p>';
}
function addCart(id) {
  let item = cart.find((x) => x.id === id);
  item ? item.qty++ : cart.push({ id, qty: 1 });
  renderCart();
  toast("Added to your cart!");
}
function renderCart() {
  count.textContent = cart.reduce((s, x) => s + x.qty, 0);
  document.getElementById("cartItems").innerHTML =
    cart
      .map((x) => {
        let p = products.find((y) => y.id === x.id);
        return `<div class="flex items-center justify-between py-3 border-b"><div><b>${p.emoji} ${p.name}</b><p class="text-sm text-slate-500">${money(p.price)} × ${x.qty}</p></div><div class="flex gap-2"><button onclick="changeQty(${x.id},-1)" class="border rounded px-2">−</button><button onclick="changeQty(${x.id},1)" class="border rounded px-2">+</button></div></div>`;
      })
      .join("") || '<p class="text-slate-500">Your cart is empty.</p>';
  let total = cart.reduce(
    (s, x) => s + products.find((p) => p.id === x.id).price * x.qty,
    0,
  );
  document.getElementById("cartTotal").textContent = money(
    Math.round(total * (1 - discount)),
  );
}
function changeQty(id, n) {
  let x = cart.find((y) => y.id === id);
  x.qty += n;
  if (x.qty <= 0) cart = cart.filter((y) => y.id !== id);
  renderCart();
}
function toast(msg) {
  let t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2200);
}
["search", "category", "sort"].forEach((id) =>
  document
    .getElementById(id)
    .addEventListener(id === "search" ? "input" : "change", renderProducts),
);
document.getElementById("cartBtn").onclick = () =>
  panel.classList.remove("hidden");
document.getElementById("closeCart").onclick = () =>
  panel.classList.add("hidden");
document.getElementById("applyCoupon").onclick = () => {
  if (
    document.getElementById("coupon").value.trim().toUpperCase() === "MINI10"
  ) {
    discount = 0.1;
    document.getElementById("couponMsg").textContent = "10% discount applied!";
    renderCart();
  } else
    document.getElementById("couponMsg").textContent =
      "Invalid coupon. Try MINI10.";
};
document.getElementById("checkout").onclick = () => {
  if (!cart.length) return toast("Your cart is empty.");
  toast("Demo checkout: backend/payment not connected.");
};
document.getElementById("themeBtn").onclick = () => {
  document.documentElement.classList.toggle("dark");
  toast("Theme toggled");
};
document.getElementById("newsletter").onsubmit = (e) => {
  e.preventDefault();
  toast("Thanks for subscribing! (Demo)");
  e.target.reset();
};
renderProducts();
renderCart();
