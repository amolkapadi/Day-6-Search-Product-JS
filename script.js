const container = document.getElementById("products");
const searchInput = document.getElementById("search");
const notFound = document.getElementById("notFound");

let productsData = [];

// Fetch products
fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    productsData = data;
    displayProducts(productsData);
  })
  .catch(err => {
    container.innerHTML =
      "<p style='color:white;text-align:center;'>Failed to load products</p>";
    console.error(err);
  });

// Display products
function displayProducts(products) {
  if (products.length === 0) {
    container.innerHTML = "";
    notFound.style.display = "block";
  } else {
    notFound.style.display = "none";
    container.innerHTML = products.map(product => `
      <div class="card">
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <div class="price">$${product.price}</div>
      </div>
    `).join("");
  }
}

// Live search
searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();

  const filteredProducts = productsData.filter(product =>
    product.title.toLowerCase().includes(value)
  );

  displayProducts(filteredProducts);
});
