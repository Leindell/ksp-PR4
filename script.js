let cart = [];

const addButtons = document.querySelectorAll(".add-to-cart-btn");
const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");
const payBtn = document.querySelector("#pay-btn");
const clearBtn = document.querySelector("#clear-btn");
const filterSelect = document.querySelector("#filter");
const productCards = document.querySelectorAll(".card");

const saveCart = () => {
    localStorage.setItem("cart", JSON.stringify(cart));
};

const loadCart = () => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
};

const calculateTotal = () => {
    let total = 0;
    cart.forEach(item => {
        total += item.price;
    });
    return total;
};

const renderCart = () => {
    while (cartList.firstChild) {
        cartList.removeChild(cartList.firstChild);
    }
    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = item.name + " — " + item.price + " руб. ";

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Удалить";
        removeBtn.className = "remove-btn";

        removeBtn.addEventListener("click", () => {
            cart.splice(index, 1);
            saveCart();
            renderCart();
        });

        li.appendChild(removeBtn);
        cartList.appendChild(li);
    });

    const total = calculateTotal();
    cartTotal.textContent = "Итого: " + total + " руб.";
};

const addToCart = (product) => {
    cart.push(product);
    saveCart();
    renderCart();
};

addButtons.forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        addToCart({ name: name, price: price });
    });
});

payBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Корзина пуста!");
    } else {
        alert("Оплата прошла успешно! Спасибо за покупку!");
        cart = [];
        saveCart();
        renderCart();
    }
});

clearBtn.addEventListener("click", () => {
    cart = [];
    saveCart();
    renderCart();
});

const filterProducts = (category) => {
    productCards.forEach(card => {
        const cardCategory = card.dataset.category;
        if (category === "all" || cardCategory === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
};

filterSelect.addEventListener("change", () => {
    const selectedCategory = filterSelect.value;
    filterProducts(selectedCategory);
});

loadCart();
renderCart();
