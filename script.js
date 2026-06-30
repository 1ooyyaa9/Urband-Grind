const products = [
  // coffee 
  { id: 1, name: "Espresso", price: 15000, category: "Coffee", image: "espresso.png" },
  { id: 2, name: "Cappuccino", price: 20000, category: "Coffee", image: "cappuccino.png" },
  { id: 3, name: "Latte", price: 20000, category: "Coffee", image: "lattee.png" },
  { id: 4, name: "Americano", price: 18000, category: "Coffee", image: "ame.jpeg" },
  { id: 5, name: "Black Coffee", price: 15000, category: "Coffee", image: "black.png" },
  { id: 6, name: "Caramel Macchiato", price: 25000, category: "Coffee", image: "caramel.png" },
  { id: 7, name: "Flat White", price: 20000, category: "Coffee", image: "flat.png" },
  { id: 8, name: "Affogato", price: 24000, category: "Coffee", image: "affo.jpeg" },
  { id: 9, name: "Mocha", price: 19000, category: "Coffee", image: "mocha.png" }, 

  // non coffee
  { id: 10, name: "Matcha", price: 21000, category: "Non Coffee", image: "mat.jpeg" },
  { id: 11, name: "Chocolate", price: 20000, category: "Non Coffee", image: "choco.jpeg" },
  { id: 12, name: "Lychee Tea", price: 17000, category: "Non Coffee", image: "lychee.png" },
  { id: 13, name: "Red Velvet", price: 21000, category: "Non Coffee", image: "red.png" },
  { id: 14, name: "Hojicha Latte", price: 22000, category: "Non Coffee", image: "hoji.jpeg" },
  { id: 15, name: "Brown Sugar Boba", price: 23000, category: "Non Coffee", image: "boba.png" },
  { id: 16, name: "Cookies and Cream", price: 22000, category: "Non Coffee", image: "cook.png" },
  { id: 17, name: "Lemonade", price: 18000, category: "Non Coffee", image: "lemonade.png" },
  { id: 18, name: "Strawberry Milkshake", price: 20000, category: "Non Coffee", image: "straww.jpeg" },


  // dessert
  { id: 19, name: "Croissant", price: 35000, category: "Dessert", image: "cro.jpeg" },
  { id: 20, name: "Ice Cream", price: 23000, category: "Dessert", image: "ice.jpeg" },
  { id: 21, name: "Strawberry Shortcake", price:30000, category: "Dessert", image: "straw.jpeg" },
  { id: 22, name: "Pancake", price: 27000, category: "Dessert", image: "pan.jpeg" },
  { id: 23, name: "Cookies", price: 15000, category: "Dessert", image: "coo.jpeg" },
  { id: 24, name: "Blueberry Cheese Cake", price: 33000, category: "Dessert", image: "blu.jpeg" },
  { id: 25, name: "Mochi Ice Cream", price: 12000, category: "Dessert", image: "mochi.png" },
  { id: 26, name: "Macaron", price: 65000, category: "Dessert", image: "maca.jpeg" },
  { id: 27, name: "Cinnamon Roll", price: 50000 , category: "Dessert", image: "cin.jpeg" },
];

let cart = [];

function formatRupiah(amount) {
  return 'Rp' + new Intl.NumberFormat('id-ID').format(amount);
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (product) {
    const cartItem = cart.find((item) => item.id === productId);
    if (cartItem) {
      cartItem.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    console.log(`Added ${product.name} to the cart.`);
  } else {
    console.log("Product not found.");
  }
  displayCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  displayCart();
}

function updateQuantity(productId, increment) {
  const cartItem = cart.find((item) => item.id === productId);
  if (cartItem) {
    cartItem.quantity += increment;
    if (cartItem.quantity <= 0) {
      removeFromCart(productId);
    }
  }
  displayCart();
}

function displayCart() {
  const cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = "<h2>Cart</h2>";
  if (cart.length === 0) {
    cartDiv.innerHTML += "<p>Your cart is empty.</p>";
  } else {
    cart.forEach((item) => {
      cartDiv.innerHTML += `
        <div class="cart-item">
          <p>${item.name} - ${formatRupiah(item.price)} x ${item.quantity}</p>
          <button onclick="updateQuantity(${item.id}, 1)">+</button>
          <button onclick="updateQuantity(${item.id}, -1)">-</button>
          <button onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      `;
    });
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartDiv.innerHTML += `<h3>Total: ${formatRupiah(total)}</h3>`;
    cartDiv.innerHTML += `<button onclick="checkout()">Checkout</button>`;
  }
}


function displayProductsByCategory(category) {
  const productsDiv = document.getElementById("products");
  const filteredProducts = products.filter((p) => p.category === category);
  productsDiv.innerHTML = "";
  filteredProducts.forEach((product) => {
    productsDiv.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>Price: ${formatRupiah(product.price)}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

function displayAllProducts() {
  const productsDiv = document.getElementById("products");
  productsDiv.innerHTML = "";
  products.forEach((product) => {
    productsDiv.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>Price: ${formatRupiah(product.price)}</p>
        <p>Category: ${product.category}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}


function checkout() {
  if (cart.length > 0) {
    alert("Thank you for your purchase! We hope to see you again soon.");
    cart = [];
    displayCart();
  } else {
    alert("Your cart is empty!");
  }
}

displayAllProducts();
