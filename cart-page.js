document.addEventListener("DOMContentLoaded", function() {
    
    // Merr shportën nga kujtesa
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const itemsWrapper = document.getElementById('cart-items-wrapper');
    const pageTitle = document.getElementById('cart-page-title');
    const subtotalDisplay = document.getElementById('cart-page-subtotal');

    function renderCartPage() {
        itemsWrapper.innerHTML = ''; // Pastro vjetrat
        let total = 0;
        let itemCount = 0;

        if (cart.length === 0) {
            pageTitle.innerText = "Your cart is empty";
            subtotalDisplay.innerText = "€0.00";
            return;
        }

        cart.forEach((product, index) => {
            let price = parseFloat(product.price.replace('€', ''));
            total += price * product.quantity;
            itemCount += product.quantity;

            // Krijo HTML për rreshtin e produktit
            const itemHTML = `
                <div class="cart-page-item">
                    <div class="item-info-col">
                        <img src="${product.image}" class="cart-page-img" alt="${product.name}">
                        <span class="cart-page-name">${product.name}</span>
                    </div>

                    <div class="item-qty-col">
                        <select class="qty-select" onchange="updateQuantity(${index}, this.value)">
                            <option value="1" ${product.quantity == 1 ? 'selected' : ''}>1</option>
                            <option value="2" ${product.quantity == 2 ? 'selected' : ''}>2</option>
                            <option value="3" ${product.quantity == 3 ? 'selected' : ''}>3</option>
                            <option value="4" ${product.quantity == 4 ? 'selected' : ''}>4</option>
                            <option value="5" ${product.quantity == 5 ? 'selected' : ''}>5</option>
                        </select>
                    </div>

                    <div class="item-price-col">
                        €${(price * product.quantity).toFixed(2)}
                    </div>

                    <div class="item-remove-col">
                        <button class="btn-remove-item" onclick="removeCartItem(${index})">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
            `;
            itemsWrapper.innerHTML += itemHTML;
        });

        // Përditëso Titullin (psh: 2 items in your cart for €423.51)
        pageTitle.innerText = `${itemCount} items in your cart for €${total.toFixed(2)}`;
        subtotalDisplay.innerText = "€" + total.toFixed(2);
    }

    // Funksioni për të hequr produktin
    window.removeCartItem = function(index) {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCartPage();
    };

    // Funksioni për të ndryshuar sasinë
    window.updateQuantity = function(index, newQty) {
        cart[index].quantity = parseInt(newQty);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCartPage();
    };

    // Nis funksionin
    renderCartPage();
});