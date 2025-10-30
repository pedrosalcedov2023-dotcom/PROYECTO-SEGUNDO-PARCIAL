let products = [];

function addProduct() {
    const productName = document.getElementById("product-name").value;
    const productPrice = document.getElementById("product-price").value;

    if (!productName || !productPrice || isNaN(productPrice)) {
        alert("Por favor, ingresa un nombre y un precio válido para el producto.");
        return;
    }

    const product = {
        name: productName,
        price: parseFloat(productPrice)
    };

    products.push(product);
    renderProducts();
    
    // Limpiar los campos de entrada
    document.getElementById("product-name").value = "";
    document.getElementById("product-price").value = "";
}

function removeProduct(index) {
    products.splice(index, 1);
    renderProducts();
}

function renderProducts() {
    const productList = document.getElementById("product-list");
    productList.innerHTML = ""; // Limpiar la lista antes de renderizar de nuevo

    products.forEach((product, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${product.name} - $${product.price.toFixed(2)}</span>
            <button onclick="removeProduct(${index})">Eliminar</button>
        `;
        productList.appendChild(li);
    });
}
