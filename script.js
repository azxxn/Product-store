const API = "https://fakestoreapi.com/products";

async function getApi(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    displayProducts(data);
  } catch (error) {
    console.error("Error fetching data:", error);
    document.getElementById("loader").innerHTML = "<p class='text-danger'>Failed to load products.</p>";
  }
}

function displayProducts(products) {
  const container = document.getElementById("product-container");
  const loader = document.getElementById("loader");
  loader.style.display = "none"; // hide loader

  container.innerHTML = products
    .map(
      (product) => `
      <div class="col-12 col-sm-6 col-md-4 col-lg-3">
        <div class="card h-100 text-light">
          <img src="${product.image}" class="card-img-top p-3" alt="${product.title}">
          <div class="card-body">
            <h5 class="card-title">${product.title.substring(0, 40)}...</h5>
            <p class="card-text text-secondary">${product.category}</p>
            <p class="price">$${product.price}</p>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

getApi(API);
