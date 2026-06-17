// Main JavaScript for El Aziz Moslem Store

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. SHOPPING CART MANAGEMENT
    // ----------------------------------------------------
    let cart = JSON.parse(localStorage.getItem('elaziz_cart')) || [
        { id: '1', name: 'Kurta Al-Fatih Linen Emerald', price: 485000, quantity: 1 },
        { id: '2', name: 'Sajadah Travel Velvet Rose', price: 185000, quantity: 1 }
    ];

    const updateCartBadges = () => {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const badges = document.querySelectorAll('.cart-badge');
        badges.forEach(badge => {
            badge.textContent = totalItems;
            if (totalItems === 0) {
                badge.classList.add('hidden');
            } else {
                badge.classList.remove('hidden');
            }
        });
    };

    const addToCart = (product) => {
        const existingItem = cart.find(item => item.name === product.name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem('elaziz_cart', JSON.stringify(cart));
        updateCartBadges();
        showNotification(`${product.name} telah ditambahkan ke keranjang belanja.`);
    };

    // Initialize badges
    updateCartBadges();

    // Event listeners for "Add to Cart" buttons
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-add-to-cart');
        if (btn) {
            e.preventDefault();
            const name = btn.getAttribute('data-name');
            const price = parseInt(btn.getAttribute('data-price'), 10);
            addToCart({ name, price });

            // Micro-animation check mark
            const icon = btn.querySelector('.material-symbols-outlined');
            if (icon) {
                const originalIconText = icon.textContent;
                icon.textContent = 'check_circle';
                btn.classList.add('bg-secondary');
                setTimeout(() => {
                    icon.textContent = originalIconText;
                    btn.classList.remove('bg-secondary');
                }, 2000);
            }
        }
    });

    // ----------------------------------------------------
    // 2. MOBILE NAVIGATION DRAWER
    // ----------------------------------------------------
    const burgerBtn = document.getElementById('btn-mobile-menu');
    const sideNav = document.getElementById('side-nav');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const closeSideNavBtn = document.getElementById('btn-close-sidenav');

    const openDrawer = () => {
        if (sideNav) sideNav.classList.remove('-translate-x-full');
        if (mobileOverlay) {
            mobileOverlay.classList.remove('opacity-0', 'pointer-events-none');
            mobileOverlay.classList.add('opacity-100');
        }
    };

    const closeDrawer = () => {
        if (sideNav) sideNav.classList.add('-translate-x-full');
        if (mobileOverlay) {
            mobileOverlay.classList.remove('opacity-100');
            mobileOverlay.classList.add('opacity-0', 'pointer-events-none');
        }
    };

    if (burgerBtn) burgerBtn.addEventListener('click', openDrawer);
    if (closeSideNavBtn) closeSideNavBtn.addEventListener('click', closeDrawer);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeDrawer);

    // ----------------------------------------------------
    // 3. PRODUCT DETAIL GALLERY SWITCHER & SIZE SELECTION
    // ----------------------------------------------------
    const mainImg = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.gallery-thumb');

    if (thumbnails.length > 0 && mainImg) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                const newSrc = thumb.getAttribute('src');
                const newAlt = thumb.getAttribute('alt');
                mainImg.setAttribute('src', newSrc);
                mainImg.setAttribute('alt', newAlt);

                // Highlight active thumbnail border
                thumbnails.forEach(t => t.parentElement.classList.remove('border-primary'));
                thumb.parentElement.classList.add('border-primary');
            });
        });
    }

    // Size Selection Console Log or State
    const sizeRadios = document.querySelectorAll('input[name="size"]');
    sizeRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const sizeSpan = e.target.nextElementSibling;
            if (sizeSpan) {
                console.log(`Selected size: ${sizeSpan.textContent}`);
            }
        });
    });

    // ----------------------------------------------------
    // 4. RESELLER FORM VALIDATION & SUBMISSION
    // ----------------------------------------------------
    const resellerForm = document.getElementById('reseller-form');
    if (resellerForm) {
        resellerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = resellerForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = "MENGIRIM...";
            submitBtn.disabled = true;

            setTimeout(() => {
                showNotification("Pendaftaran Berhasil! Tim kami akan menghubungi Anda melalui WhatsApp dalam 1x24 jam.");
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
                resellerForm.reset();
            }, 1500);
        });
    }

    // ----------------------------------------------------
    // 5. TOAST NOTIFICATION UTILITY
    // ----------------------------------------------------
    const showNotification = (message) => {
        // Check if container exists, if not create
        let toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            toastContainer.className = 'fixed bottom-24 md:bottom-8 left-1/2 transform -translate-x-1/2 z-[100] flex flex-col gap-2';
            document.body.appendChild(toastContainer);
        }

        const toast = document.createElement('div');
        toast.className = 'bg-primary text-white font-semibold text-sm px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-up';
        toast.innerHTML = `
            <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
            <span>${message}</span>
        `;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('opacity-0', 'transition-opacity', 'duration-500');
            setTimeout(() => {
                toast.remove();
            }, 500);
        }, 3000);
    };

    // ----------------------------------------------------
    // 6. SCROLL ANIMATION OBSERVER
    // ----------------------------------------------------
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-slide-up');
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // ----------------------------------------------------
    // 7. CATALOG FILTER LOGIC (SIMPLE MOCK)
    // ----------------------------------------------------
    const catalogSearchInput = document.getElementById('catalog-search');
    const productCards = document.querySelectorAll('.product-card-item');

    if (catalogSearchInput && productCards.length > 0) {
        catalogSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            let visibleCount = 0;
            
            productCards.forEach(card => {
                const title = card.querySelector('.product-title').textContent.toLowerCase();
                const category = card.querySelector('.product-category').textContent.toLowerCase();
                
                if (title.includes(query) || category.includes(query)) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            const countDisplay = document.getElementById('catalog-count-display');
            if (countDisplay) {
                countDisplay.textContent = visibleCount;
            }
        });
    }
});
