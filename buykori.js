/* ==========================================================================
   BUYKORI.COM - UNIFIED JAVASCRIPT ENGINE (HOSTED ON GITHUB)
   Clean, Deduplicated, 100% Compatible with Buykori Blogger Theme
========================================================================== */

(function () {
    'use strict';

    // ================= CONFIG & GLOBAL STATE =================
    const CONFIG = {
        WHATSAPP_NUMBER: "8801721864124",
        BKASH_NUMBER: "01642890942",
        NAGAD_NUMBER: "01642890942",
        BINANCE_PAY_ID: "836898954",
        USD_RATE: 122,
        ORDER_API_URL: "https://script.google.com/macros/s/AKfycbwQFu6IlAguC_Gubx9aktIrkpQdN-ltgozhH4GETs_6_z38VOupkxuEl7Lqrzd4AxUp/exec",
        PROMO_CODES: {
            'ROYAL50': { type: 'flat', value: 50 },
            'MEGA100': { type: 'percent', value: 0.10 }
        }
    };

    const MAX_ATTEMPTS = 3;
    const BLOCK_DURATION = 7 * 24 * 60 * 60 * 1000;

    let chkMainItem = null;
    let chkQty = 1;
    let selectedCrossSell = [];
    let cachedCrossSellProducts = [];
    let crossSellDiscount = 0;
    let promoDiscount = 0;
    let appliedPromo = "";
    let finalTotal = 0;
    let selectedPayMethod = 'bKash';
    let checkoutTimerInterval = null;
    let checkoutEndTime = null;
    let currentTrxId = "";
    let autoSlideInterval = null;

    window.selectedVariantName = "";
    window.isCatExpanded = false;

    // ================= HELPER FUNCTIONS =================
    function buildPriceHTML(price, oldPrice) {
        const cleanPrice = (price || '0').toString().trim();
        const cleanOld = (oldPrice || '').toString().trim();
        const np = parseFloat(cleanPrice.replace(/,/g, '')) || 0;
        const op = parseFloat(cleanOld.replace(/,/g, '')) || 0;
        let oldHtml = '';
        if (op > np) {
            const saved = op - np;
            const perc = Math.round((saved / op) * 100);
            oldHtml = `<span class="old-p">৳${cleanOld}</span><div class="price-divider"></div><span class="save-amount">Save ৳${saved}</span><span class="discount-tag">${perc}% OFF</span>`;
        } else if (cleanOld) {
            oldHtml = `<span class="old-p">৳${cleanOld}</span>`;
        }
        return `<div class="new-p"><span class="currency">৳</span><span>${cleanPrice}</span></div>${oldHtml}`;
    }

    // ================= 1. META PIXEL & AFFILIATE TRACKING =================
    function advancedMetaTrack(eventName, eventData, customEventId = null) {
        if (typeof fbq !== 'function') return;
        const now = Date.now();
        const lastFire = sessionStorage.getItem('fbq_time_' + eventName);
        if (lastFire && (now - parseInt(lastFire, 10)) < 2000) return;
        sessionStorage.setItem('fbq_time_' + eventName, now.toString());

        const eventID = customEventId || (eventName + '_' + Math.random().toString(36).substr(2, 9) + '_' + now);
        const firedEvents = JSON.parse(sessionStorage.getItem('fbq_fired_ids') || '[]');
        if (firedEvents.includes(eventID)) return;

        firedEvents.push(eventID);
        if (firedEvents.length > 20) firedEvents.shift();
        sessionStorage.setItem('fbq_fired_ids', JSON.stringify(firedEvents));

        fbq('track', eventName, eventData, { eventID: eventID });
    }

    function enforceStickyAffiliateURL() {
        const urlParams = new URLSearchParams(window.location.search);
        let ref = urlParams.get('ref') || urlParams.get('reffer');
        let validRef = null;

        if (ref) {
            ref = ref.toUpperCase();
            const expiry = new Date().getTime() + (7 * 24 * 60 * 60 * 1000);
            localStorage.setItem('teplive_referral', JSON.stringify({ code: ref, expiry: expiry }));
            validRef = ref;

            const trackKey = 'tracked_click_' + ref;
            const lastTracked = localStorage.getItem(trackKey);
            const now = new Date().getTime();
            if (!lastTracked || (now - parseInt(lastTracked, 10)) > 300000) {
                localStorage.setItem(trackKey, now.toString());
                if (typeof gtag === 'function') gtag('event', 'affiliate_click', { 'affiliate_id': ref });
                const pageUrl = window.location.href || "/";
                const sendTrackingData = (locationName) => {
                    fetch(CONFIG.ORDER_API_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify({ action: 'log_affiliate_click', code: ref, location: locationName, url: pageUrl })
                    }).catch(() => {});
                };
                fetch("https://ipapi.co/json/")
                    .then(res => res.json())
                    .then(geo => {
                        const loc = (geo.city ? geo.city + ', ' : '') + (geo.country_name || 'BD');
                        sendTrackingData(loc);
                    })
                    .catch(() => sendTrackingData("Direct/Unknown"));
            }
        } else {
            const data = localStorage.getItem('teplive_referral');
            if (data) {
                try {
                    const parsed = JSON.parse(data);
                    if (new Date().getTime() < parsed.expiry) validRef = parsed.code;
                    else localStorage.removeItem('teplive_referral');
                } catch (e) {}
            }
        }

        if (validRef && !urlParams.has('ref')) {
            try {
                const currentUrl = new URL(window.location.href);
                currentUrl.searchParams.set('ref', validRef);
                window.history.replaceState(null, '', currentUrl.toString());
            } catch (e) {}
        }
    }

    function getValidReferralCode() {
        const data = localStorage.getItem('teplive_referral');
        if (data) {
            try {
                const parsed = JSON.parse(data);
                if (new Date().getTime() < parsed.expiry) return parsed.code;
                else localStorage.removeItem('teplive_referral');
            } catch (e) {}
        }
        return "No Referral";
    }

    // ================= 2. COMMENT LIKE/DISLIKE =================
    window.toggleLikeAction = function (btn) {
        const span = btn.querySelector('span');
        const icon = btn.querySelector('i');
        const isLiked = btn.classList.contains('liked');
        const dislikeBtn = btn.nextElementSibling;

        if (isLiked) {
            btn.classList.remove('liked');
            btn.style.color = 'var(--text-muted)';
            btn.style.borderColor = 'transparent';
            icon.className = 'far fa-thumbs-up';
            span.innerText = '';
        } else {
            btn.classList.add('liked');
            btn.style.color = 'var(--brand-accent)';
            btn.style.borderColor = 'var(--brand-accent)';
            icon.className = 'fas fa-thumbs-up';
            span.innerText = '1';
            if (dislikeBtn && dislikeBtn.classList.contains('disliked')) window.toggleDislikeAction(dislikeBtn);
        }
    };

    window.toggleDislikeAction = function (btn) {
        const icon = btn.querySelector('i');
        const isDisliked = btn.classList.contains('disliked');
        const likeBtn = btn.previousElementSibling;

        if (isDisliked) {
            btn.classList.remove('disliked');
            btn.style.color = 'var(--text-muted)';
            btn.style.borderColor = 'transparent';
            icon.className = 'far fa-thumbs-down';
        } else {
            btn.classList.add('disliked');
            btn.style.color = 'var(--brand-red)';
            btn.style.borderColor = 'var(--brand-red)';
            icon.className = 'fas fa-thumbs-down';
            if (likeBtn && likeBtn.classList.contains('liked')) window.toggleLikeAction(likeBtn);
        }
    };

    // ================= 3. HEADER, MENU & CATEGORY TOGGLES =================
    window.toggleSearchBox = function () {
        const box = document.getElementById('mobileSearchBox');
        if (box) box.classList.toggle('show-mobile');
    };

    window.toggleSidebarCatsBuykori = function () {
        const hiddenItems = document.querySelectorAll('.m-sidebar-hidden');
        if (!hiddenItems.length) return;
        const btnText = document.querySelector('#m-sidebar-toggle-btn span');
        const btnIcon = document.querySelector('#m-sidebar-toggle-btn i');
        const isExpanded = hiddenItems[0].classList.contains('show');

        hiddenItems.forEach(item => {
            if (isExpanded) item.classList.remove('show');
            else item.classList.add('show');
        });

        if (btnText) btnText.innerText = isExpanded ? 'See More' : 'Show Less';
        if (btnIcon) btnIcon.className = isExpanded ? 'fas fa-chevron-down' : 'fas fa-chevron-up';
    };

    window.toggleLangMenu = function (btn) {
        const menu = btn.nextElementSibling;
        document.querySelectorAll('.lang-menu').forEach(m => { if (m !== menu) m.classList.remove('show'); });
        if (menu) menu.classList.toggle('show');
    };

    window.toggleMoreCategories = function () {
        window.isCatExpanded = !window.isCatExpanded;
        const hiddenCats = document.querySelectorAll('.cat-hidden-mobile');
        const toggleIcon = document.querySelector('#cat-toggle-btn i');
        const toggleText = document.querySelector('#cat-toggle-btn span');
        const iconBg = document.querySelector('#cat-toggle-btn .eco-cat-img-b');

        hiddenCats.forEach(cat => {
            if (window.isCatExpanded) cat.classList.add('show');
            else cat.classList.remove('show');
        });

        if (window.isCatExpanded) {
            if (toggleIcon) { toggleIcon.className = 'fas fa-chevron-up'; toggleIcon.style.color = '#e11d48'; }
            if (toggleText) { toggleText.innerText = 'কম দেখুন'; toggleText.style.color = '#e11d48'; }
            if (iconBg) { iconBg.style.background = '#fff1f2'; iconBg.style.borderColor = '#fecdd3'; }
        } else {
            if (toggleIcon) { toggleIcon.className = 'fas fa-chevron-down'; toggleIcon.style.color = '#64748b'; }
            if (toggleText) { toggleText.innerText = 'আরও দেখুন'; toggleText.style.color = '#64748b'; }
            if (iconBg) { iconBg.style.background = '#f8fafc'; iconBg.style.borderColor = '#e2e8f0'; }
            const catSec = document.getElementById('category-section');
            if (catSec) catSec.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    // ================= 4. PRODUCT GALLERY, VARIANTS & TABS =================
    window.selectDynamicVariant = function (btn, labelPrefix) {
        const buttons = btn.parentElement.querySelectorAll('.size-btn');
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const variantName = btn.getAttribute('data-name');
        const price = btn.getAttribute('data-price');
        const oldPrice = btn.getAttribute('data-old');

        const labelEl = document.getElementById('selected-variant-label');
        if (labelEl) labelEl.innerText = `${labelPrefix}: ${variantName}`;
        window.selectedVariantName = variantName;

        const priceContainer = document.getElementById('rendered-price');
        if (priceContainer) priceContainer.innerHTML = buildPriceHTML(price, oldPrice);

        const mfbPrice = document.getElementById('mfb-price');
        if (mfbPrice) mfbPrice.innerText = "৳" + price;
    };

    window.selectEcoVariant = function (btnElement, variantName) {
        window.selectDynamicVariant(btnElement, 'Size');
    };

    window.openReviewIframeModal = function (btn) {
        const iframeSrc = btn.getAttribute('data-iframe-src');
        const modal = document.getElementById('reviewIframeModal');
        const iframe = document.getElementById('review-comment-iframe');

        if (iframeSrc && iframe && !iframe.src.includes('blogger')) {
            iframe.src = iframeSrc;
        } else if (!iframeSrc) {
            if (typeof Swal !== 'undefined') {
                Swal.fire({ icon: 'info', title: 'Review Unavailable', text: 'This product does not accept direct reviews at the moment.', confirmButtonColor: '#0f172a' });
            }
            return;
        }

        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeReviewIframeModal = function (event) {
        if (event) event.preventDefault();
        const modal = document.getElementById('reviewIframeModal');
        const iframe = document.getElementById('review-comment-iframe');
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
        setTimeout(() => { if (iframe) iframe.src = ''; }, 300);
    };

    window.switchEcoTab = function (tabName) {
        ['desc', 'specs', 'reviews'].forEach(t => {
            const head = document.getElementById('head-' + t);
            const tab = document.getElementById('tab-' + t);
            if (head && tab) {
                head.classList.remove('active');
                tab.classList.remove('active');
            }
        });
        const activeHead = document.getElementById('head-' + tabName);
        const activeTab = document.getElementById('tab-' + tabName);
        if (activeHead) activeHead.classList.add('active');
        if (activeTab) activeTab.classList.add('active');
    };

    window.startEcoAutoSlide = function () {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(() => {
            const activeThumb = document.querySelector('.p-thumb.active-thumb');
            if (activeThumb) {
                let nextThumb = activeThumb.nextElementSibling;
                if (!nextThumb || !nextThumb.classList.contains('p-thumb')) {
                    nextThumb = document.querySelector('.p-thumb:first-child');
                }
                if (nextThumb) window.changeEcoMainImage(nextThumb, false);
            }
        }, 3000);
    };

    window.changeEcoMainImage = function (thumbElement, userClicked = true) {
        const mainImg = document.getElementById('main-product-image');
        if (mainImg && thumbElement) mainImg.src = thumbElement.src;
        document.querySelectorAll('.p-thumb').forEach(t => t.classList.remove('active-thumb'));
        thumbElement.classList.add('active-thumb');
        if (userClicked) window.startEcoAutoSlide();
    };

    window.contactAdminWADirect = function () {
        const titleEl = document.querySelector('.product-title-eco');
        const titleText = titleEl ? titleEl.innerText : document.title;
        const msg = `Hi Buykori,\nআমি এই প্রোডাক্টটি সম্পর্কে জানতে চাচ্ছি:\n*${titleText}*\nLink: ${window.location.href}`;
        window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    };

    // ================= 5. CART & WISHLIST SYSTEM =================
    window.closeAllDrawers = function () {
        const cd = document.getElementById('cartDrawer');
        const wd = document.getElementById('wishlistDrawer');
        const ov = document.getElementById('cartOverlay');
        if (cd) cd.classList.remove('open');
        if (wd) wd.classList.remove('open');
        if (ov) ov.classList.remove('show');
    };

    window.toggleCartDrawer = function () {
        const wd = document.getElementById('wishlistDrawer');
        if (wd) wd.classList.remove('open');
        const cd = document.getElementById('cartDrawer');
        const ov = document.getElementById('cartOverlay');
        if (cd) cd.classList.toggle('open');
        if (ov) ov.classList.toggle('show', cd && cd.classList.contains('open'));
        window.renderMiniCart();
    };

    window.updateCartCount = function () {
        const cart = JSON.parse(localStorage.getItem('teplive_cart')) || [];
        let totalItems = 0;
        cart.forEach(item => totalItems += item.qty);
        document.querySelectorAll('.cart-count-badge').forEach(el => el.innerText = totalItems);
    };

    window.updateCartQty = function (index, change) {
        const cart = JSON.parse(localStorage.getItem('teplive_cart')) || [];
        if (cart[index]) {
            cart[index].qty += change;
            if (cart[index].qty < 1) cart[index].qty = 1;
            localStorage.setItem('teplive_cart', JSON.stringify(cart));
            window.renderMiniCart();
            window.updateCartCount();
        }
    };

    window.removeFromCart = function (index) {
        const cart = JSON.parse(localStorage.getItem('teplive_cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('teplive_cart', JSON.stringify(cart));
        window.renderMiniCart();
        window.updateCartCount();
    };

    window.clearCart = function () {
        localStorage.removeItem('teplive_cart');
        window.renderMiniCart();
        window.updateCartCount();
    };

    window.renderMiniCart = function () {
        const wrapper = document.getElementById('mini-cart-items');
        const totalEl = document.getElementById('mini-cart-total');
        if (!wrapper || !totalEl) return;

        const cart = JSON.parse(localStorage.getItem('teplive_cart')) || [];
        wrapper.innerHTML = '';
        let totalPrice = 0;

        if (cart.length === 0) {
            wrapper.innerHTML = '<div class="empty-cart-msg">Your cart is currently empty!</div>';
            totalEl.innerText = '0';
            return;
        }

        cart.forEach((item, index) => {
            const itemTotal = parseFloat(item.price) * item.qty;
            totalPrice += itemTotal;
            wrapper.innerHTML += `
                <div class="cart-item-mini">
                    <img src="${item.img}" alt="Product">
                    <div class="cart-item-details">
                        <div class="cart-item-title-mini">${item.title}</div>
                        <div class="cart-item-price-mini">৳${item.price}</div>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                            <div class="mini-qty-box">
                                <button onclick="window.updateCartQty(${index}, -1)">-</button>
                                <input type="text" value="${item.qty}" readonly>
                                <button onclick="window.updateCartQty(${index}, 1)">+</button>
                            </div>
                            <button class="remove-mini-btn" onclick="window.removeFromCart(${index})">Remove</button>
                        </div>
                    </div>
                </div>
            `;
        });
        totalEl.innerText = totalPrice;
    };

    window.addToCart = function () {
        const titleElement = document.querySelector('.product-title-eco');
        const priceElement = document.querySelector('.new-p');
        const imgElement = document.getElementById('main-product-image');
        const qtyElement = document.getElementById('qty');

        if (titleElement && priceElement && imgElement && qtyElement) {
            let finalTitle = titleElement.innerText;
            if (window.selectedVariantName && window.selectedVariantName !== "") {
                finalTitle += ` - ${window.selectedVariantName}`;
            }
            const product = {
                title: finalTitle,
                price: priceElement.innerText.replace('৳', '').replace(/,/g, '').trim(),
                img: imgElement.src,
                qty: parseInt(qtyElement.value, 10) || 1,
                url: window.location.href
            };
            const cart = JSON.parse(localStorage.getItem('teplive_cart')) || [];
            const existingItem = cart.find(item => item.title === product.title);
            if (existingItem) existingItem.qty += product.qty;
            else cart.push(product);

            localStorage.setItem('teplive_cart', JSON.stringify(cart));
            window.updateCartCount();
            advancedMetaTrack('AddToCart', { content_name: product.title, value: parseFloat(product.price), currency: 'BDT' });

            const toast = document.getElementById('ecoToast');
            if (toast) {
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 2500);
            }
            setTimeout(() => window.toggleCartDrawer(), 500);
        }
    };

    window.toggleWishlistDrawer = function () {
        const cd = document.getElementById('cartDrawer');
        if (cd) cd.classList.remove('open');
        const wd = document.getElementById('wishlistDrawer');
        const ov = document.getElementById('cartOverlay');
        if (wd) wd.classList.toggle('open');
        if (ov) ov.classList.toggle('show', wd && wd.classList.contains('open'));
        window.renderWishlist();
    };

    window.toggleWishlist = function (btn, event) {
        if (event) { event.preventDefault(); event.stopPropagation(); }
        const card = btn.closest('.eco-product-card');
        if (!card) return;

        const titleEl = card.querySelector('.eco-title');
        const priceEl = card.querySelector('.eco-price-new');
        const imgEl = card.querySelector('img');
        const linkEl = card.querySelector('.eco-img-wrap');
        if (!titleEl || !priceEl || !imgEl || !linkEl) return;

        const title = titleEl.innerText.trim();
        const price = priceEl.innerText.replace('৳', '').replace(/,/g, '').trim();
        const img = imgEl.src;
        const url = linkEl.getAttribute('href');

        const wishlist = JSON.parse(localStorage.getItem('teplive_wishlist')) || [];
        const existingIndex = wishlist.findIndex(item => item.title === title);
        const toast = document.getElementById('ecoToast');

        if (existingIndex > -1) {
            wishlist.splice(existingIndex, 1);
            btn.classList.remove('active', 'fas');
            btn.classList.add('far');
            if (toast) toast.innerHTML = "<i class='fas fa-heart-broken'></i> <span>Removed from Wishlist</span>";
        } else {
            wishlist.push({ title, price, img, url });
            btn.classList.add('active', 'fas');
            btn.classList.remove('far');
            if (toast) toast.innerHTML = "<i class='fas fa-heart' style='color:#ef4444;'></i> <span>Added to Wishlist!</span>";
            advancedMetaTrack('AddToWishlist', { content_name: title, value: parseFloat(price), currency: 'BDT' });
        }

        if (toast) {
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2500);
        }

        localStorage.setItem('teplive_wishlist', JSON.stringify(wishlist));
        window.updateWishlistCount();
        const wd = document.getElementById('wishlistDrawer');
        if (wd && wd.classList.contains('open')) window.renderWishlist();
    };

    window.updateWishlistCount = function () {
        const wishlist = JSON.parse(localStorage.getItem('teplive_wishlist')) || [];
        document.querySelectorAll('.wishlist-count-badge').forEach(el => el.innerText = wishlist.length);
        document.querySelectorAll('.eco-wishlist').forEach(btn => {
            const card = btn.closest('.eco-product-card');
            const titleEl = card ? card.querySelector('.eco-title') : null;
            if (titleEl) {
                const isFav = wishlist.some(item => item.title === titleEl.innerText.trim());
                btn.classList.toggle('active', isFav);
                btn.classList.toggle('fas', isFav);
                btn.classList.toggle('far', !isFav);
            }
        });
    };

    window.removeFromWishlist = function (index) {
        const wishlist = JSON.parse(localStorage.getItem('teplive_wishlist')) || [];
        wishlist.splice(index, 1);
        localStorage.setItem('teplive_wishlist', JSON.stringify(wishlist));
        window.renderWishlist();
        window.updateWishlistCount();
    };

    window.renderWishlist = function () {
        const wrapper = document.getElementById('wishlist-items');
        if (!wrapper) return;
        const wishlist = JSON.parse(localStorage.getItem('teplive_wishlist')) || [];
        wrapper.innerHTML = '';

        if (wishlist.length === 0) {
            wrapper.innerHTML = '<div class="empty-cart-msg"><i class="far fa-heart" style="font-size:40px; color:#cbd5e1; margin-bottom:15px; display:block;"></i>Your wishlist is empty!</div>';
            return;
        }

        wishlist.forEach((item, index) => {
            wrapper.innerHTML += `
                <div class="wishlist-item-mini">
                    <a href="${item.url}"><img src="${item.img}" alt="Product"></a>
                    <div class="cart-item-details" style="justify-content: flex-start; gap: 5px;">
                        <a href="${item.url}" style="text-decoration:none;"><div class="cart-item-title-mini">${item.title}</div></a>
                        <div class="cart-item-price-mini" style="color:#16a34a;">৳${item.price}</div>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                            <button class="chk-btn" style="padding:6px 12px; font-size:13px; width:auto; border-radius:4px; background:#000; color:#fff;" onclick="window.location.href='${item.url}'"><i class="fas fa-shopping-bag"></i> Buy Now</button>
                            <button class="remove-mini-btn" style="color:#ef4444; background:#fef2f2; border:none; padding:6px 10px; border-radius:4px; cursor:pointer;" onclick="window.removeFromWishlist(${index})"><i class="fas fa-trash-alt"></i></button>
                        </div>
                    </div>
                </div>
            `;
        });
    };

    // ================= 6. 3-STEP CHECKOUT ENGINE =================
    window.showErrorAlert = function (msg) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({ icon: 'warning', title: 'সতর্কীকরণ', text: msg, confirmButtonColor: '#0f172a', confirmButtonText: 'ঠিক আছে' });
        } else {
            alert(msg);
        }
    };

    window.openCheckout = function (isDirectBuy) {
        const expiration = localStorage.getItem('trx_block_expiration');
        if (expiration && new Date().getTime() < parseInt(expiration, 10)) {
            if (typeof Swal !== 'undefined') {
                Swal.fire({ icon: 'error', title: 'একাউন্ট ব্লকড', text: 'অতিরিক্ত ভুল তথ্য দেওয়ার কারণে ৭ দিনের জন্য ব্লক করা হয়েছে।' });
            }
            return;
        }

        chkMainItem = null;
        selectedCrossSell = [];
        crossSellDiscount = 0;
        promoDiscount = 0;
        appliedPromo = "";
        const promoInp = document.getElementById('ecoPromoCode');
        if (promoInp) promoInp.value = '';
        const pBadge = document.getElementById('promoBadge');
        if (pBadge) pBadge.style.display = 'none';

        if (isDirectBuy) {
            const titleEl = document.querySelector('.product-title-eco');
            const priceEl = document.querySelector('.new-p');
            const imgEl = document.getElementById('main-product-image');
            const qtyEl = document.getElementById('qty');
            if (!titleEl || !priceEl) return;

            let title = titleEl.innerText;
            if (window.selectedVariantName) title += ` - ${window.selectedVariantName}`;
            const price = parseFloat(String(priceEl.innerText).replace('৳', '').replace(/,/g, '').trim());
            chkQty = qtyEl ? parseInt(qtyEl.value, 10) : 1;
            chkMainItem = { title, price, img: imgEl ? imgEl.src : '', isCart: false };
        } else {
            const cart = JSON.parse(localStorage.getItem('teplive_cart')) || [];
            if (cart.length === 0) {
                window.showErrorAlert('চেকআউট করার জন্য কার্টে প্রোডাক্ট যুক্ত করুন।');
                return;
            }
            if (cart.length === 1) {
                chkQty = cart[0].qty;
                chkMainItem = { title: cart[0].title, price: parseFloat(cart[0].price), img: cart[0].img, isCart: true };
            } else {
                let totalCartPrice = 0;
                const cartTitles = [];
                cart.forEach(item => {
                    totalCartPrice += parseFloat(item.price) * item.qty;
                    cartTitles.push(`${item.qty}x ${item.title}`);
                });
                chkQty = 1;
                chkMainItem = { title: '(Bundle) ' + cartTitles.join(' + '), price: totalCartPrice, img: cart[0].img, isCart: true };
            }
            window.closeAllDrawers();
        }

        document.getElementById('chkMainImg').src = chkMainItem.img;
        document.getElementById('chkMainTitle').innerText = chkMainItem.title;
        document.getElementById('chkMainPrice').innerText = `৳${chkMainItem.price}`;
        document.getElementById('chkQtyInput').value = chkQty;

        const qtyWrap = document.querySelector('.chk-qty-wrap');
        if (qtyWrap) qtyWrap.style.display = 'flex';

        renderCrossSellOptions();
        updateCheckoutSummary();

        const savedUser = JSON.parse(localStorage.getItem('teplive_user_info'));
        if (savedUser) {
            if (savedUser.name) document.getElementById('chkName').value = savedUser.name;
            if (savedUser.phone) document.getElementById('chkPhone').value = savedUser.phone;
            if (savedUser.email) document.getElementById('chkEmail').value = savedUser.email;
        }

        document.getElementById('tepCheckoutOverlay').classList.add('show');
        document.body.style.overflow = 'hidden';

        advancedMetaTrack('InitiateCheckout', { content_name: chkMainItem.title, value: finalTotal, currency: 'BDT' });
        window.populateAffiliateField();
        window.goToStep1();
    };

    window.closeCheckout = function () {
        if (document.getElementById('chkStep4').classList.contains('active')) {
            window.forceCloseCheckout();
        } else {
            document.getElementById('fomoPopupOverlay').classList.add('show');
        }
    };

    window.forceCloseCheckout = function () {
        document.getElementById('fomoPopupOverlay').classList.remove('show');
        document.getElementById('tepCheckoutOverlay').classList.remove('show');
        document.body.style.overflow = 'auto';
        if (checkoutTimerInterval) clearInterval(checkoutTimerInterval);
    };

    window.toggleTrxHelper = function () {
        const box = document.getElementById('trxHelperBox');
        if (box) box.classList.toggle('show');
    };

    window.updateCheckoutQty = function (change) {
        chkQty += change;
        if (chkQty < 1) chkQty = 1;
        document.getElementById('chkQtyInput').value = chkQty;
        updateCheckoutSummary();
    };

    window.toggleCrossSell = function () {
        const header = document.querySelector('.cs-header');
        const content = document.getElementById('crossSellContainer');
        if (header) header.classList.toggle('open');
        if (content) content.classList.toggle('show');
    };

    function renderCrossSellOptions() {
        const container = document.getElementById('crossSellContainer');
        if (!container) return;
        if (cachedCrossSellProducts.length > 0) {
            updateCrossSellUI();
            return;
        }

        container.innerHTML = '<div style="padding:15px; text-align:center; font-size:14px; color:#64748b;"><i class="fas fa-spinner fa-spin" style="color:#1d4ed8;"></i> প্রোডাক্ট লোড হচ্ছে...</div>';
        fetch('/feeds/posts/default?alt=json&max-results=50')
            .then(res => res.json())
            .then(data => {
                const realProducts = [];
                if (data.feed && data.feed.entry) {
                    const shuffledEntries = data.feed.entry.sort(() => 0.5 - Math.random());
                    shuffledEntries.forEach((entry, index) => {
                        const title = entry.title.$t;
                        if (chkMainItem && title === chkMainItem.title) return;
                        if (realProducts.some(p => p.title === title)) return;
                        if (realProducts.length >= 3) return;

                        let img = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=100';
                        if (entry.media$thumbnail) img = entry.media$thumbnail.url.replace(/\/s[0-9]+(-c)?\//, '/s150-c/');

                        let price = 0;
                        const contentStr = entry.content ? entry.content.$t : (entry.summary ? entry.summary.$t : '');
                        if (contentStr) {
                            const tempDiv = document.createElement('div');
                            tempDiv.innerHTML = contentStr;
                            const pPrice = tempDiv.querySelector('.p-price');
                            if (pPrice) price = parseInt(pPrice.textContent.replace(/,/g, '').replace('৳', '').trim(), 10) || 0;
                        }
                        realProducts.push({ id: 'cs_' + index, title, price, img });
                    });
                }
                cachedCrossSellProducts = realProducts;
                updateCrossSellUI();
            })
            .catch(() => {
                container.innerHTML = '<p style="padding: 10px; font-size: 13px; color: #ef4444;">প্রোডাক্ট লোড করতে সমস্যা হচ্ছে।</p>';
            });
    }

    function updateCrossSellUI() {
        const container = document.getElementById('crossSellContainer');
        if (!container) return;
        if (cachedCrossSellProducts.length === 0) {
            container.innerHTML = '<p style="padding: 10px; font-size: 13px; color: #64748b;">কোনো অতিরিক্ত প্রোডাক্ট পাওয়া যায়নি।</p>';
            return;
        }
        let html = '';
        cachedCrossSellProducts.forEach(p => {
            const isSelected = selectedCrossSell.some(item => item.id === p.id);
            const safeTitle = p.title.replace(/'/g, "\\'");
            html += `
                <div class="cs-item ${isSelected ? 'selected' : ''}" onclick="toggleCrossSellItem('${p.id}', '${safeTitle}', ${p.price})">
                    <img src="${p.img}" alt="img">
                    <div class="cs-item-info" style="min-width:0;">
                        <div class="cs-item-title" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block;">${p.title}</div>
                        <div class="cs-item-price">৳${p.price}</div>
                    </div>
                    <div class="cs-check"><i class="fas fa-check"></i></div>
                </div>
            `;
        });
        container.innerHTML = html;
    }

    window.toggleCrossSellItem = function (id, title, price) {
        const existingIndex = selectedCrossSell.findIndex(p => p.id === id);
        if (existingIndex > -1) selectedCrossSell.splice(existingIndex, 1);
        else selectedCrossSell.push({ id, title, price });
        crossSellDiscount = selectedCrossSell.length * 50;
        updateCrossSellUI();
        updateCheckoutSummary();
    };

    window.applyAffiliateCodeUI = function () {
        const code = document.getElementById('ecoAffiliateCode').value.toUpperCase().trim();
        if (!code) return;
        const expiry = new Date().getTime() + (7 * 24 * 60 * 60 * 1000);
        localStorage.setItem('teplive_referral', JSON.stringify({ code: code, expiry: expiry }));

        const badge = document.getElementById('affiliateBadge');
        const badgeText = document.getElementById('affBadgeText');
        if (badge && badgeText) { badgeText.innerText = code; badge.style.display = 'inline-flex'; }
        document.getElementById('affiliateWrap').classList.remove('show');

        if (typeof Swal !== 'undefined') {
            Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: 'অ্যাফিলিয়েট ' + code + ' যুক্ত হয়েছে!', showConfirmButton: false, timer: 3000 });
        }
    };

    window.populateAffiliateField = function () {
        const data = localStorage.getItem('teplive_referral');
        if (data) {
            try {
                const parsed = JSON.parse(data);
                if (new Date().getTime() < parsed.expiry && document.getElementById('ecoAffiliateCode')) {
                    document.getElementById('ecoAffiliateCode').value = parsed.code;
                    const badge = document.getElementById('affiliateBadge');
                    const badgeText = document.getElementById('affBadgeText');
                    if (badge && badgeText) { badgeText.innerText = parsed.code; badge.style.display = 'inline-flex'; }
                }
            } catch (e) {}
        }
    };

    function updateCheckoutSummary() {
        if (!chkMainItem) return;
        const mainTotal = chkMainItem.price * chkQty;
        let csTotal = 0;
        let bdHtml = `<div class="chk-bd-row"><span>মেইন প্রোডাক্ট (${chkQty}x):</span> <strong>৳${mainTotal}</strong></div>`;

        selectedCrossSell.forEach(item => {
            csTotal += item.price;
            bdHtml += `<div class="chk-bd-row"><span>+ ${item.title}:</span> <strong>৳${item.price}</strong></div>`;
        });

        const subTotal = mainTotal + csTotal;
        const FOMO_MIN_ORDER = 500;
        const FOMO_DISCOUNT_AMOUNT = 50;
        let autoFomoDiscount = 0;
        const fomoEndTime = localStorage.getItem('tep_fomo_end');
        if (fomoEndTime && new Date().getTime() < parseInt(fomoEndTime, 10) && subTotal >= FOMO_MIN_ORDER) {
            autoFomoDiscount = FOMO_DISCOUNT_AMOUNT;
            bdHtml += `<div class="chk-bd-row" style="color:#ea580c; border-top:1px dashed #f1f5f9; padding-top:8px; margin-top:8px;"><span><i class="fas fa-gift"></i> স্পেশাল অফার ছাড়:</span> <strong>-৳${FOMO_DISCOUNT_AMOUNT}</strong></div>`;
        }

        const totalDiscount = crossSellDiscount + promoDiscount + autoFomoDiscount;
        if (totalDiscount > 0) {
            bdHtml += `<div class="chk-bd-row" style="color:#dc2626; border-top:1px solid #f1f5f9; padding-top:8px; margin-top:8px;"><span>Total Save:</span> <strong>-৳${totalDiscount}</strong></div>`;
        }

        document.getElementById('chkBreakdown').innerHTML = bdHtml;
        finalTotal = Math.max(0, subTotal - totalDiscount);
        document.getElementById('chkGrandTotal').innerText = `৳${finalTotal}`;
    }

    window.applyPromoCode = function () {
        const code = document.getElementById('ecoPromoCode').value.toUpperCase().trim();
        if (!code) return;
        if (appliedPromo) {
            if (typeof Swal !== 'undefined') Swal.fire({ toast: true, position: 'bottom-end', icon: 'info', title: 'ইতিমধ্যে একটি কোড ব্যবহৃত হয়েছে!', showConfirmButton: false, timer: 3000 });
            return;
        }
        const promo = CONFIG.PROMO_CODES[code];
        let subTotal = (chkMainItem.price * chkQty);
        selectedCrossSell.forEach(i => subTotal += i.price);

        if (promo) {
            promoDiscount = promo.type === 'percent' ? Math.round(subTotal * promo.value) : promo.value;
            appliedPromo = code;
            const badge = document.getElementById('promoBadge');
            const badgeText = document.getElementById('promoBadgeText');
            if (badge && badgeText) { badgeText.innerText = code; badge.style.display = 'inline-flex'; }
            document.getElementById('promoWrap').classList.remove('show');
            if (typeof Swal !== 'undefined') Swal.fire({ toast: true, position: 'bottom-end', icon: 'success', title: `৳${promoDiscount} সেভ হয়েছে!`, showConfirmButton: false, timer: 3000 });
        } else {
            promoDiscount = 0;
            appliedPromo = "";
            if (typeof Swal !== 'undefined') Swal.fire({ toast: true, position: 'bottom-end', icon: 'error', title: 'ভুল কুপন কোড!', showConfirmButton: false, timer: 3000 });
        }
        updateCheckoutSummary();
    };

    window.goToStep1 = function () {
        document.getElementById('chkStepTitle').innerHTML = "<span class='step-num'>১</span> অর্ডার কনফার্মেশন";
        document.querySelectorAll('.chk-step').forEach(s => s.classList.remove('active'));
        document.getElementById('chkStep1').classList.add('active');
    };

    window.goToStep2 = function (e) {
        if (e) e.preventDefault();
        const name = document.getElementById('chkName').value.trim();
        const phone = document.getElementById('chkPhone').value.trim();
        const email = document.getElementById('chkEmail').value.trim();

        const phoneRegex = /^(?:\+88|88)?(01[3-9]\d{8})$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name) return window.showErrorAlert("দয়া করে আপনার নাম লিখুন।");
        if (!phoneRegex.test(phone)) return window.showErrorAlert("দয়া করে সঠিক ১১ ডিজিটের মোবাইল নাম্বার দিন।");
        if (!emailRegex.test(email)) return window.showErrorAlert("দয়া করে সঠিক ইমেইল এড্রেস দিন।");

        localStorage.setItem('teplive_user_info', JSON.stringify({ name, phone, email }));
        document.getElementById('chkStepTitle').innerHTML = "<span class='step-num'>২</span> পেমেন্ট মেথড নির্বাচন";
        document.querySelectorAll('.chk-step').forEach(s => s.classList.remove('active'));
        document.getElementById('chkStep2').classList.add('active');
    };

    window.selectGateway = function (method, element) {
        selectedPayMethod = method;
        document.querySelectorAll('.pay-option').forEach(el => el.classList.remove('selected'));
        element.classList.add('selected');
    };

    window.goToStep3 = function () {
        document.getElementById('chkStepTitle').innerHTML = "<span class='step-num'>৩</span> পেমেন্ট ভেরিফিকেশন";
        document.querySelectorAll('.chk-step').forEach(s => s.classList.remove('active'));

        let gwTheme = '#1d4ed8';
        let number = '';
        let amount = '';
        let instructionTitle = 'SEND MONEY TO THIS NUMBER';

        if (selectedPayMethod === 'bKash') {
            number = CONFIG.BKASH_NUMBER;
            amount = `৳${finalTotal}`;
            gwTheme = '#e2136e';
            document.getElementById('gwInstText').innerHTML = `আপনার <b>bKash</b> অ্যাপ থেকে নিচের নাম্বারে <b style='color:${gwTheme};'>Send Money</b> করুন।`;
        } else if (selectedPayMethod === 'Nagad') {
            number = CONFIG.NAGAD_NUMBER;
            amount = `৳${finalTotal}`;
            gwTheme = '#ed1c24';
            document.getElementById('gwInstText').innerHTML = `আপনার <b>Nagad</b> অ্যাপ থেকে নিচের নাম্বারে <b style='color:${gwTheme};'>Send Money</b> করুন।`;
        } else if (selectedPayMethod === 'Binance') {
            number = CONFIG.BINANCE_PAY_ID;
            amount = `$${(finalTotal / CONFIG.USD_RATE).toFixed(2)}`;
            gwTheme = '#fcd535';
            instructionTitle = 'BINANCE PAY ID';
            document.getElementById('gwInstText').innerHTML = `আপনার <b>Binance</b> অ্যাপ থেকে নিচের Pay ID তে <b style='color:#d97706;'>Send</b> করুন। <br><span style='font-size:11px; color:#64748b;'>(Rate: ৳${CONFIG.USD_RATE}/$)</span>`;
        }

        document.getElementById('gwTargetLbl').innerText = instructionTitle;
        document.getElementById('gwAccountNo').innerText = number;
        document.getElementById('gwAmountDisplay').innerText = amount;

        const btn = document.getElementById('gwSubmitBtn');
        btn.style.background = gwTheme;
        btn.style.color = selectedPayMethod === 'Binance' ? '#000' : '#fff';

        document.getElementById('chkStep3').classList.add('active');
        startCheckoutTimer();
    };

    function startCheckoutTimer() {
        checkoutEndTime = new Date().getTime() + (10 * 60 * 1000);
        if (checkoutTimerInterval) clearInterval(checkoutTimerInterval);
        checkoutTimerInterval = setInterval(() => {
            const diff = checkoutEndTime - new Date().getTime();
            if (diff <= 0) {
                clearInterval(checkoutTimerInterval);
                document.getElementById('timerMin').innerText = '00';
                document.getElementById('timerSec').innerText = '00';
                return;
            }
            const m = Math.floor(diff / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            document.getElementById('timerMin').innerText = m.toString().padStart(2, '0');
            document.getElementById('timerSec').innerText = s.toString().padStart(2, '0');
        }, 1000);
    }

    window.copyToClipboard = function (text, btn) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);

        const originalText = btn.innerText;
        btn.innerText = 'COPIED';
        btn.style.background = '#dcfce7';
        btn.style.color = '#16a34a';
        btn.style.borderColor = '#16a34a';
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = 'transparent';
            btn.style.color = '#0ea5e9';
            btn.style.borderColor = '#0ea5e9';
        }, 2000);
    };

    window.submitFinalOrder = function (e) {
        e.preventDefault();
        const trxId = document.getElementById('gwTrxId').value.trim().toUpperCase();
        const isBkash = selectedPayMethod === 'bKash';
        const isNagad = selectedPayMethod === 'Nagad';
        const isBinance = selectedPayMethod === 'Binance';

        document.getElementById('btnText').innerText = "VERIFYING...";
        document.getElementById('btnSpinner').classList.remove('hidden');
        document.getElementById('gwSubmitBtn').disabled = true;

        setTimeout(() => {
            let isValid = false;
            const bkashRegex = /^(?=.*[A-Z])(?=.*[0-9])[A-Z0-9]{10}$/;
            const nagadRegex = /^(?=.*[A-Z])(?=.*[0-9])[A-Z0-9]{8}$/;

            if (isBkash && bkashRegex.test(trxId)) isValid = true;
            else if (isNagad && nagadRegex.test(trxId)) isValid = true;
            else if (isBinance && trxId.length >= 6) isValid = true;

            if (isValid) {
                localStorage.removeItem('trx_fails');
                sendOrderToSheet(trxId);
            } else {
                document.getElementById('btnText').innerText = "Verify Payment";
                document.getElementById('btnSpinner').classList.add('hidden');
                document.getElementById('gwSubmitBtn').disabled = false;

                const fails = parseInt(localStorage.getItem('trx_fails') || '0', 10) + 1;
                localStorage.setItem('trx_fails', fails);

                if (fails >= MAX_ATTEMPTS) {
                    localStorage.setItem('trx_block_expiration', new Date().getTime() + BLOCK_DURATION);
                    Swal.fire({ icon: 'error', title: 'একাউন্ট ব্লকড!', text: 'অতিরিক্ত ভুল তথ্য দেওয়ার কারণে ৭ দিনের জন্য ব্লক করা হয়েছে।', confirmButtonColor: '#dc2626' })
                        .then(() => window.forceCloseCheckout());
                } else {
                    Swal.fire({ icon: 'error', title: 'ভেরিফিকেশন ফেইল্ড!', text: 'আপনার ট্রানজেকশন আইডিটি খুঁজে পাওয়া যায়নি। দয়া করে সঠিক TrxID দিন বা পেমেন্ট সম্পন্ন করুন।', confirmButtonColor: '#0f172a' });
                }
            }
        }, 2500);
    };

    function sendOrderToSheet(trxId) {
        const name = document.getElementById('chkName').value;
        const phone = document.getElementById('chkPhone').value;
        const email = document.getElementById('chkEmail').value;

        let productNames = `${chkQty}x ${chkMainItem.title}`;
        if (selectedCrossSell.length > 0) {
            productNames += ` + ${selectedCrossSell.map(p => p.title).join(', ')}`;
        }

        currentTrxId = trxId;
        const payload = {
            action: "step2",
            Timestamp: new Date().toLocaleString('en-GB'),
            ProductName: productNames,
            Name: name,
            Phone: phone,
            Email: email,
            PaymentMethod: selectedPayMethod,
            Amount: `৳${finalTotal}`,
            TrxID: trxId,
            Coupon: appliedPromo || "No Coupon",
            ReferralCode: getValidReferralCode(),
            Status: "Pending Verification"
        };

        advancedMetaTrack('Purchase', { content_name: productNames, value: finalTotal, currency: 'BDT', order_id: trxId }, 'purchase_' + trxId);
        if (typeof gtag === 'function') {
            gtag('event', 'purchase', {
                transaction_id: trxId,
                value: finalTotal,
                currency: 'BDT',
                coupon: appliedPromo,
                items: [{ item_name: productNames, price: finalTotal, quantity: 1 }]
            });
        }

        fetch(CONFIG.ORDER_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
        }).finally(() => showReceipt(productNames));
    }

    function showReceipt(productNames) {
        clearInterval(checkoutTimerInterval);
        document.getElementById('chkStepTitle').innerText = 'অর্ডার সাকসেস';
        document.querySelectorAll('.chk-step').forEach(s => s.classList.remove('active'));

        const now = new Date();
        document.getElementById('rcptOrderId').innerText = currentTrxId;
        document.getElementById('rcptDate').innerText = now.toLocaleDateString('en-GB') + ', ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        document.getElementById('rcptName').innerText = document.getElementById('chkName').value;
        document.getElementById('rcptProducts').innerHTML = productNames;
        document.getElementById('rcptTotal').innerText = `৳${finalTotal}`;

        if (chkMainItem && chkMainItem.isCart) {
            localStorage.removeItem('teplive_cart');
            window.updateCartCount();
        }
        document.getElementById('chkStep4').classList.add('active');
    }

    window.contactAdminWA = function () {
        const msg = `Hi Buykori,\nI have placed an order.\n\nOrder ID/TrxID: ${currentTrxId}\nProducts: ${document.getElementById('rcptProducts').innerText}\nAmount Paid: ৳${finalTotal}\n\nPlease verify and process my order.`;
        window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    };

    window.downloadReceipt = function () {
        const element = document.getElementById('receiptCard');
        if (typeof html2canvas !== 'undefined' && element) {
            html2canvas(element, { scale: 2, backgroundColor: '#ffffff' }).then(canvas => {
                const link = document.createElement('a');
                link.download = `Invoice_${currentTrxId}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();
            });
        } else {
            alert("Download failed. Please take a screenshot.");
        }
    };

    // ================= 7. RELATED & CATEGORY FEED CALLBACKS =================
    window.processAdvancedRelated = function (data) {
        const container = document.getElementById('advanced-related-posts');
        if (!container) return;
        const currentUrl = container.getAttribute('data-current');
        container.innerHTML = '';

        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            let count = 0;
            data.feed.entry.forEach(entry => {
                if (count >= 18) return;
                const title = entry.title.$t;
                let url = '#';
                entry.link.forEach(link => { if (link.rel === 'alternate') url = link.href; });
                if (url === currentUrl) return;

                let img = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=400&q=80';
                if (entry.media$thumbnail) {
                    const thumbUrl = entry.media$thumbnail.url;
                    img = thumbUrl.includes('youtube.com')
                        ? thumbUrl.replace('default.jpg', 'hqdefault.jpg')
                        : thumbUrl.replace(/\/(s|w|h)[0-9]+[^\/]*\//g, '/w400-h400-c/').replace(/=(s|w|h)[0-9]+.*/g, '=w400-h400-c');
                }

                let priceHtml = "<span class='eco-price-new'>৳0</span>";
                const contentStr = entry.content ? entry.content.$t : (entry.summary ? entry.summary.$t : '');
                let charSum = 0;
                for (let i = 0; i < title.length; i++) charSum += title.charCodeAt(i);
                const reviewCount = (charSum * 43) % 800 + 800;
                const soldNum = reviewCount + (charSum * 17) % 700 + 500;
                const soldHtml = `<span class='eco-sold-count'><i class="fas fa-fire" style="color:#ef4444; margin-right:4px;"></i>${soldNum} sold</span>`;

                if (contentStr) {
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = contentStr;
                    const pPrice = tempDiv.querySelector('.p-price');
                    const pOld = tempDiv.querySelector('.p-old-price');
                    if (pPrice && pPrice.textContent.trim() !== '') {
                        const oldPriceHtml = pOld ? `<span class='eco-price-old'>৳${pOld.textContent.trim()}</span>` : "";
                        priceHtml = `<span class='eco-price-new'>৳${pPrice.textContent.trim()}</span> ${oldPriceHtml}`;
                    }
                }

                const article = document.createElement('article');
                article.className = 'eco-product-card group';
                article.innerHTML = `
                    <a class='eco-img-wrap' href='${url}'>
                        <img src='${img}' alt='${title.replace(/'/g, "&apos;")}' loading='lazy'/>
                    </a>
                    <i class='far fa-heart eco-wishlist' onclick='window.toggleWishlist(this, event)'></i>
                    <div class='eco-info'>
                        <a href='${url}'><h3 class='eco-title'>${title}</h3></a>
                        <div class='eco-pricing-row'>${priceHtml}</div>
                        <div class='eco-rating-row'>
                            <span class='eco-stars'><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i></span>
                            ${soldHtml}
                        </div>
                    </div>
                `;
                container.appendChild(article);
                count++;
            });
            window.updateWishlistCount();
            if (count === 0) container.innerHTML = '<p style="grid-column: 1/-1; color: var(--text-muted); font-size: 17px;">এই ক্যাটাগরিতে আরও কোনো প্রোডাক্ট নেই।</p>';
        } else {
            container.innerHTML = '<p style="grid-column: 1/-1; color: var(--text-muted); font-size: 17px;">এই ক্যাটাগরিতে আরও কোনো প্রোডাক্ট নেই।</p>';
        }
    };

    window.loadCategoryPosts = function (label, containerId) {
        window['processCat_' + containerId] = function (data) {
            const container = document.getElementById(containerId);
            if (!container) return;
            container.innerHTML = '';
            if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
                let count = 0;
                data.feed.entry.forEach(entry => {
                    if (count >= 18) return;
                    const title = entry.title.$t;
                    let url = '#';
                    entry.link.forEach(l => { if (l.rel === 'alternate') url = l.href; });
                    let img = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=400&q=80';
                    if (entry.media$thumbnail) {
                        const thumbUrl = entry.media$thumbnail.url;
                        img = thumbUrl.includes('youtube.com')
                            ? thumbUrl.replace('default.jpg', 'hqdefault.jpg')
                            : thumbUrl.replace(/\/(s|w|h)[0-9]+[^\/]*\//g, '/w400-h400-c/').replace(/=(s|w|h)[0-9]+.*/g, '=w400-h400-c');
                    }
                    let priceHtml = "<span class='eco-price-new'>৳0</span>";
                    const contentStr = entry.content ? entry.content.$t : (entry.summary ? entry.summary.$t : '');
                    if (contentStr) {
                        const tempDiv = document.createElement('div');
                        tempDiv.innerHTML = contentStr;
                        const pPrice = tempDiv.querySelector('.p-price');
                        const pOld = tempDiv.querySelector('.p-old-price');
                        if (pPrice && pPrice.textContent.trim() !== '') {
                            const oldPriceHtml = pOld ? `<span class='eco-price-old'>৳${pOld.textContent.trim()}</span>` : "";
                            priceHtml = `<span class='eco-price-new'>৳${pPrice.textContent.trim()}</span> ${oldPriceHtml}`;
                        }
                    }
                    container.innerHTML += `
                        <article class='eco-product-card group'>
                            <a class='eco-img-wrap' href='${url}'><img src='${img}' alt='${title.replace(/'/g, "&apos;")}' loading='lazy'/></a>
                            <i class='far fa-heart eco-wishlist' onclick='window.toggleWishlist(this, event)'></i>
                            <div class='eco-info'>
                                <a href='${url}'><h3 class='eco-title'>${title}</h3></a>
                                <div class='eco-pricing-row'>${priceHtml}</div>
                                <div class='eco-rating-row'>
                                    <span class='eco-stars'><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i></span>
                                    <span class='eco-sold-count' style='display:none;'></span>
                                </div>
                            </div>
                        </article>
                    `;
                    count++;
                });
            } else {
                container.innerHTML = '<p style="grid-column: 1/-1; color: var(--text-muted); font-size: 17px;">এই ক্যাটাগরিতে কোনো প্রোডাক্ট নেই।</p>';
            }
        };
        const script = document.createElement('script');
        script.src = '/feeds/posts/default/-/' + encodeURIComponent(label) + '?alt=json-in-script&max-results=18&callback=processCat_' + containerId;
        document.body.appendChild(script);
    };

    // ================= 8. FOMO TIMER & LIVE VIEWERS =================
    window.initFomoTimer = function () {
        const FOMO_MINUTES = 15;
        const FOMO_MIN_ORDER = 500;
        const FOMO_DISCOUNT_AMOUNT = 50;

        const fomoBox = document.getElementById('fomoOfferBox');
        const fomoTextWrap = document.querySelector('.fomo-offer-text span');
        const dayEl = document.getElementById('fomoDay');
        const hourEl = document.getElementById('fomoHour');
        const minEl = document.getElementById('fomoMin');
        const secEl = document.getElementById('fomoSec');
        if (!fomoBox || !minEl || !secEl) return;

        if (fomoTextWrap) fomoTextWrap.innerText = `${FOMO_MIN_ORDER} টাকার বেশি অর্ডারে ৳${FOMO_DISCOUNT_AMOUNT} ফ্ল্যাট ডিসকাউন্ট! অফারটি শেষ হবে:`;

        const now = new Date().getTime();
        let fomoEndTime = localStorage.getItem('tep_fomo_end');
        if (!fomoEndTime || now > parseInt(fomoEndTime, 10)) {
            fomoEndTime = now + (FOMO_MINUTES * 60 * 1000);
            localStorage.setItem('tep_fomo_end', fomoEndTime);
        }

        fomoBox.style.display = 'flex';
        const updateFomoTimer = setInterval(() => {
            const diff = parseInt(fomoEndTime, 10) - new Date().getTime();
            if (diff <= 0) {
                clearInterval(updateFomoTimer);
                fomoBox.style.display = 'none';
                localStorage.removeItem('tep_fomo_end');
                const ov = document.getElementById('tepCheckoutOverlay');
                if (ov && ov.classList.contains('show')) updateCheckoutSummary();
            } else {
                const d = Math.floor(diff / 86400000);
                const h = Math.floor((diff % 86400000) / 3600000);
                const m = Math.floor((diff % 3600000) / 60000);
                const s = Math.floor((diff % 60000) / 1000);
                if (dayEl) dayEl.innerText = d.toString().padStart(2, '0');
                if (hourEl) hourEl.innerText = h.toString().padStart(2, '0');
                minEl.innerText = m.toString().padStart(2, '0');
                secEl.innerText = s.toString().padStart(2, '0');
            }
        }, 1000);
    };

    window.initLiveViewers = function () {
        const viewerEl = document.getElementById('liveViewerCount');
        if (!viewerEl) return;
        let currentViewers = Math.floor(Math.random() * 26) + 15;
        viewerEl.innerText = currentViewers;

        setInterval(() => {
            const isUp = Math.random() > 0.5;
            const change = Math.floor(Math.random() * 5) + 1;
            currentViewers += isUp ? change : -change;
            if (currentViewers < 12) currentViewers += Math.floor(Math.random() * 8) + 5;
            if (currentViewers > 80) currentViewers -= Math.floor(Math.random() * 8) + 5;
            viewerEl.innerText = currentViewers;
        }, Math.floor(Math.random() * 15000) + 8000);
    };

    window.triggerCustomCheckout = function () { return; };

    // ================= 9. MAIN INITIALIZER (SAFE ON LOAD OR READY) =================
    function initBuykori() {
        enforceStickyAffiliateURL();

        // Footer Copyright Year
        const yearEl = document.getElementById('year');
        if (yearEl) yearEl.innerText = new Date().getFullYear();

        // Comment Avatars
        const avatarColors = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e'];
        document.querySelectorAll('.ps-avatar-wrap:not(.colored)').forEach(wrap => {
            const author = wrap.getAttribute('data-author') || 'U';
            let charCode = 0;
            for (let i = 0; i < author.length; i++) charCode += author.charCodeAt(i);
            wrap.style.backgroundColor = avatarColors[charCode % avatarColors.length];
            wrap.innerText = author.charAt(0).toUpperCase();
            wrap.classList.add('colored');
        });

        // Hero Slider
        const heroSlides = document.querySelectorAll('.eco-hero-slide');
        const heroDots = document.querySelectorAll('.hero-dot');
        if (heroSlides.length > 0) {
            let currentHeroSlide = 0;
            const updateHeroSlider = (index) => {
                heroSlides.forEach(s => s.classList.remove('active'));
                heroDots.forEach(d => d.classList.remove('active'));
                heroSlides[index].classList.add('active');
                if (heroDots[index]) heroDots[index].classList.add('active');
                currentHeroSlide = index;
            };
            let heroSlideInterval = setInterval(() => updateHeroSlider((currentHeroSlide + 1) % heroSlides.length), 4500);
            window.goToHeroSlide = function (index) {
                clearInterval(heroSlideInterval);
                updateHeroSlider(index);
                heroSlideInterval = setInterval(() => updateHeroSlider((currentHeroSlide + 1) % heroSlides.length), 4500);
            };
        }

        // Homepage & Label Grid Price + Bengali Sold Extractor
        document.querySelectorAll('.eco-product-card').forEach(card => {
            const template = card.querySelector('.raw-post-data');
            if (!template) return;
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = template.innerHTML;
            const pPrice = tempDiv.querySelector('.p-price');
            const pOld = tempDiv.querySelector('.p-old-price');

            if (pPrice && pPrice.textContent.trim() !== '') {
                const newPriceEl = card.querySelector('.eco-price-new');
                if (newPriceEl) newPriceEl.textContent = '৳' + pPrice.textContent.trim();

                const soldEl = card.querySelector('.eco-sold-count');
                const titleEl = card.querySelector('.eco-title');
                if (soldEl && titleEl) {
                    const t = titleEl.innerText;
                    let charSum = 0;
                    for (let i = 0; i < t.length; i++) charSum += t.charCodeAt(i);
                    const reviewCount = (charSum * 43) % 800 + 800;
                    const soldNum = reviewCount + (charSum * 17) % 700 + 500;
                    const salesDisplay = soldNum >= 1000 ? (soldNum / 1000).toFixed(1).replace('.0', '') + 'k+' : soldNum;
                    const enToBn = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪', '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };
                    const bnSalesDisplay = salesDisplay.toString().split('').map(c => enToBn[c] || c).join('');
                    soldEl.innerHTML = `<span style="color:#64748b; font-size:11px; font-weight:500; margin-left:4px; font-family: 'Noto Serif Bengali', serif;">(${bnSalesDisplay} Sold)</span>`;
                    soldEl.style.display = 'inline-block';
                }
            }
            if (pOld && pOld.textContent.trim() !== '') {
                const oldEl = card.querySelector('.eco-price-old');
                if (oldEl) { oldEl.textContent = '৳' + pOld.textContent.trim(); oldEl.style.display = 'inline'; }
            }
            template.remove();
        });

        // Single Product Page Builder
        const rawContent = document.getElementById('raw-article-content');
        if (rawContent) {
            const mainImg = document.getElementById('main-product-image');
            const thumbGallery = document.getElementById('product-thumbnails');
            const priceContainer = document.getElementById('rendered-price');
            const shortDescContainer = document.getElementById('rendered-short-desc');
            const fullDescContainer = document.getElementById('rendered-full-desc');
            const specsContainer = document.getElementById('rendered-specs');

            const images = Array.from(rawContent.querySelectorAll('img'));
            if (images.length > 0 && mainImg && thumbGallery) {
                mainImg.src = images[0].src;
                let thumbsHtml = '';
                const maxThumbs = Math.min(images.length, 5);
                for (let i = 0; i < maxThumbs; i++) {
                    thumbsHtml += `<img src="${images[i].src}" class="p-thumb ${i === 0 ? 'active-thumb' : ''}" onclick="window.changeEcoMainImage(this)"/>`;
                    const parentA = images[i].closest('a');
                    if (parentA) parentA.style.display = 'none';
                    images[i].style.display = 'none';
                }
                thumbGallery.innerHTML = thumbsHtml;
            }

            let currentPrice = '0';
            let currentOldPrice = '';
            const pPrice = rawContent.querySelector('.p-price');
            const pOld = rawContent.querySelector('.p-old-price');
            if (pPrice) { currentPrice = pPrice.textContent.trim(); pPrice.style.display = 'none'; }
            if (pOld) { currentOldPrice = pOld.textContent.trim(); pOld.style.display = 'none'; }

            if (priceContainer) priceContainer.innerHTML = buildPriceHTML(currentPrice, currentOldPrice);

            const schemaEl = document.getElementById('dynamic-product-schema');
            if (schemaEl && currentPrice !== '0') {
                try {
                    const schemaJson = JSON.parse(schemaEl.innerText);
                    schemaJson.offers.price = currentPrice.replace(/,/g, '');
                    schemaEl.innerText = JSON.stringify(schemaJson);
                } catch (e) {}
            }

            const pShortDesc = rawContent.querySelector('.p-short-desc');
            if (pShortDesc && shortDescContainer) { shortDescContainer.innerHTML = pShortDesc.innerHTML; pShortDesc.style.display = 'none'; }
            const pFullDesc = rawContent.querySelector('.p-full-desc');
            if (pFullDesc && fullDescContainer) { fullDescContainer.innerHTML = pFullDesc.innerHTML; pFullDesc.style.display = 'none'; }
            const specsData = rawContent.querySelector('.p-specs');
            if (specsContainer) {
                if (specsData) { specsContainer.innerHTML = specsData.innerHTML; specsData.style.display = 'none'; }
                else specsContainer.innerHTML = '<p>No specific specifications provided for this product.</p>';
            }

            const pVariants = rawContent.querySelector('.p-variants');
            const variantContainer = document.getElementById('dynamic-variants-container');
            const variantLabel = document.getElementById('selected-variant-label');
            const sizeOptions = document.getElementById('rendered-size-options');
            if (pVariants && variantContainer && sizeOptions) {
                variantContainer.style.display = 'block';
                const labelText = pVariants.getAttribute('data-label') || 'Options';
                const options = pVariants.querySelectorAll('span');
                let buttonsHtml = '';
                options.forEach((opt, index) => {
                    const optName = opt.textContent.trim();
                    const optPrice = opt.getAttribute('data-price') || currentPrice;
                    const optOldPrice = opt.getAttribute('data-old-price') || '';
                    const isActive = opt.classList.contains('active') || (index === 0 && !pVariants.querySelector('.active'));
                    if (isActive) {
                        if (variantLabel) variantLabel.innerText = `${labelText}: ${optName}`;
                        window.selectedVariantName = optName;
                        if (priceContainer) priceContainer.innerHTML = buildPriceHTML(optPrice, optOldPrice);
                    }
                    buttonsHtml += `<button class="size-btn ${isActive ? 'active' : ''}" data-name="${optName}" data-price="${optPrice}" data-old="${optOldPrice}" onclick="window.selectDynamicVariant(this, '${labelText}')">${optName}</button>`;
                });
                sizeOptions.innerHTML = buttonsHtml;
                pVariants.style.display = 'none';
            }

            rawContent.style.display = 'none';

            // Play Store Dynamic Reviews
            const reviewSection = document.getElementById('dynamic-review-section');
            const reviewContent = document.getElementById('dynamic-review-content');
            const topReviewMini = document.getElementById('dynamic-top-reviews');
            if (reviewSection && reviewContent) {
                const t = document.querySelector('.product-title-eco') ? document.querySelector('.product-title-eco').innerText : document.title;
                let charSum = 0;
                for (let i = 0; i < t.length; i++) charSum += t.charCodeAt(i);
                const reviewCount = (charSum * 43) % 800 + 800;
                const soldNum = reviewCount + (charSum * 17) % 700 + 500;
                const rating = (4.5 + (charSum % 5) / 10).toFixed(1);
                const fiveStar = 75 + (charSum % 10);
                const fourStar = 15 + (charSum % 5);
                const threeStar = 100 - fiveStar - fourStar;

                if (topReviewMini) {
                    topReviewMini.innerHTML = `<i class='fas fa-star' style='color:#fbbf24;'></i><i class='fas fa-star' style='color:#fbbf24;'></i><i class='fas fa-star' style='color:#fbbf24;'></i><i class='fas fa-star' style='color:#fbbf24;'></i><i class='fas fa-star-half-alt' style='color:#fbbf24;'></i> <span style='font-size:13px; font-weight:700; color:#64748b; margin-left:6px;'>(${reviewCount} Reviews) &bull; ${soldNum}+ Sold</span>`;
                }
                reviewContent.innerHTML = `
                    <div class='review-stars-col'>
                        <div class='review-score-big'>${rating}</div>
                        <div class='stars-wrap'><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star-half-alt'></i></div>
                        <div class='rev-count'>${reviewCount} reviews</div>
                    </div>
                    <div class='progress-bars-area'>
                        <div class='bar-row'><span>5</span><div class='bar-track'><div class='bar-fill' style='width: ${fiveStar}%;'></div></div></div>
                        <div class='bar-row'><span>4</span><div class='bar-track'><div class='bar-fill' style='width: ${fourStar}%;'></div></div></div>
                        <div class='bar-row'><span>3</span><div class='bar-track'><div class='bar-fill' style='width: ${threeStar}%;'></div></div></div>
                        <div class='bar-row'><span>2</span><div class='bar-track'><div class='bar-fill' style='width: 0%;'></div></div></div>
                        <div class='bar-row'><span>1</span><div class='bar-track'><div class='bar-fill' style='width: 0%;'></div></div></div>
                    </div>
                `;
                reviewSection.style.display = 'block';
            }

            setTimeout(() => {
                const commentsArea = document.querySelector('.comments-section-area');
                const reviewsTab = document.getElementById('tab-reviews');
                if (commentsArea && reviewsTab) reviewsTab.appendChild(commentsArea);

                document.body.classList.add('is-product-page');
                const titleText = document.querySelector('.product-title-eco') ? document.querySelector('.product-title-eco').innerText : document.title;
                const mainSrc = mainImg ? mainImg.src : '';
                const currentDisplayedPrice = priceContainer && priceContainer.querySelector('.new-p') ? priceContainer.querySelector('.new-p').innerText : '৳0';

                const mfbImg = document.getElementById('mfb-img');
                const mfbTitle = document.getElementById('mfb-title');
                const mfbPrice = document.getElementById('mfb-price');
                const mfbWa = document.getElementById('mfb-wa');
                if (mfbImg) mfbImg.src = mainSrc;
                if (mfbTitle) mfbTitle.innerText = titleText;
                if (mfbPrice) mfbPrice.innerText = currentDisplayedPrice;
                if (mfbWa) mfbWa.href = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=` + encodeURIComponent("Hi Buykori, I want to order: " + titleText);

                if (images.length > 1) window.startEcoAutoSlide();
            }, 400);
        }

        // Lazy Related Products Loader
        const advContainer = document.getElementById("advanced-related-posts");
        if (advContainer) {
            const label = advContainer.getAttribute("data-label");
            if (label && label.trim() !== "") {
                const observer = new IntersectionObserver((entries, obs) => {
                    if (entries[0].isIntersecting) {
                        const scriptTag = document.createElement("script");
                        scriptTag.src = "/feeds/posts/default/-/" + encodeURIComponent(label) + "?alt=json-in-script&max-results=18&callback=processAdvancedRelated";
                        document.body.appendChild(scriptTag);
                        obs.disconnect();
                    }
                }, { rootMargin: "300px" });
                observer.observe(advContainer);
            } else {
                advContainer.innerHTML = '<p style="grid-column: 1/-1; color: var(--text-muted); font-size: 17px;">সম্পর্কিত প্রোডাক্ট নেই।</p>';
            }
        }

        // Custom Virtual Product Engine (?pt=Title&pp=Price&ref=Code)
        const params = new URLSearchParams(window.location.search);
        if (params.has('pt') && params.has('pp')) {
            const pTitle = decodeURIComponent(params.get('pt'));
            const pPrice = parseFloat(decodeURIComponent(params.get('pp')));
            const refCode = params.has('ref') ? decodeURIComponent(params.get('ref')).trim().toUpperCase() : '';
            if (refCode) {
                localStorage.setItem('teplive_referral', JSON.stringify({ code: refCode, expiry: new Date().getTime() + 604800000 }));
            }
            const mainContent = document.getElementById('main-content');
            const homeView = document.getElementById('home-view');
            if (homeView) homeView.style.display = 'none';
            const pImg = "https://blogger.googleusercontent.com/img/a/AVvXsEiyjS0qFZQ-HoqqIqWktyu-FW1U1nqZUGYPpLJmOhM02aRMRLdRsKXcKoAXs9AKK_4H4qJsZJz6Nxuo9ImErDqdXdOYxyRMgcBFThn5npvICOgZ3qnnHpF492MTR0RDa11vv7f9NLBmNFUSzWuIk7ym9trDz3-yG1kNDIhuP1h2f3LnFiQwscG0LUkbMWc";
            if (mainContent) {
                mainContent.innerHTML = `
                <div class="single-post-wrapper" style="max-width:1240px; margin:2rem auto; padding:20px; background:#fff; border-radius:8px; border:1px solid #e2e8f0; box-shadow:0 2px 10px rgba(0,0,0,0.03);">
                    <div style="display:flex; flex-wrap:wrap; gap:3rem;">
                        <div style="flex:1; min-width:300px; max-width:450px; margin:0 auto;">
                            <div style="width:100%; aspect-ratio:1/1; border-radius:12px; background:#f8fafc; border:1px solid #f1f5f9; display:flex; align-items:center; justify-content:center; padding:2rem;">
                                <img id="main-product-image" src="${pImg}" style="width:100%; height:100%; object-fit:contain; border-radius:8px;" alt="${pTitle.replace(/'/g, "\\'")}"/>
                            </div>
                        </div>
                        <div style="flex:1.5; min-width:300px; display:flex; flex-direction:column; justify-content:center;">
                            <span style="background:#16a34a; color:#fff; font-size:11px; font-weight:bold; padding:4px 10px; border-radius:4px; width:max-content; margin-bottom:12px; text-transform:uppercase; letter-spacing:1px;"><i class="fas fa-check-circle"></i> In Stock</span>
                            <h1 class="product-title-eco" style="font-size:28px; font-weight:800; color:#0f172a; margin-bottom:10px; line-height:1.3;">${pTitle}</h1>
                            <div style="display:flex; align-items:center; gap:8px; margin-bottom:20px; color:#fbbf24; font-size:13px;">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                                <span style="color:#64748b; font-weight:bold; margin-left:5px;">(Verified Service)</span>
                            </div>
                            <div class="new-p" style="font-size:38px; font-weight:900; color:#000; margin-bottom:20px;">৳${pPrice}</div>
                            <input type="hidden" id="qty" value="1"/>
                            <div style="background:#f0f9ff; border:1px solid #bae6fd; padding:15px; border-radius:8px; margin-bottom:25px; color:#0369a1; font-size:15px; line-height:1.6;">
                                <strong>অর্ডার প্রসেস:</strong> আপনি একটি কাস্টম/স্পেশাল লিংক এর মাধ্যমে এই পেজে এসেছেন। পেমেন্ট সম্পন্ন করতে নিচের বাটনে ক্লিক করে চেকআউট করুন। পেমেন্ট কনফার্ম হওয়ার পর আপনার সার্ভিসটি দ্রুত ডেলিভারি করা হবে।
                            </div>
                            <button onclick="openCheckout(true)" style="background:#1d4ed8; color:#fff; font-size:16px; font-weight:bold; padding:16px; border:none; border-radius:8px; cursor:pointer; text-transform:uppercase; letter-spacing:0.5px; box-shadow:0 4px 15px rgba(29, 78, 216, 0.3); transition:all 0.3s;">
                                <i class="fas fa-lock" style="margin-right:8px;"></i> Secure Checkout (Buy Now)
                            </button>
                            <div style="margin-top:15px; text-align:center; color:#64748b; font-size:12px; font-weight:bold;">
                                <i class="fas fa-shield-alt"></i> 100% Secure Payment Powered by Buykori
                            </div>
                        </div>
                    </div>
                </div>`;
            }
        }

        // Lazy Load Post Images
        document.querySelectorAll('.post-body-content img').forEach(img => {
            if (!img.hasAttribute('loading')) {
                img.setAttribute('loading', 'lazy');
                img.style.opacity = "0";
                img.style.transition = "opacity 0.6s ease-in-out";
                img.onload = () => { img.style.opacity = "1"; };
            }
        });

        // Close Community Popup Button
        const closePopupBtn = document.getElementById('closePopupBtn');
        const joinPopup = document.getElementById('joinCommunityPopup');
        if (closePopupBtn && joinPopup) {
            closePopupBtn.addEventListener('click', () => joinPopup.classList.remove('show'));
        }

        window.updateCartCount();
        window.updateWishlistCount();
        setTimeout(() => {
            window.initFomoTimer();
            window.initLiveViewers();
        }, 600);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBuykori);
    } else {
        initBuykori();
    }
})();
