[
  { "id": 1, "name": "Smartphone", "price": 450, "category": "Electronics" },
  { "id": 2, "name": "Laptop", "price": 900, "category": "Electronics" },
  { "id": 3, "name": "Headphones", "price": 120, "category": "Accessories" },
  { "id": 4, "name": "Wrist Watch", "price": 250, "category": "Fashion" },
  { "id": 5, "name": "Bluetooth Speaker", "price": 180, "category": "Electronics" },
  { "id": 6, "name": "Shoes", "price": 350, "category": "Fashion" }
]

let products = [];
const productList = document.getElementById("productList");
const priceFilter = document.getElementById("priceFilter");
const filterBtn = document.getElementById("filterBtn");
const sortSelect = document.getElementById("sortSelect");

// Modal elements
const modal = document.getElementById("productModal");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalCategory = document.getElementById("modalCategory");
const closeModal = document.querySelector(".close");

// Fetch product data
fetch("products.json")
  .then(response => response.json())
  .then(data => {
    products = data;
    displayProducts(products);
  });

// Display products
function displayProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>Price: $${p.price}</p>
      <p>Category: ${p.category}</p>
    `;
    div.addEventListener("click", () => showDetails(p));
    productList.appendChild(div);
  });
}

// Filter by price
filterBtn.addEventListener("click", () => {
  const maxPrice = parseFloat(priceFilter.value);
  const filtered = products.filter(p => p.price <= maxPrice);
  displayProducts(filtered);
});

// Sort by price
sortSelect.addEventListener("change", () => {
  let sorted = [...products];
  if (sortSelect.value === "lowToHigh") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortSelect.value === "highToLow") {
    sorted.sort((a, b) => b.price - a.price);
  }
  displayProducts(sorted);
});

// Show product details
function showDetails(product) {
  modalName.textContent = product.name;
  modalPrice.textContent = product.price;
  modalCategory.textContent = product.category;
  modal.style.display = "flex";
}

// Close modal
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});
window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});
