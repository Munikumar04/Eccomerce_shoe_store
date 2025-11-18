// 🧍 Default Users
const defaultUsers = [
  { username: "muni", password: "muni@123" },
  { username: "", password: "" },
  { username: "test", password: "1234" },
];
function login() {
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value.trim();
  const users = JSON.parse(localStorage.getItem("users")) || defaultUsers;
  const found = users.find(u => u.username === user && u.password === pass);
  if (found) {
    localStorage.setItem("loggedInUser", user);
    window.location.href = "shop.html";
  } else {
    alert("Invalid username or password.");
  }
}
function signup() {
  const user = document.getElementById("signupUser").value.trim();
  const pass = document.getElementById("signupPass").value.trim();
  if (user === "" || pass === "") {
    alert("Please enter all details!");
    return;
  }
  let users = JSON.parse(localStorage.getItem("users")) || defaultUsers;
  if (users.find(u => u.username === user)) {
    alert("User already exists!");
    return;
  }
  users.push({ username: user, password: pass });
  localStorage.setItem("users", JSON.stringify(users));
  window.location.href = "shop.html";
}
const products = [
  { id: 1, name: "Nike Running Shoes", brand: "Nike", gender: "Male", price: 3500, img: "https://static.nike.com/a/images/t_default/7c1e4083-f116-4b8f-8fdb-5b54da6d87a5/air-max-excee-shoes.png" },
  { id: 2, name: "Adidas Sneakers", brand: "Adidas", gender: "Male", price: 4200, img: "https://assets.adidas.com/images/w_600,f_auto,q_auto/f4a4d0b601324c389af2ab8400d8db7f_9366/Samba_OG_Shoes_Black_B75807_01_standard.jpg" },
  { id: 3, name: "Puma Slippers", brand: "Puma", gender: "Female", price: 1200, img: "https://5.imimg.com/data5/SELLER/Default/2021/9/HB/ZQ/FE/137411238/women-puma-slippers.jpeg" },
];
let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
function renderProducts(list = products) {
  const container = document.getElementById("productList");
  if (!container) return;
  container.innerHTML = "";
  list.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p><b>${p.brand}</b></p>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
  });
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  const existing = cartItems.find(p => p.id === id);
  if (existing) existing.qty++;
  else cartItems.push({ ...item, qty: 1 });

  localStorage.setItem("cart", JSON.stringify(cartItems));
  alert(`${item.name} added to cart`);
}
function renderCart() {
  const cartDiv = document.getElementById("cart");
  if (!cartDiv) return;
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>No items in cart.</p>";
    return;
  }
  let total = 0;
  cartDiv.innerHTML = "";
  cart.forEach(item => {
    total += item.price * item.qty;
    cartDiv.innerHTML += `
      <div class="cart-item">
        <span>${item.name}</span>
        <span>x${item.qty}</span>
        <span>₹${item.price * item.qty}</span>
      </div>`;
  });
  cartDiv.innerHTML += `<hr><h3>Total: ₹${total}</h3>`;
}
renderProducts();
renderCart();
