// API URL
const url = "https://www.course-api.com/javascript-store-products";

// ------------------------------
// 1. Fetch using .then()
// ------------------------------
function fetchProductsThen() {
    fetch(url)
        .then(response => response.json())
        .then(products => {
            // log product names
            products.forEach(product => {
                console.log(product.fields.name);
            });
        })
        .catch(error => {
            console.error("Fetch error:", error);
        });
}

// ------------------------------
// 2. Fetch using async/await
// ------------------------------
async function fetchProductsAsync() {
    try {
        const response = await fetch(url);
        const products = await response.json();

        displayProducts(products);
    } catch (error) {
        handleError(error);
    }
}

// ------------------------------
// 3. Display Products
// ------------------------------
function displayProducts(products) {
    const container = document.getElementById("product-container");

    container.innerHTML = "";

    // slightly personalized selection (not just first 5)
    const selectedProducts = products.slice(1, 6);

    selectedProducts.forEach(product => {
        const name = product.fields.name;
        const price = (product.fields.price / 100).toFixed(2);
        const image = product.fields.image[0].url;

        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${image}" alt="${name}">
            <h3>${name}</h3>
            <p>$${price}</p>
        `;

        container.appendChild(card);
    });
}

// ------------------------------
// 4. Error Handler
// ------------------------------
function handleError(error) {
    console.error(`An error occurred: ${error.message}`);
}

// ------------------------------
// 5. Call Functions
// ------------------------------
fetchProductsThen();
fetchProductsAsync();