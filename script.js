const products = [
  { id: 1, name: "iPhone Cover", price: 499 },
  { id: 2, name: "Bluetooth Headphones", price: 1999 },
  { id: 3, name: "Sports Shoes", price: 2999 },
  { id: 4, name: "Laptop Bag", price: 1499 },
  { id: 5, name: "Smart Watch", price: 3999 },
];

let cart = [];
let total = 0;

function loadProducts(list = products) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  list.forEach((p) => {
    grid.innerHTML += `
        <div class="product-card">
            <h3>${p.name}</h3>
            <p>₹ ${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>`;
  });
}

function addToCart(id) {
  let product = products.find((p) => p.id === id);
  cart.push(product);
  total += product.price;
  updateCart();
}

function updateCart() {
  let list = document.getElementById("cartItems");
  list.innerHTML = "";

  cart.forEach((item) => {
    list.innerHTML += `<li>${item.name} - ₹ ${item.price}</li>`;
  });

  document.getElementById("totalPrice").innerText = total;
  document.getElementById("cartCount").innerText = cart.length;
}

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("active");
}

function searchProduct() {
  let text = document.getElementById("searchBox").value.toLowerCase();
  let filtered = products.filter((p) => p.name.toLowerCase().includes(text));
  loadProducts(filtered);
}

loadProducts();
