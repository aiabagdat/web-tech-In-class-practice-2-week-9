const products = [
    { name: "Laptop", category: "Electronics", price: 400 },
    { name: "Headphones", category: "Electronics", price: 80 },
    { name: "T-Shirt", category: "Clothing", price: 25 },
    { name: "Jeans", category: "Clothing", price: 60 },
    { name: "Book A", category: "Books", price: 15 },
    { name: "Book B", category: "Books", price: 20 },
    { name: "Smartphone", category: "Electronics", price: 300 },
    { name: "Jacket", category: "Clothing", price: 120 }
  ];
  
  const searchInput = document.getElementById("searchInput");
  const categoryCheckboxes = document.querySelectorAll(".category-checkbox");
  const productGrid = document.getElementById("productGrid");
  const sortBtn = document.getElementById("sortBtn");
  const priceRange = document.getElementById("priceRange");
  const priceValue = document.getElementById("priceValue");
  const resultCount = document.getElementById("resultCount");
  
  let sortAscending = true;
  
  // Render products with animation
  function renderProducts(filteredProducts) {
    productGrid.innerHTML = "";
  
    if (filteredProducts.length === 0) {
      productGrid.innerHTML = "<p>No products found.</p>";
      resultCount.textContent = "0 products found";
      return;
    }
  
    filteredProducts.forEach(prod => {
      const card = document.createElement("div");
      card.classList.add("product-card");
      card.innerHTML = `
        <div class="product-name">${prod.name}</div>
        <div class="product-category">${prod.category}</div>
        <div class="product-price">$${prod.price}</div>
      `;
      productGrid.appendChild(card);
  
      // Add animation delay
      setTimeout(() => card.classList.add("show"), 50);
    });
  
    resultCount.textContent = `${filteredProducts.length} products found`;
  }
  
  // Filter logic
  function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategories = Array.from(categoryCheckboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value);
    const maxPrice = Number(priceRange.value);
  
    let filtered = products.filter(prod => {
      const matchesSearch = prod.name.toLowerCase().includes(searchTerm);
      const matchesCategory = selectedCategories.includes(prod.category);
      const matchesPrice = prod.price <= maxPrice;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  
    filtered.sort((a, b) => sortAscending ? a.price - b.price : b.price - a.price);
  
    renderProducts(filtered);
    priceValue.textContent = `$${maxPrice}`;
  }
  
  // Event listeners
  searchInput.addEventListener("input", filterProducts);
  categoryCheckboxes.forEach(cb => cb.addEventListener("change", filterProducts));
  priceRange.addEventListener("input", filterProducts);
  
  sortBtn.addEventListener("click", () => {
    sortAscending = !sortAscending;
    sortBtn.textContent = sortAscending ? "Sort by Price ↑" : "Sort by Price ↓";
    filterProducts();
  });
  
  // Initial render
  filterProducts();
  