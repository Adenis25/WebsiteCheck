    document.addEventListener("DOMContentLoaded", function() {
        
        // Elementet që na duhen
        const countrySelect = document.getElementById('country-select');
        const shippingDisplay = document.getElementById('summary-shipping');
        const totalDisplay = document.getElementById('summary-total');
        const subtotalDisplay = document.getElementById('summary-subtotal');

        // Çmimet e dërgesës
        const shippingRates = {
            "Kosovo": 2.00,
            "Albania": 6.00
        };

        //CHECKOUT PER ME SHUME SE NJE PRODUKT NGA SHPORTA
    document.addEventListener("DOMContentLoaded", function() {
    
        // 1. Merr shportën nga memoria (LocalStorage)
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        const container = document.getElementById('order-items-container');
        const subtotalEl = document.getElementById('summary-subtotal');
        const totalEl = document.getElementById('summary-total');
        
        let totalAmount = 0;
    
        // Pastrojmë çdo gjë (për siguri)
        container.innerHTML = "";
    
        // 2. Nëse shporta është bosh
        if (cart.length === 0) {
            container.innerHTML = "<p style='text-align:center; padding:20px;'>Your cart is empty.</p>";
        } else {
            
            // 3. Për çdo produkt në shportë
            cart.forEach(product => {
                // Llogarit çmimin total për rresht (Çmimi x Sasia)
                let priceNum = parseFloat(product.price.replace('€', ''));
                let lineTotal = priceNum * product.quantity;
                totalAmount += lineTotal;
    
                // Krijojmë HTML fiks siç e kishe ti, por me të dhënat reale
                let itemHTML = `
                    <div class="summary-item">
                        <div class="item-img-wrapper">
                            <img src="${product.image}" alt="${product.name}">
                            <span class="item-badge">${product.quantity}</span>
                        </div>
                        <div class="item-info">
                            <p class="item-title">${product.name}</p>
                            </div>
                        <div class="item-price">€${lineTotal.toFixed(2)}</div>
                    </div>
                `;
    
                container.innerHTML += itemHTML;
            });
        }
    
        // 4. Përditëso Totalet në fund
        if (subtotalEl) subtotalEl.innerText = "€" + totalAmount.toFixed(2);
        if (totalEl) totalEl.innerText = "€" + totalAmount.toFixed(2);
    });

        function calculateTotal() {
            // 1. Merr shtetin e zgjedhur
            const selectedCountry = countrySelect.value;
            
            // 2. Gjej koston e transportit (nëse s'gjendet, bëje 0)
            const shippingCost = shippingRates[selectedCountry] || 0;

            // 3. Merr vlerën e Subtotalit (Hiq shenjën € dhe ktheje në numër)
            // (Meqë tani është tekst statik "€250.36", e pastrojmë)
            let subtotalText = subtotalDisplay.innerText.replace('€', '').trim();
            let subtotal = parseFloat(subtotalText);

            // 4. Llogarit Totalin
            let total = subtotal + shippingCost;

            // 5. Përditëso HTML-në
            shippingDisplay.innerText = "€" + shippingCost.toFixed(2);
            shippingDisplay.style.color = "#333"; // E bëjmë të zezë tani që u llogarit
            shippingDisplay.style.fontSize = "14px";
            
            totalDisplay.innerText = "€" + total.toFixed(2);
        }

        // Llogarit sapo hapet faqja (për vlerën default)
        calculateTotal();

        // Llogarit sa herë ndryshon shtetin
        countrySelect.addEventListener('change', calculateTotal);

    });