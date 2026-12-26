
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS
    const productGrid = document.getElementById("productGrid");
    const cartButton = document.getElementById("cartButton");
    const cartOverlay = document.getElementById("cartOverlay");
    const closeCart = document.getElementById("closeCart");
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    let cart = JSON.parse(localStorage.getItem("lumiereCart") || "[]");

    const formatPrice = (value) =>
        value.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    function renderProducts() {
        productGrid.innerHTML = PRODUCTS.map(product => `
            <article class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>

                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <button
                        class="add-cart"
                        data-id="${product.id}"
                    >
                        ADICIONAR AO CARRINHO +
                    </button>
                </div>
            </article>
        `).join("");
    }

    function addToCart(id) {
        const product = PRODUCTS.find(item => item.id === id);

        if (!product) return;

        const existingProduct = cart.find(item => item.id === id);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        updateCart();
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    }

    function updateCart() {
        localStorage.setItem("lumiereCart", JSON.stringify(cart));

        const totalItems = cart.reduce(
            (total, item) => total + item.quantity, 0
        );

        const totalPrice = cart.reduce(
            (total, item) => total + item.price * item.quantity, 0
        );

        cartCount.textContent = totalItems;
        cartTotal.textContent = formatPrice(totalPrice);

        if (cart.length === 0) {
            cartItems.innerHTML = `
                <p class="empty-cart">
                    Seu carrinho está vazio. ♡
                </p>
            `;
            return;
        }

        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">
                    <strong>${item.name}</strong>
                    <p>Quantidade: ${item.quantity}</p>
                    <p>${formatPrice(item.price * item.quantity)}</p>

                    <button data-remove="${item.id}">
                        Remover
                    </button>
                </div>
            </div>
        `).join("");
    }

    productGrid.addEventListener("click", event => {
        const button = event.target.closest("[data-id]");

        if (!button) return;

        addToCart(Number(button.dataset.id));
    });

    cartItems.addEventListener("click", event => {
        const button = event.target.closest("[data-remove]");

        if (!button) return;

        removeFromCart(Number(button.dataset.remove));
    });

    cartButton.addEventListener("click", () => {
        cartOverlay.classList.add("active");
    });

    closeCart.addEventListener("click", () => {
        cartOverlay.classList.remove("active");
    });

    cartOverlay.addEventListener("click", event => {
        if (event.target === cartOverlay) {
            cartOverlay.classList.remove("active");
        }
    });

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterMessage = document.getElementById("newsletterMessage");

    newsletterForm.addEventListener("submit", event => {
        event.preventDefault();

        newsletterMessage.textContent =
            "Obrigada! Sua inscrição foi simulada com sucesso. ♡";

        newsletterForm.reset();
    });

    document.getElementById("checkoutButton").addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        alert("Esta é uma loja demonstrativa. O pagamento não está disponível.");
    });

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

    renderProducts();
    updateCart();

});
