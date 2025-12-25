const form = document.getElementById("productForm");
const tableBody = document.getElementById("tablebody");

// Load previous products from localStorage (if any)
let products = JSON.parse(localStorage.getItem("products")) || [];

// Function to display all products
function renderProducts() {
  tablebody.innerHTML = "";

  if (products.length === 0) {
    tablebody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:gray;">No products yet</td></tr>`;
    return;
  }

  products.forEach((product, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>Rs. ${product.price}</td>
      <td><button class="delete-btn" onclick="deleteProduct(${index})">Delete</button></td>
      <td><button class="edit-btn" onclick="editProduct(${index})">Edit</button></td>
    `;
    tablebody.appendChild(row);
  });
}

// Handle form submit (add product)
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value.trim();
  const category = document.getElementById("category").value.trim();

  if (!name || !price || !category ) {
    alert("Please fill all fields!");
    return;
  }

  const newProduct = { name, price, category };
  products.push(newProduct);

  localStorage.setItem("products", JSON.stringify(products));

  form.reset();
  renderProducts();
});

// Delete a product
function deleteProduct(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts();
}


// Edit product (load data into form)
function editProduct(index) {
  const product = products[index];
  document.getElementById("name").value = product.name;
  document.getElementById("price").value = product.price;
  document.getElementById("category").value = product.category;

  editIndex = index;
  form.querySelector("button[type='submit']").textContent = "Update Product";
}


// Render on page load
renderProducts();
