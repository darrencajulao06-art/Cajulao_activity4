// ===============================
// SIDEBAR TOGGLE
// ===============================
function toggleMenu() {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("close");
}


// ===============================
// MENU / SECTION SWITCHING
// ===============================
const menuLinks = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll(".content-section");

menuLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const sectionName = this.getAttribute("data-section");
        showSection(sectionName);
    });
});

function showSection(sectionName) {
    // Remove active indicator
    menuLinks.forEach(function(link) {
        link.classList.remove("active");
    });

    // Add active indicator to selected menu
    const selectedLink = document.querySelector(
        '.menu-link[data-section="' + sectionName + '"]'
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    // Hide all sections
    sections.forEach(function(section) {
        section.classList.remove("active-section");
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionName);

    if (selectedSection) {
        selectedSection.classList.add("active-section");
    }

    // Close sidebar on small screens after selection
    if (window.innerWidth <= 700) {
        document.getElementById("sidebar").classList.add("close");
    }
}


// ===============================
// CART
// ===============================
let cart = [];

function addToCart(productName, price) {
    const existingProduct = cart.find(function(item) {
        return item.name === productName;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    showToast(productName + " added to cart.");
}

function updateCart() {
    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    let totalQuantity = 0;
    let totalPrice = 0;

    cart.forEach(function(item) {
        totalQuantity += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = totalPrice.toFixed(2);

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-message">Your cart is currently empty.</p>';
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {
        const itemElement = document.createElement("div");
        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>Quantity: ${item.quantity}</p>
            </div>
            <strong>₱${(item.price * item.quantity).toFixed(2)}</strong>
            <button class="danger-btn" onclick="removeFromCart(${index})">Remove</button>
        `;

        cartItems.appendChild(itemElement);
    });
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
    showToast("Item removed from cart.");
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    alert("Checkout successful! Thank you for your order.");
    cart = [];
    updateCart();
}


// ===============================
// SETTINGS
// ===============================
function settingMessage(settingName) {
    showToast(settingName + " selected.");
}


// ===============================
// LOGOUT
// ===============================
function logout() {
    alert("You have logged out.");
}


// ===============================
// TOAST MESSAGE
// ===============================
function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function() {
        toast.classList.remove("show");
    }, 2200);
}


// Initialize cart display
updateCart();
