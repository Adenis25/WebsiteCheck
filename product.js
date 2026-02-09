document.addEventListener("DOMContentLoaded", function() {

    // =========================================================
    // 1. DATABAZA E PRODUKTEVE TUAJA
    // =========================================================
    const products = {
        "northern-lights": {
            title: "Northern Lights Watch",
            price: "€250.36",
            images: [
                "Images/Watch1.jpg",      
                "Images/Watch1.1.jpg",    
                "Images/watch-side.jpg",  
                "Images/watch-box.jpg"    
            ]
        },
        "sunburst-date": {
            title: "Sunburst Date Watch",
            price: "€172.66",
            images: [
                "Images/Watch22.jpg",
                "Images/Watch-2.2.jpeg"
            ]
        },
        "ocean-watch": {
            title: "Ocean Watch",
            price: "€189.93",
            images: [
                "Images/Watch3.jpg",
                "Images/Watch3,3.jpg"
            ]
        },
        "mont-watch": {
            title: "Mont Watch",
            price: "€189.93",
            images: [
                "Images/Watch4.jpg",
                "Images/Watch4.4.jpg"
            ]
        },
        "hoodie": {
            title: "So Called Servant Hoodie",
            price: "€34.56",
            images: [
                "Images/Clothe1.jpg",
                "Images/Clothe1.2.jpg",
                "Images/hoodie-detail.jpg"
            ]
        },
        "joggers": {
            title: "So Called Servant Joggers",
            price: "€34.56",
            images: [
                "Images/Clothe2.jpg",
                "Images/Clothe2.2.jpg",
                "Images/hoodie-detail.jpg"
            ]
        },
        "hoodie-blue": {
             title: "So Called Servant Hoodie (Blue)",
             price: "€34.56",
             images: ["Images/hoodie-blue.jpg", "Images/hoodie-blue-back.jpg"] 
        },
        "joggers-blue": {
             title: "So Called Servant Joggers (Blue)",
             price: "€34.56",
             images: ["Images/joggers-blue.jpg", "Images/joggers-blue-back.jpg"]
        }
    };

    // =========================================================
    // 2. LOGJIKA PËR TË MARRË PRODUKTIN NGA LINKU
    // =========================================================
    
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const product = products[productId];

    if (product) {
        // Mbush të dhënat në faqe
        document.getElementById('product-title').innerText = product.title;
        document.getElementById('breadcrumb-title').innerText = product.title;
        document.getElementById('product-price').innerText = product.price;

        const mainImg = document.getElementById('main-product-img');
        if(product.images.length > 0) {
            mainImg.src = product.images[0];
        }

        // Thumbnails
        const thumbContainer = document.getElementById('thumbnail-container');
        thumbContainer.innerHTML = ""; 
        
        product.images.forEach((imgSrc, index) => {
            let img = document.createElement('img');
            img.src = imgSrc;
            img.classList.add('thumb-img');
            
            if(index === 0) img.classList.add('active-thumb');

            img.addEventListener('click', function() {
                mainImg.src = this.src;
                document.querySelectorAll('.thumb-img').forEach(el => el.classList.remove('active-thumb'));
                this.classList.add('active-thumb');
            });

            thumbContainer.appendChild(img);
        });

    } else {
        const container = document.querySelector('.product-container');
        if(container) {
            container.innerHTML = "<h2 style='padding:40px; text-align:center;'>Product not found</h2>";
        }
    }

    // =========================================================
    // 3. LOGJIKA PËR ACCORDION (HAPJA/MBYLLJA)
    // =========================================================

    const accHeaders = document.querySelectorAll(".accordion-header");

    accHeaders.forEach(header => {
        header.addEventListener("click", function() {
            const item = this.parentElement;
            const body = this.nextElementSibling;
            item.classList.toggle("active");

            if (item.classList.contains("active")) {
                body.style.maxHeight = body.scrollHeight + "px";
            } else {
                body.style.maxHeight = null;
            }
        });
    });
    //HAMBURGER MENU

const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileSidebar = document.getElementById('mobile-sidebar');
const mobileOverlay = document.getElementById('mobile-overlay');
const closeMobileBtn = document.getElementById('close-mobile');

if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
        mobileSidebar.classList.add('active');
        mobileOverlay.classList.add('active');
    });
}

const closeMenu = () => {
    mobileSidebar.classList.remove('active');
    mobileOverlay.classList.remove('active');
};

if (closeMobileBtn) closeMobileBtn.addEventListener('click', closeMenu);
if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);

// =========================================
    // LIDHJA E BUTONIT "VIEW CART"
    // =========================================
    
    // 1. Gjej butonin
    const viewCartBtn = document.querySelector('.btn-view-cart');

    // 2. Nëse butoni ekziston, bëje të klikueshëm
    if (viewCartBtn) {
        viewCartBtn.addEventListener('click', function() {
            // Të dërgon te faqja e re e shportës
            window.location.href = 'cart.html';
        });
    }

    // =========================================================
    // 4. LOGJIKA E SHPORTËS DHE SUGJERIMET RANDOM (NEW)
    // =========================================================

    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCartBtn = document.getElementById('close-cart');

    const cartImg = document.getElementById('cart-img');
    const cartTitle = document.getElementById('cart-title');
    const cartPrice = document.getElementById('cart-price');
    const cartTotalPrice = document.getElementById('cart-total-price');

    // --- FUNKSIONI QË ZGJEDH PRODUKTE RANDOM ---
    function generateUpsells(currentId) {
        const upsellContainer = document.getElementById('upsell-container');
        
        // Sigurohemi që ekziston containeri para se të bëjmë gjë
        if (!upsellContainer) return;

        upsellContainer.innerHTML = ""; // Pastro sugjerimet e vjetra

        // 1. Merr të gjitha ID-të e produkteve
        const allKeys = Object.keys(products);

        // 2. Hiq produktin që jemi duke blerë (që mos t'ia sugjerojë vetveten)
        const availableKeys = allKeys.filter(key => key !== currentId);

        // 3. Përzieji (Shuffle)
        availableKeys.sort(() => 0.5 - Math.random());

        // 4. Merr 2 të parat
        const selectedKeys = availableKeys.slice(0, 2);

        // 5. Krijo HTML
        selectedKeys.forEach(key => {
            const p = products[key];
            
            const itemHTML = `
                <div class="upsell-item">
                    <img src="${p.images[0]}" alt="${p.title}">
                    <div class="upsell-info">
                        <p class="u-title">${p.title}</p>
                        <p class="u-price">${p.price}</p>
                        <button class="btn-mini-view" onclick="window.location.href='product.html?id=${key}'">
                            View Product
                        </button>
                    </div>
                </div>
            `;
            
            upsellContainer.innerHTML += itemHTML;
        });
    }

    // Hapja e Shportës
    function openCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
    }

    function closeCart() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    }

    // =========================================================
    // 5. LOGJIKA E SHPORTËS (ME RUAJTJE NE MEMORIE)
    // =========================================================

    // Hapja e Shportës
    function openCart() {
        if(cartSidebar) cartSidebar.classList.add('active');
        if(cartOverlay) cartOverlay.classList.add('active');
    }

    function closeCart() {
        if(cartSidebar) cartSidebar.classList.remove('active');
        if(cartOverlay) cartOverlay.classList.remove('active');
    }

    // UPDATE CART UI (Përditëson pamjen e shportës anësore)
    function updateSideCartUI() {
        // Merr shportën nga memoria
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        // Nëse shporta është bosh
        if (cart.length === 0) {
            cartTitle.innerText = "Your cart is empty";
            cartPrice.innerText = "";
            cartTotalPrice.innerText = "€0.00";
            return;
        }

        // Për thjeshtësi, në shportën anësore po tregojmë vetëm produktin e fundit të shtuar
        // (Ose mund të bësh një listë, por po e mbajmë siç e kishe ti)
        const lastItem = cart[cart.length - 1]; 

        cartTitle.innerText = lastItem.name;
        cartPrice.innerText = "€" + (parseFloat(lastItem.price.replace('€','')) * lastItem.quantity).toFixed(2);
        cartImg.src = lastItem.image;
        
        // Llogarit totalin e vërtetë të gjithë shportës
        let total = cart.reduce((sum, item) => sum + (parseFloat(item.price.replace('€','')) * item.quantity), 0);
        cartTotalPrice.innerText = "€" + total.toFixed(2);
    }

    // Event: Kur klikon "Add to Cart"
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            if (product) {
                
                // 1. Merr shportën aktuale ose krijo një të re
                let cart = JSON.parse(localStorage.getItem('cart')) || [];

                // 2. Kontrollo nëse produkti ekziston tashmë në shportë
                let existingItem = cart.find(item => item.id === productId);

                if (existingItem) {
                    // Nëse ekziston, rrit sasinë
                    existingItem.quantity += 1;
                } else {
                    // Nëse jo, shtoje si produkt të ri
                    cart.push({
                        id: productId,
                        name: product.title,
                        price: product.price,
                        image: product.images[0],
                        quantity: 1
                    });
                }

                // 3. Ruaje shportën e përditësuar në LocalStorage
                localStorage.setItem('cart', JSON.stringify(cart));

                // 4. Përditëso pamjen dhe hap shportën
                updateSideCartUI();
                generateUpsells(productId); // Sugjerimet random
                openCart();

                // SHTO KËTË RRESHT: Përditëso numrin lart menjëherë!
                if (typeof updateGlobalCartCount === 'function') {
                updateGlobalCartCount();
            }
            }
        });
    }
    
    // =========================================
    // 6. HAPJA E FAQES CART NGA IKONA E MENUSË
    // =========================================
    
    // Gjejmë ikonën në header
    const navCartIcon = document.querySelector('.cart-icon');

    if (navCartIcon) {
        // E bëjmë të duket si buton (cursor pointer)
        navCartIcon.style.cursor = "pointer";

        navCartIcon.addEventListener('click', function() {
            // KJO E BËN MAGJINË: Të dërgon direkt te faqja cart.html
            window.location.href = 'cart.html';
        });
    }

    // Sigurohu që kur hapet faqja, shporta anësore të ketë të dhënat e fundit
    updateSideCartUI();

    // Mbyllja e shportës
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    
    // Opsionale: Mbyll edhe me butonin "Keep Shopping" nese e ke
    const keepShoppingBtn = document.querySelector('.keep-shopping');
    if(keepShoppingBtn) keepShoppingBtn.addEventListener('click', closeCart);

}); // FUND I DOMContentLoaded