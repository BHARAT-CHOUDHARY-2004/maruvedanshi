document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Mobile Menu Toggle ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Toggle hamburger icon animation
            const icon = mobileMenu.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
        
        // Close menu when a link is clicked
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenu.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = mobileMenu.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            }
        });
    }

    // --- 2. Navbar Scroll Transformation ---
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // --- 3. Hero Banner Slider ---
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroDots = document.querySelectorAll('.hero-dot');
    let activeHeroSlide = 0;

    if (heroSlides.length > 1) {
        setInterval(() => {
            heroSlides[activeHeroSlide].classList.remove('is-active');
            if (heroDots[activeHeroSlide]) {
                heroDots[activeHeroSlide].classList.remove('is-active');
            }

            activeHeroSlide = (activeHeroSlide + 1) % heroSlides.length;

            heroSlides[activeHeroSlide].classList.add('is-active');
            if (heroDots[activeHeroSlide]) {
                heroDots[activeHeroSlide].classList.add('is-active');
            }
        }, 4500);
    }

    // --- 4. Dynamic Product Size and Price Selector ---
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const pills = card.querySelectorAll('.size-pill');
        const priceValue = card.querySelector('.price-value');
        const orderBtn = card.querySelector('.whatsapp-order-btn');
        const productImg = card.querySelector('.product-img');
        
        pills.forEach(pill => {
            pill.addEventListener('click', function() {
                // Remove active class from siblings
                pills.forEach(p => p.classList.remove('active'));
                
                // Add active class to clicked pill
                this.classList.add('active');
                
                // Extract size and price data
                const size = this.getAttribute('data-size');
                const price = this.getAttribute('data-price');
                const image = this.getAttribute('data-image');
                
                // Update pricing UI element
                if (priceValue) {
                    priceValue.textContent = `₹${price}`;
                }

                // Smoothly swap product image for selected quantity
                if (productImg && image && productImg.getAttribute('src') !== image) {
                    productImg.classList.add('is-changing');
                    productImg.setAttribute('alt', `${orderBtn?.getAttribute('data-product') || 'तेल'} ${size}`);

                    setTimeout(() => {
                        productImg.onload = () => productImg.classList.remove('is-changing');
                        productImg.onerror = () => productImg.classList.remove('is-changing');
                        productImg.setAttribute('src', image);
                    }, 140);
                }
                
                // Update Order Button attributes
                if (orderBtn) {
                    orderBtn.setAttribute('data-size', size);
                    orderBtn.setAttribute('data-price', price);
                }
            });
        });
    });

    // --- 5. Handle Direct WhatsApp Product Ordering ---
    const orderButtons = document.querySelectorAll('.whatsapp-order-btn');
    orderButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const product = this.getAttribute('data-product');
            const size = this.getAttribute('data-size');
            const price = this.getAttribute('data-price');
            
            // Build Whatsapp message
            const message = `नमस्ते मरूवेदांशी,%0A%0Aमैं आपकी वेबसाइट से ऑर्डर करना चाहता हूँ:%0A🛍️ *उत्पाद:* ${product}%0A📦 *साइज:* ${size}%0A💰 *कीमत:* ₹${price}%0A%0Aकृपया डिलीवरी की प्रक्रिया आगे बढ़ाएं। धन्यवाद!`;
            
            // Open in WhatsApp
            window.open(`https://wa.me/919549317894?text=${message}`, '_blank');
        });
    });

    // --- 6. WhatsApp Contact & Inquiry Form Handler ---
    const whatsappForm = document.getElementById('whatsappForm');

    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const oilType = document.getElementById('oilType').value.trim();
            const userMessage = document.getElementById('message').value.trim();
            
            if(name === "" || oilType === "" || userMessage === "") {
                alert("कृपया सभी आवश्यक जानकारी भरें!");
                return;
            }

            // Beautifully formatted inquiry message
            const message = `नमस्ते मरूवेदांशी,%0A%0A*वेबसाइट से नया ऑर्डर/पूछताछ आई है:*%0A👤 *नाम:* ${name}%0A🛢️ *तेल का प्रकार:* ${oilType}%0A📍 *ऑर्डर विवरण / पता:* ${userMessage}%0A%0Aकृपया जल्द ही संपर्क करें।`;
            
            // Open WhatsApp
            window.open(`https://wa.me/919549317894?text=${message}`, '_blank');
        });
    }
});
