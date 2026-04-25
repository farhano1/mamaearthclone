/* script.js */
const products = [
    { id: 1, name: "Face Wash", price: 299, image: "facewash.jpg" },
    { id: 2, name: "Shampoo", price: 399, image: "shampo.jpg" },
    { id: 3, name: "Hair Oil", price: 499, image: "hairoil.jpg" },
    { id: 4, name: "Body Lotion", price: 349, image: "bodylotion.jpg" }
];

const productList = document.getElementById("product-list");

function renderProducts(items) {
    productList.innerHTML = "";
    items.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
      <img src="${p.image}" />
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="buyNow('${p.name}')">Buy Now</button>
    `;
        productList.appendChild(div);
    });
}

function buyNow(name) {
    alert(name + " added to cart!");
}

// Search
const searchInput = document.getElementById("search");
searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(value));
    renderProducts(filtered);
});

renderProducts(products);
