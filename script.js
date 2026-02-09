document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Kapim elementët e navigimit
    const linkWatches = document.getElementById('link-watches');
    const linkApparel = document.getElementById('link-apparel');

    // 2. Kapim elementët e medias (Video dhe Imazhet)
    const defaultMedia = document.getElementById('media-default');
    const watchesMedia = document.getElementById('media-watches');
    const apparelMedia = document.getElementById('media-apparel');

    // Funksion për të hequr klasën 'active' nga të gjitha
    function removeActiveClasses() {
        defaultMedia.classList.remove('active');
        watchesMedia.classList.remove('active');
        apparelMedia.classList.remove('active');
    }

    // Funksion për të kthyer gjendjen fillestare (Video)
    function resetView() {
        removeActiveClasses();
        defaultMedia.classList.add('active');
    }

    // --- NGJARJET (EVENTS) ---

    // Hover mbi Watches
    linkWatches.addEventListener('mouseenter', () => {
        removeActiveClasses();
        watchesMedia.classList.add('active');
    });

    // Largimi nga Watches
    linkWatches.addEventListener('mouseleave', resetView);


    // Hover mbi Apparel
    linkApparel.addEventListener('mouseenter', () => {
        removeActiveClasses();
        apparelMedia.classList.add('active');
    });

    // Largimi nga Apparel
    linkApparel.addEventListener('mouseleave', resetView);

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

    //ANIMATIONS
    
    // Motori i lehtë i Animacionit
    document.addEventListener("DOMContentLoaded", function() {
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                // Kur elementi futet në ekran
                if (entry.isIntersecting) {
                    entry.target.classList.add('active'); // Shto klasën që e bën të dukshme
                }
            });
        }, {
            threshold: 0.1 // Aktivizohet kur 10% e elementit duket në ekran
        });

        // Gjej të gjithë elementët me klasën 'reveal' dhe vëzhgoji
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    });

    //SEKSIONI I CART ICON
    document.addEventListener("DOMContentLoaded", function() {
    
        // ... kodet e tjera që ke aty për menynë mobile etj ...
    
        // =========================================
        // HAPJA E FAQES CART NGA IKONA E MENUSË (GLOBALE)
        // =========================================
        const navCartIcon = document.querySelector('.cart-icon');
    
        if (navCartIcon) {
            navCartIcon.style.cursor = "pointer";
            navCartIcon.addEventListener('click', function() {
                window.location.href = 'cart.html';
            });
        }
    
    });

    //SEKSIONI PER TE BERE VIDEON TE LUAJ
    document.addEventListener("DOMContentLoaded", function() {
        var video = document.getElementById("media-default");
        
        if(video) {
            // 1. Sigurohemi 100% që është mute (Opera e kërkon këtë)
            video.muted = true;
            
            // 2. Provo ta luash
            var attemptPlay = function() {
                video.play().then(() => {
                    console.log("Video po luan me sukses!");
                }).catch(error => {
                    console.log("Opera/Browser e bllokoi videon. Po provojmë prapë...");
                    // Nëse dështon, provojmë prapë pas 1 sekonde
                    setTimeout(() => {
                        video.muted = true;
                        video.play();
                    }, 1000);
                });
            };
            
            attemptPlay();

            // 3. Sigurohu që luan edhe nëse faqja vjen nga Cache
            window.addEventListener('load', attemptPlay);
            
            // 4. Fallback për Mobile/Tablet low-power mode: 
            // Nëse preket ekrani kudo, nise videon (kjo funksionon gjithmonë)
            document.body.addEventListener('touchstart', function() {
                if (video.paused) {
                    video.play();
                }
            }, { once: true });
             document.body.addEventListener('click', function() {
                if (video.paused) {
                    video.play();
                }
            }, { once: true });
        }
    });



//Apparel Page

    // Gjejmë të gjithë rrathët e ngjyrave
    const colorDots = document.querySelectorAll('.color-dot');

    colorDots.forEach(dot => {
        dot.addEventListener('click', function(e) {
            // 1. Ndalojmë hapjen e linkut kur klikohet rrethi
            e.preventDefault();
            e.stopPropagation();

            // 2. Gjejmë kartën specifike
            const productCard = this.closest('.product-card');
            
            // 3. Gjejmë fotot Front dhe Back
            const imgFront = productCard.querySelector('.img-front');
            const imgBack = productCard.querySelector('.img-back');

            // 4. Marrim linket e reja nga "data-front" dhe "data-back"
            const newFrontSrc = this.getAttribute('data-front');
            const newBackSrc = this.getAttribute('data-back');

            // 5. Ndërrojmë fotot
            imgFront.src = newFrontSrc;
            imgBack.src = newBackSrc;

            // 6. Rregullojmë rrethin aktiv
            const siblingDots = productCard.querySelectorAll('.color-dot');
            siblingDots.forEach(d => d.classList.remove('active'));
            this.classList.add('active');
        });    
    });

    
    document.addEventListener("DOMContentLoaded", function() {

        // ... kodet e tjera që ke aty ...
    
        // =========================================
        // FUNKSIONI GLOBAL PËR NUMRIN NË SHPORTË
        // =========================================
        function updateGlobalCartCount() {
            // 1. Merr shportën nga memoria
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            
            // 2. Gjej elementin e numrit (badge)
            const badge = document.getElementById('cart-count-badge');
    
            if (badge) {
                // 3. Llogarit sasinë totale (jo thjesht numrin e produkteve unike)
                // P.sh., nëse ke 2 orë të njëjta, llogaritet si 2.
                let totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
                
                // 4. Përditëso numrin në ekran
                badge.innerText = totalQuantity;
            }
        }
    
        // Thirr funksionin sapo hapet faqja (që të tregojë numrin e saktë)
        updateGlobalCartCount();
    
    });