// 15 Products Data
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80"
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 7000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80"
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 3500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80"
  },
  {
    id: 4,
    name: "Power Bank 20000mAh",
    price: 2000,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80"
  },
  {
    id: 5,
    name: "Smartphone",
    price: 24000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80"
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    price: 4200,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80"
  },
  {
    id: 7,
    name: "Wireless Mouse",
    price: 1200,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80"
  },
  {
    id: 8,
    name: "Bluetooth Speaker",
    price: 2800,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80"
  },
  {
    id: 9,
    name: "DSLR Camera",
    price: 45000,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80"
  },
  {
    id: 10,
    name: "Tablet",
    price: 18500,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80"
  },
  {
    id: 11,
    name: "Gaming Controller",
    price: 3200,
    image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=400&q=80"
  },
  {
    id: 12,
    name: "USB-C Hub",
    price: 1500,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&q=80"
  },
  {
    id: 13,
    name: "Webcam HD",
    price: 2600,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80"
  },
  {
    id: 14,
    name: "Laptop Backpack",
    price: 1800,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80"
  },
  {
    id: 15,
    name: "Earbuds Pro",
    price: 2999,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80"
  }
];

let cart = [];
let totalAmount = 0;

// Render Products
function displayProducts(items) {
  const container = document.getElementById("products-container");
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = `<p style="color:#555;">No products found.</p>`;
    return;
  }

  items.forEach(product => {
    container.innerHTML += `
      <div class="card">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">₹${product.price.toLocaleString('en-IN')}</p>
        <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

// Search Filter
function filterProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  displayProducts(filtered);
}

// Add to Cart
function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCart();
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Update Cart UI
function updateCart() {
  const cartList = document.getElementById("cart-items");
  const totalSpan = document.getElementById("total");
  const countSpan = document.getElementById("cart-count");

  cartList.innerHTML = "";
  totalAmount = 0;

  if (cart.length === 0) {
    cartList.innerHTML = `<li class="empty-msg">Unga cart ippo empty-aa irukku...</li>`;
  } else {
    cart.forEach((item, index) => {
      totalAmount += item.price;
      cartList.innerHTML += `
        <li>
          <span>${item.name} — <strong>₹${item.price.toLocaleString('en-IN')}</strong></span>
          <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        </li>
      `;
    });
  }

  totalSpan.innerText = totalAmount.toLocaleString('en-IN');
  countSpan.innerText = cart.length;
}

// Razorpay Payment Link Redirect
function payNow() {
  if (totalAmount === 0) {
    alert("Modhalla ethavathu product-ah Cart-la add pannunga!");
    return;
  }

  window.open("https://rzp.io/rzw/w9gpsbm", "_blank");
}

// Initial Load
displayProducts(products);