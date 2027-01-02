/* BuyKori.com -  */
(function () {
  try {
    if (!/[?&]page=track(&|$)/.test(location.search)) return;
    document.documentElement.classList.add('bk-track-route');
    var s = document.createElement('style');
    s.id = 'bk131-critical';
    s.textContent =
      'html{scrollbar-gutter:stable}' +
      'html.bk-track-route body{background:#F8FAFC!important}' +
      'html.bk-track-route main.main-wrapper{min-height:calc(100vh - 200px)}' +
      'html.bk-track-route main.main-wrapper>*:not(.bk13-wrap):not(.bk13-shell)' +
      '{display:none!important}';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();
(function(){var css=[/*CSS:checkout-override-1*/".eco-title{min-height:44px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important}.eco-img-wrap{background:#f8fafc!important}.eco-img-wrap img{object-fit:contain!important}",/*CSS:checkout-overrides-2-7*/"#bkAutoHero{display:none!important}",/*CSS:solaimanlipi-font-face*/"        @font-face { font-family: 'SolaimanLipi'; font-display: swap; }\n    ",/*CSS:buykori.css-pinned-b8f1db5*/"/* \n==========================================================================\n   TEPLIVE.COM - PREMIUM BLOGGER THEME (NO TAILWIND)\n   Fully Responsive, AdSense Optimized, Ultra Fast Loading\n========================================================================== \n*/\n\n/* \n--------------------------------------------------------------------------\n   1. CSS VARIABLES (COLORS, FONTS, SHADOWS)\n   - Change these variables to completely alter the look of your site.\n--------------------------------------------------------------------------\n*/\n:root {\n    /* Brand Primary Colors */\n    --brand-50: #f8fafc;\n    --brand-100: #f1f5f9;\n    --brand-200: #e2e8f0;\n    --brand-300: #cbd5e1;\n    --brand-400: #94a3b8;\n    --brand-500: #64748b;\n    --brand-600: #0f172a;\n    --brand-700: #020617;\n    --brand-800: #000000;\n    --brand-900: #000000;\n    \n    /* Accent & Alert Colors */\n    --brand-accent: #1d4ed8;\n    --brand-accent-hover: #1e3a8a;\n    --brand-red: #dc2626;\n    --brand-green: #16a34a;\n\n    /* Base Website Colors */\n    --bg-main: #f8fafc;\n    --bg-white: #ffffff;\n    --text-main: #1e293b;\n    --text-muted: #64748b;\n    --text-dark: #0f172a;\n    --border-color: #e2e8f0;\n\n    /* Fonts Setup */\n    --font-primary: 'Hind Siliguri', 'Inter', 'SolaimanLipi', sans-serif;\n    \n    /* Flat E-commerce Setup (No Shadows) */\n    --shadow-sm: none;\n    --shadow-md: none;\n    --shadow-lg: none;\n    --shadow-nav: none;\n    \n    /* Transitions */\n    --transition-fast: 0.2s ease;\n    --transition-normal: 0.3s ease;\n}\n\n/* \n--------------------------------------------------------------------------\n   2. GLOBAL RESET & BASE HTML STYLES\n--------------------------------------------------------------------------\n*/\n* {\n    box-sizing: border-box;\n    margin: 0;\n    padding: 0;\n}\n\nhtml {\n    scroll-behavior: smooth;\n    overflow-x: clip;\n    width: 100%;\n}\n\nbody {\n    background-color: var(--bg-main);\n    color: var(--text-main);\n    font-family: var(--font-primary);\n    line-height: 1.6;\n    -webkit-font-smoothing: antialiased;\n    -moz-osx-font-smoothing: grayscale;\n    overflow-x: clip;\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    min-height: 100vh;\n    top: 0 !important;\n    position: static !important;\n}\n\na {\n    text-decoration: none;\n    color: inherit;\n    background-color: transparent;\n}\n\nul, ol {\n    list-style: none;\n    margin: 0;\n    padding: 0;\n}\n\nbutton, input, select, textarea {\n    font-family: inherit;\n    font-size: 100%;\n    line-height: 1.15;\n    margin: 0;\n}\n\nbutton {\n    text-transform: none;\n    cursor: pointer;\n}\n\nimg {\n    max-width: 100%;\n    height: auto;\n    border-style: none;\n}\n\np, h1, h2, h3, h4, h5, h6, a, span {\n    word-break: break-word;\n    overflow-wrap: break-word;\n}\n\n/* Google Translate Fixes & Hide Default Blogger Elements */\n.goog-te-banner-frame,\n.skiptranslate,\n#hidden_google_translate {\n    display: none !important;\n}\n\n/* =========================================\n   PREMIUM E-COMMERCE HEADER CSS\n========================================= */\n.eco-header { background: #ffffff; border-bottom: 1px solid #eaeaea; position: sticky; top: 0; z-index: 999; box-shadow: 0 2px 10px rgba(0,0,0,0.03); width: 100%; }\n.eco-header-top { display: flex; align-items: center; justify-content: space-between; padding: 10px 0; gap: 20px; position: relative; }\n.eco-logo { font-size: 30px; font-weight: 800; color: #000; letter-spacing: -0.5px; flex-shrink: 0; text-decoration: none; }\n.eco-logo span { font-weight: 400; color: #16a34a; font-size: 16px; }\n\n.eco-search-container { flex-grow: 1; max-width: 700px; display: flex; transition: all 0.3s ease; }\n.eco-search-container form { display: flex; width: 100%; border: 2px solid #16a34a; border-radius: 6px; overflow: hidden; background: #fff; }\n.eco-search-container input { width: 100%; padding: 10px 16px; border: none; outline: none; font-size: 15px; }\n.eco-search-container button { background: #16a34a; color: #fff; border: none; padding: 0 20px; cursor: pointer; font-size: 16px; transition: background 0.2s; }\n.eco-search-container button:hover { background: #15803d; }\n\n.eco-header-actions { display: flex; align-items: center; gap: 16px; flex-shrink: 0; }\n.action-btn { background: none; border: none; font-size: 22px; color: #333; cursor: pointer; position: relative; display: flex; align-items: center; transition: color 0.2s; }\n.action-btn:hover { color: #16a34a; }\n\n.mobile-search-btn { display: none; }\n\n@media (max-width: 768px) {\n    .eco-header-top { padding: 10px 12px; gap: 10px; }\n    .eco-logo { font-size: 24px; }\n    .eco-header-actions { gap: 12px; }\n    .mobile-search-btn { display: flex; }\n    \n    /* Mobile Search Collapse Logic */\n    .eco-search-container { \n        position: absolute; \n        top: 100%; \n        left: 0; \n        width: 100%; \n        padding: 10px 15px; \n        background: #ffffff; \n        box-shadow: 0 4px 6px rgba(0,0,0,0.05); \n        z-index: 99; \n        border-top: 1px solid #eaeaea;\n        opacity: 0;\n        visibility: hidden;\n        transform: translateY(-10px);\n        max-width: 100%;\n    }\n    .eco-search-container.show-mobile { \n        opacity: 1; \n        visibility: visible; \n        transform: translateY(0); \n    }\n}\n\n\n/* \n--------------------------------------------------------------------------\n   3. REUSABLE UTILITY CLASSES\n--------------------------------------------------------------------------\n*/\n.hidden {\n    display: none !important;\n}\n\n.block {\n    display: block;\n}\n\n.flex {\n    display: flex;\n}\n\n.flex-col {\n    display: flex;\n    flex-direction: column;\n}\n\n.items-center {\n    align-items: center;\n}\n\n.justify-between {\n    justify-content: space-between;\n}\n\n.justify-center {\n    justify-content: center;\n}\n\n.relative {\n    position: relative;\n}\n\n.w-full {\n    width: 100%;\n}\n\n.h-full {\n    height: 100%;\n}\n\n.text-center {\n    text-align: center;\n}\n\n.text-left {\n    text-align: left;\n}\n\n.font-bold {\n    font-weight: 700;\n}\n\n.text-white {\n    color: #ffffff;\n}\n\n/* Clamp Text Helpers */\n.line-clamp-2 {\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n}\n\n.line-clamp-3 {\n    display: -webkit-box;\n    -webkit-line-clamp: 3;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n}\n\n/* Image Zoom Helper */\n.img-hover-zoom {\n    transition: none; /* Removed hover effect for minimalism */\n}\n/* Removed scale on hover */\n\n.img-fit-contain {\n    object-fit: contain !important;\n    background-color: var(--brand-50);\n}\n\n/* Changed to 1:1 for Product Images */\n.aspect-16-9 {\n    aspect-ratio: 1 / 1; \n    background-color: #f8fafc; /* Subtle background for products */\n}\n\n.aspect-4-3 {\n    aspect-ratio: 4 / 3;\n}\n\n/* Custom Scrollbar */\n::-webkit-scrollbar {\n    width: 8px;\n    height: 8px;\n}\n\n::-webkit-scrollbar-track {\n    background: var(--brand-100);\n}\n\n::-webkit-scrollbar-thumb {\n    background: var(--brand-300);\n    border-radius: 4px;\n}\n\n::-webkit-scrollbar-thumb:hover {\n    background: var(--brand-400);\n}\n\n.no-scrollbar::-webkit-scrollbar {\n    display: none;\n}\n\n.no-scrollbar {\n    -ms-overflow-style: none;\n    scrollbar-width: none;\n}\n\n/* Animations */\n@keyframes pulse {\n    0%, 100% { opacity: 1; }\n    50% { opacity: .5; }\n}\n\n.animate-pulse {\n    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n}\n\n/* \n--------------------------------------------------------------------------\n   4. LAYOUT CONTAINERS\n--------------------------------------------------------------------------\n*/\n.container {\n    width: 100%;\n    margin: 0 auto;\n    padding: 0px; /* মোবাইলের জন্য ন্যারো প্যাডিং */\n}\n\n@media (min-width: 768px) {\n    .container {\n        padding: 0 12px; /* পিসির জন্য ন্যারো প্যাডিং */\n    }\n}\n\n.max-w-1440 {\n    max-width: 98%; /* বড় স্ক্রিনের ৯৮% জায়গা নিবে */\n}\n\n.max-w-1240 {\n    max-width: 96%; /* ভেতরের কন্টেন্ট ৯৬% জায়গা নিবে */\n}\n\n.max-w-800 {\n    max-width: 800px;\n}\n\n.main-wrapper {\n    flex-grow: 1;\n    width: 100%;\n    background: var(--bg-white);\n}\n\n/* \n--------------------------------------------------------------------------\n   5. TOP BAR (Date & Quick Links)\n--------------------------------------------------------------------------\n*/\n.site-topbar {\n    background-color: var(--brand-900);\n    padding: 6px 0;\n    font-size: 14px;\n    width: 100%;\n    display: none;\n}\n\n@media (min-width: 768px) {\n    .site-topbar {\n        display: block;\n    }\n}\n\n.topbar-inner {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    color: #d1d5db;\n}\n\n.topbar-date {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    flex-shrink: 0;\n    letter-spacing: 0.025em;\n}\n\n.topbar-links {\n    display: flex;\n    gap: 20px;\n    flex-wrap: wrap;\n    justify-content: flex-end;\n}\n\n.topbar-links a {\n    transition: color var(--transition-normal);\n    white-space: nowrap;\n}\n\n.topbar-links a:hover {\n    color: var(--bg-white);\n}\n\n/* \n--------------------------------------------------------------------------\n   6. MAIN HEADER & LOGO\n--------------------------------------------------------------------------\n*/\n.site-header {\n    background-color: var(--bg-white);\n    padding: 1rem 0;\n    width: 100%;\n    display: none;\n    box-shadow: var(--shadow-sm);\n}\n\n@media (min-width: 1024px) {\n    .site-header {\n        display: block;\n    }\n}\n\n.header-inner {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 1.5rem;\n}\n\n.site-logo {\n    display: block;\n    flex-shrink: 0;\n}\n\n.site-logo h1 {\n    font-size: 48px;\n    font-weight: 800;\n    color: var(--brand-900);\n    letter-spacing: -0.025em;\n    line-height: 1;\n}\n\n.site-logo h1 span {\n    font-size: 24px;\n    font-weight: 400;\n    color: var(--brand-accent);\n}\n\n/* Header Dynamic Posts Wrapper */\n.header-dynamic-posts {\n    display: flex;\n    align-items: center;\n    gap: 1rem;\n    justify-content: flex-end;\n    flex-grow: 1;\n    min-width: 0;\n}\n\n.header-post-skeleton {\n    display: flex;\n    gap: 8px;\n    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n}\n\n.header-post-skeleton.bordered {\n    border-left: 1px solid var(--border-color);\n    padding-left: 1rem;\n}\n\n.header-post-img-skel {\n    width: 75px;\n    height: 55px;\n    background: var(--border-color);\n    border-radius: 2px;\n}\n\n.header-post-txt-skel {\n    width: 128px;\n    height: 16px;\n    background: var(--border-color);\n    border-radius: 4px;\n    margin-top: 8px;\n}\n\n.header-article-link {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    max-width: 280px;\n    min-width: 0;\n}\n\n.header-article-link.bordered {\n    border-left: 1px solid var(--brand-100);\n    padding-left: 1.25rem;\n}\n\n.header-article-img {\n    width: 75px;\n    height: 55px;\n    object-fit: cover;\n    flex-shrink: 0;\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n}\n\n.header-article-title {\n    font-size: 15px;\n    font-weight: 700;\n    color: var(--text-dark);\n    line-height: 1.3;\n    transition: color var(--transition-normal);\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n}\n\n.header-article-link:hover .header-article-title {\n    color: var(--brand-accent);\n}\n\n.red-dot {\n    margin-top: 8px;\n    flex-shrink: 0;\n    width: 8px;\n    height: 8px;\n    background: var(--brand-red);\n    border-radius: 50%;\n    display: inline-block;\n}\n\n/* \n--------------------------------------------------------------------------\n   7. MAIN NAVIGATION BAR (STICKY)\n--------------------------------------------------------------------------\n*/\n.main-nav {\n    background: var(--bg-white);\n    border-top: 1px solid var(--border-color);\n    border-bottom: 1px solid var(--border-color);\n    position: sticky;\n    top: 0;\n    z-index: 50;\n    transition: box-shadow var(--transition-normal);\n    width: 100%;\n}\n\n.shadow-nav-active {\n    box-shadow: var(--shadow-nav) !important;\n}\n\n.nav-inner {\n    display: flex;\n    align-items: stretch;\n    height: 54px;\n}\n\n/* Mobile Nav Header Elements */\n.mobile-nav-header {\n    display: flex;\n    width: 100%;\n    align-items: center;\n    justify-content: space-between;\n    padding: 0 4px; /* একদম বর্ডারের কাছে নিয়ে যাবে */\n}\n\n@media (min-width: 1024px) {\n    .mobile-nav-header {\n        display: none;\n    }\n}\n\n.mobile-logo {\n    font-size: 32px;\n    font-weight: 800;\n    color: var(--brand-900);\n    letter-spacing: -0.025em;\n    line-height: 1;\n    margin-top: 4px;\n}\n\n.mobile-logo span {\n    font-size: 18px;\n    font-weight: 400;\n    color: var(--brand-accent);\n}\n\n.icon-btn {\n    color: var(--text-dark);\n    font-size: 1.35rem; /* আইকন সামান্য বড় করা হলো */\n    background: none;\n    border: none;\n    cursor: pointer;\n    padding: 8px 12px;\n    transition: color var(--transition-normal);\n}\n\n/* Desktop Nav Links Wrapper */\n.desktop-nav-links {\n    display: none;\n    flex-grow: 1;\n    align-items: center;\n    overflow-x: auto;\n    padding: 0 1rem;\n    scrollbar-width: none;\n}\n\n.desktop-nav-links::-webkit-scrollbar {\n    display: none;\n}\n\n@media (min-width: 1024px) {\n    .desktop-nav-links {\n        display: flex;\n    }\n}\n\n/* The actual ul menu */\n.nav-menu {\n    display: flex;\n    gap: 1.5rem;\n    font-size: 19px;\n    font-weight: 700;\n    color: var(--text-dark);\n    height: 100%;\n    align-items: center;\n    white-space: nowrap;\n}\n\n@media (min-width: 1280px) {\n    .nav-menu {\n        gap: 2rem;\n    }\n}\n\n.nav-menu li {\n    height: 100%;\n    display: flex;\n    align-items: center;\n}\n\n.nav-menu a {\n    transition: color var(--transition-normal), border-color var(--transition-normal);\n    height: 100%;\n    display: flex;\n    align-items: center;\n    border-bottom: 3px solid transparent;\n}\n\n.nav-menu a:hover {\n    color: var(--brand-accent);\n    border-color: var(--brand-accent);\n}\n\n/* Desktop Nav Actions (Search, Translate, Hamburger) */\n.desktop-nav-actions {\n    display: none;\n    align-items: stretch;\n    flex-shrink: 0;\n}\n\n@media (min-width: 1024px) {\n    .desktop-nav-actions {\n        display: flex;\n    }\n}\n\n.search-btn, .menu-btn {\n    padding: 0 1rem;\n    border: none; outline: none;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: var(--text-dark);\n    cursor: pointer;\n    transition: all var(--transition-normal);\n    background: none;\n}\n\n.menu-btn {\n    border: none; outline: none;\n    font-size: 20px;\n    padding: 0 1.5rem;\n}\n\n.search-btn:hover, .menu-btn:hover {\n    color: var(--brand-accent);\n    background: var(--brand-50);\n}\n\n/* Language Dropdown Customization */\n.custom-lang-dropdown {\n    padding: 0 1rem;\n    border: none; outline: none;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    position: relative;\n    height: 100%;\n}\n\n.lang-btn {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    font-size: 16px;\n    font-weight: 700;\n    color: var(--text-dark);\n    background: none;\n    border: none;\n    cursor: pointer;\n    transition: color var(--transition-normal);\n}\n\n.lang-btn:hover {\n    color: var(--brand-accent);\n}\n\n/* Ultra Minimal Language Dropdown - No Shadow, No Hover Effects */\n.lang-menu {\n    position: absolute;\n    top: 54px;\n    right: 0;\n    width: 150px;\n    background: var(--bg-white);\n    border: 1px solid var(--border-color); /* Flat clean border */\n    border-radius: 4px;\n    box-shadow: none; /* Completely shadowless */\n    display: none;\n    z-index: 100;\n}\n\n.lang-menu.show {\n    display: block !important;\n}\n\n.lang-menu-inner {\n    display: flex;\n    flex-direction: column;\n    padding: 0;\n}\n\n.lang-title {\n    font-size: 11px;\n    text-transform: uppercase;\n    color: var(--brand-400);\n    font-weight: 800;\n    letter-spacing: 0.5px;\n    padding: 10px 16px 6px 16px;\n    border-bottom: 1px solid var(--border-color);\n}\n\n.lang-menu button {\n    display: flex;\n    align-items: center;\n    width: 100%;\n    text-align: left;\n    padding: 10px 16px;\n    font-size: 14px;\n    font-weight: 600;\n    color: var(--text-dark);\n    background: transparent;\n    border: none;\n    cursor: pointer;\n    transition: none; /* strictly no animation/hover effects */\n}\n\n.lang-menu button .flag-img {\n    width: 20px;\n    height: 14px;\n    object-fit: cover;\n    border-radius: 2px;\n    margin-right: 12px;\n    border: 1px solid var(--brand-100);\n}\n\n.lang-menu button:hover {\n    background: transparent;\n    color: var(--brand-accent); /* Only text color changes to indicate link */\n    padding-left: 16px; /* Prevents jumping */\n}\n\n.lang-menu .reset-btn {\n    font-size: 13px;\n    color: var(--brand-red);\n    border-top: 1px solid var(--border-color);\n    padding-top: 10px;\n    padding-bottom: 10px;\n}\n\n.lang-menu .reset-btn:hover {\n    background: transparent;\n    color: #b91c1c;\n}\n\n/* Search Box Dropdown Animation & Layout */\n.search-box-dropdown {\n    display: none;\n    position: absolute;\n    top: 54px;\n    left: 0;\n    width: 100%;\n    background: var(--bg-white);\n    border-bottom: 1px solid var(--border-color);\n    padding: 1rem;\n    box-shadow: var(--shadow-md);\n    z-index: 40;\n}\n\n.search-box-dropdown.show {\n    display: block !important;\n}\n\n.search-form {\n    position: relative;\n    width: 100%;\n    display: flex;\n    align-items: center;\n}\n\n.search-input {\n    width: 100%;\n    background: var(--brand-50);\n    border: 1px solid var(--brand-200);\n    border-radius: 2px;\n    padding: 12px 16px;\n    font-size: 18px;\n    transition: background var(--transition-normal), border-color var(--transition-normal);\n    box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);\n    outline: none;\n}\n\n.search-input:focus {\n    border-color: var(--brand-accent);\n    background: var(--bg-white);\n}\n\n.search-submit {\n    position: absolute;\n    right: 0;\n    background: var(--brand-900);\n    color: var(--bg-white);\n    padding: 12px 32px;\n    border-radius: 0 2px 2px 0;\n    font-weight: 700;\n    font-size: 18px;\n    border: none;\n    cursor: pointer;\n    transition: background var(--transition-normal);\n}\n\n.search-submit:hover {\n    background: var(--brand-accent);\n}\n\n/* \n--------------------------------------------------------------------------\n   8. MOBILE MENU OVERLAY & SIDEBAR\n--------------------------------------------------------------------------\n*/\n.mobile-menu-overlay {\n    position: fixed;\n    inset: 0;\n    background: rgba(0,0,0,0.7);\n    z-index: 9999; /* Z-index বাড়ানো হয়েছে যাতে হেডারের নিচে ঢাকা না পড়ে */\n    backdrop-filter: blur(4px);\n    display: none;\n    width: 100%;\n    height: 100%;\n}\n\n/* Buykori Style Sidebar Categories */\n.m-sidebar-cat-item { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid var(--border-color); color: var(--text-dark); text-decoration: none; transition: background 0.2s; }\n.m-sidebar-cat-item:hover { background: var(--brand-50); }\n.m-sidebar-cat-img { width: 32px; height: 32px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border-color); box-shadow: 0 2px 4px rgba(0,0,0,0.05); }\n.m-sidebar-cat-text { font-size: 14px; font-weight: 700; color: var(--text-main); }\n.m-sidebar-hidden { display: none !important; }\n.m-sidebar-hidden.show { display: flex !important; animation: fadeIn 0.3s ease; }\n.m-sidebar-toggle-btn { width: 100%; text-align: center; padding: 14px; background: transparent; border: none; border-bottom: 1px solid var(--border-color); color: var(--text-muted); font-size: 13px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; transition: 0.2s; }\n.m-sidebar-toggle-btn:hover { color: var(--brand-accent); background: var(--brand-50); }\n\n.mobile-menu-overlay.show {\n    display: block !important;\n}\n\n.mobile-menu-content {\n    background: var(--bg-white);\n    width: 85%;\n    max-width: 320px;\n    height: 100%;\n    box-shadow: var(--shadow-lg);\n    overflow-y: auto;\n    transform: translateX(-100%);\n    transition: transform 0.3s ease-in-out;\n    display: flex;\n    flex-direction: column;\n}\n\n.mobile-menu-content.open {\n    transform: translateX(0);\n}\n\n.mobile-menu-header {\n    padding: 1.25rem;\n    border-bottom: 1px solid var(--border-color);\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    background: var(--brand-50);\n}\n\n.mobile-menu-header h2 {\n    font-size: 1.875rem;\n    font-weight: 800;\n    color: var(--brand-900);\n    letter-spacing: -0.025em;\n}\n\n.mobile-menu-header h2 span {\n    color: var(--brand-accent);\n    font-size: 1.25rem;\n    font-weight: 400;\n}\n\n.mobile-close-btn {\n    color: var(--text-muted);\n    font-size: 1.5rem;\n    background: none;\n    border: none;\n    cursor: pointer;\n    padding: 0.25rem;\n    transition: color var(--transition-normal);\n}\n\n.mobile-close-btn:hover {\n    color: var(--brand-red);\n}\n\n.mobile-lang-bar {\n    padding: 0.75rem 1.5rem;\n    border-bottom: 1px solid var(--border-color);\n    background: var(--bg-white);\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    position: relative;\n    height: auto !important; /* অতিরিক্ত ফাঁকা স্পেস দূর করবে */\n    flex-shrink: 0; /* মেনুকে বড় হওয়া থেকে আটকে রাখবে */\n}\n\n.mobile-nav-list {\n    padding: 0;\n    margin: 0;\n    display: block;\n    width: 100%;\n    font-size: 16px;\n    overflow-x: hidden;\n}\n\n.mobile-nav-list a {\n    display: flex;\n    align-items: center;\n    padding: 12px 20px; /* প্যাডিং কমিয়ে সুন্দর করা হয়েছে */\n    border-bottom: 1px solid var(--border-color);\n    font-weight: 700;\n    color: var(--text-dark);\n    transition: color var(--transition-normal), background var(--transition-normal);\n}\n\n.mobile-nav-list a:hover {\n    color: var(--brand-accent);\n    background: var(--brand-50);\n}\n\n.mobile-nav-list .active-nav {\n    color: var(--brand-accent);\n    background: rgba(239, 246, 255, 0.5);\n}\n\n/* \n--------------------------------------------------------------------------\n   9. TICKER (BREAKING NEWS)\n--------------------------------------------------------------------------\n*/\n.ticker-section {\n    width: 100%;\n    background: var(--bg-white);\n    border-bottom: 1px solid var(--border-color);\n    box-shadow: var(--shadow-sm);\n    display: flex;\n    align-items: center;\n    overflow: hidden;\n    margin-bottom: 2rem;\n}\n\n.ticker-label {\n    background: var(--brand-red);\n    color: var(--bg-white);\n    padding: 10px 16px;\n    font-weight: 700;\n    white-space: nowrap;\n    z-index: 10;\n    flex-shrink: 0;\n    font-size: 16px;\n    letter-spacing: 0.025em;\n}\n\n@media (min-width: 768px) {\n    .ticker-label {\n        padding: 10px 24px;\n        font-size: 17px;\n    }\n}\n\n.ticker-content {\n    flex-grow: 1;\n    overflow: hidden;\n    position: relative;\n    width: 100%;\n    height: 45px;\n    display: flex;\n    align-items: center;\n    background: var(--brand-50);\n}\n\n.ticker-wrap {\n    width: 100%;\n    overflow: hidden;\n    white-space: nowrap;\n}\n\n.ticker {\n    display: inline-block;\n    animation: ticker 40s linear infinite;\n    font-size: 16px;\n    font-weight: 700;\n    color: var(--text-main);\n}\n\n@media (min-width: 768px) {\n    .ticker {\n        font-size: 18px;\n    }\n}\n\n.ticker:hover {\n    animation-play-state: paused;\n}\n\n@keyframes ticker {\n    0% { transform: translate3d(0, 0, 0); }\n    100% { transform: translate3d(-100%, 0, 0); }\n}\n\n.ticker-item {\n    display: inline-block;\n    position: relative;\n    padding-right: 20px;\n    margin-right: 10px;\n    transition: color var(--transition-normal);\n}\n\n.ticker-item:hover {\n    color: var(--brand-accent);\n}\n\n.ticker-item::after {\n    content: '\\2022';\n    position: absolute;\n    right: 0px;\n    top: 50%;\n    transform: translateY(-50%);\n    color: var(--brand-red);\n    font-weight: bold;\n}\n\n.ticker-item:last-child::after {\n    display: none;\n}\n\n/* \n--------------------------------------------------------------------------\n   10. SECTION BORDERS & HEADINGS\n--------------------------------------------------------------------------\n*/\n.section-border {\n    position: relative;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding-top: 12px;\n    margin-bottom: 1.5rem;\n    width: 100%;\n}\n\n.section-border::before {\n    content: '';\n    position: absolute;\n    top: -2px;\n    left: 0;\n    width: 60px;\n    height: 2px;\n    background-color: var(--brand-red);\n}\n\n.section-title {\n    font-size: 24px;\n    font-weight: 700;\n    color: var(--brand-900);\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    padding-right: 1rem;\n}\n\n@media (min-width: 768px) {\n    .section-title {\n        font-size: 28px;\n    }\n}\n\n.section-link {\n    font-size: 16px;\n    font-weight: 700;\n    color: var(--brand-accent);\n    flex-shrink: 0;\n    white-space: nowrap;\n    transition: text-decoration var(--transition-normal);\n    display: flex;\n    align-items: center;\n}\n\n.section-link:hover {\n    text-decoration: underline;\n}\n\n/* \n--------------------------------------------------------------------------\n   11. HOME HERO LAYOUT\n--------------------------------------------------------------------------\n*/\n.home-hero-layout {\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n    margin-bottom: 3rem;\n    width: 100%;\n}\n\n@media (min-width: 1024px) {\n    .home-hero-layout {\n        flex-direction: row;\n        gap: 2rem;\n    }\n}\n\n.hero-main-col {\n    width: 100%;\n    min-width: 0;\n}\n\n@media (min-width: 1024px) {\n    .hero-main-col {\n        width: 58%;\n    }\n}\n\n.hero-box {\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n    width: 100%;\n    height: 100%;\n    background: var(--bg-white);\n    border: 1px solid var(--border-color);\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n    padding: 1rem;\n}\n\n@media (min-width: 640px) {\n    .hero-box {\n        flex-direction: row;\n        padding: 1.25rem;\n    }\n}\n\n.hero-featured {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    border-bottom: 1px solid var(--brand-100);\n    padding-bottom: 1.25rem;\n    height: 100%;\n}\n\n@media (min-width: 640px) {\n    .hero-featured {\n        width: 55%;\n        border-bottom: none;\n        border-right: 1px solid var(--brand-100);\n        padding-bottom: 0;\n        padding-right: 1.5rem;\n    }\n}\n\n.hero-featured-img-wrap {\n    position: relative;\n    overflow: hidden;\n    background: var(--brand-100);\n    border-radius: 2px;\n    width: 100%;\n    margin-bottom: 1rem;\n}\n\n.lead-badge {\n    position: absolute;\n    top: 12px;\n    left: 12px;\n    background: var(--brand-red);\n    color: var(--bg-white);\n    font-size: 14px;\n    font-weight: 700;\n    padding: 4px 12px;\n    border-radius: 2px;\n    box-shadow: var(--shadow-md);\n    z-index: 10;\n}\n\n.hero-featured-title {\n    font-size: 25px;\n    font-weight: 700;\n    line-height: 1.35;\n    margin-bottom: 12px;\n    color: var(--brand-900);\n    transition: color var(--transition-normal);\n    width: 100%;\n    text-align: left;\n}\n\n@media (min-width: 768px) {\n    .hero-featured-title {\n        font-size: 25px;\n    }\n}\n\n.hero-featured:hover .hero-featured-title {\n    color: var(--brand-accent);\n}\n\n.hero-featured-desc {\n    color: var(--text-muted);\n    margin-bottom: 1rem;\n    font-size: 18px;\n    line-height: 1.6;\n    width: 100%;\n    text-align: justify;\n}\n\n.post-meta {\n    display: flex;\n    align-items: center;\n    font-size: 14px;\n    font-weight: 700;\n    color: var(--text-muted);\n    margin-top: auto;\n    padding-top: 12px;\n    border-top: 1px solid var(--brand-50);\n    width: 100%;\n}\n\n@media (min-width: 640px) {\n    .post-meta {\n        font-size: 15px;\n    }\n}\n\n.post-meta i {\n    color: #9ca3af;\n    margin-right: 6px;\n}\n\n.meta-divider {\n    margin: 0 12px;\n}\n\n.hero-list {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n    gap: 1rem;\n    height: 100%;\n}\n\n@media (min-width: 640px) {\n    .hero-list {\n        width: 45%;\n    }\n}\n\n.hero-list-item {\n    display: flex;\n    align-items: center;\n    height: 100%;\n    border-bottom: 1px solid var(--brand-100);\n    padding-bottom: 12px;\n}\n\n.hero-list-item:last-child {\n    border-bottom: none;\n    padding-bottom: 0;\n}\n\n.list-item-link {\n    display: flex;\n    gap: 1rem;\n    align-items: center;\n    width: 100%;\n    min-width: 0;\n}\n\n.list-item-img {\n    width: 130px; /* থাম্বনেইল একটু বড় ও সুন্দর দেখাবে */\n    aspect-ratio: 16 / 9; /* পারফেক্ট ১৬:৯ রেশিও */\n    height: auto;\n    flex-shrink: 0;\n    overflow: hidden;\n    background: var(--brand-100);\n    border-radius: 2px;\n    position: relative;\n}\n\n.list-item-content {\n    flex-grow: 1;\n    min-width: 0;\n}\n\n.list-item-title {\n    font-size: 17px;\n    font-weight: 700;\n    line-height: 1.3;\n    color: var(--brand-900);\n    transition: color var(--transition-normal);\n    text-align: left;\n}\n\n@media (min-width: 768px) {\n    .list-item-title {\n        font-size: 18px;\n    }\n}\n\n.hero-list-item:hover .list-item-title {\n    color: var(--brand-accent);\n}\n\n.list-item-date {\n    font-size: 13px;\n    font-weight: 700;\n    color: var(--text-muted);\n    margin-top: 8px;\n    display: block;\n}\n\n/* \n--------------------------------------------------------------------------\n   12. SIDEBAR STYLES (HOME & POST)\n--------------------------------------------------------------------------\n*/\n.home-sidebar-col {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n    min-width: 0;\n}\n\n@media (min-width: 1024px) {\n    .home-sidebar-col {\n        width: 42%;\n        gap: 2rem;\n    }\n}\n\n.tabbed-widget {\n    border: 1px solid var(--border-color);\n    background: var(--bg-white);\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n    width: 100%;\n    overflow: hidden;\n    display: flex;\n    flex-direction: column;\n    height: 100%;\n    min-height: 400px;\n}\n\n.tab-header {\n    display: flex;\n    border-bottom: 1px solid var(--border-color);\n    width: 100%;\n    flex-shrink: 0;\n    background: var(--brand-50);\n}\n\n.tab-btn {\n    width: 50%;\n    padding: 14px 0;\n    text-align: center;\n    font-size: 19px;\n    font-weight: 700;\n    border: none;\n    background: none;\n    cursor: pointer;\n    transition: all var(--transition-normal);\n    white-space: nowrap;\n    border-bottom: 3px solid transparent;\n}\n\n@media (min-width: 768px) {\n    .tab-btn {\n        font-size: 20px;\n    }\n}\n\n.tab-btn.active {\n    color: var(--brand-900);\n    border-bottom-color: var(--brand-900);\n}\n\n.tab-btn.inactive {\n    color: var(--text-muted);\n}\n\n.tab-btn.inactive:hover {\n    color: var(--brand-900);\n}\n\n.tab-content {\n    padding: 1rem;\n    transition: opacity var(--transition-normal);\n    width: 100%;\n    flex-grow: 1;\n}\n\n@media (min-width: 640px) {\n    .tab-content {\n        padding: 1.25rem;\n    }\n}\n\n.tab-pane {\n    width: 100%;\n    height: 100%;\n}\n\n.sidebar-list {\n    display: flex;\n    flex-direction: column;\n    height: auto; /* অটো হাইট করা হলো যেন কন্টেন্ট বের না হয় */\n    gap: 1.25rem;\n    width: 100%;\n}\n\n.article-border {\n    border-bottom: 1px solid var(--border-color);\n    padding-bottom: 1rem;\n    width: 100%;\n}\n\n.article-border:last-child {\n    border-bottom: none;\n    padding-bottom: 0;\n}\n\n.sidebar-widget-box {\n    width: 100%;\n    background: var(--bg-white);\n    border: 1px solid var(--border-color);\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n    padding: 1rem;\n}\n\n@media (min-width: 640px) {\n    .sidebar-widget-box {\n        padding: 1.25rem;\n    }\n}\n\n.sidebar-widget-title {\n    font-size: 22px;\n    font-weight: 700;\n    color: var(--brand-900);\n    margin-bottom: 1.25rem;\n    border-left: 4px solid var(--brand-accent);\n    padding-left: 12px;\n    line-height: 1;\n}\n\n.sidebar-widget-area {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n}\n\n@media (min-width: 1024px) {\n    .sidebar-widget-area {\n        gap: 2rem;\n    }\n}\n\n.sidebar-sticky {\n    position: sticky;\n    top: 70px;\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n    width: 100%;\n}\n\n@media (min-width: 1024px) {\n    .sidebar-sticky {\n        gap: 2rem;\n    }\n}\n\n/* Category/Label Widget Design */\n.label-widget-list li {\n    margin-bottom: 12px;\n}\n\n.label-widget-list a {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    font-size: 17px;\n    color: var(--text-muted);\n    transition: color var(--transition-normal);\n}\n\n.label-widget-list a:hover {\n    color: var(--brand-accent);\n}\n\n.label-widget-list .label-icon {\n    color: #9ca3af;\n    margin-right: 8px;\n    transition: color var(--transition-normal);\n}\n\n.label-widget-list a:hover .label-icon {\n    color: var(--brand-accent);\n}\n\n.label-widget-list .label-count {\n    background: var(--brand-100);\n    color: var(--text-muted);\n    padding: 2px 10px;\n    border-radius: 4px;\n    font-size: 14px;\n    font-weight: 700;\n    transition: all var(--transition-normal);\n}\n\n.label-widget-list a:hover .label-count {\n    background: var(--brand-accent);\n    color: var(--bg-white);\n}\n\n/* \n--------------------------------------------------------------------------\n   13. POST GRID CATEGORY BLOCKS\n--------------------------------------------------------------------------\n*/\n.post-grid-container {\n    margin-top: 8px !important;\n    margin-bottom: 8px !important;\n    width: 100%;\n}\n\n.grid-layout {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 1.25rem;\n    width: 100%;\n}\n\n@media (min-width: 640px) {\n    .grid-layout {\n        grid-template-columns: repeat(2, 1fr);\n        gap: 1.5rem;\n    }\n}\n\n@media (min-width: 1024px) {\n    .grid-layout {\n        grid-template-columns: repeat(4, 1fr);\n    }\n}\n\n.grid-card {\n    background: var(--bg-white);\n    min-width: 0;\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    border: 1px solid #e5e7eb; /* Flat minimalist border */\n    padding: 0px; /* Removed padding for edge-to-edge product image */\n    border-radius: 0px; /* Square premium edges */\n    height: 100%;\n}\n/* Completely removed hover shadow */\n.grid-card-content {\n    padding: 12px 16px; /* Space for Title and Price */\n}\n\n.card-img-wrap {\n    overflow: hidden;\n    background: var(--brand-100);\n    border-radius: 2px;\n    width: 100%;\n    margin-bottom: 1rem;\n    position: relative;\n}\n\n.card-title {\n    font-weight: 700;\n    font-size: 20px;\n    color: var(--brand-900);\n    line-height: 1.4;\n    margin-bottom: 8px;\n    transition: color var(--transition-normal);\n    text-align: left;\n}\n\n@media (min-width: 640px) {\n    .card-title {\n        font-size: 21px;\n        line-height: 1.3;\n    }\n}\n\n.grid-card:hover .card-title {\n    color: var(--brand-accent);\n}\n\n.card-meta {\n    font-size: 13px;\n    font-weight: 700;\n    color: var(--text-muted);\n    margin-top: auto;\n    padding-top: 8px;\n    display: block;\n    border-top: 1px solid var(--brand-50);\n}\n\n@media (min-width: 640px) {\n    .card-meta {\n        font-size: 14px;\n    }\n}\n\n/* \n--------------------------------------------------------------------------\n   14. SEARCH & LABEL PAGE\n--------------------------------------------------------------------------\n*/\n.search-page-layout {\n    display: flex;\n    flex-direction: column;\n    gap: 2rem;\n    width: 100%;\n    padding-bottom: 3rem;\n}\n\n@media (min-width: 1024px) {\n    .search-page-layout {\n        flex-direction: row;\n    }\n}\n\n.search-main-col {\n    width: 100%;\n    min-width: 0;\n}\n\n@media (min-width: 1024px) {\n    .search-main-col {\n        width: 66.666%;\n    }\n}\n\n.search-header-box {\n    margin-bottom: 2rem;\n    border-bottom: 3px solid var(--brand-900);\n    padding-bottom: 12px;\n}\n\n.search-title {\n    font-size: 28px;\n    font-weight: 700;\n    color: var(--brand-900);\n}\n\n@media (min-width: 768px) {\n    .search-title {\n        font-size: 34px;\n    }\n}\n\n.search-results-list {\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n    width: 100%;\n}\n\n.search-result-card {\n    background: var(--bg-white);\n    min-width: 0;\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    border: 1px solid var(--border-color);\n    padding: 12px;\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n    transition: box-shadow var(--transition-normal);\n    gap: 1.25rem;\n}\n\n@media (min-width: 640px) {\n    .search-result-card {\n        flex-direction: row;\n    }\n}\n\n.search-result-card:hover {\n    box-shadow: var(--shadow-md);\n}\n\n.search-card-img-wrap {\n    width: 100%;\n    flex-shrink: 0;\n    display: block;\n}\n\n@media (min-width: 640px) {\n    .search-card-img-wrap {\n        width: 280px;\n    }\n}\n\n.search-card-content {\n    display: flex;\n    flex-direction: column;\n    flex-grow: 1;\n    min-width: 0;\n    padding: 4px 0;\n}\n\n.search-card-title {\n    font-weight: 700;\n    font-size: 22px;\n    line-height: 1.3;\n    margin-bottom: 10px;\n    color: var(--brand-900);\n    transition: color var(--transition-normal);\n    text-align: left;\n}\n\n@media (min-width: 768px) {\n    .search-card-title {\n        font-size: 24px;\n    }\n}\n\n.search-result-card:hover .search-card-title {\n    color: var(--brand-accent);\n}\n\n.search-card-snippet {\n    color: var(--text-muted);\n    font-size: 17px;\n    margin-bottom: 8px;\n    text-align: justify;\n    line-height: 1.6;\n}\n\n.search-card-meta {\n    font-size: 14px;\n    font-weight: 700;\n    color: var(--text-muted);\n    margin-top: auto;\n    padding-top: 12px;\n    display: block;\n    border-top: 1px solid var(--brand-50);\n}\n\n/* Pagination Styles */\n.pagination-area {\n    margin-top: 8px !important;\n    margin-bottom: 3px !important;\n}\n\n.pagination-flex {\n    display: flex;\n    align-items: center;\n    justify-content: center; /* মাঝখানে আনার জন্য */\n    gap: 15px;\n    width: 100%;\n    margin: 2rem 0;\n}\n\n.btn-paginate {\n    background: #ffffff;\n    color: var(--brand-900);\n    padding: 12px 32px;\n    border-radius: 50px; /* রাউন্ড শেপ বা পিল ডিজাইন */\n    border: 2px solid var(--brand-900);\n    font-weight: 800;\n    font-size: 16px;\n    text-transform: uppercase;\n    letter-spacing: 0.5px;\n    transition: all 0.3s ease;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n}\n\n.btn-paginate:hover {\n    background: var(--brand-900);\n    color: #ffffff;\n    box-shadow: 0 4px 15px rgba(0,0,0,0.1);\n}\n\n.btn-paginate:hover {\n    background: var(--brand-accent);\n}\n\n.btn-paginate i {\n    margin: 0 8px;\n}\n\n/* \n--------------------------------------------------------------------------\n   15. SINGLE POST VIEW (ARTICLE PAGE)\n--------------------------------------------------------------------------\n*/\n.single-post-wrapper {\n    max-width: 1240px;\n    margin: 0 auto;\n    background: var(--bg-white);\n    padding: 10px;\n    width: 100%;\n    position: relative;\n    z-index: 10;\n}\n\n.single-post-flex {\n    display: flex;\n    flex-direction: column;\n    gap: 2rem;\n    width: 100%;\n    margin-top: 1rem;\n}\n@media (min-width: 1024px) {\n    .single-post-flex {\n        flex-direction: row; /* For placing Image left, details right */\n        gap: 3rem;\n    }\n}\n/* Hide Author & Dates for Products */\n.post-meta-bar, .author-bio-box, .post-tags-area {\n    display: none !important;\n}\n\n@media (min-width: 1024px) {\n    .single-post-flex {\n        flex-direction: row;\n        gap: 3rem;\n    }\n}\n\n.single-main-col {\n    width: 100%;\n    min-width: 0;\n}\n\n@media (min-width: 1024px) {\n    .single-main-col {\n        width: 66.666%;\n    }\n}\n\n/* Breadcrumb */\n.breadcrumb {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    color: var(--text-muted);\n    font-size: 16px;\n    margin-bottom: 1.25rem;\n    font-weight: 700;\n    gap: 6px;\n}\n\n.breadcrumb a {\n    transition: color var(--transition-normal);\n}\n\n.breadcrumb a:hover {\n    color: var(--brand-accent);\n}\n\n.breadcrumb span {\n    color: #9ca3af;\n}\n\n/* Post Header */\n.post-header-area {\n    margin-bottom: 1.75rem;\n    width: 100%;\n}\n\n.post-title-main {\n    text-align: left;\n    font-size: 30px;\n    font-weight: 700;\n    color: var(--brand-900);\n    line-height: 1.3;\n    margin-bottom: 1.25rem;\n    letter-spacing: -0.025em;\n    width: 100%;\n    word-break: break-word;\n}\n\n@media (min-width: 768px) {\n    .post-title-main {\n        font-size: 42px;\n    }\n}\n\n.post-meta-bar {\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n    gap: 1rem;\n    border-top: 1px solid var(--brand-100);\n    border-bottom: 1px solid var(--brand-100);\n    padding: 12px 0;\n    width: 100%;\n}\n\n@media (min-width: 640px) {\n    .post-meta-bar {\n        flex-direction: row;\n        align-items: center;\n    }\n}\n\n.post-author-info {\n    display: flex;\n    align-items: center;\n    gap: 14px;\n}\n\n.author-icon {\n    width: 44px;\n    height: 44px;\n    border-radius: 50%;\n    background: var(--brand-50);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: var(--brand-accent);\n    border: 1px solid var(--brand-100);\n    box-shadow: var(--shadow-sm);\n    flex-shrink: 0;\n    font-size: 18px;\n}\n\n.author-details {\n    min-width: 0;\n}\n\n.author-name {\n    text-align: left;\n    font-size: 18px;\n    font-weight: 700;\n    color: var(--text-dark);\n    line-height: 1;\n    margin-bottom: 6px;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n\n.author-time {\n    text-align: left;\n    font-size: 14px;\n    font-weight: 700;\n    color: var(--text-muted);\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n\n.author-time .read-time {\n    color: var(--brand-accent);\n}\n\n/* Post Share Actions */\n.post-share-actions {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n}\n\n.share-btn {\n    width: 36px;\n    height: 36px;\n    flex-shrink: 0;\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: var(--bg-white);\n    transition: opacity var(--transition-normal), background var(--transition-normal);\n    box-shadow: var(--shadow-sm);\n    border: none;\n    cursor: pointer;\n}\n\n.share-btn:hover {\n    opacity: 0.9;\n}\n\n.share-fb { background: #1877F2; }\n.share-wa { background: #25D366; font-size: 17px; }\n.share-tw { background: #1DA1F2; }\n.share-link { background: var(--brand-500); }\n.share-print { background: var(--brand-100); color: var(--text-dark); }\n.share-print:hover { background: var(--brand-200); }\n.share-translate { background: var(--brand-900); font-size: 16px; }\n.share-translate:hover { background: var(--brand-accent); }\n\n/* Featured Image */\n.post-featured-figure {\n    margin-bottom: 2rem;\n    position: relative;\n    width: 100%;\n}\n\n.post-featured-img {\n    width: 100%;\n    height: auto;\n    border-radius: 4px;\n}\n\n/* Post Content & Typography */\n.post-body-content {\n    font-size: 18px;\n    color: #000000;\n    line-height: 30px;\n    width: 100%;\n    word-break: break-word;\n    text-align: justify;\n}\n\n/* Safe Content CSS (Bulletproof for Pages Custom HTML & Codes) */\n.post-body-content p {\n    text-align: justify;\n    margin-bottom: 15px;\n}\n.post-body-content table, \n.post-body-content form, \n.post-body-content iframe,\n.post-body-content .custom-html-block {\n    max-width: 100%;\n    margin-bottom: 15px;\n}\n\n.post-body-content img {\n    opacity: 1 !important;\n    max-width: 100% !important;\n    width: auto !important;\n    height: auto !important;\n    object-fit: unset !important;\n    display: block;\n    margin: 20px auto !important;\n    border-radius: 8px;\n    box-shadow: 0 1px 1px rgba(0, 0, 0, 0.08);\n    cursor: zoom-in;\n    transition: transform 0.2s ease;\n}\n\n.post-body-content img:hover {\n    transform: scale(1.01);\n}\n\n.post-body-content a {\n    color: var(--brand-accent);\n    text-decoration: underline;\n    font-weight: 700;\n}\n\n.post-body-content h1, \n.post-body-content h2, \n.post-body-content h3, \n.post-body-content h4, \n.post-body-content h5, \n.post-body-content h6 {\n    font-weight: 700;\n    color: #000000;\n    line-height: 1.4;\n    margin-top: 1.5em;\n    margin-bottom: 0.5em;\n    text-align: left;\n}\n\n.post-body-content h1 { font-size: 30px; } \n.post-body-content h2 { font-size: 26px; } \n.post-body-content h3 { font-size: 22px; } \n.post-body-content h4 { font-size: 20px; } \n.post-body-content h5, .post-body-content h6 { font-size: 18px; }\n\n.post-body-content ul {\n    list-style-type: disc;\n    margin-left: 2rem;\n    margin-bottom: 10px;\n}\n\n.post-body-content ol {\n    list-style-type: decimal;\n    margin-left: 2rem;\n    margin-bottom: 10px;\n}\n\n.post-body-content li {\n    margin-bottom: 0.5rem;\n}\n\n.post-body-content blockquote {\n    border-left: 4px solid var(--brand-accent);\n    padding-left: 1rem;\n    margin-left: 0;\n    font-style: italic;\n    color: var(--text-muted);\n    background: var(--brand-50);\n    padding: 1rem;\n    border-radius: 0 4px 4px 0;\n}\n\n/* Bulletproof logic to hide ONLY the first image/duplicate featured image */\n#article-content > .separator:first-child,\n#article-content > p:first-child .separator,\n#article-content > div:first-child .separator,\n#article-content > a:first-child:has(img) {\n    display: none !important;\n}\n\n/* Post Tags */\n.post-tags-area {\n    margin-top: 2.5rem;\n    padding-top: 1.5rem;\n    border-top: 1px solid var(--border-color);\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 10px;\n    width: 100%;\n}\n\n.tags-label {\n    text-align: left;\n    font-size: 17px;\n    font-weight: 700;\n    color: var(--text-dark);\n    margin-right: 8px;\n    display: flex;\n    align-items: center;\n    white-space: nowrap;\n}\n\n.tag-btn {\n    background: var(--brand-100);\n    color: var(--text-muted);\n    padding: 6px 14px;\n    font-size: 16px;\n    font-weight: 700;\n    border-radius: 2px;\n    transition: background var(--transition-normal), color var(--transition-normal);\n    white-space: nowrap;\n}\n\n.tag-btn:hover {\n    background: var(--brand-accent);\n    color: var(--bg-white);\n}\n\n/* Post Author Bio Box */\n.author-bio-box {\n    margin-top: 3rem;\n    background: var(--brand-50);\n    border: 1px solid var(--border-color);\n    padding: 2rem;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    text-align: center;\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n    width: 100%;\n}\n\n.author-bio-img-wrap {\n    width: 96px;\n    height: 96px;\n    border-radius: 50%;\n    background: var(--bg-white);\n    border: 2px solid var(--brand-accent);\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    overflow: hidden;\n    box-shadow: var(--shadow-sm);\n    margin-bottom: 1rem;\n}\n\n.author-bio-img {\n    object-fit: cover;\n    width: 100%;\n    height: 100%;\n}\n\n.author-bio-name {\n    font-weight: 700;\n    font-size: 24px;\n    color: var(--brand-900);\n    margin-bottom: 8px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    word-break: break-word;\n}\n\n.author-bio-desc {\n    font-size: 18px;\n    color: var(--text-muted);\n    margin-bottom: 1rem;\n    line-height: 1.6;\n    max-width: 42rem;\n    margin-left: auto;\n    margin-right: auto;\n}\n\n.author-bio-link {\n    background: var(--brand-900);\n    color: var(--bg-white);\n    padding: 8px 24px;\n    border-radius: 2px;\n    font-size: 16px;\n    font-weight: 700;\n    transition: background var(--transition-normal);\n    display: inline-flex;\n    align-items: center;\n    box-shadow: var(--shadow-sm);\n    border: none;\n}\n\n.author-bio-link:hover {\n    background: var(--brand-accent);\n}\n\n/* Comments Section */\n.comments-section-area {\n    margin-top: 3rem;\n    padding-top: 2rem;\n    border-top: 2px solid var(--brand-900);\n    width: 100%;\n}\n\n.comments-title {\n    text-align: left;\n    font-size: 26px;\n    font-weight: 700;\n    color: var(--brand-900);\n    margin-bottom: 1.5rem;\n    display: flex;\n    align-items: center;\n    word-break: break-word;\n}\n\n.comments-container {\n    background: var(--bg-white);\n    padding: 1.5rem;\n    box-shadow: var(--shadow-sm);\n    border: 1px solid var(--border-color);\n    border-radius: 2px;\n}\n\n.comment-block {\n    background: var(--bg-white);\n    border-bottom: 1px solid var(--border-color);\n    padding: 20px 0;\n    margin-bottom: 0;\n}\n\n.comment-block:last-child {\n    border-bottom: none;\n}\n\n.comment-author {\n    font-weight: 700;\n    font-size: 19px;\n    color: var(--brand-900);\n    margin-bottom: 3px;\n    display: flex;\n    align-items: center;\n}\n\n.comment-body {\n    font-size: 18px;\n    color: var(--text-muted);\n    line-height: 1.7;\n    margin-top: 5px;\n}\n\n.comment-footer {\n    font-size: 14px;\n    color: var(--text-muted);\n    margin-top: 10px;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n}\n\n.avatar-image-container img {\n    width: 45px;\n    height: 45px;\n    border-radius: 50%;\n    object-fit: cover;\n} \n\n.tprr-container{margin:3rem 0;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;font-family:inherit}\n.tprr-heading{font-size:22px;font-weight:700;color:#334155;margin-bottom:2px}\n.tprr-pill{background-color:#f8fafc;border-radius:50px;padding:8px 24px;display:inline-flex;align-items:center;gap:12px;border:1px solid #e2e8f0}\n.tprr-stars{display:flex;gap:4px;color:#fbbf24;font-size:22px;cursor:pointer}\n.tprr-star-icon{transition:transform .2s ease}\n.tprr-star-icon:hover{transform:scale(1.15)}\n.tprr-avg-txt{font-size:14px;color:#475569;font-weight:600}\n.tprr-count-txt{font-size:13px;color:#64748b;margin-top:2px}\n.tprr-msg{color:#16a34a;font-size:14px;font-weight:700;margin-top:4px;display:none}\n.tprr-msg-show{display:block;animation:tprrFadeIn .3s ease}\n@keyframes tprrFadeIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}\n\n/* Shimmer Effect for Performance */\n.tprr-shimmer{background:linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%);background-size:200% 100%;animation:tprrShimmer 1.5s infinite;color:transparent!important;border-radius:4px}\n@keyframes tprrShimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}\n\n/* Related Posts Bottom (Full Width for E-commerce) */\n.related-posts-bottom {\n    margin-top: 3rem;\n    padding-top: 2rem;\n    border-top: 1px solid var(--border-color);\n    width: 100%;\n    max-width: 100%; /* Full Width */\n    margin-left: auto;\n    margin-right: auto;\n}\n\n/* Footer Padding Adjustment */\n.site-footer { padding-left: 8px; padding-right: 8px; }\n@media (max-width: 768px) { .site-footer { padding-left: 15px; padding-right: 15px; } }\n\n/* Mobile Floating Bar CSS */\n.mobile-floating-bar { display: none; }\n@media (max-width: 768px) {\n    .mobile-floating-bar {\n        display: flex; justify-content: space-between; align-items: center;\n        position: fixed; bottom: 0; left: 0; width: 100%;\n        background: #ffffff; box-shadow: 0 -4px 15px rgba(0,0,0,0.1);\n        padding: 8px 12px; z-index: 99999; border-top: 1px solid #e2e8f0;\n        transition: transform 0.3s ease; flex-wrap: nowrap;\n    }\n    body.is-product-page { padding-bottom: 0 !important; }\n    .mfb-left { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; overflow: hidden; }\n    .mfb-left img { width: 44px; height: 44px; object-fit: cover; border-radius: 6px; border: 1px solid #e2e8f0; flex-shrink: 0; background: #f8fafc; }\n    .mfb-info { display: flex; flex-direction: column; min-width: 0; flex: 1; }\n    .mfb-info h4 { font-size: 13px; font-weight: 700; margin: 0 0 2px 0; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.2; }\n    .mfb-info span { font-size: 15px; font-weight: 800; color: #dc2626; line-height: 1; white-space: nowrap; }\n    .mfb-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; margin-left: 8px; }\n    .mfb-btn { height: 40px; border: none; border-radius: 6px; font-weight: 800; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; font-family: inherit; }\n    .mfb-wa { width: 40px; background: #25D366; color: #fff; text-decoration: none; font-size: 20px; }\n    .mfb-buy { padding: 0 16px; background: #0f172a; color: #fff; white-space: nowrap; letter-spacing: 0.5px; text-transform: uppercase; }\n    .mfb-buy:hover { background: #1d4ed8; }\n}\n\n.related-bottom-title {\n    text-align: left;\n    font-size: 26px;\n    font-weight: 700;\n    color: var(--brand-900);\n    margin-bottom: 1.5rem;\n    word-break: break-word;\n    border-left: 4px solid var(--brand-accent);\n    padding-left: 12px;\n    line-height: 1;\n}\n\n/* Hide Dates and Authors Globally on Homepage Post Cards */\n.post-meta, \n.list-item-date, \n.card-meta, \n.search-card-meta {\n    display: none !important;\n}\n\narticle.group .search-card-meta {\n    display: none !important;\n}\n\n/* \n--------------------------------------------------------------------------\n   16. ERROR (404) PAGE\n--------------------------------------------------------------------------\n*/\n.error-page-container {\n    width: 100%;\n    min-height: 65vh;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    background: var(--bg-white);\n    padding: 4rem 1rem;\n    text-align: center;\n}\n\n.error-inner {\n    max-width: 42rem;\n    margin: 0 auto;\n}\n\n.error-404-text {\n    font-size: 120px;\n    font-weight: 800;\n    color: var(--brand-100);\n    line-height: 1;\n    user-select: none;\n    letter-spacing: -0.05em;\n    margin-bottom: 2rem;\n    display: inline-block;\n}\n\n@media (min-width: 768px) {\n    .error-404-text {\n        font-size: 160px;\n    }\n}\n\n.error-heading {\n    font-size: 28px;\n    font-weight: 700;\n    color: var(--brand-900);\n    margin-bottom: 1rem;\n    letter-spacing: -0.025em;\n}\n\n@media (min-width: 768px) {\n    .error-heading {\n        font-size: 34px;\n    }\n}\n\n.error-desc {\n    font-size: 18px;\n    color: var(--text-muted);\n    margin-bottom: 2rem;\n    line-height: 1.6;\n}\n\n@media (min-width: 768px) {\n    .error-desc {\n        font-size: 20px;\n    }\n}\n\n.error-notice-box {\n    background: var(--brand-50);\n    border: 1px solid var(--border-color);\n    border-radius: 6px;\n    padding: 1rem;\n    margin-bottom: 2rem;\n    display: inline-block;\n    box-shadow: var(--shadow-sm);\n}\n\n.error-notice-text {\n    font-size: 17px;\n    font-weight: 700;\n    color: var(--text-dark);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 10px;\n}\n\n.error-countdown {\n    color: var(--brand-red);\n    font-size: 24px;\n    margin: 0 4px;\n    display: inline-block;\n    width: 1rem;\n    text-align: center;\n}\n\n.error-btn {\n    background: var(--brand-900);\n    color: var(--bg-white);\n    font-weight: 700;\n    padding: 14px 32px;\n    border-radius: 2px;\n    transition: background var(--transition-normal);\n    box-shadow: var(--shadow-md);\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    font-size: 18px;\n}\n\n.error-btn:hover {\n    background: var(--brand-accent);\n}\n\n/* \n--------------------------------------------------------------------------\n   17. MINIMALIST E-COMMERCE FOOTER\n--------------------------------------------------------------------------\n*/\n.site-footer {\n    background-color: #ffffff;\n    color: #333333;\n    padding-top: 16px !important; /* অতিরিক্ত ৪ রেম (64px) প্যাডিং কমানো হয়েছে */\n    padding-bottom: 2rem;\n    border-top: 1px solid #f0f0f0;\n    margin-top: 8px !important;\n    width: 100%;\n}\n.footer-grid {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 2.5rem;\n    margin-bottom: 3rem;\n    padding-bottom: 3rem;\n    border-bottom: 1px solid #f0f0f0;\n}\n@media (min-width: 640px) { .footer-grid { grid-template-columns: repeat(2, 1fr); } }\n@media (min-width: 1024px) { .footer-grid { grid-template-columns: repeat(4, 1fr); } }\n\n.footer-col { display: flex; flex-direction: column; gap: 1.25rem; }\n.footer-logo h2 { font-size: 26px; font-weight: 800; color: #000000; letter-spacing: -0.02em; line-height: 1; }\n.footer-logo h2 span { color: #888888; font-size: 15px; font-weight: 400; }\n.footer-about-text { font-size: 14px; color: #666666; line-height: 1.6; text-align: left; }\n\n.footer-col-title { color: #000000; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }\n.footer-links { display: flex; flex-direction: column; gap: 12px; font-size: 14px; color: #666666; }\n.footer-links a { transition: opacity 0.2s ease, color 0.2s ease; }\n.footer-links a:hover { opacity: 0.7; color: #000000; }\n\n.social-icons-row { display: flex; gap: 16px; align-items: center; }\n.social-icon { font-size: 16px; color: #000000; transition: opacity 0.2s ease; display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; border: 1px solid #f0f0f0; border-radius: 50%; }\n.social-icon:hover { opacity: 0.6; background: #fafafa; }\n\n.contact-info { font-size: 14px; color: #666666; display: flex; flex-direction: column; gap: 8px; }\n.contact-info p { display: flex; align-items: center; gap: 10px; }\n.contact-info i { width: 16px; color: #000000; }\n\n.footer-bottom { display: flex; flex-direction: column; justify-content: space-between; align-items: center; font-size: 13px; color: #999999; gap: 1rem; width: 100%; text-align: center; }\n@media (min-width: 768px) { .footer-bottom { flex-direction: row; text-align: left; } }\n.dev-credit { color: #000000; font-weight: 600; }\n\n/* \n--------------------------------------------------------------------------\n   18. BACK TO TOP BUTTON\n--------------------------------------------------------------------------\n*/\n.back-to-top {\n    position: fixed;\n    bottom: 1.5rem;\n    right: 1.5rem;\n    background: var(--brand-900);\n    color: var(--bg-white);\n    width: 48px;\n    height: 48px;\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    box-shadow: var(--shadow-lg);\n    transition: all var(--transition-normal);\n    z-index: 50;\n    cursor: pointer;\n    border: 1px solid #374151;\n    opacity: 0;\n    visibility: hidden;\n    transform: translateY(20px);\n}\n\n.back-to-top:hover {\n    background: var(--brand-accent);\n}\n\n.back-to-top.show {\n    opacity: 1;\n    visibility: visible;\n    transform: translateY(0);\n}\n\n/* 19. PERFECT AD SPACES WITH FALLBACK SYSTEM */\n.responsive-ad-wrapper {\n    width: 100%;\n    margin: 8px auto !important;\n    text-align: center;\n    display: block; \n    min-height: 90px; /* AdSense Policy Safe Min-Height */\n    overflow: hidden;\n    transition: all 0.3s ease;\n}\n.fallback-slot {\n    min-height: 250px; /* শুধুমাত্র Adsterra এর জন্য 250px ফিক্সড */\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n/* যদি পুরোটাই খালি থাকে তবে গায়েব হয়ে যাবে */\n.responsive-ad-wrapper.collapsed-ad {\n    display: none !important;\n    margin: 0 !important;\n    min-height: 0 !important;\n    height: 0 !important;\n}\n\n.adsense-slot ins.adsbygoogle {\n    display: block !important;\n    width: 100% !important;\n}\n\n\n\n\n\n/* \n--------------------------------------------------------------------------\n   20. COMMUNITY JOIN WIDGETS & POPUP CSS (FLAT & PREMIUM)\n--------------------------------------------------------------------------\n*/\n.community-join-wrapper {\n    background: var(--bg-white);\n    border: 1px solid var(--brand-200);\n    border-radius: 8px;\n    padding: 24px 20px;\n    margin: 25px 0;\n    text-align: center;\n    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.02); /* Very flat & premium shadow */\n}\n.community-title {\n    font-size: 20px;\n    font-weight: 700;\n    color: var(--brand-900);\n    margin-bottom: 8px;\n}\n.community-desc {\n    font-size: 15px;\n    color: var(--text-muted);\n    margin-bottom: 20px;\n    line-height: 1.6;\n}\n.community-buttons {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 12px;\n    justify-content: center;\n}\n.btn-join {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    padding: 12px 20px;\n    border-radius: 6px;\n    color: #ffffff !important;\n    font-size: 15px;\n    font-weight: 700;\n    transition: opacity 0.3s ease;\n    text-decoration: none;\n    flex: 1 1 calc(33.333% - 12px);\n    min-width: 140px;\n    white-space: nowrap;\n}\n.btn-join:hover {\n    opacity: 0.85; /* Premium flat hover effect */\n}\n.btn-join.fb-join { background: #2929FF; }\n.btn-join.tg-join { background: #2929FF; }\n.btn-join.wa-join { background: #186100; }\n.btn-join i { font-size: 18px; }\n\n/* 100% Mobile Responsive for Buttons */\n@media (max-width: 640px) {\n    .btn-join {\n        flex: 1 1 100%;\n        width: 100%;\n    }\n}\n\n/* Popup Specific CSS (100% Responsive & Bulletproof) */\n.community-popup-overlay {\n    position: fixed;\n    top: 0; left: 0; right: 0; bottom: 0; /* মোবাইলের ফুল স্ক্রিন কভার করবে */\n    width: 100%; height: 100%;\n    background: rgba(15, 23, 42, 0.75);\n    backdrop-filter: blur(5px);\n    -webkit-backdrop-filter: blur(5px); /* Safari / iPhone সাপোর্ট */\n    z-index: 999999 !important; /* সর্বোচ্চ প্রায়োরিটি, কোনো কিছুর নিচে ঢাকা পড়বে না */\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    opacity: 0;\n    visibility: hidden;\n    transition: all 0.3s ease-in-out;\n}\n.community-popup-overlay.show {\n    opacity: 1;\n    visibility: visible;\n}\n.community-popup-content {\n    background: var(--bg-white);\n    width: 92%;\n    max-width: 420px;\n    border-radius: 12px;\n    padding: 32px 24px;\n    position: relative;\n    transform: scale(0.95) translateY(20px);\n    transition: all 0.3s ease-out;\n    text-align: center;\n    border: 1px solid var(--brand-100);\n    box-shadow: 0 10px 40px rgba(0,0,0,0.15);\n    max-height: 90vh; /* ছোট মোবাইলে কনটেন্ট কেটে গেলে স্ক্রল হবে */\n    overflow-y: auto; \n}\n\n/* এক্সট্রা মোবাইল অপ্টিমাইজেশন */\n@media (max-width: 480px) {\n    .community-popup-content {\n        padding: 24px 16px; /* মোবাইলের জন্য পারফেক্ট প্যাডিং */\n    }\n    .community-popup-content .community-title {\n        font-size: 20px !important;\n    }\n    .community-popup-content .community-desc {\n        font-size: 15px !important;\n        margin-bottom: 16px;\n    }\n    .popup-icon-top {\n        width: 48px; height: 48px; font-size: 22px; margin-bottom: 12px;\n    }\n}\n.community-popup-overlay.show .community-popup-content {\n    transform: scale(1) translateY(0);\n}\n.popup-close-btn {\n    position: absolute;\n    top: 12px; right: 12px;\n    background: var(--brand-50);\n    color: var(--text-muted);\n    width: 32px; height: 32px;\n    border-radius: 6px;\n    display: flex; align-items: center; justify-content: center;\n    font-size: 16px;\n    cursor: pointer;\n    transition: all 0.2s ease;\n}\n.popup-close-btn:hover { \n    background: #fef2f2;\n    color: var(--brand-red);\n}\n.popup-icon-top {\n    width: 56px; height: 56px;\n    background: var(--brand-50);\n    border-radius: 12px; /* Flat square-rounded style */\n    display: flex; align-items: center; justify-content: center;\n    font-size: 26px; color: var(--brand-accent);\n    margin: 0 auto 16px auto;\n}\n\n/* \n--------------------------------------------------------------------------\n   21. PRINT MEDIA CSS (PRINTER FRIENDLY)\n--------------------------------------------------------------------------\n*/\n@media print {\n    body {\n        background: #fff !important;\n        color: #000 !important;\n        overflow: visible !important;\n    }\n    .no-print, aside, nav, footer, header, .mobile-menu-overlay, .back-to-top, .responsive-ad-wrapper, .site-topbar, .custom-lang-dropdown {\n        display: none !important;\n    }\n    .main-wrapper {\n        margin: 0 !important;\n        padding: 0 !important;\n        width: 100% !important;\n        max-width: 100% !important;\n        background: transparent !important;\n    }\n    .single-post-wrapper {\n        width: 100% !important;\n        margin: 0 !important;\n        padding: 0 !important;\n        box-shadow: none !important;\n        border: none !important;\n        position: static !important;\n    }\n    #article-content {\n        text-align: justify !important;\n        color: #000;\n        font-size: 16pt !important;\n        line-height: 1.6;\n        z-index: 10;\n        position: relative;\n    }\n    #article-title {\n        text-align: left !important;\n        font-size: 26pt !important;\n        margin-bottom: 15px;\n    }\n    h2, h3, h4 {\n        text-align: left !important;\n        page-break-after: avoid;\n    }\n    img {\n        max-width: 100% !important;\n        page-break-inside: avoid;\n    }\n    body::after {\n        content: \"\";\n        position: fixed;\n        top: 0;\n        left: 0;\n        right: 0;\n        bottom: 0;\n        background-image: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0icmdiYSgwLDAsMCwwLjA4KSIgdHJhbnNmb3JtPSJyb3RhdGUoLTQ1IDE1MCAxNTApIiBmb250LWZhbWlseT0iQXJpYWwiPlRlcGxpdmUuY29tPC90ZXh0Pjwvc3ZnPg==');\n        background-repeat: repeat;\n        pointer-events: none;\n        z-index: -1;\n    }\n}\n\n/* =======================================================\n   PREMIUM MINIMALIST E-COMMERCE PRODUCT PAGE (FULL WIDTH)\n   ======================================================= */\n/* Force Full Width & Hide Sidebar on Product Page */\n.single-post-wrapper { max-width: 100% !important; padding: 0 15px !important; margin: 0 auto !important; }\n.single-post-flex { display: block !important; }\n.single-main-col { width: 100% !important; max-width: 100% !important; }\n#sidebar-post { display: none !important; }\n\n.product-page-layout {\n    display: flex;\n    flex-direction: column;\n    gap: 2rem;\n    width: 100%;\n    margin-bottom: 3rem;\n    margin-top: 1rem;\n}\n@media (min-width: 992px) {\n    .product-page-layout {\n        flex-direction: row;\n        align-items: flex-start;\n    }\n}\n\n\n/* --- Left: Minimalist Product Gallery (1:1 Ratio) --- */\n.product-gallery { width: 100%; flex-shrink: 0; }\n@media (min-width: 992px) {\n    .product-gallery { width: 45%; position: sticky; top: 80px; }\n}\n.main-image-container {\n    width: 100%; \n    aspect-ratio: 1 / 1; /* পারফেক্ট স্কয়ার */\n    background: #fafafa;\n    border: 1px solid #f0f0f0; \n    margin-bottom: 10px;\n    display: flex; align-items: center; justify-content: center; overflow: hidden;\n}\n.main-image-container img { \n    width: 100%; \n    height: 100%; \n    object-fit: cover; /* ছবিকে স্কয়ারের সাথে ফিট করবে */\n}\n.thumbnail-gallery { \n    display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; \n}\n.thumbnail-gallery::-webkit-scrollbar { display: none; }\n.p-thumb {\n    width: calc(20% - 6.4px); /* ৫টি থাম্বনেইল সুন্দরভাবে বসবে */\n    aspect-ratio: 1 / 1; /* থাম্বনেইলও পারফেক্ট স্কয়ার */\n    height: auto; \n    object-fit: cover; \n    background: #fafafa;\n    border: 1px solid #f0f0f0; \n    cursor: pointer; \n    opacity: 0.5; \n    transition: opacity 0.2s ease; /* হোভারলেস, শুধু অপাসিটি চেঞ্জ */\n}\n.p-thumb.active-thumb, .p-thumb:hover { \n    opacity: 1; \n    border-color: #000000; \n}\n\n/* ================= MINIMAL DARAZ/AMAZON STYLE HERO SECTION (SHADOWLESS) ================= */\n.hero-bento-grid {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 10px;\n    width: 100%;\n    margin: 10px 0 18px 0;\n}\n\n.eco-hero-wrapper {\n    width: 100%;\n    position: relative;\n    overflow: hidden;\n    background: #f8fafc;\n    aspect-ratio: 16 / 9;\n    border: 1px solid #e2e8f0;\n    border-radius: 6px;\n    box-shadow: none !important;\n}\n\n.eco-hero-slide {\n    position: absolute;\n    inset: 0;\n    opacity: 0;\n    visibility: hidden;\n    transition: opacity 0.8s ease-in-out, visibility 0.8s ease-in-out;\n}\n.eco-hero-slide.active { opacity: 1; visibility: visible; z-index: 2; }\n.eco-hero-slide img { width: 100%; height: 100%; object-fit: cover; display: block; }\n\n.hero-dots-container {\n    position: absolute;\n    bottom: 10px;\n    left: 50%;\n    transform: translateX(-50%);\n    display: flex;\n    gap: 7px;\n    z-index: 10;\n    padding: 5px 12px;\n    background: rgba(15, 23, 42, 0.38);\n    border-radius: 20px;\n}\n.hero-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255, 255, 255, 0.45); cursor: pointer; transition: 0.25s ease; }\n.hero-dot.active { background: #ffffff; width: 20px; border-radius: 10px; }\n\n/* Right Side Panel (Minimal & Strictly Shadowless) */\n.hero-side-panel {\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    width: 100%;\n    min-width: 0;\n}\n\n.hero-promo-card {\n    background: #ffffff;\n    border: 1px solid #e2e8f0;\n    border-radius: 6px;\n    padding: 14px;\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    gap: 8px;\n    box-shadow: none !important;\n}\n\n.hero-promo-top {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n}\n.hero-flat-badge {\n    background: #dcfce7;\n    color: #15803d;\n    font-size: 11px;\n    font-weight: 800;\n    padding: 3px 9px;\n    border-radius: 4px;\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n}\n.hero-verified-tag {\n    font-size: 11px;\n    font-weight: 700;\n    color: #64748b;\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n}\n\n.hero-promo-title {\n    font-size: 17px;\n    font-weight: 800;\n    color: #0f172a;\n    line-height: 1.3;\n    margin: 0;\n}\n.hero-promo-desc {\n    font-size: 13px;\n    color: #64748b;\n    line-height: 1.45;\n    margin: 0;\n}\n\n.hero-coupon-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    background: #f8fafc;\n    border: 1px dashed #cbd5e1;\n    border-radius: 4px;\n    padding: 7px 10px;\n    margin-top: 2px;\n}\n.hero-coupon-code { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #64748b; }\n.hero-coupon-code strong { font-size: 14px; font-weight: 900; color: #0f172a; letter-spacing: 0.8px; font-family: monospace; }\n.hero-coupon-copy {\n    background: #0f172a;\n    color: #ffffff;\n    border: none;\n    border-radius: 4px;\n    padding: 5px 12px;\n    font-size: 11px;\n    font-weight: 800;\n    text-transform: uppercase;\n    cursor: pointer;\n    transition: background 0.2s ease;\n}\n.hero-coupon-copy:hover { background: #16a34a; }\n\n/* 4 Quick Links Grid */\n.hero-quick-grid {\n    display: grid;\n    grid-template-columns: repeat(4, 1fr);\n    gap: 8px;\n}\n.hero-quick-item {\n    background: #ffffff;\n    border: 1px solid #e2e8f0;\n    border-radius: 6px;\n    padding: 10px 6px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    text-align: center;\n    text-decoration: none;\n    color: #0f172a;\n    transition: border-color 0.2s ease, background 0.2s ease;\n    box-shadow: none !important;\n}\n.hero-quick-item:hover {\n    border-color: #16a34a;\n    background: #f8fafc;\n}\n.hq-icon {\n    width: 34px;\n    height: 34px;\n    border-radius: 6px;\n    background: #f1f5f9;\n    color: #0f172a;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 15px;\n}\n.hq-icon.hq-wa { background: #dcfce7; color: #16a34a; }\n.hq-icon.hq-app { background: #eff6ff; color: #1d4ed8; }\n.hq-text { font-size: 11.5px; font-weight: 700; color: #334155; line-height: 1.25; }\n\n/* Mobile Compact Polish */\n@media (max-width: 767px) {\n    .hero-bento-grid { padding: 0 8px; margin: 8px 0 14px 0; }\n    .hero-promo-desc { display: none; }\n    .hero-promo-card { padding: 10px 12px; gap: 6px; }\n    .hero-promo-title { font-size: 15px; }\n    .hq-text { font-size: 10.5px; }\n}\n\n/* Tablet View */\n@media (min-width: 768px) and (max-width: 1023px) {\n    .hero-side-panel {\n        display: grid;\n        grid-template-columns: 1fr 1fr;\n        gap: 12px;\n    }\n    .hero-quick-grid {\n        grid-template-columns: repeat(2, 1fr);\n    }\n}\n\n/* PC / Desktop Daraz-Amazon Split Layout */\n@media (min-width: 1024px) {\n    .hero-bento-grid {\n        grid-template-columns: minmax(0, 62%) minmax(0, 38%);\n        gap: 14px;\n        align-items: stretch;\n        margin: 14px 0 22px 0;\n    }\n    .eco-hero-wrapper {\n        max-height: 460px;\n    }\n    .hero-side-panel {\n        justify-content: space-between;\n        gap: 12px;\n    }\n    .hero-promo-card {\n        flex: 1;\n        padding: 18px 20px;\n    }\n    .hero-promo-title { font-size: 20px; }\n    .hero-quick-grid {\n        flex: 1;\n        grid-template-columns: repeat(2, 1fr);\n        gap: 10px;\n    }\n    .hero-quick-item {\n        flex-direction: row;\n        justify-content: flex-start;\n        text-align: left;\n        padding: 12px 14px;\n        gap: 10px;\n    }\n    .hq-text { font-size: 13.5px; }\n}\n\n/* ================= MINIMAL CATEGORY (GRID + SLIDER WITH ARROWS) ================= */\n.eco-cat-wrapper { background: transparent; margin-bottom: 2rem; position: relative; padding: 0 8px; }\n#cat-toggle-btn { order: 99; } \n.mobile-menu-btn-custom { display: none; }\n@media (max-width: 768px) { .mobile-menu-btn-custom { display: flex; } }\n.eco-cat-grid-slider { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px 4px; padding: 0 4px; }\n.eco-cat-item-b { display: flex; flex-direction: column; align-items: center; gap: 6px; text-decoration: none; text-align: center; cursor: pointer; }\n\n/* Minimal Image Box without Shadows and Hover effects, Light rounded corner */\n.eco-cat-img-b { width: 62px; height: 62px; margin: 0 auto; border-radius: 12px; background: #f8fafc; border: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: center; overflow: hidden; transition: 0.2s; }\n.eco-cat-img-b img { width: 100%; height: 100%; object-fit: cover; }\n\n.eco-cat-text-b { font-size: 11px; font-weight: 700; color: #334155; line-height: 1.2; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; height: 2.4em; padding: 0 2px; width: 100%; }\n.cat-hidden-mobile { display: none; }\n.cat-hidden-mobile.show { display: flex; }\n\n/* Navigation Arrows (Hidden on Mobile) */\n.cat-nav-btn { display: none; position: absolute; top: 35px; transform: translateY(-50%); z-index: 10; width: 32px; height: 32px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 50%; box-shadow: 0 2px 5px rgba(0,0,0,0.1); cursor: pointer; align-items: center; justify-content: center; color: #64748b; transition: 0.2s; outline: none; }\n.cat-nav-btn:hover { color: #000; background: #f8fafc; }\n.cat-nav-left { left: -5px; }\n.cat-nav-right { right: -5px; }\n\n/* PC Styles: Slider with Buttons */\n@media (min-width: 768px) {\n    .eco-cat-wrapper { padding: 0 25px; }\n    .eco-cat-grid-slider { display: flex; overflow-x: auto; scrollbar-width: none; scroll-behavior: smooth; gap: 16px; padding: 5px 0; }\n    .eco-cat-grid-slider::-webkit-scrollbar { display: none; }\n    .eco-cat-item-b { flex: 0 0 calc((100% - 160px) / 11); min-width: 80px; }\n    .eco-cat-img-b { width: 80px; height: 80px; border-radius: 12px; }\n    .eco-cat-text-b { font-size: 13px; }\n    .cat-hidden-mobile { display: flex; }\n    #cat-toggle-btn { display: none !important; }\n    .cat-nav-btn { display: flex; top: 45px;} /* Show buttons on PC */\n}\n\n/* ================= SLIDE-OUT CART DRAWER & QTY BOX ================= */\n.cart-drawer-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); z-index: 999998; opacity: 0; visibility: hidden; transition: 0.3s; }\n.cart-drawer-overlay.show { opacity: 1; visibility: visible; }\n.cart-drawer { position: fixed; top: 0; right: -400px; width: 100%; max-width: 380px; height: 100%; background: #fff; z-index: 999999; transition: right 0.3s ease; display: flex; flex-direction: column; box-shadow: -5px 0 15px rgba(0,0,0,0.1); }\n.cart-drawer.open { right: 0; }\n.cart-header { padding: 20px; border-bottom: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; }\n.cart-header h3 { font-size: 18px; font-weight: 800; margin: 0; color: #000; }\n.close-cart-btn { background: none; border: none; font-size: 20px; cursor: pointer; color: #000; }\n.cart-body { padding: 20px; flex-grow: 1; overflow-y: auto; }\n.cart-footer { padding: 20px; border-top: 1px solid #e5e7eb; background: #f8fafc; }\n.cart-item-mini { display: flex; gap: 15px; border-bottom: 1px solid #e5e7eb; padding-bottom: 15px; margin-bottom: 15px; }\n.cart-item-mini:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }\n.cart-item-mini img { width: 75px; height: 75px; object-fit: cover; border: 1px solid #e5e7eb; border-radius: 4px; }\n.cart-item-details { flex-grow: 1; display: flex; flex-direction: column; justify-content: center; }\n.cart-item-title-mini { font-size: 14px; font-weight: 700; color: #000; margin-bottom: 6px; line-height: 1.3; }\n.cart-item-price-mini { font-size: 15px; font-weight: 800; color: #16a34a; }\n.remove-mini-btn { color: #ef4444; background: none; border: none; font-size: 13px; cursor: pointer; padding: 4px 8px; border-radius: 4px; font-weight: 700; transition: 0.2s; }\n.remove-mini-btn:hover { background: #fef2f2; }\n.mini-qty-box { display: flex; border: 1px solid #e2e8f0; border-radius: 4px; overflow: hidden; height: 28px; width: 80px; }\n.mini-qty-box button { background: #f8fafc; border: none; width: 26px; cursor: pointer; font-weight: bold; color: #334155; transition: 0.2s; }\n.mini-qty-box button:hover { background: #e2e8f0; }\n.mini-qty-box input { width: 28px; text-align: center; border: none; font-size: 13px; font-weight: 700; color: #000; outline: none; background: #fff; padding: 0; pointer-events: none; }\n.empty-cart-msg { text-align: center; color: #64748b; font-weight: 700; margin-top: 50px; }\n\n\n/* ================= SIMPLE PAGE VIEW (About, Contact etc) ================= */\n.simple-page-wrapper { width: 100%; padding: 40px 15px; background: #f8fafc; min-height: 60vh; }\n.simple-page-inner { max-width: 800px; margin: 0 auto; background: #fff; padding: 40px; border-radius: 8px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); }\n.simple-page-title { font-size: 28px; font-weight: 800; color: #0f172a; margin-bottom: 24px; padding-bottom: 16px; text-align: center; }\n@media (max-width: 768px) {\n    .simple-page-wrapper { padding: 20px 10px; }\n    .simple-page-inner { padding: 10px; }\n    .simple-page-title { font-size: 22px; }\n}\n\n/* --- Right: Product Details --- */\n.product-details { width: 100%; flex-grow: 1; }\n.product-title-eco { font-size: 20px; font-weight: 800; color: #000000; margin-bottom: 8px; line-height: 1.3; }\n.product-reviews-mini { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; color: #64748b; margin-bottom: 1.5rem; }\n.product-reviews-mini .fa-star { color: #fbbf24; }\n/* --- Product Pricing (1-Line No-Wrap Fix) --- */\n.product-pricing { \n    display: flex; \n    align-items: center; \n    gap: 6px; \n    margin-bottom: 1.5rem; \n    flex-wrap: nowrap; /* এক লাইনে রাখার জন্য */\n    overflow-x: auto; /* যদি স্ক্রিনের চেয়ে বড় হয় তবে স্ক্রল হবে */\n    scrollbar-width: none; /* স্ক্রলবার হাইড */\n    white-space: nowrap;\n    width: 100%;\n}\n.product-pricing::-webkit-scrollbar { display: none; }\n\n.product-pricing .new-p { \n    font-size: 26px; /* মোবাইলের জন্য একটু ছোট করা হলো */\n    font-weight: 800; \n    color: #ff3366; \n    white-space: nowrap; \n    line-height: 1; \n    display: flex;\n    align-items: baseline;\n    flex-shrink: 0;\n}\n.product-pricing .new-p span.currency {\n    font-size: 20px; \n    margin-right: 2px;\n    font-weight: 700;\n}\n.product-pricing .old-p { \n    font-size: 15px; \n    font-weight: 600; \n    color: #94a3b8; \n    text-decoration: line-through; \n    white-space: nowrap; \n    line-height: 1; \n    flex-shrink: 0;\n}\n.product-pricing .price-divider {\n    width: 1.5px;\n    height: 18px;\n    background-color: #cbd5e1;\n    margin: 0 2px;\n    flex-shrink: 0;\n}\n.product-pricing .save-amount { \n    color: #0d9488; \n    font-size: 14px; \n    font-weight: 600; \n    white-space: nowrap; \n    line-height: 1; \n    flex-shrink: 0;\n}\n.product-pricing .discount-tag { \n    background-color: rgb(92, 15, 139); \n    color: #ffffff; \n    font-size: 12px; \n    font-weight: 700; \n    padding: 4px 10px; \n    border-radius: 0 12px 0 12px; \n    white-space: nowrap; \n    line-height: 1; \n    display: inline-flex; \n    align-items: center; \n    justify-content: center;\n    margin-left: 2px;\n    flex-shrink: 0;\n}\n\n@media (min-width: 768px) {\n    .product-pricing { gap: 10px; overflow: visible; }\n    .product-pricing .new-p { font-size: 32px; }\n    .product-pricing .new-p span.currency { font-size: 26px; margin-right: 3px; }\n    .product-pricing .old-p { font-size: 18px; }\n    .product-pricing .save-amount { font-size: 17px; }\n    .product-pricing .discount-tag { font-size: 14px; padding: 5px 14px; border-radius: 0 16px 0 16px; }\n    .product-pricing .price-divider { height: 22px; margin: 0 4px; }\n}\n.product-short-desc { font-size: 15px; color: #334155; line-height: 1.6; margin-bottom: 2rem; }\n\n/* --- Variants & Actions --- */\n.variant-label { font-size: 11px; font-weight: 800; text-transform: uppercase; color: #000000; margin-bottom: 8px; display: block; letter-spacing: 0.5px; }\n.size-options { display: flex; gap: 10px; margin-bottom: 2rem; }\n.size-btn { padding: 8px 16px; border: 1px solid #e5e7eb; background: transparent; font-size: 13px; font-weight: 700; color: #000000; cursor: pointer; }\n.size-btn.active { background: #000000; color: #ffffff; border-color: #000000; }\n.action-row { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 15px; align-items: stretch; }\n.qty-selector { display: flex; border: 1px solid #e5e7eb; width: 120px; height: 48px; flex-shrink: 0; }\n.qty-btn { width: 35px; background: #f8fafc; border: none; font-size: 18px; cursor: pointer; color: #000; transition: 0.2s; }\n.qty-btn:hover { background: #e2e8f0; }\n.qty-input { width: 50px; text-align: center; border: none; font-size: 16px; font-weight: 700; color: #000; outline: none; }\n.btn-add-cart { flex-grow: 1; min-width: 200px; height: 48px; background: transparent; border: 2px solid #000000; color: #000000; font-weight: 800; font-size: 15px; cursor: pointer; transition: 0.2s; display: flex; justify-content: center; align-items: center; gap: 8px; }\n.btn-add-cart:hover { background: #000000; color: #ffffff; }\n.buy-action-grid { display: grid; grid-template-columns: 1fr 1.6fr; gap: 10px; margin-bottom: 1.5rem; }\n.btn-wa-contact { width: 100%; height: 48px; background: #25D366; color: #ffffff; border: none; font-weight: 800; font-size: 14px; cursor: pointer; transition: all 0.3s ease; display: flex; justify-content: center; align-items: center; gap: 6px; border-radius: 4px; white-space: nowrap; }\n.btn-buy-now { width: 100%; height: 48px; background: #0f172a; color: #ffffff; border: none; font-weight: 800; font-size: 15px; cursor: pointer; transition: all 0.3s ease; display: flex; justify-content: center; align-items: center; border-radius: 4px; white-space: nowrap; box-shadow: 0 4px 12px rgba(15,23,42,0.15); letter-spacing: 0.5px; }\n.btn-wa-contact:hover { background: #16a34a; }\n.btn-buy-now:hover { background: #000000; transform: translateY(-2px); box-shadow: 0 6px 15px rgba(0,0,0,0.2); }\n\n.fomo-offer-box { background: #f8fafc; border: 1px solid #e2e8f0; padding: 16px 12px; border-radius: 4px; margin-bottom: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; }\n.fomo-offer-text { font-size: 14px; color: #0f172a; font-weight: 800; display: flex; align-items: center; gap: 6px; line-height: 1.4; text-align: center; justify-content: center; letter-spacing: 0.5px; }\n.fomo-timer-display { display: flex; gap: 8px; align-items: center; justify-content: center; flex-wrap: wrap; width: 100%; }\n.fomo-time-block { background: #ffffff; border: 1px solid #cbd5e1; color: #64748b; font-weight: 700; font-size: 11px; padding: 6px 10px; border-radius: 4px; display: flex; align-items: center; gap: 4px; letter-spacing: 0.5px; white-space: nowrap; text-transform: uppercase; }\n.fomo-time-block b { font-weight: 800; font-size: 14px; color: #0f172a; }\n\n/* Live Viewers & Stock Box (Responsive 1-Line) */\n.live-stock-wrapper { display: flex; align-items: center; justify-content: flex-start; gap: 4px; margin-top: -5px; margin-bottom: 20px; flex-wrap: nowrap; font-size: 11px; font-weight: 600; color: #0f172a; overflow: hidden; white-space: nowrap; width: 100%; letter-spacing: -0.2px; }\n.live-viewers-plain { display: flex; align-items: center; gap: 3px; }\n.live-viewers-plain .blink-icon { animation: blinker 1.5s linear infinite; color: #ef4444; font-size: 12px; }\n.live-viewers-plain strong { color: #dc2626; font-weight: 800; font-size: 12.5px; transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); display: inline-block; min-width: 16px; text-align: center; }\n.live-viewers-plain strong.pop { transform: scale(1.3) translateY(-1px); color: #991b1b; }\n.stock-left-plain { display: flex; align-items: center; gap: 3px; }\n.stock-left-plain strong { color: #ff3366; font-weight: 800; font-size: 12.5px; }\n@keyframes blinker { 50% { opacity: 0.2; } }\n\n@media (min-width: 640px) {\n    .live-stock-wrapper { gap: 10px; font-size: 14.5px; letter-spacing: normal; }\n    .live-viewers-plain { gap: 6px; }\n    .live-viewers-plain .blink-icon { font-size: 15px; }\n    .live-viewers-plain strong { font-size: 16px; min-width: 22px; }\n    .stock-left-plain { gap: 6px; }\n    .stock-left-plain strong { font-size: 16px; }\n}\n\n@media (min-width: 640px) {\n    .fomo-offer-box { padding: 20px 16px; }\n    .fomo-offer-text { font-size: 15px; }\n    .fomo-time-block { font-size: 12px; padding: 6px 12px; }\n    .fomo-time-block b { font-size: 15px; }\n    .buy-action-grid { grid-template-columns: 1fr 2fr; gap: 14px; }\n    .btn-wa-contact { font-size: 15px; gap: 8px; }\n    .btn-buy-now { font-size: 16px; }\n}\n.stock-alert { background: #f8fafc; border: 1px solid #e5e7eb; padding: 1rem; font-size: 13px; color: #334155; font-weight: 700; }\n\n/* --- Review Static UI (Exact Play Store Style, Full Width) --- */\n.review-static-ui { border-top: 1px solid #e5e7eb; padding-top: 1.5rem; margin-top: 1rem; margin-bottom: 0.5rem; display: flex; flex-direction: column; width: 100%; }\n.review-header { margin-bottom: 1rem; width: 100%; display: flex; justify-content: space-between; align-items: center; flex-wrap: nowrap; gap: 10px; }\n.review-header h3 { font-size: 20px !important; font-weight: 800; color: #000; margin: 0; white-space: nowrap; }\n\n/* Minimalist Write Review Button */\n.write-review-btn { background: transparent; border: 1px solid #000; color: #000; font-weight: 700; font-size: 13px; padding: 6px 16px; border-radius: 2px; cursor: pointer; transition: all 0.2s ease; white-space: nowrap; text-transform: uppercase; letter-spacing: 0.5px; display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0; font-family: inherit; }\n.write-review-btn:hover { background: #000; color: #fff; }\n\n/* Review Iframe Modal CSS */\n.review-modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); z-index: 999999; display: flex; align-items: center; justify-content: center; opacity: 0; visibility: hidden; transition: 0.3s ease; }\n.review-modal-overlay.show { opacity: 1; visibility: visible; }\n.review-modal-content { background: #fff; width: 92%; max-width: 550px; border-radius: 4px; box-shadow: 0 10px 40px rgba(0,0,0,0.15); transform: translateY(20px); transition: 0.3s ease; overflow: hidden; display: flex; flex-direction: column; }\n.review-modal-overlay.show .review-modal-content { transform: translateY(0); }\n.review-modal-header { padding: 15px 20px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center; background: #fafafa; }\n.review-modal-header h4 { margin: 0; font-size: 16px; font-weight: 800; color: #000; text-transform: uppercase; letter-spacing: 0.5px; }\n.close-modal-btn { background: none; border: none; font-size: 20px; cursor: pointer; color: #666; transition: 0.2s; padding: 0; line-height: 1; display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; }\n.close-modal-btn:hover { color: #e60000; }\n.review-iframe-container { padding: 0; width: 100%; height: 320px; background: #fff; }\n.review-iframe-container iframe { width: 100%; height: 100%; border: none; }\n.review-score-area { display: flex; gap: 3rem; align-items: flex-start; width: 100%; flex-wrap: nowrap; }\n@media (max-width: 640px) { .review-score-area { gap: 1.5rem; } }\n.review-stars-col { display: flex; flex-direction: column; min-width: 100px; flex-shrink: 0; }\n.review-score-big { font-size: 60px; font-weight: 700; color: #000; line-height: 1; letter-spacing: -2px; }\n.review-stars-col .stars-wrap { color:#fbbf24; font-size:15px; margin-top:8px; display:flex; gap:2px; }\n.review-stars-col .rev-count { font-size:12px; color:#64748b; margin-top:6px; }\n.progress-bars-area { flex-grow: 1; width: 100%; display: flex; flex-direction: column; gap: 8px; margin-top: 6px; }\n.bar-row { display: flex; align-items: center; gap: 12px; font-size: 13px; font-weight: 700; color: #000; line-height: 1; }\n.bar-track { flex-grow: 1; height: 8px; background: #e2e8f0; border-radius: 4px; overflow: hidden; width: 100%; }\n.bar-fill { height: 100%; background: #fbbf24; border-radius: 4px; }\n\n/* --- Tabs Area --- */\n.product-tabs-section { width: 100%; border-top: none; padding-top: 0.5rem; margin-top: 0; }\n.tab-headers { display: flex; gap: 2rem; border-bottom: 1px solid #e5e7eb; margin-bottom: 2rem; }\n.tab-head { font-size: 16px; font-weight: 800; color: #94a3b8; padding-bottom: 12px; cursor: pointer; border-bottom: 3px solid transparent; transition: 0.2s; }\n.tab-head.active { color: #000000; border-bottom-color: #000000; }\n.tab-body { display: none; }\n.tab-body.active { display: block; animation: fadeIn 0.3s ease; }\n.tab-body p, .tab-body ul { margin-bottom: 15px; color: #334155; font-size: 16px; line-height: 1.7; }\n/* Clean up native blogger comments & Hide Comment Form */\n#tab-reviews .comments-section-area { margin-top: 0 !important; border-top: none !important; padding-top: 0 !important; }\n#tab-reviews .comments-title { display: none; }\n.comments .footer.w-full { display: none !important; } /* Hides Review Comment Box */\n\n/* =========================================\n   NEW E-COMMERCE PRODUCT GRID (NATIVE)\n========================================= */\n/* Grid Layout: Mobile 2, PC 6 */\n.eco-grid-layout {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr); /* মোবাইলে ২টি */\n    gap: 8px; /* মোবাইলে একদম কম গ্যাপ */\n    width: 100%;\n}\n@media (min-width: 640px) {\n    .eco-grid-layout {\n        grid-template-columns: repeat(4, 1fr); /* ট্যাবলেটে ৪টি */\n        gap: 12px;\n    }\n}\n@media (min-width: 1024px) {\n    .eco-grid-layout {\n        grid-template-columns: repeat(6, 1fr); /* পিসিতে ৬টি */\n        gap: 14px;\n    }\n}\n\n/* Card Design Matching Your Image (Minimal Premium with 2px Radius) */\n.eco-product-card {\n    background: #ffffff;\n    border: 1px solid #f0f0f0;\n    display: flex;\n    flex-direction: column;\n    position: relative;\n    transition: box-shadow 0.2s ease;\n    border-radius: 2px;\n    overflow: hidden;\n}\n.eco-product-card:hover {\n    box-shadow: 0 4px 10px rgba(0,0,0,0.06);\n}\n.eco-img-wrap {\n    position: relative;\n    width: 100%;\n    aspect-ratio: 1 / 1; /* স্কয়ার সাইজ ছবি */\n    background-color: #f4f6f8; /* হালকা ব্যাকগ্রাউন্ড */\n    overflow: hidden;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border-radius: 3px 3px 0 0;\n}\n.eco-img-wrap img {\n    width: 100%;\n    height: 100%;\n    object-fit: contain; /* ছবি ক্রপ হবে না, পুরোটা ফ্রেমের ভেতর ফিট থাকবে */\n}\n\n/* Tags & Wishlist Icon */\n.eco-badge {\n    position: absolute;\n    top: 8px;\n    left: 8px;\n    font-size: 10px;\n    font-weight: 800;\n    padding: 3px 6px;\n    color: #fff;\n    text-transform: uppercase;\n    letter-spacing: 0.5px;\n    border-radius: 2px;\n}\n.eco-sale { background-color: #f05c5c; }\n.eco-hot { background-color: #222222; }\n.eco-wishlist {\n    position: absolute;\n    top: 12px;\n    right: 12px;\n    color: #cbd5e1;\n    font-size: 24px;\n    cursor: pointer;\n    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.27), color 0.3s;\n    z-index: 10;\n    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.15)); /* ছবির উপর আইকনটি স্পষ্ট বোঝাতে শ্যাডো */\n}\n.eco-wishlist:hover { color: #ef4444; transform: scale(1.15); }\n.eco-wishlist.active { color: #ef4444; filter: none; }\n\n/* Wishlist Drawer CSS */\n.wishlist-drawer { position: fixed; top: 0; right: -400px; width: 100%; max-width: 380px; height: 100%; background: #fff; z-index: 999999; transition: right 0.3s ease; display: flex; flex-direction: column; box-shadow: -5px 0 15px rgba(0,0,0,0.1); }\n.wishlist-drawer.open { right: 0; }\n.wishlist-item-mini { display: flex; gap: 15px; border-bottom: 1px solid #e5e7eb; padding-bottom: 15px; margin-bottom: 15px; }\n.wishlist-item-mini img { width: 75px; height: 75px; aspect-ratio: 1 / 1; object-fit: cover; background: #f4f6f8; border: 1px solid #e5e7eb; border-radius: 4px; }\n\n/* Content Area */\n.eco-info {\n    padding: 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n}\n.eco-title {\n    font-size: 13px;\n    color: #222;\n    line-height: 1.4;\n    font-weight: 600;\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n    text-align: left;\n    margin: 0;\n    height: 36px; /* টাইটেল ২ লাইন সমান রাখার জন্য */\n}\n.eco-pricing-row {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n.eco-price-new {\n    font-size: 16px;\n    font-weight: 800;\n    color: #111;\n}\n.eco-price-old {\n    font-size: 12px;\n    font-weight: 500;\n    color: #a0a0a0;\n    text-decoration: line-through;\n}\n.eco-rating-row {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    font-size: 11px;\n    color: #888;\n    margin-top: 2px;\n}\n.eco-stars {\n    color: #fbbc04; /* হলুদ রেটিং স্টার */\n    font-size: 10px;\n}\n\n/* SweetAlert Z-Index Fix (Error Popup on Top) */\n.swal2-container { z-index: 99999999 !important; }\n\n/* SweetAlert Z-Index Fix (Error Popup on Top) */\n.swal2-container { z-index: 99999999 !important; }\n\n@keyframes slideUp { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }\n@keyframes zoomIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }\n/* ==========================================================================\n   BUYKORI.COM — PURE WHITE MINIMAL PREMIUM UI + AUTO-LISTS + SKELETON ENGINE\n   Zero Shadow, Ultra-Fast Content-Visibility, Mobile & PC Responsive\n========================================================================== */\n:root {\n    --bk-brand: #B45309;\n    --bk-brand-hover: #92400E;\n    --bk-brand-light: #FEFCE8;\n    --bk-brand-border: #FDE047;\n    --bk-brand-accent: #EAB308;\n    --bk-gold-grad: linear-gradient(135deg, #FEF08A 0%, #FACC15 52%, #F59E0B 100%);\n    --bk-gold-grad-hover: linear-gradient(135deg, #FDE047 0%, #EAB308 55%, #D97706 100%);\n    --bk-gold-grad-soft: linear-gradient(135deg, #FFFDF5 0%, #FEF9C3 55%, #FEF3C7 100%);\n    --bk-crimson: #DC2626;\n    --bk-crimson-light: #FEF2F2;\n    --bk-crimson-border: #FECACA;\n    --bk-amber: #B45309;\n    --bk-amber-light: #FFFBEB;\n    --bk-amber-border: #FDE68A;\n    --bk-slate: #0F172A;\n    --bk-slate-card: #1E293B;\n    --bk-bg: #FFFFFF;\n    --bk-card: #FFFFFF;\n    --bk-subtle: #F8FAFC;\n    --bk-text: #0F172A;\n    --bk-body: #334155;\n    --bk-muted: #64748B;\n    --bk-border: #EAECEF;\n    --bk-border-strong: #D5DCE4;\n    --bk-hdr-h: 56px;\n    --bk-cat-h: 40px;\n    --bk-bnav-h: 56px;\n}\n\n*, *::before, *::after {\n    box-sizing: border-box !important;\n    box-shadow: none !important;\n}\n\nhtml, body {\n    max-width: 100vw !important;\n    overflow-x: clip !important;\n    margin: 0 !important;\n    background-color: #FFFFFF !important;\n    color: var(--bk-text) !important;\n}\n\nbody {\n    padding-top: calc(var(--bk-hdr-h) + var(--bk-cat-h) + 8px) !important;\n    padding-bottom: 0 !important;\n}\n@media (min-width: 960px) {\n    body {\n        padding-top: calc(var(--bk-hdr-h) + var(--bk-cat-h) + 14px) !important;\n        padding-bottom: 0 !important;\n    }\n}\n\n.main-wrapper, #home-view, .single-post-wrapper {\n    background: #FFFFFF !important;\n}\n.container.max-w-1440 {\n    max-width: 1360px !important;\n    padding: 0 12px !important;\n}\n@media (min-width: 768px) {\n    .container.max-w-1440 { padding: 0 20px !important; }\n}\n\n/* ================= 1. UNIVERSAL SKELETON SHIMMER SYSTEM ================= */\n@keyframes bkShimmer {\n    0% { background-position: 200% 0; }\n    100% { background-position: -200% 0; }\n}\n\n.bk-skel,\n.eco-img-wrap:not(.img-loaded),\n.main-image-container:not(.img-loaded),\n.p-thumb:not(.img-loaded),\n.ad-loading-skeleton {\n    background: linear-gradient(90deg, #F3F4F6 25%, #E5E7EB 50%, #F3F4F6 75%) !important;\n    background-size: 200% 100% !important;\n    animation: bkShimmer 1.35s ease-in-out infinite !important;\n}\n\n.eco-img-wrap.img-loaded,\n.main-image-container.img-loaded,\n.p-thumb.img-loaded {\n    background: #FAFAFA !important;\n    animation: none !important;\n}\n\n/* Smooth Image Fade-In without hurting LCP */\n.eco-img-wrap img.bk-lazy-img {\n    opacity: 0;\n    transition: opacity 0.35s ease;\n}\n.eco-img-wrap.img-loaded img.bk-lazy-img,\n.eco-img-wrap img:not(.bk-lazy-img) {\n    opacity: 1;\n}\n\n/* Realistic Skeleton Card Markup (For Related Products & Dynamic Feeds) */\n.bk-skel-card {\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    border-radius: 8px;\n    overflow: hidden;\n    display: flex;\n    flex-direction: column;\n}\n.bk-skel-img { width: 100%; aspect-ratio: 1 / 1; }\n.bk-skel-body { padding: 10px; display: flex; flex-direction: column; gap: 8px; }\n.bk-skel-line { height: 12px; border-radius: 4px; width: 100%; }\n.bk-skel-line.short { width: 62%; }\n.bk-skel-line.price { height: 18px; width: 45%; margin-top: 4px; }\n\n/* ================= 2. PURE WHITE FIXED HEADER ================= */\n.bk-header {\n    position: fixed;\n    top: 0;\n    left: 0;\n    right: 0;\n    height: var(--bk-hdr-h);\n    background: #FFFFFF;\n    border-bottom: 1px solid var(--bk-border);\n    z-index: 1100;\n    width: 100%;\n}\n.bk-header-inner {\n    max-width: 1360px;\n    width: 100%;\n    height: 100%;\n    margin: 0 auto;\n    padding: 0 12px;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 10px;\n}\n@media (min-width: 768px) {\n    .bk-header-inner { padding: 0 20px; gap: 16px; }\n}\n\n.bk-hdr-left { display: flex; align-items: center; gap: 8px; flex-shrink: 0; min-width: 0; }\n.bk-btn-sq {\n    position: relative;\n    width: 36px;\n    height: 36px;\n    border-radius: 6px;\n    border: 1px solid var(--bk-border);\n    background: #FFFFFF;\n    color: var(--bk-body);\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 15px;\n    flex-shrink: 0;\n    transition: border-color 0.15s, color 0.15s, background 0.15s;\n}\n.bk-btn-sq:hover { border-color: var(--bk-brand); color: var(--bk-brand); background: var(--bk-brand-light); }\n\n.bk-brand { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; flex-shrink: 0; }\n.bk-emblem {\n    width: 32px;\n    height: 32px;\n    border-radius: 6px;\n    background: var(--bk-slate);\n    color: var(--bk-brand-accent);\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 14px;\n    flex-shrink: 0;\n}\n.bk-brand-text { display: flex; flex-direction: column; line-height: 1.1; }\n.bk-brand-name { font-size: 18px; font-weight: 800; color: var(--bk-text); letter-spacing: -0.025em; white-space: nowrap; }\n.bk-brand-sub { display: none !important; }\n\n/* PC Inline Search */\n.bk-pc-search { display: none; flex: 1; max-width: 500px; min-width: 0; }\n@media (min-width: 768px) { .bk-pc-search { display: block; } }\n.bk-pc-search form {\n    display: flex;\n    align-items: center;\n    width: 100%;\n    height: 36px;\n    background: #F8FAFC;\n    border: 1px solid var(--bk-border);\n    border-radius: 6px;\n    padding: 0 4px 0 12px;\n    transition: border-color 0.15s, background 0.15s;\n}\n.bk-pc-search form:focus-within { background: #FFFFFF; border-color: var(--bk-brand); }\n.bk-pc-search input { flex: 1; height: 100%; border: none; background: transparent; outline: none; font-size: 13.5px; padding: 0 8px; color: var(--bk-text); }\n.bk-pc-search button { height: 28px; padding: 0 14px; background: var(--bk-gold-grad); color: #1C1917; border: 1px solid #FACC15; border-radius: 4px; font-size: 12px; font-weight: 800; flex-shrink: 0; }\n.bk-pc-search button:hover { background: var(--bk-gold-grad-hover); }\n\n/* Right Actions */\n.bk-hdr-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }\n.bk-mob-search-btn { display: inline-flex; }\n@media (min-width: 768px) { .bk-mob-search-btn { display: none; } }\n\n.bk-pc-pill {\n    display: none;\n    align-items: center;\n    gap: 5px;\n    height: 36px;\n    padding: 0 12px;\n    border-radius: 6px;\n    font-size: 12px;\n    font-weight: 600;\n    border: 1px solid var(--bk-border);\n    background: #FFFFFF;\n    color: var(--bk-body);\n    white-space: nowrap;\n}\n.bk-pc-pill:hover { border-color: var(--bk-brand); color: var(--bk-brand); background: var(--bk-brand-light); }\n@media (min-width: 960px) { .bk-pc-pill { display: inline-flex; } }\n\n.bk-cart-pill {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n    height: 36px;\n    padding: 0 12px;\n    background: var(--bk-gold-grad-soft);\n    border: 1px solid var(--bk-brand-border);\n    border-radius: 6px;\n    color: #78350F;\n    font-size: 12.5px;\n    font-weight: 800;\n    white-space: nowrap;\n    flex-shrink: 0;\n}\n.bk-cart-pill:hover { background: var(--bk-gold-grad); color: #1C1917; }\n.bk-badge-num {\n    position: absolute;\n    top: -4px;\n    right: -4px;\n    min-width: 16px;\n    height: 16px;\n    padding: 0 3px;\n    border-radius: 99px;\n    background: var(--bk-crimson);\n    color: #fff;\n    font-size: 9.5px;\n    font-weight: 700;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.bk-header .custom-lang-dropdown { padding: 0; position: relative; height: 36px; display: flex; align-items: center; }\n.bk-header .lang-menu { top: 44px; right: 0; border: 1px solid var(--bk-border-strong); border-radius: 8px; z-index: 1200; }\n\n/* Mobile Search Drawer */\n.bk-mob-search-drawer {\n    position: fixed;\n    top: var(--bk-hdr-h);\n    left: 0;\n    right: 0;\n    background: #FFFFFF;\n    border-bottom: 1.5px solid var(--bk-brand);\n    padding: 8px 12px;\n    z-index: 1150;\n    display: none;\n}\n.bk-mob-search-drawer.show-mobile { display: block !important; }\n.bk-mob-search-drawer form { display: flex; align-items: center; gap: 6px; width: 100%; }\n.bk-mob-search-drawer input {\n    flex: 1;\n    height: 36px;\n    padding: 0 10px;\n    background: #F8FAFC;\n    border: 1px solid var(--bk-border-strong);\n    border-radius: 6px;\n    font-size: 16px;\n    outline: none;\n}\n.bk-mob-search-drawer input:focus { border-color: var(--bk-brand); background: #FFFFFF; }\n.bk-mob-search-drawer .bk-ms-submit { height: 36px; padding: 0 14px; background: var(--bk-brand); color: #fff; border: none; border-radius: 6px; font-size: 13px; font-weight: 700; }\n\n/* ================= 3. CLEAN WHITE CATEGORY BAR (ULTRA MINIMAL) ================= */\n.bk-catbar {\n    position: fixed;\n    top: var(--bk-hdr-h);\n    left: 0;\n    right: 0;\n    height: var(--bk-cat-h);\n    background: #FFFFFF;\n    color: var(--bk-body);\n    border-bottom: 1px solid var(--bk-border);\n    z-index: 1080;\n}\n.bk-catbar-inner {\n    max-width: 1360px;\n    width: 100%;\n    height: 100%;\n    margin: 0 auto;\n    padding: 0 10px;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n@media (min-width: 768px) { .bk-catbar-inner { padding: 0 20px; } }\n\n.bk-cat-arrow {\n    width: 26px;\n    height: 26px;\n    border-radius: 50%;\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    color: var(--bk-body);\n    display: none;\n    align-items: center;\n    justify-content: center;\n    font-size: 11px;\n    flex-shrink: 0;\n}\n.bk-cat-arrow:hover { border-color: var(--bk-brand); color: var(--bk-brand); background: var(--bk-brand-light); }\n@media (min-width: 768px) { .bk-cat-arrow { display: inline-flex; } }\n\n.bk-catbar-track {\n    flex: 1;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    overflow-x: auto;\n    scrollbar-width: none;\n    scroll-behavior: smooth;\n    min-width: 0;\n}\n.bk-catbar-track::-webkit-scrollbar { display: none; }\n.bk-cat-pill {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    height: 28px;\n    padding: 0 12px;\n    border-radius: 99px;\n    font-size: 12px;\n    font-weight: 600;\n    color: var(--bk-body);\n    background: #F8FAFC;\n    border: 1px solid var(--bk-border);\n    white-space: nowrap;\n    flex-shrink: 0;\n    transition: all 0.15s;\n}\n.bk-cat-pill:hover { color: #78350F; border-color: var(--bk-brand-border); background: var(--bk-gold-grad-soft); }\n.bk-cat-pill.active { background: var(--bk-gold-grad); color: #1C1917; border-color: #EAB308; font-weight: 800; }\n\n/* Slide-Out Drawer */\n.mobile-menu-header {\n    background: #FFFFFF !important;\n    color: var(--bk-text) !important;\n    border-bottom: 1px solid var(--bk-border) !important;\n    padding: 14px 16px !important;\n}\n.mobile-menu-header h2 { color: var(--bk-text) !important; font-size: 19px !important; margin: 0 !important; }\n.mobile-menu-header h2 span { color: var(--bk-brand) !important; font-size: 13px !important; }\n.mobile-close-btn {\n    width: 30px;\n    height: 30px;\n    border-radius: 6px;\n    background: #F8FAFC !important;\n    border: 1px solid var(--bk-border) !important;\n    color: var(--bk-body) !important;\n    font-size: 13px !important;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n/* ================= 4. PURE WHITE HERO STRIP, CATEGORY GRID & OFFER BAR ================= */\n.bk-hero-strip {\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    border-radius: 10px;\n    padding: 14px 16px;\n    margin: 6px 0 14px 0;\n}\n.bk-hero-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }\n.bk-badge {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    height: 24px;\n    padding: 0 9px;\n    border-radius: 99px;\n    font-size: 11px;\n    font-weight: 700;\n    border: 1px solid transparent;\n    white-space: nowrap;\n}\n.bk-badge-brand { background: var(--bk-brand-light); color: var(--bk-brand); border-color: var(--bk-brand-border); }\n.bk-badge-neutral { background: #F8FAFC; color: var(--bk-body); border-color: var(--bk-border); }\n.bk-badge-amber { background: var(--bk-amber-light); color: var(--bk-amber); border-color: var(--bk-amber-border); }\n.bk-live-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--bk-brand-accent); display: inline-block; animation: pulse 1.5s infinite; }\n\n.bk-hero-main { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }\n.bk-hero-h1 { font-size: 17px; font-weight: 800; color: var(--bk-text); line-height: 1.35; margin: 0; letter-spacing: -0.015em; }\n@media (min-width: 768px) { .bk-hero-h1 { font-size: 20px; } }\n.bk-hero-sub { font-size: 12.5px; color: var(--bk-muted); margin-top: 3px; }\n\n.bk-hero-btns { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; width: 100%; max-width: 390px; }\n.bk-btn {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n    height: 34px;\n    padding: 0 12px;\n    border-radius: 6px;\n    font-size: 12px;\n    font-weight: 700;\n    border: 1px solid transparent;\n    white-space: nowrap;\n    cursor: pointer;\n    transition: all 0.15s;\n}\n.bk-btn-brand { background: var(--bk-brand); color: #fff; border-color: var(--bk-brand); }\n.bk-btn-brand:hover { background: var(--bk-brand-hover); }\n.bk-btn-wa { background: #16A34A; color: #fff; border-color: #16A34A; }\n.bk-btn-outline { background: #FFFFFF; color: var(--bk-body); border-color: var(--bk-border-strong); }\n.bk-btn-outline:hover { border-color: var(--bk-brand); color: var(--bk-brand); background: var(--bk-brand-light); }\n\n/* 11-Category Minimal Visual Matrix */\n.bk-cat-matrix { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-bottom: 14px; }\n@media (min-width: 640px) { .bk-cat-matrix { grid-template-columns: repeat(6, minmax(0, 1fr)); } }\n@media (min-width: 1100px) { .bk-cat-matrix { grid-template-columns: repeat(11, minmax(0, 1fr)); } }\n\n.bk-cat-box {\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    border-radius: 8px;\n    padding: 10px 4px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    text-align: center;\n    text-decoration: none;\n    transition: border-color 0.15s, background 0.15s;\n}\n.bk-cat-box:hover { border-color: var(--bk-brand); background: var(--bk-brand-light); }\n.bk-cat-ico {\n    width: 34px;\n    height: 34px;\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border: 1px solid var(--bk-border);\n    background: #FFFFFF;\n    font-size: 14px;\n}\n.bk-cat-lbl { font-size: 11px; font-weight: 700; color: var(--bk-text); line-height: 1.25; }\n\n/* Minimal Coupon CTA Strip */\n.bk-offer-strip {\n    background: #FFFFFF;\n    border: 1px solid var(--bk-brand-border);\n    border-left: 4px solid var(--bk-brand);\n    border-radius: 8px;\n    padding: 12px 16px;\n    margin-bottom: 18px;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 10px;\n}\n.bk-offer-left { display: flex; align-items: center; gap: 10px; min-width: 0; }\n.bk-offer-ico {\n    width: 36px;\n    height: 36px;\n    border-radius: 8px;\n    background: var(--bk-brand-light);\n    color: var(--bk-brand);\n    border: 1px solid var(--bk-brand-border);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 15px;\n    flex-shrink: 0;\n}\n.bk-offer-title { font-size: 14px; font-weight: 800; color: var(--bk-text); margin: 0; }\n.bk-offer-desc { font-size: 12px; color: var(--bk-muted); margin: 2px 0 0 0; }\n\n/* Section Header */\n.bk-sec-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n    margin-bottom: 12px;\n    padding-bottom: 8px;\n    border-bottom: 1px solid var(--bk-border);\n}\n.bk-sec-title { font-size: 16px; font-weight: 800; color: var(--bk-text); display: flex; align-items: center; gap: 7px; margin: 0; }\n\n/* ================= 5. PREMIUM PURE-WHITE PRODUCT CARDS (HIGH-SPEED RENDER) ================= */\n.eco-grid-layout {\n    display: grid !important;\n    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n    gap: 10px !important;\n}\n@media (min-width: 640px) { .eco-grid-layout { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 12px !important; } }\n@media (min-width: 960px) { .eco-grid-layout { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 14px !important; } }\n@media (min-width: 1220px) { .eco-grid-layout { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; gap: 14px !important; } }\n\n.eco-product-card {\n    background: #FFFFFF !important;\n    border: 1px solid var(--bk-border) !important;\n    border-radius: 10px !important;\n    overflow: hidden !important;\n    transition: border-color 0.15s ease !important;\n    content-visibility: auto;\n    contain-intrinsic-size: 1px 290px;\n}\n.eco-product-card:hover { border-color: var(--bk-brand) !important; }\n\n.eco-img-wrap {\n    aspect-ratio: 1 / 1 !important;\n    border-bottom: 1px solid #F1F5F9 !important;\n    border-radius: 0 !important;\n}\n.eco-img-wrap img { width: 100%; height: 100%; object-fit: cover !important; display: block; }\n\n.eco-wishlist {\n    top: 8px !important;\n    right: 8px !important;\n    width: 28px !important;\n    height: 28px !important;\n    border-radius: 6px !important;\n    background: rgba(255, 255, 255, 0.94) !important;\n    border: 1px solid var(--bk-border) !important;\n    font-size: 13px !important;\n    display: flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    color: var(--bk-muted) !important;\n    filter: none !important;\n}\n.eco-wishlist:hover, .eco-wishlist.active {\n    color: var(--bk-crimson) !important;\n    background: var(--bk-crimson-light) !important;\n    border-color: var(--bk-crimson-border) !important;\n}\n\n.eco-info { padding: 10px 12px 12px !important; gap: 6px !important; background: #FFFFFF !important; }\n.eco-title {\n    font-size: 13.5px !important;\n    font-weight: 600 !important;\n    color: var(--bk-text) !important;\n    line-height: 1.4 !important;\n    min-height: 38px !important;\n    height: auto !important;\n}\n.eco-title:hover { color: var(--bk-brand) !important; }\n\n.eco-pricing-row {\n    background: transparent !important;\n    border: none !important;\n    padding: 2px 0 0 0 !important;\n    display: flex;\n    align-items: baseline;\n    gap: 7px;\n}\n.eco-price-new { font-size: 16.5px !important; font-weight: 800 !important; color: var(--bk-brand) !important; }\n.eco-price-old { font-size: 12px !important; color: #94A3B8 !important; }\n.eco-rating-row { padding-top: 6px; border-top: 1px solid #F1F5F9; margin-top: 2px; }\n\n/* ================= 6. AUTO-DESIGNED LISTS, TABLES & TYPOGRAPHY IN DESCRIPTIONS ================= */\n.product-short-desc,\n#rendered-full-desc,\n#rendered-specs,\n.post-body-content {\n    color: var(--bk-body);\n    font-size: 15.5px;\n    line-height: 1.75;\n}\n\n/* Auto-Styled Unordered Lists (Clean Emerald Checkmark Cards) */\n.product-short-desc ul,\n#rendered-full-desc ul,\n#rendered-specs ul,\n.post-body-content ul {\n    list-style: none !important;\n    margin: 12px 0 18px 0 !important;\n    padding: 0 !important;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n}\n\n.product-short-desc ul li,\n#rendered-full-desc ul li,\n#rendered-specs ul li,\n.post-body-content ul li {\n    position: relative;\n    padding: 9px 12px 9px 38px !important;\n    margin: 0 !important;\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    border-radius: 6px;\n    font-size: 14.5px;\n    line-height: 1.55;\n    color: var(--bk-text);\n}\n\n.product-short-desc ul li::before,\n#rendered-full-desc ul li::before,\n#rendered-specs ul li::before,\n.post-body-content ul li::before {\n    content: \"\\2713\";\n    position: absolute;\n    left: 11px;\n    top: 10px;\n    width: 19px;\n    height: 19px;\n    border-radius: 50%;\n    background: var(--bk-brand-light);\n    color: var(--bk-brand);\n    border: 1px solid var(--bk-brand-border);\n    font-size: 11px;\n    font-weight: 800;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    line-height: 1;\n}\n\n/* Compact style for Short Description bullets */\n.product-short-desc ul { gap: 6px; margin: 8px 0 14px 0 !important; }\n.product-short-desc ul li {\n    padding: 6px 10px 6px 34px !important;\n    background: #FAFAFA;\n    border-color: #F1F5F9;\n    font-size: 14px;\n}\n.product-short-desc ul li::before { left: 9px; top: 7px; width: 17px; height: 17px; font-size: 10px; }\n\n/* Auto-Styled Ordered Lists (Clean Numbered Badges) */\n.product-short-desc ol,\n#rendered-full-desc ol,\n#rendered-specs ol,\n.post-body-content ol {\n    list-style: none !important;\n    counter-reset: bk-list-counter;\n    margin: 12px 0 18px 0 !important;\n    padding: 0 !important;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n}\n\n.product-short-desc ol li,\n#rendered-full-desc ol li,\n#rendered-specs ol li,\n.post-body-content ol li {\n    counter-increment: bk-list-counter;\n    position: relative;\n    padding: 10px 12px 10px 42px !important;\n    margin: 0 !important;\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    border-radius: 6px;\n    font-size: 14.5px;\n    line-height: 1.55;\n    color: var(--bk-text);\n}\n\n.product-short-desc ol li::before,\n#rendered-full-desc ol li::before,\n#rendered-specs ol li::before,\n.post-body-content ol li::before {\n    content: counter(bk-list-counter);\n    position: absolute;\n    left: 11px;\n    top: 10px;\n    width: 22px;\n    height: 22px;\n    border-radius: 6px;\n    background: var(--bk-slate);\n    color: #FFFFFF;\n    font-size: 11.5px;\n    font-weight: 800;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n/* Auto-Styled Spec Tables & Subheadings inside Description */\n#rendered-full-desc h2, #rendered-full-desc h3, #rendered-specs h2, #rendered-specs h3 {\n    font-size: 17px;\n    font-weight: 800;\n    color: var(--bk-text);\n    margin: 20px 0 10px 0;\n    padding-left: 10px;\n    border-left: 3px solid var(--bk-brand);\n    line-height: 1.3;\n}\n\n#rendered-full-desc table, #rendered-specs table, .post-body-content table {\n    width: 100% !important;\n    border-collapse: collapse;\n    border: 1px solid var(--bk-border);\n    border-radius: 8px;\n    overflow: hidden;\n    margin: 14px 0;\n    font-size: 14px;\n}\n#rendered-full-desc td, #rendered-full-desc th,\n#rendered-specs td, #rendered-specs th,\n.post-body-content td, .post-body-content th {\n    padding: 10px 12px;\n    border-bottom: 1px solid var(--bk-border);\n    text-align: left;\n}\n#rendered-full-desc th, #rendered-specs th, .post-body-content th {\n    background: #F8FAFC;\n    color: var(--bk-text);\n    font-weight: 700;\n}\n\n/* Sticky Product Gallery + Variants + Toast */\n@media (min-width: 992px) {\n    .product-gallery { top: 108px !important; }\n    .single-post-wrapper { max-width: 1360px !important; }\n}\n.size-options { flex-wrap: wrap !important; }\n.related-posts-bottom {\n    content-visibility: auto;\n    contain-intrinsic-size: 1px 400px;\n}\n.eco-toast {\n    position: fixed;\n    bottom: 70px;\n    left: 50%;\n    transform: translateX(-50%) translateY(40px);\n    background: #0F172A;\n    color: #FFFFFF;\n    padding: 10px 20px;\n    border-radius: 50px;\n    font-size: 13.5px;\n    font-weight: 700;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    z-index: 9999999;\n    opacity: 0;\n    visibility: hidden;\n    transition: all 0.25s ease;\n    white-space: nowrap;\n}\n.eco-toast.show { opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0); }\n\n/* ================= 7. CLEAN MINIMAL FOOTER (LIGHT/SLATE) ================= */\n.site-footer.bk-footer {\n    background: #FFFFFF !important;\n    color: var(--bk-muted) !important;\n    border-top: 1px solid var(--bk-border) !important;\n    margin-top: 32px !important;\n    padding: 28px 0 20px 0 !important;\n    font-size: 13px !important;\n}\n.bk-footer-cols {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 20px;\n    margin-bottom: 20px;\n}\n@media (min-width: 768px) {\n    .bk-footer-cols { grid-template-columns: 1.5fr repeat(4, minmax(0, 1fr)); }\n}\n.bk-footer-h { font-size: 12.5px; font-weight: 800; color: var(--bk-text); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 10px; }\n.bk-footer-list { display: flex; flex-direction: column; gap: 7px; }\n.bk-footer-list a { color: var(--bk-muted); font-size: 13px; transition: color 0.15s; }\n.bk-footer-list a:hover { color: var(--bk-brand); }\n.bk-footer-copy {\n    padding-top: 14px;\n    border-top: 1px solid var(--bk-border);\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 8px;\n    font-size: 12px;\n    color: var(--bk-muted);\n}\n\n/* ================= 8. MOBILE 5-ITEM BOTTOM NAVIGATION ================= */\n.bk-mobile-bnav {\n    position: fixed;\n    bottom: 0;\n    left: 0;\n    right: 0;\n    height: var(--bk-bnav-h);\n    background: #FFFFFF;\n    border-top: 1px solid var(--bk-border);\n    display: grid;\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n    z-index: 1090;\n}\n@media (min-width: 960px) { .bk-mobile-bnav { display: none !important; } }\nbody.is-product-page .bk-mobile-bnav { display: none !important; }\n.bk-bnav-btn {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 3px;\n    font-size: 10.5px;\n    font-weight: 600;\n    color: var(--bk-muted);\n    background: none;\n    border: none;\n    text-decoration: none;\n}\n.bk-bnav-btn i { font-size: 16px; }\n.bk-bnav-btn.active, .bk-bnav-btn:hover { color: var(--bk-brand); }\n\n/* ================= MINIMAL CLEANUP & AUTO-SLIDE IMAGE HERO ================= */\n/* অতিরিক্ত টেক্সট ও অপ্রয়োজনীয় ব্যাজ হাইড (প্রোডাক্ট ডিটেইলস পেজ বাদে) */\n.bk-offer-strip,\n.bk-hero-strip,\n.eco-rating-row,\n.bk-footer-cols p {\n    display: none !important;\n}\n\n.bk-emblem {\n    background: var(--bk-gold-grad) !important;\n    color: #1C1917 !important;\n    border: 1px solid #FACC15 !important;\n}\n\n.bk-btn-brand {\n    background: var(--bk-gold-grad) !important;\n    color: #1C1917 !important;\n    border-color: #EAB308 !important;\n    font-weight: 800 !important;\n}\n.bk-btn-brand:hover {\n    background: var(--bk-gold-grad-hover) !important;\n}\n\n/* Responsive Auto-Slide Image Hero Section */\n.bk-auto-hero {\n    position: relative;\n    width: 100%;\n    margin: 6px 0 16px 0;\n    border-radius: 12px;\n    overflow: hidden;\n    background: var(--bk-gold-grad-soft);\n    border: 1px solid var(--bk-brand-border);\n    aspect-ratio: 16 / 9;\n    user-select: none;\n}\n\n@media (min-width: 768px) {\n    .bk-auto-hero {\n        aspect-ratio: 21 / 8;\n        max-height: 380px;\n        margin: 8px 0 20px 0;\n    }\n}\n\n.bk-auto-slides {\n    position: relative;\n    width: 100%;\n    height: 100%;\n}\n\n.bk-auto-slide {\n    position: absolute;\n    inset: 0;\n    opacity: 0;\n    visibility: hidden;\n    transition: opacity 0.65s ease-in-out, visibility 0.65s ease-in-out;\n    display: block;\n}\n\n.bk-auto-slide.active {\n    opacity: 1;\n    visibility: visible;\n    z-index: 2;\n}\n\n.bk-auto-slide img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    display: block;\n}\n\n/* Slider Arrows (PC Only for Ultra Clean Mobile) */\n.bk-hero-arrow {\n    position: absolute;\n    top: 50%;\n    transform: translateY(-50%);\n    z-index: 10;\n    width: 34px;\n    height: 34px;\n    border-radius: 50%;\n    background: rgba(255, 255, 255, 0.9);\n    border: 1px solid var(--bk-brand-border);\n    color: #1C1917;\n    display: none;\n    align-items: center;\n    justify-content: center;\n    font-size: 13px;\n    cursor: pointer;\n    opacity: 0;\n    transition: opacity 0.2s ease, background 0.2s ease;\n}\n\n@media (min-width: 768px) {\n    .bk-hero-arrow { display: flex; }\n    .bk-auto-hero:hover .bk-hero-arrow { opacity: 1; }\n}\n\n.bk-hero-arrow:hover {\n    background: var(--bk-gold-grad);\n}\n.bk-hero-prev { left: 12px; }\n.bk-hero-next { right: 12px; }\n\n/* Minimal Pill Dots */\n.bk-hero-dots {\n    position: absolute;\n    bottom: 10px;\n    left: 50%;\n    transform: translateX(-50%);\n    z-index: 10;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    padding: 5px 10px;\n    border-radius: 99px;\n    background: rgba(15, 23, 42, 0.35);\n    backdrop-filter: blur(4px);\n}\n\n.bk-hero-dot {\n    width: 7px;\n    height: 7px;\n    border-radius: 99px;\n    border: none;\n    padding: 0;\n    background: rgba(255, 255, 255, 0.55);\n    cursor: pointer;\n    transition: all 0.25s ease;\n}\n\n.bk-hero-dot.active {\n    width: 22px;\n    background: var(--bk-gold-grad);\n}\n\n/* ১১টি ক্যাটাগরি বক্স ও আইকনে প্রিমিয়াম হলুদাভ লুক */\n.bk-cat-box:hover {\n    border-color: #EAB308 !important;\n    background: var(--bk-gold-grad-soft) !important;\n}\n.bk-cat-ico {\n    color: #92400E !important;\n    border-color: #FDE047 !important;\n    background: var(--bk-gold-grad-soft) !important;\n}\n\n/* ==========================================================================\n   PRODUCT DETAIL PAGE — ULTRA CLEAN, EYE-SOOTHING & THIN TYPOGRAPHY\n========================================================================== */\n.single-post-wrapper {\n    max-width: 1240px !important;\n    padding: 0 12px !important;\n    margin: 8px auto 2rem auto !important;\n}\n@media (min-width: 768px) {\n    .single-post-wrapper { padding: 0 20px !important; }\n}\n\n/* Breadcrumb & Top Spacing */\n.single-post-wrapper .breadcrumb {\n    font-size: 12.5px !important;\n    font-weight: 400 !important;\n    color: #64748B !important;\n    margin-bottom: 12px !important;\n    gap: 5px !important;\n}\n\n/* Main 2-Column Product Grid */\n.product-page-layout {\n    gap: 1.5rem !important;\n    margin-top: 0.5rem !important;\n    margin-bottom: 2.25rem !important;\n}\n@media (min-width: 992px) {\n    .product-page-layout {\n        gap: 2.75rem !important;\n        align-items: flex-start !important;\n    }\n    .product-gallery {\n        width: 44% !important;\n        top: 106px !important;\n    }\n}\n\n/* Soft Rounded Gallery & Thumbnails */\n.main-image-container {\n    border-radius: 12px !important;\n    border: 1px solid #EAECEF !important;\n    background: #FAFAFA !important;\n    margin-bottom: 10px !important;\n}\n.thumbnail-gallery {\n    gap: 8px !important;\n}\n.p-thumb {\n    border-radius: 8px !important;\n    border: 1px solid #EAECEF !important;\n    opacity: 0.6 !important;\n    transition: opacity 0.2s ease, border-color 0.2s ease !important;\n}\n.p-thumb.active-thumb,\n.p-thumb:hover {\n    opacity: 1 !important;\n    border-color: #EAB308 !important;\n}\n\n/* Eye-Soothing Thin Product Title & Rating */\n.product-title-eco {\n    font-size: 19px !important;\n    font-weight: 500 !important;\n    color: #1E293B !important;\n    line-height: 1.48 !important;\n    letter-spacing: -0.01em !important;\n    margin-bottom: 8px !important;\n}\n@media (min-width: 768px) {\n    .product-title-eco {\n        font-size: 24px !important;\n        line-height: 1.4 !important;\n    }\n}\n\n.product-reviews-mini {\n    font-size: 13px !important;\n    font-weight: 400 !important;\n    color: #64748B !important;\n    margin-bottom: 1.1rem !important;\n}\n\n/* Clean, Non-Glaring Pricing Row (Responsive Wrap on Small Phones) */\n.product-pricing {\n    display: flex !important;\n    flex-wrap: wrap !important;\n    align-items: center !important;\n    gap: 6px 10px !important;\n    margin-bottom: 1.2rem !important;\n    padding-bottom: 1.1rem !important;\n    border-bottom: 1px solid #F1F5F9 !important;\n    overflow: visible !important;\n    white-space: normal !important;\n}\n.product-pricing .new-p {\n    font-size: 24px !important;\n    font-weight: 600 !important;\n    color: #0F172A !important;\n    letter-spacing: -0.02em !important;\n}\n@media (min-width: 768px) {\n    .product-pricing .new-p { font-size: 29px !important; }\n}\n.product-pricing .new-p span.currency {\n    font-size: 18px !important;\n    font-weight: 400 !important;\n    color: #64748B !important;\n    margin-right: 3px !important;\n}\n.product-pricing .old-p {\n    font-size: 14.5px !important;\n    font-weight: 400 !important;\n    color: #94A3B8 !important;\n}\n.product-pricing .price-divider {\n    height: 16px !important;\n    background-color: #E2E8F0 !important;\n}\n.product-pricing .save-amount {\n    font-size: 12.5px !important;\n    font-weight: 500 !important;\n    color: #0D9488 !important;\n    background: #F0FDFA !important;\n    padding: 3px 8px !important;\n    border-radius: 6px !important;\n}\n.product-pricing .discount-tag {\n    background: #FEF9C3 !important;\n    color: #854D0E !important;\n    border: 1px solid #FDE047 !important;\n    font-size: 12px !important;\n    font-weight: 500 !important;\n    padding: 4px 10px !important;\n    border-radius: 6px !important;\n}\n\n/* Soft Short Description */\n.product-short-desc {\n    font-size: 14.5px !important;\n    font-weight: 400 !important;\n    color: #475569 !important;\n    line-height: 1.75 !important;\n    margin-bottom: 1.25rem !important;\n}\n\n/* Subtle Live Viewers & Stock Pill */\n.live-stock-wrapper {\n    background: #FAFAFA !important;\n    border: 1px solid #F1F5F9 !important;\n    border-radius: 8px !important;\n    padding: 8px 12px !important;\n    margin-top: 0 !important;\n    margin-bottom: 1.25rem !important;\n    font-size: 12.5px !important;\n    font-weight: 400 !important;\n    color: #475569 !important;\n    gap: 8px !important;\n    flex-wrap: wrap !important;\n    white-space: normal !important;\n}\n@media (min-width: 640px) {\n    .live-stock-wrapper { font-size: 13.5px !important; }\n}\n.live-viewers-plain strong,\n.stock-left-plain strong {\n    font-weight: 600 !important;\n    font-size: 13.5px !important;\n}\n\n/* Variants, Quantity & Action Buttons (1-Row Mobile Fit + Golden Theme) */\n.variant-label {\n    font-size: 12px !important;\n    font-weight: 500 !important;\n    color: #64748B !important;\n    letter-spacing: 0.03em !important;\n    margin-bottom: 8px !important;\n}\n.size-options {\n    gap: 8px !important;\n    margin-bottom: 1.25rem !important;\n}\n.size-btn {\n    padding: 7px 14px !important;\n    border: 1px solid #E2E8F0 !important;\n    border-radius: 8px !important;\n    font-size: 13px !important;\n    font-weight: 500 !important;\n    color: #334155 !important;\n    transition: all 0.15s ease !important;\n}\n.size-btn:hover {\n    border-color: #CBD5E1 !important;\n    background: #F8FAFC !important;\n}\n.size-btn.active {\n    background: var(--bk-gold-grad-soft, #FEFCE8) !important;\n    color: #78350F !important;\n    border-color: #EAB308 !important;\n    font-weight: 600 !important;\n}\n\n.action-row {\n    display: flex !important;\n    flex-wrap: nowrap !important;\n    gap: 10px !important;\n    margin-bottom: 10px !important;\n}\n.qty-selector {\n    width: 108px !important;\n    height: 44px !important;\n    border: 1px solid #E2E8F0 !important;\n    border-radius: 8px !important;\n    overflow: hidden !important;\n}\n.qty-btn {\n    width: 34px !important;\n    font-size: 16px !important;\n    font-weight: 400 !important;\n    color: #475569 !important;\n}\n.qty-input {\n    width: 40px !important;\n    font-size: 14.5px !important;\n    font-weight: 500 !important;\n    color: #1E293B !important;\n}\n.btn-add-cart {\n    min-width: 0 !important;\n    height: 44px !important;\n    border-radius: 8px !important;\n    border: 1px solid #CBD5E1 !important;\n    background: #FFFFFF !important;\n    color: #1E293B !important;\n    font-size: 14px !important;\n    font-weight: 500 !important;\n    letter-spacing: 0.01em !important;\n}\n.btn-add-cart:hover {\n    background: #FEFCE8 !important;\n    border-color: #EAB308 !important;\n    color: #78350F !important;\n}\n\n.buy-action-grid {\n    display: grid !important;\n    grid-template-columns: auto 1fr !important;\n    gap: 10px !important;\n    margin-bottom: 1.25rem !important;\n}\n@media (min-width: 640px) {\n    .buy-action-grid { grid-template-columns: 1fr 1.8fr !important; }\n}\n.btn-wa-contact {\n    height: 46px !important;\n    padding: 0 16px !important;\n    border-radius: 8px !important;\n    background: #F0FDF4 !important;\n    color: #15803D !important;\n    border: 1px solid #BBF7D0 !important;\n    font-size: 14px !important;\n    font-weight: 500 !important;\n}\n.btn-wa-contact:hover {\n    background: #DCFCE7 !important;\n}\n.btn-buy-now {\n    height: 46px !important;\n    border-radius: 8px !important;\n    background: var(--bk-gold-grad, linear-gradient(135deg, #FEF08A 0%, #FACC15 52%, #F59E0B 100%)) !important;\n    color: #1C1917 !important;\n    border: 1px solid #EAB308 !important;\n    font-size: 15px !important;\n    font-weight: 600 !important;\n    letter-spacing: 0.01em !important;\n    transform: none !important;\n}\n.btn-buy-now:hover {\n    background: var(--bk-gold-grad-hover, linear-gradient(135deg, #FDE047 0%, #EAB308 55%, #D97706 100%)) !important;\n}\n\n/* Calm & Minimal Offer Timer Box */\n.fomo-offer-box {\n    background: #FFFDF7 !important;\n    border: 1px solid #FDE68A !important;\n    border-radius: 10px !important;\n    padding: 14px 12px !important;\n    gap: 10px !important;\n}\n.fomo-offer-text {\n    font-size: 13px !important;\n    font-weight: 500 !important;\n    color: #78350F !important;\n}\n.fomo-time-block {\n    border-radius: 6px !important;\n    border: 1px solid #FDE68A !important;\n    font-size: 11px !important;\n    font-weight: 400 !important;\n    color: #78350F !important;\n}\n.fomo-time-block b {\n    font-weight: 600 !important;\n    font-size: 13px !important;\n    color: #92400E !important;\n}\n\n/* Clean Description Tabs & Comfortable Reading Typography */\n.tab-headers {\n    gap: 1.5rem !important;\n    overflow-x: auto !important;\n    scrollbar-width: none !important;\n    white-space: nowrap !important;\n    margin-bottom: 1.25rem !important;\n}\n.tab-headers::-webkit-scrollbar { display: none; }\n.tab-head {\n    font-size: 15px !important;\n    font-weight: 500 !important;\n    color: #64748B !important;\n    padding-bottom: 10px !important;\n    border-bottom-width: 2px !important;\n}\n.tab-head.active {\n    color: #0F172A !important;\n    border-bottom-color: #EAB308 !important;\n    font-weight: 600 !important;\n}\n\n#rendered-full-desc,\n#rendered-specs,\n.tab-body p,\n.tab-body li {\n    font-size: 15px !important;\n    font-weight: 400 !important;\n    color: #334155 !important;\n    line-height: 1.85 !important;\n}\n#rendered-full-desc h2,\n#rendered-full-desc h3,\n#rendered-specs h2,\n#rendered-specs h3 {\n    font-size: 16.5px !important;\n    font-weight: 600 !important;\n    color: #1E293B !important;\n    border-left: 3px solid #EAB308 !important;\n}\n.product-short-desc ul li,\n#rendered-full-desc ul li,\n#rendered-specs ul li {\n    font-weight: 400 !important;\n    color: #334155 !important;\n}\n\n/* Softened Review Summary & Related Section */\n.review-static-ui {\n    border-top: 1px solid #F1F5F9 !important;\n    padding-top: 1.25rem !important;\n}\n.review-header h3 {\n    font-size: 17px !important;\n    font-weight: 500 !important;\n    color: #1E293B !important;\n}\n.write-review-btn {\n    border-radius: 6px !important;\n    border: 1px solid #CBD5E1 !important;\n    color: #334155 !important;\n    font-size: 12.5px !important;\n    font-weight: 500 !important;\n    text-transform: none !important;\n    letter-spacing: 0 !important;\n}\n.write-review-btn:hover {\n    background: #FEFCE8 !important;\n    border-color: #EAB308 !important;\n    color: #78350F !important;\n}\n.review-score-big {\n    font-size: 48px !important;\n    font-weight: 500 !important;\n    color: #1E293B !important;\n}\n.bar-row {\n    font-weight: 400 !important;\n    color: #475569 !important;\n}\n.related-bottom-title {\n    font-size: 18px !important;\n    font-weight: 600 !important;\n    color: #1E293B !important;\n    border-left: 3px solid #EAB308 !important;\n}\n\n/* Mobile Floating Bottom Buy Bar (Clean & Soft) */\n@media (max-width: 768px) {\n    .mobile-floating-bar {\n        background: rgba(255, 255, 255, 0.96) !important;\n        backdrop-filter: blur(8px) !important;\n        border-top: 1px solid #EAECEF !important;\n        padding: 8px 12px !important;\n    }\n    .mfb-info h4 {\n        font-weight: 500 !important;\n        color: #1E293B !important;\n    }\n    .mfb-info span {\n        font-weight: 600 !important;\n        color: #92400E !important;\n    }\n    .mfb-wa {\n        border-radius: 8px !important;\n        background: #F0FDF4 !important;\n        color: #15803D !important;\n        border: 1px solid #BBF7D0 !important;\n    }\n    .mfb-buy {\n        border-radius: 8px !important;\n        background: var(--bk-gold-grad, linear-gradient(135deg, #FEF08A 0%, #FACC15 52%, #F59E0B 100%)) !important;\n        color: #1C1917 !important;\n        border: 1px solid #EAB308 !important;\n        font-weight: 600 !important;\n        text-transform: none !important;\n    }\n}\n",/*CSS:bk-ui-refinements*/"/* 1. Strict Single-Line Currency & Price (Kills <br> & line breaks everywhere) */#mfb-price,.eco-price-new,.eco-price-old,.new-p,.old-p,.eco-pricing-row,.product-pricing{\n    display: inline-flex !important;\n    align-items: baseline !important;\n    flex-wrap: nowrap !important;\n    white-space: nowrap !important;\n    word-break: keep-all !important;\n    overflow-wrap: normal !important;\n}#mfb-price *,.eco-price-new *,.eco-price-old *,.new-p *,.old-p *{\n    display: inline !important;\n    white-space: nowrap !important;\n    word-break: keep-all !important;\n    float: none !important;\n    width: auto !important;\n    margin: 0 !important;\n    padding: 0 !important;\n}#mfb-price br,.eco-price-new br,.eco-price-old br,.new-p br,.old-p br{\n    display: none !important;\n}\n\n/* Mobile Floating Bar Compact Single-Line Layout */\n.mobile-floating-bar {\n    display: flex !important;\n    align-items: center !important;\n    justify-content: space-between !important;\n    gap: 8px !important;\n    padding: 7px 10px !important;\n}\n.mfb-left {\n    display: flex !important;\n    align-items: center !important;\n    gap: 8px !important;\n    flex: 1 1 auto !important;\n    min-width: 0 !important;\n}\n.mfb-left img {\n    width: 38px !important;\n    height: 38px !important;\n    object-fit: cover !important;\n    flex-shrink: 0 !important;\n    border-radius: 4px !important;\n}\n.mfb-info {\n    display: flex !important;\n    flex-direction: column !important;\n    align-items: flex-start !important;\n    justify-content: center !important;\n    min-width: 0 !important;\n    flex: 1 1 auto !important;\n}\n#mfb-title {\n    width: 100% !important;\n    white-space: nowrap !important;\n    overflow: hidden !important;\n    text-overflow: ellipsis !important;\n    font-size: 12px !important;\n    line-height: 1.25 !important;\n    margin: 0 0 2px 0 !important;\n}\n#mfb-price {\n    display: inline-block !important;\n    font-size: 14px !important;\n    font-weight: 800 !important;\n    line-height: 1.2 !important;\n}\n.mfb-right {\n    display: flex !important;\n    align-items: center !important;\n    gap: 6px !important;\n    flex: 0 0 auto !important;\n}\n.mfb-btn {\n    white-space: nowrap !important;\n    border-radius: 5px !important;\n    height: 36px !important;\n    padding: 0 12px !important;\n    font-size: 12.5px !important;\n}\n\n/* 2. Minimal Top Spacing Between Header/Category Bar & Product Image */\n.bk-catbar {\n    margin-bottom: 0 !important;\n}\n.single-post-wrapper {\n    padding-top: 6px !important;\n    margin-top: 0 !important;\n}\n.single-post-flex,\n.single-main-col,\n.product-page-layout,\n.product-gallery {\n    padding-top: 0 !important;\n    margin-top: 0 !important;\n}\n.breadcrumb {\n    display: inline-flex !important;\n    align-items: center !important;\n    gap: 6px !important;\n    font-size: 11.5px !important;\n    color: #64748b !important;\n    background: #f8fafc !important;\n    border: 1px solid #e2e8f0 !important;\n    border-radius: 4px !important;\n    padding: 4px 10px !important;\n    margin: 0 0 10px 0 !important;\n    line-height: 1.2 !important;\n}\n.breadcrumb a {\n    color: #334155 !important;\n    font-weight: 600 !important;\n    text-decoration: none !important;\n}\n.breadcrumb i {\n    font-size: 9.5px !important;\n    color: #94a3b8 !important;\n}\n\n/* 4. Join Community Box: Minimal Black & White Buttons */\n.community-join-wrapper {\n    background: #ffffff !important;\n    border: 1px solid #e2e8f0 !important;\n    border-left: 1px solid #e2e8f0 !important;\n    border-radius: 6px !important;\n    padding: 16px !important;\n    text-align: center !important;\n}\n.community-title {\n    font-size: 16px !important;\n    font-weight: 800 !important;\n    color: #0f172a !important;\n    margin: 0 0 4px 0 !important;\n}\n.community-desc {\n    font-size: 12.5px !important;\n    color: #64748b !important;\n    margin: 0 0 12px 0 !important;\n}\n.community-buttons {\n    display: flex !important;\n    flex-wrap: wrap !important;\n    justify-content: center !important;\n    gap: 8px !important;\n}\n.community-buttons .btn-join,\n.community-buttons .btn-join.fb-join,\n.community-buttons .btn-join.tg-join,\n.community-buttons .btn-join.wa-join {\n    background: #ffffff !important;\n    color: #0f172a !important;\n    border: 1.5px solid #0f172a !important;\n    border-radius: 5px !important;\n    padding: 7px 14px !important;\n    font-size: 12.5px !important;\n    font-weight: 700 !important;\n    box-shadow: none !important;\n}\n.community-buttons .btn-join i {\n    color: #0f172a !important;\n}\n.community-buttons .btn-join:hover,\n.community-buttons .btn-join.fb-join:hover,\n.community-buttons .btn-join.tg-join:hover,\n.community-buttons .btn-join.wa-join:hover {\n    background: #0f172a !important;\n    color: #ffffff !important;\n}\n.community-buttons .btn-join:hover i {\n    color: #ffffff !important;\n}",/*CSS:bk-premium-cards-variants-footer*/"/* =========================================================\n   1. FLAT MINIMAL PRODUCT CARDS (ZERO SHADOW, ZERO HOVER EFFECT, LARGER IMAGE)\n   ========================================================= */\n.eco-grid-layout {\n    display: grid !important;\n    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;\n    gap: 8px !important;\n}\n@media (max-width: 1100px) {\n    .eco-grid-layout { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 8px !important; }\n}\n@media (max-width: 640px) {\n    .eco-grid-layout { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 6px !important; }\n}\n\n.eco-product-card,\n.eco-product-card:hover {\n    position: relative !important;\n    display: flex !important;\n    flex-direction: column !important;\n    background: #ffffff !important;\n    border: 1px solid #eeeeee !important;\n    border-radius: 4px !important;\n    overflow: hidden !important;\n    box-shadow: none !important;\n    transform: none !important;\n    transition: none !important;\n}\n\n/* Maximized 1:1 Edge-to-Edge Product Image */\n.eco-product-card .eco-img-wrap {\n    position: relative !important;\n    display: block !important;\n    width: 100% !important;\n    aspect-ratio: 1 / 1 !important;\n    background: #fafafa !important;\n    overflow: hidden !important;\n    margin: 0 !important;\n    padding: 0 !important;\n}\n.eco-product-card .eco-img-wrap img,\n.eco-product-card:hover .eco-img-wrap img {\n    width: 100% !important;\n    height: 100% !important;\n    object-fit: cover !important;\n    transform: none !important;\n    transition: none !important;\n}\n\n.eco-product-card .eco-badge {\n    position: absolute !important;\n    top: 6px !important;\n    left: 6px !important;\n    padding: 3px 6px !important;\n    border-radius: 3px !important;\n    font-size: 9.5px !important;\n    font-weight: 700 !important;\n    letter-spacing: 0.3px !important;\n    text-transform: uppercase !important;\n    line-height: 1 !important;\n    box-shadow: none !important;\n}\n.eco-product-card .eco-badge.eco-sale { background: #0f172a !important; color: #ffffff !important; }\n.eco-product-card .eco-badge.eco-hot { background: #0d6e4c !important; color: #ffffff !important; }\n\n.eco-product-card .eco-wishlist,\n.eco-product-card .eco-wishlist:hover {\n    position: absolute !important;\n    top: 6px !important;\n    right: 6px !important;\n    width: 24px !important;\n    height: 24px !important;\n    border-radius: 50% !important;\n    background: rgba(255, 255, 255, 0.85) !important;\n    border: none !important;\n    box-shadow: none !important;\n    backdrop-filter: none !important;\n    display: flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    font-size: 12px !important;\n    color: #475569 !important;\n    cursor: pointer !important;\n    z-index: 2 !important;\n    transform: none !important;\n    transition: none !important;\n}\n.eco-product-card .eco-wishlist.fas {\n    color: #e11d48 !important;\n}\n\n/* Tight Compact Title & Pricing Spacing */\n.eco-product-card .eco-info {\n    display: flex !important;\n    flex-direction: column !important;\n    justify-content: flex-start !important;\n    flex: 1 1 auto !important;\n    padding: 6px 7px 7px 7px !important;\n    margin: 0 !important;\n    gap: 2px !important;\n}\n.eco-product-card .eco-info > a {\n    text-decoration: none !important;\n    margin: 0 !important;\n    padding: 0 !important;\n}\n.eco-product-card .eco-title,\n.eco-product-card:hover .eco-title {\n    font-size: 13px !important;\n    font-weight: 500 !important;\n    color: #0f172a !important;\n    line-height: 1.28 !important;\n    margin: 0 !important;\n    padding: 0 !important;\n    min-height: 0 !important;\n    display: -webkit-box !important;\n    -webkit-line-clamp: 2 !important;\n    -webkit-box-orient: vertical !important;\n    overflow: hidden !important;\n    transition: none !important;\n}\n\n.eco-product-card .eco-pricing-row {\n    display: flex !important;\n    align-items: baseline !important;\n    flex-wrap: nowrap !important;\n    gap: 5px !important;\n    margin: 1px 0 0 0 !important;\n    padding: 0 !important;\n}\n.eco-product-card .eco-price-new {\n    font-size: 15px !important;\n    font-weight: 800 !important;\n    color: #0d6e4c !important;\n}\n.eco-product-card .eco-price-old {\n    font-size: 11.5px !important;\n    font-weight: 400 !important;\n    color: #94a3b8 !important;\n    text-decoration: line-through !important;\n}\n\n.eco-product-card .eco-rating-row {\n    display: flex !important;\n    align-items: center !important;\n    justify-content: flex-start !important;\n    gap: 5px !important;\n    margin: 1px 0 0 0 !important;\n    padding: 0 !important;\n    font-size: 11px !important;\n    color: #64748b !important;\n}\n.eco-product-card .eco-stars {\n    display: inline-flex !important;\n    align-items: center !important;\n    gap: 1.5px !important;\n    color: #f59e0b !important;\n    font-size: 10px !important;\n}\n.eco-product-card .eco-sold-count {\n    font-size: 11px !important;\n    font-weight: 500 !important;\n    color: #64748b !important;\n}\n\n/* =========================================================\n   2. CLEAN & LARGE SIZE / VARIANT SELECTOR\n   ========================================================= */\n#dynamic-variants-container {\n    margin: 14px 0 16px 0 !important;\n    padding: 12px 0 !important;\n    border-top: 1px solid #f1f5f9 !important;\n    border-bottom: 1px solid #f1f5f9 !important;\n}\n#selected-variant-label,\n.variant-label {\n    display: block !important;\n    font-size: 13px !important;\n    font-weight: 700 !important;\n    color: #0f172a !important;\n    margin-bottom: 10px !important;\n}\n#rendered-size-options,\n.size-options {\n    display: flex !important;\n    flex-wrap: wrap !important;\n    align-items: center !important;\n    gap: 9px !important;\n}\n#rendered-size-options > *,\n.size-options > * {\n    display: inline-flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    min-width: 58px !important;\n    height: 44px !important;\n    padding: 0 18px !important;\n    margin: 0 !important;\n    background: #ffffff !important;\n    color: #0f172a !important;\n    border: 1.5px solid #cbd5e1 !important;\n    border-radius: 6px !important;\n    font-size: 14px !important;\n    font-weight: 700 !important;\n    cursor: pointer !important;\n    box-shadow: none !important;\n}\n#rendered-size-options > *.active,\n#rendered-size-options > *.selected,\n#rendered-size-options > *[aria-checked=\"true\"],\n.size-options > *.active,\n.size-options > *.selected {\n    background: #0f172a !important;\n    color: #ffffff !important;\n    border-color: #0f172a !important;\n}\n\n/* =========================================================\n   3. ULTRA-MINIMAL TEXT-ONLY NO-WRAP FOOTER (ZERO SHAPES/BOXES)\n   ========================================================= */\n.bk-text-footer {\n    background: #ffffff !important;\n    color: #475569 !important;\n    border-top: 1px solid #eaeaea !important;\n    padding: 26px 0 20px 0 !important;\n    margin-top: 28px !important;\n}\n.bk-text-footer,\n.bk-text-footer * {\n    white-space: nowrap !important;\n    box-shadow: none !important;\n}\n.bk-tf-grid {\n    display: grid !important;\n    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;\n    gap: 20px !important;\n    padding-bottom: 20px !important;\n    border-bottom: 1px solid #f1f5f9 !important;\n}\n.bk-tf-col {\n    display: flex !important;\n    flex-direction: column !important;\n    align-items: flex-start !important;\n    gap: 7px !important;\n    min-width: 0 !important;\n}\n.bk-tf-col h4 {\n    font-size: 12px !important;\n    font-weight: 700 !important;\n    color: #0f172a !important;\n    text-transform: uppercase !important;\n    letter-spacing: 0.4px !important;\n    margin: 0 0 3px 0 !important;\n    padding: 0 !important;\n    background: none !important;\n    border: none !important;\n}\n.bk-tf-col a,\n.bk-tf-pay-text {\n    display: inline-block !important;\n    font-size: 12.5px !important;\n    font-weight: 400 !important;\n    color: #64748b !important;\n    text-decoration: none !important;\n    background: none !important;\n    border: none !important;\n    padding: 0 !important;\n    margin: 0 !important;\n    max-width: 100% !important;\n    overflow: hidden !important;\n    text-overflow: ellipsis !important;\n}\n.bk-tf-col a:hover {\n    color: #0f172a !important;\n}\n.bk-tf-bottom {\n    display: flex !important;\n    align-items: center !important;\n    justify-content: space-between !important;\n    gap: 12px !important;\n    padding-top: 14px !important;\n    font-size: 12px !important;\n    color: #94a3b8 !important;\n}\n\n/* =========================================================\n   4. DESKTOP FOOTER PADDING FIX & MOBILE-ONLY STICKY BAR\n   ========================================================= */\n@media (min-width: 769px) {\n    html,\n    body,\n    .site-wrapper,\n    .main-wrapper,\n    .single-post-wrapper {\n        padding-bottom: 0 !important;\n        margin-bottom: 0 !important;\n    }\n    .site-footer,\n    .bk-text-footer {\n        padding-top: 20px !important;\n        padding-bottom: 14px !important;\n        margin-bottom: 0 !important;\n    }\n    .bk-tf-grid {\n        padding-bottom: 14px !important;\n    }\n    .bk-tf-bottom {\n        padding-top: 10px !important;\n    }\n\n    /* Hide Mobile Fixed Bottom Buy Bar & Bottom Spacer on Desktop */\n    .bk-mobile-only-bar,\n    .mobile-fixed-bar,\n    .mobile-bottom-bar,\n    .mobile-bottom-nav,\n    .mobile-sticky-bar,\n    .sticky-bottom-bar,\n    .product-sticky-bar,\n    .mfb-bar,\n    .mfb-wrap,\n    .mfb-container,\n    #mobileFixedBar,\n    #mobileBottomNav {\n        display: none !important;\n        visibility: hidden !important;\n        height: 0 !important;\n        overflow: hidden !important;\n        opacity: 0 !important;\n        pointer-events: none !important;\n    }\n}\n\n@media (max-width: 768px) {\n    .bk-tf-grid {\n        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n        gap: 18px 14px !important;\n    }\n    .bk-text-footer {\n        padding-bottom: 68px !important;\n    }\n}",/*CSS:tooltip*/"                .post-body a.b-tooltip-container { position: relative; display: inline-block; }\n                .post-body a.b-tooltip-container .b-tooltip { display: block !important; position: absolute; top: 100%; left: 50%; transform: translate(-20%, 1px); visibility: hidden; opacity: 0; z-index: 1; transition: opacity 0.2s ease-in-out; }\n                .post-body a.b-tooltip-container .b-tooltip iframe { width: 200px; height: 198px; max-width: none; border: none; border-radius: 20px; box-shadow: 1px 1px 3px 1px rgba(0, 0, 0, 0.2); }\n                @media (hover: hover) { .post-body a.b-tooltip-container:hover .b-tooltip { visibility: visible; opacity: 1; } }\n              ",/*CSS:bk-no-scrollbar-fix*/"  \n  /* Lock Background Page Scroll When Order Modal is Open */\n  html.bk-modal-open,\n  body.bk-modal-open {\n      overflow: hidden !important;\n      height: 100% !important;\n  }\n\n  /* Premium Action Icons */\n  .btn-add-cart, .btn-buy-now, .btn-wa-contact, .mfb-btn {\n      display: inline-flex !important;\n      align-items: center !important;\n      justify-content: center !important;\n      gap: 7px !important;\n  }\n\n  /* Smooth 3-4 Line Collapsible Description */\n  .bk-desc-collapse {\n      position: relative !important;\n      overflow: hidden !important;\n      max-height: 92px;\n      transition: max-height 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;\n  }\n  .bk-desc-collapse.is-expanded { max-height: 1600px; }\n  .bk-desc-collapse.no-collapse { max-height: none !important; }\n  .bk-desc-fade {\n      position: absolute !important;\n      left: 0; right: 0; bottom: 0;\n      height: 44px;\n      background: linear-gradient(to bottom, rgba(255,255,255,0), #ffffff 95%);\n      pointer-events: none;\n      transition: opacity 0.3s ease;\n  }\n  .bk-desc-collapse.is-expanded .bk-desc-fade,\n  .bk-desc-collapse.no-collapse .bk-desc-fade { opacity: 0 !important; }\n  .bk-desc-toggle-btn {\n      display: none;\n      align-items: center;\n      justify-content: center;\n      gap: 6px;\n      width: 100%;\n      margin-top: 10px;\n      padding: 8px 14px;\n      background: #f8fafc;\n      color: #0f172a;\n      border: 1px solid #e2e8f0;\n      border-radius: 5px;\n      font-size: 12.5px;\n      font-weight: 700;\n      cursor: pointer;\n  }\n  .bk-desc-toggle-btn:hover { background: #0f172a; color: #fff; border-color: #0f172a; }\n\n  /* Reviews Tab Demo Cards & See More -> Log in to View */\n  .bk-demo-reviews-wrap {\n      margin-top: 6px;\n  }\n  .bk-see-more-reviews-btn {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      gap: 7px;\n      width: 100%;\n      margin-top: 14px;\n      padding: 10px 16px;\n      background: #ffffff;\n      color: #0f172a;\n      border: 1.5px solid #0f172a;\n      border-radius: 5px;\n      font-size: 13px;\n      font-weight: 700;\n      cursor: pointer;\n      transition: all 0.2s ease;\n  }\n  .bk-see-more-reviews-btn:hover {\n      background: #0f172a;\n      color: #ffffff;\n  }\n  .bk-login-gate-box {\n      display: none;\n      align-items: center;\n      justify-content: space-between;\n      flex-wrap: wrap;\n      gap: 10px;\n      margin-top: 14px;\n      padding: 12px 14px;\n      background: #f8fafc;\n      border: 1px solid #cbd5e1;\n      border-radius: 6px;\n  }\n  .bk-login-gate-text {\n      display: flex;\n      align-items: center;\n      gap: 8px;\n      font-size: 13px;\n      font-weight: 700;\n      color: #1e293b;\n  }\n  .bk-login-gate-btn {\n      display: inline-flex;\n      align-items: center;\n      gap: 6px;\n      padding: 7px 14px;\n      background: #0f172a;\n      color: #ffffff;\n      border: none;\n      border-radius: 5px;\n      font-size: 12.5px;\n      font-weight: 700;\n      cursor: pointer;\n      white-space: nowrap;\n  }\n  \n  ",/*CSS:bk-v12-checkout-live*/"\n/* ===== Buykori v12 order page, live modal base (only checkout) ===== */\n#tepCheckoutOverlay{position:fixed;inset:0;z-index:999999;display:none;overflow-y:auto;overflow-x:hidden;background:rgba(15,23,42,.55);padding:22px 16px;box-sizing:border-box}\n#tepCheckoutOverlay.show{display:block}\n#tepCheckoutOverlay #ecoCheckoutWrap{width:100%;max-width:1120px;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:22px;margin:0 auto;box-sizing:border-box}\n#tepCheckoutOverlay .chk-step-centered{max-width:640px;margin:0 auto;width:100%}\n#tepCheckoutOverlay #chkStep2.chk-step-centered{max-width:760px}\n.bk12-progress{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;list-style:none;margin:0 0 18px;padding:0}\n.bk12-progress li{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0;text-align:center;position:relative;padding-top:9px;font-size:12.5px;font-weight:700;color:#94A3B8}\n.bk12-progress li:before{content:\"\";position:absolute;top:0;left:4px;right:4px;height:5px;border-radius:99px;background:#E2E8F0}\n.bk12-progress li.active:before,.bk12-progress li.done:before{background:#0D6E4C}\n.bk12-progress .bk12-num{width:28px;height:28px;flex:0 0 28px;border-radius:50%;border:2px solid #CBD5E1;background:#fff;color:#64748B;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:13px}\n.bk12-progress li.active{color:#0F172A}\n.bk12-progress li.active .bk12-num,.bk12-progress li.done .bk12-num{background:#0D6E4C;border-color:#0D6E4C;color:#fff}\n.bk12-progress .bk12-lbl{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\n#tepCheckoutOverlay .pay-methods{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}\n#tepCheckoutOverlay .pay-option{flex-direction:column;justify-content:center;text-align:center;gap:8px;min-height:104px;font-weight:900;color:#0F172A}\n#tepCheckoutOverlay .pay-option img{height:42px;max-width:110px}\n@media(max-width:900px){\n #tepCheckoutOverlay{padding:0;background:#F4F6F8}\n #tepCheckoutOverlay #ecoCheckoutWrap{border:0;border-radius:0;padding:16px 14px 108px;min-height:100dvh}\n #tepCheckoutOverlay .pay-methods{grid-template-columns:1fr}\n #tepCheckoutOverlay .pay-option{flex-direction:row;justify-content:flex-start;text-align:left;min-height:68px}\n .bk12-progress li{font-size:11px}\n}\n\n/* ===== Buykori v12 order page (only checkout; replaces v3-v7 checkout CSS) ===== */\n#tepCheckoutOverlay *{box-shadow:none!important;box-sizing:border-box}\n.bk-ck-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:14px 18px;margin:0 0 12px}\n.bk6-wordmark{font-size:23px;font-weight:900;color:#0F172A;letter-spacing:.3px;margin-right:auto}\n.bk6-wordmark span{color:#0D6E4C}\n.bk-ck-back{display:inline-flex;align-items:center;gap:6px;color:#0D6E4C;font-weight:800;text-decoration:none;font-size:14px;min-height:44px}\n.bk-ck-title{font-size:21px;font-weight:900;color:#0F172A;margin:0}\n.bk-ck-secure{display:inline-flex;align-items:center;gap:6px;color:#475569;font-size:13px;font-weight:700}\n.bk6-payable{display:inline-flex;align-items:center;gap:8px;background:#F0FDF4;border:1px solid #BBF7D0;color:#065F46;border-radius:999px;padding:7px 14px;font-weight:800;font-size:14px;white-space:nowrap}\n.bk6-payable b{font-size:16px}\n.bk-ck-fomo{display:inline-flex;align-items:center;gap:6px;background:#FFF7ED;border:1px solid #FED7AA;color:#9A3412;border-radius:999px;padding:7px 12px;font-size:13px;font-weight:700;white-space:nowrap}\n.bk-ck-progress{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;list-style:none;margin:0 0 12px;padding:14px 18px;background:#fff;border:1px solid #E2E8F0;border-radius:16px}\n.bk-ck-progress li{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0;text-align:center;position:relative;padding-top:9px;font-size:13px;font-weight:700;color:#94A3B8}\n.bk-ck-progress li:before{content:\"\";position:absolute;top:0;left:4px;right:4px;height:5px;border-radius:99px;background:#E2E8F0}\n.bk-ck-progress li.active:before,.bk-ck-progress li.done:before{background:#0D6E4C}\n.bk-ck-progress .bk-ck-num{width:30px;height:30px;flex:0 0 30px;border-radius:50%;border:2px solid #CBD5E1;background:#fff;color:#64748B;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:14px}\n.bk-ck-progress li.active{color:#0F172A}\n.bk-ck-progress li.active .bk-ck-num,.bk-ck-progress li.done .bk-ck-num{background:#0D6E4C;border-color:#0D6E4C;color:#fff}\n.bk-ck-lbl{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\n.chk-header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 0 14px;margin:0 0 18px;border-bottom:1px solid #F1F5F9}\n#chkStepTitle{font-size:19px;font-weight:900;color:#0F172A;margin:0;display:flex;align-items:center;gap:9px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#chkStepTitle .step-num{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;flex:0 0 26px;border-radius:8px;background:#0F172A;color:#fff;font-size:14px}\n.chk-close{flex:0 0 auto;min-height:42px;border:1px solid #E2E8F0;border-radius:10px;background:#fff;color:#334155;padding:0 14px;font-weight:700;font-size:14px;cursor:pointer}\n.chk-step{display:none;height:auto!important;min-height:0!important;padding:0!important}\n.chk-step.active{display:block!important;height:auto!important;min-height:0!important}\n.chk-split{display:grid!important;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:24px;align-items:start!important;align-content:start!important;height:auto!important;min-height:0!important;width:100%}\n.chk-right{grid-column:1;min-width:0;align-self:start}\n.chk-left{grid-column:2;min-width:0;align-self:start;position:sticky;top:18px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:14px;padding:18px}\n.chk-form-title{font-size:17px;font-weight:900;color:#0F172A;margin:0 0 14px}\n#ecoCheckoutForm{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-content:start;height:auto!important;margin:0}\n.chk-input-group{margin:0;min-width:0}\n.chk-input-group label{display:block;font-size:13.5px;font-weight:700;color:#334155;margin:0 0 6px}\n.chk-input-group input,.chk-input-group select,.chk-input-group textarea{width:100%;height:52px;min-height:52px;border:1.5px solid #E2E8F0;border-radius:12px;padding:0 14px;font-size:16px;background:#fff;color:#0F172A;outline:none}\n.chk-input-group input:focus{border-color:#0D6E4C;box-shadow:0 0 0 4px rgba(13,110,76,.12)!important}\n.chk-input-group input.bk6-invalid{border-color:#DC2626;box-shadow:0 0 0 4px rgba(220,38,38,.10)!important}\n.bk6-field-error{display:none;color:#DC2626;font-size:13px;font-weight:600;margin-top:6px}\n.bk6-field-error.show{display:block}\n#ecoCheckoutForm .chk-input-group:nth-child(3){grid-column:1/-1}\n#ecoCheckoutForm .chk-btn{grid-column:1/-1}\n.chk-btn{width:100%;height:54px;min-height:54px;border:0;border-radius:12px;background:#0D6E4C;color:#fff;font-size:16px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin:0}\n.chk-btn:disabled{opacity:.55;cursor:not-allowed}\n.chk-btn-sec{width:100%;min-height:48px;border:1px solid #E2E8F0;border-radius:12px;background:#fff;color:#334155;font-weight:800;font-size:15px;cursor:pointer;margin-top:10px}\n.cross-sell-box{margin:18px 0 0;border:1px solid #FDE68A;background:#FFFBEB;border-radius:14px;padding:14px}\n.cs-header{display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:900;color:#92400E;font-size:15px;min-height:28px;cursor:default}\n.cs-header .fa-chevron-down{display:none!important}\n.bk-cs-count{font-size:12.5px;color:#92400E;font-weight:700;margin:2px 0 10px}\n#crossSellContainer{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;max-height:none!important;overflow:visible!important;margin:0;padding:0;border:0}\n.cs-item{display:flex;align-items:center;gap:10px;height:72px;background:#fff;border:1.5px solid #E2E8F0;border-radius:12px;padding:8px;cursor:pointer;min-width:0}\n.cs-item.selected{border-color:#0D6E4C;background:#ECFDF5}\n.cs-item img{width:54px;height:54px;flex:0 0 54px;object-fit:cover;border-radius:9px;background:#F1F5F9}\n.cs-item-info{flex:1;min-width:0}\n.cs-item-title{font-size:13px;font-weight:700;color:#0F172A;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.cs-item-price{font-size:14px;font-weight:900;color:#0D6E4C;margin-top:2px;white-space:nowrap}\n.cs-off-badge{display:inline-block;background:#DC2626;color:#fff;font-size:10.5px;font-weight:800;border-radius:999px;padding:2px 7px;margin-left:6px;vertical-align:1px}\n.cs-check{flex:0 0 auto;width:24px;height:24px;border-radius:50%;border:1.5px solid #CBD5E1;color:transparent;display:flex;align-items:center;justify-content:center;font-size:11px}\n.cs-item.selected .cs-check{background:#0D6E4C;border-color:#0D6E4C;color:#fff}\n.bk-cs-skel-row{height:72px;border-radius:12px;background:linear-gradient(90deg,#F1F5F9 25%,#E8EEF4 50%,#F1F5F9 75%);background-size:200% 100%;animation:bk12shimmer 1.2s infinite}\n@keyframes bk12shimmer{to{background-position:-200% 0}}\n.bk-cs-error{grid-column:1/-1;text-align:center;color:#64748B;padding:16px 8px;font-size:14px;line-height:1.6}\n.bk-rel-retry{margin-top:8px;background:#0D6E4C;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-weight:800;cursor:pointer;min-height:44px}\n.chk-summary-title{font-size:16px;font-weight:900;color:#0F172A;margin:0 0 12px}\n.chk-item-row{display:flex;gap:12px;align-items:flex-start;padding:0 0 14px;border-bottom:1px dashed #E2E8F0;width:100%}\n.chk-item-img{width:62px;height:62px;flex:0 0 62px;border-radius:10px;object-fit:cover;background:#fff;border:1px solid #E2E8F0}\n.chk-item-info{flex:1 1 auto;min-width:0}\n.chk-item-title{font-weight:800;line-height:1.4;color:#0F172A;font-size:14.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal}\n.chk-item-price{font-weight:900;color:#0D6E4C;font-size:17px;margin-top:3px;white-space:nowrap}\n.chk-item-variant{font-size:12.5px;color:#64748B;font-weight:700;margin-top:2px}\n.chk-qty-wrap{display:flex;align-items:center;flex:0 0 auto;border:1px solid #E2E8F0;border-radius:10px;overflow:hidden;background:#fff}\n.chk-qty-btn{width:34px;height:38px;min-height:38px;border:0;background:#fff;font-size:17px;cursor:pointer;color:#0F172A}\n.chk-qty-btn:disabled{opacity:.35;cursor:not-allowed}\n.chk-qty-input{width:38px;height:38px;border:0;text-align:center;font-weight:800;font-size:15px;padding:0;background:#fff;color:#0F172A}\n.chk-left.bk6-loading .chk-item-row,.chk-left.bk6-loading .chk-total-row{opacity:.45}\n.bk6-item-error,.bk7-error{display:none;background:#FEF2F2;border:1px solid #FECACA;color:#991B1B;border-radius:12px;padding:14px;margin:12px 0;font-size:14px;line-height:1.6}\n.bk6-item-error.show,.bk7-error{display:block}\n.bk6-item-error button,.bk7-error button{margin-top:10px;background:#0D6E4C;color:#fff;border:0;border-radius:10px;padding:11px 18px;font-weight:800;cursor:pointer;min-height:44px}\n.chk-breakdown{width:100%;margin-top:12px}\n.chk-bd-row{display:flex;justify-content:space-between;gap:14px;padding:4px 0;font-size:14.5px;color:#334155}\n.chk-bd-row strong{white-space:nowrap;color:#0F172A}\n.chk-bd-row.bk12-bd-sub{font-size:13px;color:#64748B;padding-left:12px}\n.chk-bd-row.bk12-bd-disc{color:#DC2626}\n.chk-bd-row.bk12-bd-disc strong{color:#DC2626}\n.chk-bd-row.bk12-bd-save{border-top:1px dashed #E2E8F0;margin-top:6px;padding-top:8px;font-weight:800;color:#DC2626}\n.chk-bd-row.bk12-bd-save strong{color:#DC2626}\n.chk-code-links{display:flex;gap:8px;margin-top:12px}\n.chk-promo-btn{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:42px;border:1px solid #E2E8F0;border-radius:10px;background:#fff;color:#334155;font-size:13.5px;font-weight:800;cursor:pointer;white-space:nowrap;padding:0 10px}\n.chk-promo-btn span{display:inline-flex;align-items:center;gap:4px;color:#0D6E4C}\n.eco-promo-wrap{display:none;gap:8px;margin-top:10px}\n.eco-promo-wrap.show{display:flex}\n.eco-promo-wrap input{flex:1;min-width:0;height:46px;min-height:46px;border:1.5px solid #E2E8F0;border-radius:10px;padding:0 12px;font-size:15px;outline:none;background:#fff}\n.eco-promo-wrap input:focus{border-color:#0D6E4C}\n.eco-promo-wrap button{flex:0 0 auto;height:46px;border:0;border-radius:10px;background:#0F172A;color:#fff;font-weight:800;padding:0 18px;cursor:pointer}\n.chk-total-row{display:flex;justify-content:space-between;align-items:center;padding-top:14px;border-top:1px solid #E2E8F0;margin-top:14px}\n.chk-total-lbl{font-size:16px;font-weight:900;color:#0F172A}\n.chk-total-val{font-size:25px;font-weight:900;color:#0D6E4C;white-space:nowrap}\n.bk7-delivery{display:flex;gap:8px;align-items:center;background:#F0FDF4;border:1px solid #BBF7D0;color:#166534;border-radius:12px;padding:10px 12px;font-size:13px;font-weight:700;margin:12px 0 0;line-height:1.5}\n.bk7-trust{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin-top:12px;padding-top:12px;border-top:1px dashed #E2E8F0;color:#64748B;font-size:12.5px;font-weight:700;text-align:center}\n.bk12-mobile-bar{display:none}\n.bk-ck-skel{display:grid;grid-template-columns:1.15fr .85fr;gap:24px;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:22px}\n.bk-ck-skel .bk-skel{border-radius:12px;background:linear-gradient(90deg,#F1F5F9 25%,#E8EEF4 50%,#F1F5F9 75%);background-size:200% 100%;animation:bk12shimmer 1.2s infinite}\n.bk-ck-empty{text-align:center;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:44px 18px;color:#475569}\n.bk-ck-empty h2{color:#0F172A;margin:0 0 8px}\n.bk-ck-empty a{display:inline-flex;align-items:center;min-height:48px;background:#0D6E4C;color:#fff;font-weight:800;text-decoration:none;border-radius:10px;padding:0 22px;margin-top:14px}\n.bk-passed-info-bar{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;background:#F0FDF4;border:1px solid #BBF7D0;border-radius:12px;padding:12px 14px;font-size:14px;color:#334155;margin:0 0 16px}\n.chk-step-centered{max-width:none;width:100%;margin:0}\n.bk6-pay-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:24px;align-items:start;width:100%}\n.pay-methods{display:flex;flex-direction:column;gap:10px;margin:0}\n.pay-option{display:flex;align-items:center;gap:14px;border:1.5px solid #E2E8F0;border-radius:14px;padding:14px 16px;background:#fff;cursor:pointer;min-height:68px}\n.pay-option:hover{border-color:#A7F3D0}\n.pay-option.selected{border-color:#0D6E4C;background:#F0FDF4}\n.pay-option img{height:38px;width:auto;max-width:96px;object-fit:contain;flex:0 0 auto}\n.bk-pay-text{display:flex;flex-direction:column;gap:1px;min-width:0}\n.bk-pay-name{font-weight:900;color:#0F172A;font-size:16px}\n.bk-pay-sub{font-size:13px;color:#64748B;font-weight:600}\n.bk-pay-radio{margin-left:auto;flex:0 0 auto;width:22px;height:22px;border-radius:50%;border:2px solid #CBD5E1}\n.pay-option.selected .bk-pay-radio{border-color:#0D6E4C;background:#0D6E4C;box-shadow:inset 0 0 0 4px #fff!important}\n.bk6-pay-summary{background:#F8FAFC;border:1px solid #E2E8F0;border-radius:14px;padding:18px;position:sticky;top:18px}\n.bk6-pay-amount{font-size:31px;font-weight:900;color:#0F172A;margin:6px 0}\n.bk6-pay-title{color:#475569;font-size:14px;line-height:1.5;margin-bottom:16px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.bk6-trust{display:flex;align-items:center;gap:8px;color:#475569;font-size:13px;font-weight:700;margin-top:14px}\n#chkStep3 .bk6-panel{max-width:560px;margin:0 auto;width:100%}\n.bk6-brand-band{border-radius:16px 16px 0 0;padding:18px 20px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px;background:#E2136E}\n.bk6-brand-band.bk6-nagad{background:#F6921E}\n.bk6-brand-band.bk6-binance{background:#F0B90B;color:#111}\n.bk6-brand-name{font-size:22px;font-weight:900}\n.bk6-brand-amount{font-size:22px;font-weight:900;white-space:nowrap}\n.bk6-panel-body{border:1px solid #E2E8F0;border-top:0;border-radius:0 0 16px 16px;padding:20px;background:#fff}\n.bk6-steps{list-style:none;margin:0 0 16px;padding:0;display:flex;flex-direction:column;gap:10px}\n.bk6-steps li{display:flex;gap:10px;align-items:flex-start;color:#334155;font-size:14px;line-height:1.55}\n.bk6-steps b{width:24px;height:24px;flex:0 0 24px;border-radius:50%;background:#0D6E4C;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px}\n.eco-timer-box{text-align:center;background:#FFF7ED;border:1px solid #FED7AA;border-radius:12px;padding:12px;margin:0 0 16px}\n.eco-timer-box p{margin:0 0 8px;font-weight:800;color:#9A3412;font-size:14px}\n.eco-timer-display{display:flex;align-items:center;justify-content:center;gap:6px}\n.timer-block{background:#0F172A;color:#fff;font-weight:900;font-size:20px;border-radius:8px;padding:5px 12px;min-width:52px}\n.timer-colon{font-weight:900;color:#0F172A}\n.gw-instruction p{color:#334155;font-size:15px;line-height:1.6;margin:0 0 14px}\n.gw-copy-box{display:flex;align-items:center;justify-content:space-between;gap:12px;border:1.5px dashed #CBD5E1;border-radius:12px;padding:12px 14px;margin:0 0 10px;background:#F8FAFC}\n.gw-copy-box .lbl{font-size:11px;font-weight:800;letter-spacing:.6px;color:#64748B}\n.gw-copy-box .val{font-size:19px;font-weight:900;color:#0F172A;word-break:break-all}\n.gw-copy-btn,.bk-copy-num-btn{flex:0 0 auto;min-height:42px;border:1px solid #E2E8F0;border-radius:10px;background:#fff;color:#0D6E4C;font-weight:800;padding:0 14px;cursor:pointer}\n.bk-copy-num-btn{margin-left:8px}\n.trx-helper-box{display:none;margin-top:10px}\n.trx-helper-box.show{display:block}\n.trx-helper-box img{max-width:100%;border-radius:12px;border:1px solid #E2E8F0}\n#gwTrxId{text-transform:uppercase;font-family:monospace;letter-spacing:1px}\n#chkStep4 .eco-receipt{position:relative;max-width:520px;margin:0 auto;background:#fff;border:1px solid #E2E8F0;border-radius:14px;padding:22px;overflow:hidden}\n.eco-receipt-watermark{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:52px;font-weight:900;color:rgba(15,23,42,.05);pointer-events:none;transform:rotate(-18deg)}\n.eco-receipt-header{text-align:center;border-bottom:1px dashed #E2E8F0;padding-bottom:14px;margin-bottom:14px;position:relative}\n.eco-receipt-header h2{margin:0;font-size:24px;font-weight:900;color:#0F172A}\n.eco-receipt-header h2 span{color:#0D6E4C}\n.eco-receipt-row{display:flex;justify-content:space-between;gap:14px;padding:5px 0;font-size:14px;position:relative}\n.eco-receipt-row .lbl{color:#64748B;font-weight:700}\n.eco-receipt-row .val{font-weight:800;color:#0F172A;text-align:right;word-break:break-word}\n.eco-receipt-item{border-top:1px dashed #E2E8F0;margin-top:12px;padding-top:12px;position:relative}\n.eco-receipt-item-title{font-weight:700;color:#0F172A;line-height:1.5;font-size:14.5px}\n.eco-receipt-item-total{display:flex;justify-content:space-between;align-items:center;margin-top:10px}\n.eco-receipt-item-total #rcptTotal{font-size:22px;font-weight:900;color:#0D6E4C}\n#chkStep4 .bk-rcpt-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:520px;margin:16px auto 0}\n#chkStep4 .bk-rcpt-actions .chk-btn{flex:1 1 160px;width:auto}\n.fomo-overlay{position:fixed;inset:0;z-index:999999;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(15,23,42,.55)}\n.fomo-overlay.show{display:flex}\n.fomo-content{background:#fff;border-radius:18px;max-width:420px;width:100%;padding:28px 24px;text-align:center}\n.fomo-icon{font-size:40px;color:#F59E0B}\n.fomo-title{margin:10px 0 8px;font-size:22px;font-weight:900;color:#0F172A}\n.fomo-desc{color:#475569;line-height:1.65;font-size:15px;margin:0 0 18px}\n.fomo-actions{display:flex;flex-direction:column;gap:10px}\n.fomo-btn-stay{min-height:52px;border:0;border-radius:12px;background:#0D6E4C;color:#fff;font-weight:900;font-size:15px;cursor:pointer}\n.fomo-btn-leave{min-height:48px;border:1px solid #E2E8F0;border-radius:12px;background:#fff;color:#64748B;font-weight:800;cursor:pointer}\n@media(max-width:900px){\n   .bk-ck-head{padding:12px 14px}\n .bk-ck-title{font-size:19px}\n .bk6-wordmark{font-size:20px}\n .bk-ck-secure{display:none}\n .bk-ck-progress{padding:12px 10px;gap:4px}\n .bk-ck-progress li{font-size:11.5px}\n .bk-ck-progress .bk-ck-num{width:27px;height:27px;flex-basis:27px;font-size:13px}\n .chk-split{grid-template-columns:1fr;gap:18px}\n .chk-left{grid-column:1;order:-1;position:static;padding:16px}\n .chk-right{grid-column:1}\n #ecoCheckoutForm{grid-template-columns:1fr}\n .bk6-pay-grid{grid-template-columns:1fr;gap:16px}\n .bk6-pay-summary{position:static}\n .bk-ck-skel{grid-template-columns:1fr;padding:16px}\n .bk12-mobile-bar.bk12-show{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:99990;align-items:center;gap:14px;background:#fff;border-top:1px solid #E2E8F0;padding:10px 14px calc(10px + env(safe-area-inset-bottom))}\n .bk12-mobile-bar .bk12-mb-total{display:flex;flex-direction:column;line-height:1.2}\n .bk12-mobile-bar .bk12-mb-total small{font-size:12px;color:#64748B;font-weight:700}\n .bk12-mobile-bar .bk12-mb-total b{font-size:20px;color:#0D6E4C;font-weight:900;white-space:nowrap}\n .bk12-mobile-bar button{flex:1;height:52px;border:0;border-radius:12px;background:#0D6E4C;color:#fff;font-size:16px;font-weight:900;cursor:pointer}\n .bk12-mobile-bar button:disabled{opacity:.55;cursor:not-allowed}\n }\n@media(max-width:640px){\n #crossSellContainer{grid-template-columns:1fr}\n .bk-ck-fomo{white-space:normal}\n .chk-code-links{flex-direction:row}\n .pay-option{padding:12px}\n .bk6-brand-name,.bk6-brand-amount{font-size:19px}\n .bk6-panel-body{padding:16px}\n}\n.bk-rcpt-invoice{font-size:13px;font-weight:900;letter-spacing:4px;color:#64748B;margin-top:6px}\n#rcptBreakdown .bk-rcpt-line{display:flex;justify-content:space-between;gap:14px;padding:6px 0;color:#334155;font-size:14px}\n#rcptBreakdown .bk-rcpt-grand{border-top:2px solid #0F172A;margin-top:8px;padding-top:12px;font-size:20px;font-weight:900;color:#0F172A}\n.bk-rcpt-footer{text-align:center;margin-top:22px;padding-top:16px;border-top:1px dashed #E2E8F0;color:#64748B;font-size:13px;line-height:1.7}\n@media print{\n body.bk-print-receipt *{visibility:hidden!important}\n body.bk-print-receipt #receiptCard,body.bk-print-receipt #receiptCard *{visibility:visible!important}\n body.bk-print-receipt #receiptCard{position:absolute;left:0;top:0;width:100%;max-width:none;border:0;border-radius:0;padding:0;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}\n body.bk-print-receipt #receiptCard .eco-receipt-row,body.bk-print-receipt #rcptBreakdown .bk-rcpt-line{page-break-inside:avoid}\n .bk-rcpt-actions,.bk12-mobile-bar{display:none!important}\n}\n@media(prefers-reduced-motion:reduce){.bk-cs-skel-row,.bk-ck-skel .bk-skel{animation:none}}\n",/*CSS:bk-v121-fixes*/"\n/* ===== Buykori v12.1 owner fixes (checkout only) ===== */\n#tepCheckoutOverlay,#tepCheckoutOverlay input,#tepCheckoutOverlay button,#tepCheckoutOverlay select,#tepCheckoutOverlay textarea,.bk12-mobile-bar,.bk12-mobile-bar button{font-family:'SolaimanLipi','Kalpurush',sans-serif!important}\n#tepCheckoutOverlay #gwTrxId{font-family:monospace!important}\n.bk7-trust{justify-content:center!important;text-align:center!important;width:100%}\n.bk7-trust .fa-lock{display:none!important}\n#crossSellContainer:not(.bk12-expanded) .cs-item.bk12-cs-extra:not(.selected){display:none!important}\n.bk12-cs-toggle{grid-column:1/-1;width:100%;min-height:44px;border:1.5px dashed #F59E0B;border-radius:12px;background:#fff;color:#92400E;font-weight:800;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 14px}\n.bk12-cs-toggle:hover{background:#FFFBEB}\n.cs-header{cursor:pointer}\n#chkStep2 .pay-methods{margin-bottom:16px}\n#chkStep2>.chk-btn{margin-top:16px}\n#chkStep2>.chk-btn-sec{margin-top:12px}\n@media(max-width:900px){\n #tepCheckoutOverlay .chk-right{order:1!important;grid-column:1}\n #tepCheckoutOverlay .chk-left{order:2!important;grid-column:1;position:static}\n}\n",/*CSS:bk-v122*/"\n/* ===== Buykori v12.2 owner fixes ===== */\n/* 1) step progress bar removed */\n.bk12-progress{display:none!important}\n/* 3) summary polish + payment brand theming */\n#tepCheckoutOverlay{--bk-pay:#E2136E;--bk-pay-soft:#FDF2F8;--bk-pay-text:#fff}\n#tepCheckoutOverlay[data-bk-pay=\"Nagad\"]{--bk-pay:#F6921E;--bk-pay-soft:#FFF7ED;--bk-pay-text:#fff}\n#tepCheckoutOverlay[data-bk-pay=\"Binance\"]{--bk-pay:#F0B90B;--bk-pay-soft:#FFFBEB;--bk-pay-text:#111827}\n#tepCheckoutOverlay .chk-summary-title{display:flex;align-items:center;gap:8px}\n#tepCheckoutOverlay .pay-option.selected{border-color:var(--bk-pay)!important;background:var(--bk-pay-soft)!important;box-shadow:0 0 0 3px var(--bk-pay-soft)}\n#tepCheckoutOverlay .pay-option.selected .bk-pay-radio{border-color:var(--bk-pay)!important;background:var(--bk-pay)!important}\n#tepCheckoutOverlay #chkStep2>.chk-btn{background:var(--bk-pay)!important;color:var(--bk-pay-text)!important}\n#tepCheckoutOverlay .gw-copy-box{border-color:var(--bk-pay);background:var(--bk-pay-soft)}\n#tepCheckoutOverlay .eco-timer-box{border-color:var(--bk-pay)}\n/* 4) scroll lock: popup scrolls, background does not */\nhtml.bk122-lock,html.bk122-lock body{overflow:hidden!important}\nhtml.bk122-lock body{position:fixed!important;left:0;right:0;width:100%}\n#tepCheckoutOverlay,.fomo-overlay{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}\n#tepCheckoutOverlay{overflow-y:auto;touch-action:pan-y}\n/* 5) description: 5 lines before expand */\n.bk-desc-collapse{max-height:300px}\n",/*CSS:bk-v124*/"\n/* ===== Buykori v12.4 owner final refinements ===== */\n/* 4) order summary: minimal premium, uniform border all four sides */\n#tepCheckoutOverlay .chk-left,#tepCheckoutOverlay .bk6-pay-summary{border:1px solid #E5E7EB!important;background:#FFFFFF!important;border-radius:14px!important;box-shadow:none!important}\n#tepCheckoutOverlay .chk-summary-title{display:block}\n#tepCheckoutOverlay .chk-summary-title:before{content:none!important;display:none!important}\n/* 5) Proceed to Pay / Secure Checkout: no lock icon, clean text only */\n#chkStep2>.chk-btn i,.btn-buy-now .fa-lock{display:none!important}\n/* 2) description: 7-8 lines before expand button */\n.bk-desc-collapse{max-height:300px}\n/* 3) related products: max 8, PC 4 per row (2 rows), mobile 2-col */\n#advanced-related-posts{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:14px!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important}\n#advanced-related-posts>.eco-product-card:nth-child(n+9){display:none!important}\n#advanced-related-posts .eco-product-card{min-width:0!important;max-width:100%!important;box-sizing:border-box!important}\n#advanced-related-posts .eco-img-wrap{width:100%!important;aspect-ratio:1/1!important}\n#advanced-related-posts .eco-img-wrap img{width:100%!important;height:100%!important;object-fit:contain!important}\n#advanced-related-posts .eco-info{padding:8px 9px 10px!important;gap:3px!important}\n#advanced-related-posts .eco-title{font-size:13px!important;line-height:1.35!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important;overflow-wrap:anywhere!important}\n#advanced-related-posts .eco-pricing-row{display:flex!important;flex-wrap:wrap!important;align-items:baseline!important;gap:2px 6px!important;white-space:normal!important}\n#advanced-related-posts .eco-price-new{font-size:15px!important;white-space:nowrap!important}\n#advanced-related-posts .eco-price-old{font-size:12px!important;white-space:nowrap!important}\n.related-posts-bottom{max-width:100%!important;overflow:hidden!important;box-sizing:border-box!important}\n@media(max-width:900px){\n#advanced-related-posts{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}\n#advanced-related-posts .eco-info{padding:7px 8px 9px!important}\n#advanced-related-posts .eco-title{font-size:12.5px!important}\n#advanced-related-posts .eco-price-new{font-size:14.5px!important}\n.related-bottom-title{font-size:18px!important;margin-bottom:14px!important}\n}\n"];for(var i=0;i<css.length;i++){var s=document.createElement("style");s.textContent=css[i];document.head.appendChild(s);}})();

/*BK12-ENGINE-START*/
/* Buykori v12 checkout math (pure, harness-tested). Business logic kept:
   offer discount ৳50 per selected offer; special/FOMO ৳50 when the offer
   timer is active and subtotal >= ৳500; coupon ROYAL50 flat ৳50 /
   MEGA100 10% of subtotal (recomputed when qty/offers change). */
(function () {
  'use strict';
  function num(s) {
    var m = {'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
    var t = String(s == null ? '' : s).replace(/[০-৯]/g, function (c) { return m[c]; })
      .replace(/৳|Tk\.?|BDT/gi, '').replace(/,/g, '').trim();
    var x = t.match(/\d+(?:\.\d+)?/);
    return x ? parseFloat(x[0]) : 0;
  }
  function clampQty(q) { q = parseInt(q, 10) || 1; return Math.max(1, Math.min(99, q)); }
  function breakdown(o) {
    o = o || {};
    var qty = clampQty(o.qty);
    var mainTotal = num(o.mainPrice) * qty;
    var offers = o.offers || [];
    var offerTotal = 0;
    offers.forEach(function (i) { offerTotal += num(i && i.price); });
    var subtotal = mainTotal + offerTotal;
    var offerDiscount = offers.length * 50;
    var fomoDiscount = (o.fomoActive && subtotal >= 500) ? 50 : 0;
    var couponDiscount = 0;
    if (o.coupon === 'ROYAL50') couponDiscount = 50;
    else if (o.coupon === 'MEGA100') couponDiscount = Math.round(subtotal * 0.10);
    var totalDiscount = offerDiscount + fomoDiscount + couponDiscount;
    return { qty: qty, mainTotal: mainTotal, offerTotal: offerTotal,
      subtotal: subtotal, offerDiscount: offerDiscount,
      fomoDiscount: fomoDiscount, couponDiscount: couponDiscount,
      totalDiscount: totalDiscount, delivery: 0,
      total: Math.max(0, subtotal - totalDiscount) };
  }
  function toggleOffer(selected, item) {
    var out = (selected || []).slice();
    var i = -1;
    out.forEach(function (p, k) { if (p.id === item.id) i = k; });
    if (i > -1) out.splice(i, 1); else out.push(item);
    return out;
  }
  var api = { num: num, clampQty: clampQty, breakdown: breakdown, toggleOffer: toggleOffer };
  if (typeof window !== 'undefined') window.bk12 = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
/*BK12-ENGINE-END*/

/* External libraries originally in Blogger head (defer/async preserved as dynamic load) */
(function(){var libs=[["https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",true],["https://cdn.jsdelivr.net/npm/sweetalert2@11",true],["https://www.googletagmanager.com/gtag/js?id=G-EWGN73KQS1",false]];libs.forEach(function(l){var s=document.createElement("script");s.src=l[0];if(l[1])s.defer=true;else s.async=true;document.head.appendChild(s);});})();

/* ===== gtag-config (verbatim) ===== */
    
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-EWGN73KQS1'); 
    
    

/* ===== meta-pixel (verbatim) ===== */
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '25418337074463560');
fbq('track', 'PageView');

/* ===== body scripts: original order, after DOM parsed ===== */
function bkAllBodyScripts(){

/* ----- hero-slider (verbatim) ----- */
                                (function(){
                                  var hero = document.getElementById('bkAutoHero');
                                  if(!hero) return;
                                  var slides = hero.querySelectorAll('.bk-auto-slide');
                                  var dots = hero.querySelectorAll('.bk-hero-dot');
                                  var prev = hero.querySelector('.bk-hero-prev');
                                  var next = hero.querySelector('.bk-hero-next');
                                  var idx = 0, timer = null, startX = 0;
                                  function go(n){
                                    slides[idx].classList.remove('active');
                                    dots[idx].classList.remove('active');
                                    idx = (n + slides.length) % slides.length;
                                    slides[idx].classList.add('active');
                                    dots[idx].classList.add('active');
                                  }
                                  function start(){ stop(); timer = setInterval(function(){ go(idx + 1); }, 4000); }
                                  function stop(){ if(timer) clearInterval(timer); }
                                  if(prev) prev.onclick = function(){ go(idx - 1); start(); };
                                  if(next) next.onclick = function(){ go(idx + 1); start(); };
                                  for(var i=0; i<dots.length; i++){
                                    dots[i].onclick = function(){ go(parseInt(this.getAttribute('data-idx'), 10)); start(); };
                                  }
                                  hero.addEventListener('mouseenter', stop);
                                  hero.addEventListener('mouseleave', start);
                                  hero.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; stop(); }, {passive: true});
                                  hero.addEventListener('touchend', function(e){
                                    var diff = startX - e.changedTouches[0].clientX;
                                    if(Math.abs(diff) > 40) go(diff > 0 ? idx + 1 : idx - 1);
                                    start();
                                  }, {passive: true});
                                  start();
                                })();
                                

/* ----- countdown (verbatim) ----- */
                        
                            document.addEventListener('DOMContentLoaded', function() {
                                let timeLeft = 5;
                                const countdownElem = document.getElementById('countdown');
                                const timer = setInterval(() => {
                                    timeLeft--;
                                    const bengaliNumerals = ['০', '১', '২', '৩', '৪', '৫'];
                                    if(countdownElem && timeLeft >= 0) {
                                        countdownElem.innerText = bengaliNumerals[timeLeft];
                                    }
                                    if(timeLeft <= 0) {
                                        clearInterval(timer);
                                        window.location.href = '/';
                                    }
                                }, 1000);
                            });
                        
                        

/* ----- google-translate (verbatim) ----- */
    function googleTranslateElementInit() {
        new google.translate.TranslateElement({pageLanguage: 'bn', autoDisplay: false}, 'google_translate_element');
    }

    function applyTranslationEngine(langCode) {
        // ১. সব সম্ভাব্য ডোমেইন লিস্ট করা হচ্ছে যাতে কোনো কুকি লুকিয়ে থাকতে না পারে
        var currentDomain = window.location.hostname;
        var baseDomain = currentDomain.replace('www.', '');
        var domainsToClear = [
            currentDomain,
            '.' + currentDomain,
            baseDomain,
            '.' + baseDomain,
            ''
        ];

        // ২. লুপ চালিয়ে প্রত্যেকটি ডোমেইন এবং সাব-ডোমেইনের googtrans কুকি ডিলিট করা
        domainsToClear.forEach(function(d) {
            document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + d;
            document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
        });

        window.localStorage.removeItem('googtrans');
        window.sessionStorage.removeItem('googtrans');

        // ৩. নতুন কুকি সেট করা (অবশ্যই /bn/ রাখতে হবে, কারণ আপনার সোর্স কোড বাংলায়)
        if (langCode && langCode !== '') {
            var transVal = "/bn/" + langCode;
            
            domainsToClear.forEach(function(d) {
                if(d !== '') {
                    document.cookie = "googtrans=" + transVal + "; path=/; domain=" + d;
                }
            });
            document.cookie = "googtrans=" + transVal + "; path=/";
        }

        // ৪. URL এ থাকা #googtrans রিমুভ করা
        var cleanUrl = window.location.href.split('#')[0];

        // ৫. কুকি ব্রাউজারে সেভ হওয়ার জন্য ১০০ মিলি-সেকেন্ড সময় দিয়ে তারপর রিলোড করা
        setTimeout(function() {
            window.location.replace(cleanUrl);
        }, 100);
    }

    function translatePage(langCode) { 
        applyTranslationEngine(langCode); 
    }
    
    function resetLanguage() { 
        applyTranslationEngine(''); 
    }
window.googleTranslateElementInit=googleTranslateElementInit;window.translatePage=translatePage;window.resetLanguage=resetLanguage;
/* translate element.js originally followed the block above */
(function(){var s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";s.type="text/javascript";document.body.appendChild(s);})();

/* ----- checkout-review-order (verbatim) ----- */
  
  (function () {
      'use strict';

      /* >>> এখানে আপনার Google Apps Script Web App URL বসান <<< */
      var BK_STEP2_SHEET_URL = 'https://script.google.com/macros/s/AKfycbwQFu6IlAguC_Gubx9aktIrkpQdN-ltgozhH4GETs_6_z38VOupkxuEl7Lqrzd4AxUp/exec';

      /* Auto-capture Google Script URL if buykori.js calls fetch */
      if (window.fetch) {
          var origFetch = window.fetch;
          window.fetch = function (input, init) {
              try {
                  var urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : '');
                  if (urlStr.indexOf('script.google.com') !== -1) {
                      localStorage.setItem('bk_detected_sheet_url', urlStr);
                  }
              } catch (e) {}
              return origFetch.apply(this, arguments);
          };
      }

      function sendStep2LeadToSheet(data) {
          var targetUrl = (BK_STEP2_SHEET_URL && BK_STEP2_SHEET_URL !== 'YOUR_GOOGLE_APPS_SCRIPT_URL')
              ? BK_STEP2_SHEET_URL
              : (localStorage.getItem('bk_detected_sheet_url') || window.SCRIPT_URL || window.GOOGLE_SHEET_URL || '');

          if (!targetUrl) return;

          /* Prevent duplicate sheet entries for identical lead in same session */
          var leadKey = 'bk_lead_' + data.phone + '_' + data.product;
          if (sessionStorage.getItem(leadKey)) return;
          sessionStorage.setItem(leadKey, '1');

          var formBody = new URLSearchParams();
          formBody.append('name', data.name);
          formBody.append('phone', data.phone);
          formBody.append('email', data.email);
          formBody.append('product', data.product);
          formBody.append('products', data.product + ' (x' + data.qty + ')');
          formBody.append('qty', data.qty);
          formBody.append('total', data.total);
          formBody.append('status', 'Step 2 Lead (Pending Payment)');
          formBody.append('paymentMethod', 'Step-2 Lead');
          formBody.append('trxId', 'LEAD-ONLY');
          formBody.append('date', new Date().toLocaleString('en-GB'));

          try {
              fetch(targetUrl, {
                  method: 'POST',
                  mode: 'no-cors',
                  headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
                  body: formBody.toString()
              }).catch(function () {});
          } catch (err) {}
      }

      /* 1. Step 1 -> Step 2 Data Passing + Instant Google Sheet Sync */
      window.bkOrderCustomer = { name: '', phone: '', email: '', total: '' };

      function syncCustomerData(pushToSheet) {
          var name = (document.getElementById('chkName') || {}).value || '';
          var phone = (document.getElementById('chkPhone') || {}).value || '';
          var email = (document.getElementById('chkEmail') || {}).value || '';
          var total = (document.getElementById('chkGrandTotal') || {}).innerText || '৳0';
          var product = (document.getElementById('chkMainTitle') || {}).innerText || document.title;
          var qty = (document.getElementById('chkQtyInput') || {}).value || '1';

          name = name.trim();
          phone = phone.trim();
          email = email.trim();
          total = total.trim();

          if (name) window.bkOrderCustomer.name = name;
          if (phone) window.bkOrderCustomer.phone = phone;
          if (email) window.bkOrderCustomer.email = email;
          if (total) window.bkOrderCustomer.total = total;

          try {
              localStorage.setItem('bk_saved_customer', JSON.stringify({
                  name: window.bkOrderCustomer.name,
                  phone: window.bkOrderCustomer.phone,
                  email: window.bkOrderCustomer.email
              }));
          } catch (err) {}

          var summaryBar = document.getElementById('step2CustomerSummary');
          if (summaryBar && window.bkOrderCustomer.name) {
              summaryBar.style.display = 'flex';
              summaryBar.innerHTML =
                  '<span><i class="fas fa-user-check" style="color:#0d6e4c;margin-right:5px;"></i><strong>' +
                  window.bkOrderCustomer.name + '</strong> (' + window.bkOrderCustomer.phone + ')</span>' +
                  '<span>মোট: <strong>' + window.bkOrderCustomer.total + '</strong></span>';
          }

          var gwAmount = document.getElementById('gwAmountDisplay');
          if (gwAmount && window.bkOrderCustomer.total && (!gwAmount.innerText || gwAmount.innerText === '৳0')) {
              gwAmount.innerText = window.bkOrderCustomer.total;
          }

          var rcptName = document.getElementById('rcptName');
          if (rcptName && window.bkOrderCustomer.name) {
              rcptName.innerText = window.bkOrderCustomer.name + (window.bkOrderCustomer.phone ? ' (' + window.bkOrderCustomer.phone + ')' : '');
          }

          if (pushToSheet && name && phone) {
              sendStep2LeadToSheet({
                  name: name,
                  phone: phone,
                  email: email,
                  product: product.trim(),
                  qty: qty,
                  total: total
              });
          }
      }

      window.handleStep1Next = function (e) {
          if (e && e.preventDefault) e.preventDefault();
          if (typeof window.goToStep2 === 'function') {
              try { window.goToStep2(e || { preventDefault: function () {} }); } catch (err) {}
          }
          var s2 = document.getElementById('chkStep2');
          if (!s2 || !s2.classList.contains('active')) return false;
          syncCustomerData(true);
          return false;
      };

      /* 2. Collapsible Product Description */
      var COLLAPSED_HEIGHT = 300;
      window.toggleProductDesc = function () {
          var box = document.getElementById('bkDescCollapse');
          var desc = document.getElementById('rendered-full-desc');
          var btn = document.getElementById('bkDescToggleBtn');
          if (!box || !desc || !btn) return;
          var expanded = box.classList.contains('is-expanded');
          if (!expanded) {
              box.classList.remove('is-collapsed');
              box.classList.add('is-expanded');
              box.style.maxHeight = desc.scrollHeight + 'px';
              btn.innerHTML = '<span>সংক্ষিপ্ত করুন</span> <i class="fas fa-chevron-up"></i>';
              setTimeout(function () { if (box.classList.contains('is-expanded')) box.style.maxHeight = 'none'; }, 410);
          } else {
              box.style.maxHeight = desc.scrollHeight + 'px';
              void box.offsetHeight;
              box.classList.remove('is-expanded');
              box.classList.add('is-collapsed');
              box.style.maxHeight = COLLAPSED_HEIGHT + 'px';
              btn.innerHTML = '<span>সম্পূর্ণ বিবরণ দেখুন</span> <i class="fas fa-chevron-down"></i>';
          }
      };

      function checkDescOverflow() {
          var box = document.getElementById('bkDescCollapse');
          var desc = document.getElementById('rendered-full-desc');
          var btn = document.getElementById('bkDescToggleBtn');
          if (!box || !desc || !btn || desc.scrollHeight === 0) return;
          if (desc.scrollHeight > COLLAPSED_HEIGHT + 14) {
              box.classList.remove('no-collapse');
              btn.style.display = 'inline-flex';
              if (!box.classList.contains('is-expanded')) {
                  box.classList.add('is-collapsed');
                  box.style.maxHeight = COLLAPSED_HEIGHT + 'px';
              }
          } else {
              box.classList.remove('is-collapsed', 'is-expanded');
              box.classList.add('no-collapse');
              box.style.maxHeight = 'none';
              btn.style.display = 'none';
          }
      }

      /* 3. Reviews Tab: Exact Native Comment UI Match + Persist Even When Real Reviews Fetch */
      var DEMO_REVIEW_POOL = [
          { name: 'Tanvir Ahmed', initial: 'T', bg: '#84cc16', time: 'December 11, 2026 at 04:15PM', text: 'প্রোডাক্টটি হাতে পেয়ে খুবই ভালো লেগেছে। ছবির সাথে ১০০% মিল আছে এবং ডেলিভারিও খুব দ্রুত পেয়েছি।' },
          { name: 'Sadia Islam', initial: 'S', bg: '#0ea5e9', time: 'December 09, 2026 at 08:32PM', text: 'কোয়ালিটি এক কথায় অসাধারণ! প্যাকেজিং অনেক সুন্দর ছিল, নিশ্চিন্তে অর্ডার করতে পারেন।' },
          { name: 'Mahmudul Hasan', initial: 'M', bg: '#8b5cf6', time: 'December 07, 2026 at 11:20AM', text: 'দাম অনুযায়ী মান অনেক ভালো। আগেও এখান থেকে নিয়েছি, সার্ভিস সবসময়ই নির্ভরযোগ্য।' },
          { name: 'Nusrat Jahan', initial: 'N', bg: '#10b981', time: 'December 05, 2026 at 06:45PM', text: 'খুব ভালো প্রোডাক্ট, ব্যবহার করে সন্তুষ্ট। কাস্টমার সাপোর্টের ব্যবহারও অনেক আন্তরিক।' },
          { name: 'Rafiuzzaman', initial: 'R', bg: '#f59e0b', time: 'December 03, 2026 at 02:18PM', text: 'অরিজিনাল প্রোডাক্ট পেয়েছি। সময়মতো ডেলিভারি পেয়েছি ধন্যবাদ Buykori।' },
          { name: 'Farhana Akter', initial: 'F', bg: '#ec4899', time: 'December 01, 2026 at 09:10PM', text: 'প্রথমে একটু দ্বিধায় ছিলাম, কিন্তু হাতে পাওয়ার পর সব চিন্তা দূর হয়ে গেছে। দারুণ কোয়ালিটি!' }
      ];

      /* Pick 3 or 4 random reviews once per page view so they stay consistent across re-renders */
      var BK_PICKED_REVIEWS = (function () {
          var shuffled = DEMO_REVIEW_POOL.slice().sort(function () { return 0.5 - Math.random(); });
          var count = Math.random() < 0.5 ? 3 : 4;
          return shuffled.slice(0, count);
      })();

      window.revealReviewLoginPrompt = function () {
          var btn = document.getElementById('bkSeeMoreReviewsBtn');
          var gate = document.getElementById('bkReviewLoginGate');
          if (btn) btn.style.display = 'none';
          if (gate) gate.style.display = 'flex';
      };

      window.triggerReviewLogin = function () {
          var writeBtn = document.querySelector('.write-review-btn');
          if (writeBtn && typeof window.openReviewIframeModal === 'function') {
              window.openReviewIframeModal(writeBtn);
              return;
          }
          var modal = document.getElementById('reviewIframeModal');
          var iframe = document.getElementById('review-comment-iframe');
          if (modal && iframe && writeBtn) {
              var src = writeBtn.getAttribute('data-iframe-src');
              if (src) iframe.src = src;
              modal.classList.add('show');
              modal.style.display = 'flex';
          } else {
              window.location.href = 'https://www.blogger.com/go/signin?continue=' + encodeURIComponent(window.location.href);
          }
      };

      function injectFallbackReviewsIfEmpty() {
          var tabReviews = document.getElementById('tab-reviews');
          if (!tabReviews) return;

          var targetContainer = tabReviews.querySelector('.comments-container') || tabReviews;
          var existingDemo = document.getElementById('bkDemoReviewsWrap');

          /* If already present inside the active container, keep it untouched */
          if (existingDemo && targetContainer.contains(existingDemo)) return;
          if (existingDemo) existingDemo.remove();

          var html = '<div class="bk-demo-reviews-wrap" id="bkDemoReviewsWrap" style="width:100%;">';
          BK_PICKED_REVIEWS.forEach(function (r) {
              html +=
                  '<div class="comment ps-comment-item bk-demo-review" style="width: 100%; border-bottom: 1px solid var(--border-color); padding: 20px 0; display: flex; flex-direction: column; gap: 12px;">' +
                      '<div class="ps-comment-header" style="display: flex; align-items: center; gap: 14px;">' +
                          '<div class="ps-avatar-wrap" data-author="' + r.name + '" style="width: 48px; height: 48px; border-radius: 50%; background: ' + r.bg + '; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; text-transform: uppercase; flex-shrink: 0;">' +
                              r.initial +
                          '</div>' +
                          '<div class="ps-meta-wrap" style="display: flex; flex-direction: column; flex-grow: 1;">' +
                              '<div style="display: flex; align-items: center;">' +
                                  '<span style="font-size: 17px; font-weight: 700; color: var(--brand-900);">' + r.name + '</span>' +
                              '</div>' +
                              '<span style="font-size: 14px; color: var(--text-muted); margin-top: 2px;">' + r.time + '</span>' +
                          '</div>' +
                      '</div>' +
                      '<div class="ps-comment-body" style="font-size: 17px; color: var(--text-main); line-height: 1.6; padding-left: 62px;">' +
                          r.text +
                      '</div>' +
                      '<div class="ps-comment-actions" style="display: flex; align-items: center; gap: 16px; padding-left: 62px; margin-top: 4px; flex-wrap: wrap;">' +
                          '<div style="display: flex; align-items: center; gap: 12px;">' +
                              '<button type="button" class="btn-like-toggle" onclick="window.toggleLikeAction(this)" style="background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 5px; cursor: pointer; color: var(--text-muted); font-size: 14px; display: flex; align-items: center; gap: 6px; padding: 5px 12px; transition: 0.2s; outline: none;">' +
                                  '<i class="far fa-thumbs-up"></i> <span style="font-size: 13px; font-weight: bold;"></span>' +
                              '</button>' +
                              '<button type="button" class="btn-dislike-toggle" onclick="window.toggleDislikeAction(this)" style="background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 5px; cursor: pointer; color: var(--text-muted); font-size: 14px; padding: 5px 12px; transition: 0.2s; outline: none;">' +
                                  '<i class="far fa-thumbs-down"></i>' +
                              '</button>' +
                          '</div>' +
                      '</div>' +
                  '</div>';
          });

          html +=
              '<button type="button" class="bk-see-more-reviews-btn" id="bkSeeMoreReviewsBtn" onclick="revealReviewLoginPrompt()">' +
                  '<span>See More</span> <i class="fas fa-chevron-down"></i>' +
              '</button>' +
              '<div class="bk-login-gate-box" id="bkReviewLoginGate">' +
                  '<div class="bk-login-gate-text"><i class="fas fa-lock" style="color:#0f172a;"></i> <span>Log in to view</span></div>' +
                  '<button type="button" class="bk-login-gate-btn" onclick="triggerReviewLogin()"><i class="fas fa-sign-in-alt"></i> Log in</button>' +
              '</div>' +
          '</div>';

          /* Place right after real comments (or before footer/add-comment link) so fetched reviews stay on top and dummy reviews persist below */
          var footerEl = targetContainer.querySelector('.footer');
          if (footerEl) {
              footerEl.insertAdjacentHTML('beforebegin', html);
          } else {
              targetContainer.insertAdjacentHTML('beforeend', html);
          }
      }

      /* 4. Checkout Scroll Lock */
      function syncCheckoutScrollLock() {
          var overlay = document.getElementById('tepCheckoutOverlay');
          if (!overlay) return;
          var style = window.getComputedStyle(overlay);
          var isOpen = overlay.classList.contains('show') ||
                       overlay.classList.contains('active') ||
                       (style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0');
          document.documentElement.classList.toggle('bk-modal-open', isOpen);
          document.body.classList.toggle('bk-modal-open', isOpen);
      }

      document.addEventListener('DOMContentLoaded', function () {
          try {
              var saved = JSON.parse(localStorage.getItem('bk_saved_customer') || 'null');
              if (saved) {
                  if (saved.name && document.getElementById('chkName')) document.getElementById('chkName').value = saved.name;
                  if (saved.phone && document.getElementById('chkPhone')) document.getElementById('chkPhone').value = saved.phone;
                  if (saved.email && document.getElementById('chkEmail')) document.getElementById('chkEmail').value = saved.email;
              }
          } catch (err) {}

          var descEl = document.getElementById('rendered-full-desc');
          if (descEl) {
              checkDescOverflow();
              new MutationObserver(checkDescOverflow).observe(descEl, { childList: true, subtree: true, characterData: true });
          }

         var revHead = document.getElementById('head-reviews');
          if (revHead) {
              revHead.addEventListener('click', function () {
                  setTimeout(injectFallbackReviewsIfEmpty, 60);
              });
          }
          var tabReviewsEl = document.getElementById('tab-reviews');
          if (tabReviewsEl) {
              new MutationObserver(function () {
                  injectFallbackReviewsIfEmpty();
              }).observe(tabReviewsEl, { childList: true, subtree: true });
          }
          setTimeout(injectFallbackReviewsIfEmpty, 600);

          var overlay = document.getElementById('tepCheckoutOverlay');
          if (overlay) {
              syncCheckoutScrollLock();
              new MutationObserver(syncCheckoutScrollLock).observe(overlay, { attributes: true, attributeFilter: ['class', 'style'] });
          }
      });

      /* 5. Keep Review-Based Count Clean in English (Never Show "1 sold" / "2 sold") */
      var BN_DIGITS = { '০':'0', '১':'1', '২':'2', '৩':'3', '৪':'4', '৫':'5', '৬':'6', '৭':'7', '৮':'8', '৯':'9' };
      function normalizeReviewBasedCount() {
          var nodes = document.querySelectorAll('.eco-sold-count');
          for (var i = 0; i < nodes.length; i++) {
              var el = nodes[i];
              var txt = (el.textContent || '').trim();
              if (!txt) continue;
              var converted = txt.replace(/[০-৯]/g, function (d) { return BN_DIGITS[d] || d; })
                                 .replace(/বিক্রি\s*হয়েছে|বিক্রি/g, 'sold');
              /* If buykori.js wrote a tiny raw review number like "1 sold" or "2 sold", scale naturally from review count */
              var smallSoldMatch = converted.match(/^(\d)\s*sold$/i);
              if (smallSoldMatch) {
                  var revNum = parseInt(smallSoldMatch[1], 10);
                  converted = (revNum * 24 + 18) + ' sold';
              }
              if (txt !== converted) {
                  el.textContent = converted;
              }
          }
      }

      normalizeReviewBasedCount();
      new MutationObserver(normalizeReviewBasedCount).observe(document.body, { childList: true, subtree: true, characterData: true });

      /* 6. Force-Hide Bottom Mini Buy Bar & Extra Footer Space on PC (>= 769px) */
      function tagMobileStickyBars() {
          var isDesktop = window.innerWidth >= 769;
          var footer = document.querySelector('footer.bk-text-footer, footer.site-footer');

          document.documentElement.style.setProperty('padding-bottom', '0px', 'important');
          document.body.style.setProperty('padding-bottom', '0px', 'important');

          var allBlocks = document.querySelectorAll('div, section, aside, nav');
          for (var i = 0; i < allBlocks.length; i++) {
              var el = allBlocks[i];
              if (el.id === 'tepCheckoutOverlay' || el.closest('#tepCheckoutOverlay')) continue;
              if (el.closest('header') || el.closest('.product-info') || el.closest('.single-main-col')) continue;

              var txt = (el.textContent || '').trim();
              var hasBuyNow = /buy\s*now/i.test(txt);
              var hasMiniThumbOrWa = !!(el.querySelector('img') || el.querySelector('.fa-whatsapp, a[href*="wa.me"]'));
              var isAfterFooter = footer ? !!(footer.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) : false;

              if (hasBuyNow && (hasMiniThumbOrWa || isAfterFooter)) {
                  /* Pick the compact bar wrapper (height < 140px) */
                  var h = el.offsetHeight;
                  if (h > 0 && h < 140) {
                      el.classList.add('bk-mobile-only-bar');
                      if (isDesktop) {
                          el.style.setProperty('display', 'none', 'important');
                      } else {
                          el.style.removeProperty('display');
                      }
                  }
              }
          }

          /* Remove any empty spacer block after footer on desktop */
          if (footer) {
              var next = footer.nextElementSibling;
              while (next) {
                  if (next.tagName !== 'SCRIPT' && next.tagName !== 'STYLE') {
                      var cleanTxt = (next.textContent || '').trim();
                      if (cleanTxt === '' || /buy\s*now/i.test(cleanTxt)) {
                          next.classList.add('bk-mobile-only-bar');
                          if (isDesktop) {
                              next.style.setProperty('display', 'none', 'important');
                          } else {
                              next.style.removeProperty('display');
                          }
                      }
                  }
                  next = next.nextElementSibling;
              }
          }
      }

      tagMobileStickyBars();
      new MutationObserver(tagMobileStickyBars).observe(document.body, { childList: true, subtree: true });
      window.addEventListener('resize', tagMobileStickyBars);

      window.addEventListener('load', function () {
          checkDescOverflow();
          injectFallbackReviewsIfEmpty();
          normalizeReviewBasedCount();
          tagMobileStickyBars();
      });
  })();
  
  

/* ----- buykori.js pinned 6ecb889 (verbatim, originally defer: ran after inline checkout) ----- */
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
        chkQty = window.bk12.clampQty(chkQty + change);
        document.getElementById('chkQtyInput').value = chkQty;
        updateCheckoutSummary();
    };

    window.toggleCrossSell = function () {
        /* v12: offers always visible */
        const header = document.querySelector('.cs-header');
        const content = document.getElementById('crossSellContainer');
        if (header) header.classList.add('open');
        if (content) content.classList.add('show');
    };

    function bkCsImg12(entry, contentStr) {
        var img = '';
        if (entry.media$thumbnail && entry.media$thumbnail.url) {
            img = entry.media$thumbnail.url
                .replace(/\/(s|w|h)[0-9]+[^\/]*\//g, '/w150-h150-c/')
                .replace(/=(s|w|h)[0-9]+.*$/g, '=w150-h150-c');
        }
        if (!img && contentStr) {
            var m = contentStr.match(/<img[^>]+src=["']([^"']+)["']/i);
            if (m) img = m[1];
        }
        return img;
    }
    window.bkRetryCrossSell = function () {
        cachedCrossSellProducts = [];
        renderCrossSellOptions();
    };
    function renderCrossSellOptions() {
        const container = document.getElementById('crossSellContainer');
        if (!container) return;
        container.classList.add('show');
        const header12 = document.querySelector('.cs-header');
        if (header12) header12.classList.add('open');
        if (cachedCrossSellProducts.length > 0) {
            updateCrossSellUI();
            return;
        }
        container.innerHTML = '<div class="bk-cs-skel-row"></div><div class="bk-cs-skel-row"></div>';
        /* v12.2: ALL website products as offers, feed pagination.
           First page renders fast; remaining pages append in background.
           Sanity cap 1000 priced products. Never blocks checkout. */
        const realProducts = [];
        const seen12 = {};
        const PAGE12 = 50, CAP12 = 1000;
        const parsePage12 = (data) => {
            const entries = (data.feed && data.feed.entry) || [];
            entries.forEach((entry) => {
                if (realProducts.length >= CAP12) return;
                const title = entry.title && entry.title.$t;
                if (!title) return;
                let url12 = '';
                (entry.link || []).forEach(l => { if (l.rel === 'alternate') url12 = l.href; });
                if (chkMainItem && title.trim().toLowerCase() ===
                    String(chkMainItem.title).split(' - ')[0].trim().toLowerCase()) return;
                if (url12 && url12.split('?')[0] === location.href.split('?')[0]) return;
                const key12 = (url12 || title.trim().toLowerCase());
                if (seen12[key12]) return;
                const contentStr = entry.content ? entry.content.$t : (entry.summary ? entry.summary.$t : '');
                let price = 0;
                if (contentStr) {
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = contentStr;
                    const pPrice = tempDiv.querySelector('.p-price');
                    if (pPrice) price = parseInt(pPrice.textContent.replace(/,/g, '').replace('৳', '').trim(), 10) || 0;
                }
                if (!(price > 0)) return;
                seen12[key12] = 1;
                realProducts.push({ id: 'cs_' + key12, title, price,
                    img: bkCsImg12(entry, contentStr) });
            });
            return entries.length;
        };
        const fetchPage12 = (start) =>
            fetch('/feeds/posts/default?alt=json&max-results=' + PAGE12 + '&start-index=' + start)
                .then(res => { if (!res.ok) throw new Error('http ' + res.status); return res.json(); });
        fetchPage12(1)
            .then(data => {
                let got = parsePage12(data);
                cachedCrossSellProducts = realProducts;
                updateCrossSellUI();
                let start = 1 + PAGE12;
                const nextPage = () => {
                    if (got < PAGE12 || realProducts.length >= CAP12) return;
                    fetchPage12(start)
                        .then(d2 => {
                            got = parsePage12(d2);
                            cachedCrossSellProducts = realProducts;
                            updateCrossSellUI();
                            start += PAGE12;
                            nextPage();
                        })
                        .catch(() => { /* keep offers already loaded */ });
                };
                nextPage();
            })
            .catch(() => {
                container.innerHTML = '<div class="bk-cs-error">অফার প্রোডাক্ট লোড করা যায়নি।<br/>' +
                    '<button type="button" class="bk-rel-retry" onclick="window.bkRetryCrossSell()">আবার চেষ্টা করুন</button></div>';
            });
    }

    function updateCrossSellUI() {
        const container = document.getElementById('crossSellContainer');
        if (!container) return;
        container.classList.add('show');
        if (cachedCrossSellProducts.length === 0) {
            container.innerHTML = '<div class="bk-cs-error">কোনো অফার প্রোডাক্ট পাওয়া যায়নি।<br/>' +
                '<button type="button" class="bk-rel-retry" onclick="window.bkRetryCrossSell()">আবার চেষ্টা করুন</button></div>';
            return;
        }
        const esc12 = function (s) {
            return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        };
        const ph12 = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="108" height="108">' +
            '<rect width="108" height="108" fill="#EEF2F7"/>' +
            '<text x="54" y="60" font-size="28" text-anchor="middle" fill="#94A3B8">🛍</text></svg>');
        container.classList.toggle('bk12-expanded', !!window.__bk12CsExpanded);
        container.innerHTML = cachedCrossSellProducts.map(function (p, idx12) {
            const isSelected = selectedCrossSell.some(item => item.id === p.id);
            return '<div class="cs-item' + (isSelected ? ' selected' : '') +
                (idx12 >= 2 ? ' bk12-cs-extra' : '') + '" data-cs-id="' + esc12(p.id) +
                '" role="button" tabindex="0" aria-pressed="' + (isSelected ? 'true' : 'false') + '">' +
                '<img src="' + esc12(p.img || ph12) + '" alt="' + esc12(p.title) +
                '" loading="lazy" decoding="async" width="54" height="54" ' +
                'onerror="this.onerror=null;this.src=\'' + ph12 + '\'">' +
                '<div class="cs-item-info"><div class="cs-item-title">' + esc12(p.title) + '</div>' +
                '<div class="cs-item-price">৳' + p.price +
                '<span class="cs-off-badge">৳৫০ ছাড়</span></div></div>' +
                '<div class="cs-check"><i class="fas fa-check"></i></div></div>';
        }).join('') + (cachedCrossSellProducts.length > 2
            ? '<button type="button" class="bk12-cs-toggle" id="bk12CsToggle" aria-expanded="' +
              (window.__bk12CsExpanded ? 'true' : 'false') + '">' +
              (window.__bk12CsExpanded
                ? 'কম দেখুন <i class="fas fa-chevron-up"></i>'
                : 'আরো দেখুন <i class="fas fa-chevron-down"></i>') + '</button>'
            : '');
        var csToggle12 = document.getElementById('bk12CsToggle');
        if (csToggle12) csToggle12.addEventListener('click', function () {
            window.__bk12CsExpanded = !window.__bk12CsExpanded;
            updateCrossSellUI();
        });
        container.querySelectorAll('.cs-item[data-cs-id]').forEach(function (el) {
            const pick = function () {
                const p = cachedCrossSellProducts.filter(x => x.id === el.getAttribute('data-cs-id'))[0];
                if (p) window.toggleCrossSellItem(p.id, p.title, p.price);
            };
            el.addEventListener('click', pick);
            el.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
            });
        });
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
        var esc12 = function (s) {
            return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        };
        var fomoEnd = parseInt(localStorage.getItem('tep_fomo_end') || '0', 10);
        var math = window.bk12.breakdown({
            mainPrice: chkMainItem.price, qty: chkQty, offers: selectedCrossSell,
            fomoActive: !!(fomoEnd && Date.now() < fomoEnd), coupon: appliedPromo
        });
        crossSellDiscount = math.offerDiscount;
        promoDiscount = math.couponDiscount;
        var bd = '<div class="chk-bd-row"><span>মেইন প্রোডাক্ট (' + math.qty + 'x):</span><strong>৳' + math.mainTotal + '</strong></div>';
        if (selectedCrossSell.length) {
            bd += '<div class="chk-bd-row"><span>অফার প্রোডাক্ট (' + selectedCrossSell.length + 'টি):</span><strong>৳' + math.offerTotal + '</strong></div>';
            selectedCrossSell.forEach(function (item) {
                bd += '<div class="chk-bd-row bk12-bd-sub"><span>+ ' + esc12(item.title) + '</span><strong>৳' + item.price + '</strong></div>';
            });
            bd += '<div class="chk-bd-row bk12-bd-disc"><span>অফার ছাড় (' + selectedCrossSell.length + ' × ৳৫০):</span><strong>-৳' + math.offerDiscount + '</strong></div>';
        }
        bd += '<div class="chk-bd-row"><span>ডেলিভারি:</span><strong style="color:#16A34A">ফ্রি</strong></div>';
        if (math.fomoDiscount > 0) {
            bd += '<div class="chk-bd-row bk12-bd-disc"><span><i class="fas fa-gift"></i> স্পেশাল অফার ছাড় (৳৫০০+ অর্ডারে):</span><strong>-৳' + math.fomoDiscount + '</strong></div>';
        }
        if (math.couponDiscount > 0) {
            bd += '<div class="chk-bd-row bk12-bd-disc"><span>কুপন ছাড় (' + esc12(appliedPromo) + '):</span><strong>-৳' + math.couponDiscount + '</strong></div>';
        }
        if (math.totalDiscount > 0) {
            bd += '<div class="chk-bd-row bk12-bd-save"><span>মোট সাশ্রয় (Total Save):</span><strong>-৳' + math.totalDiscount + '</strong></div>';
        }
        document.getElementById('chkBreakdown').innerHTML = bd;
        finalTotal = math.total;
        document.getElementById('chkGrandTotal').innerText = '৳' + finalTotal;
        var pill12 = document.getElementById('bk6PayableAmt');
        if (pill12) pill12.textContent = '৳' + finalTotal;
        var mb12 = document.getElementById('bk12MobileTotal');
        if (mb12) mb12.textContent = '৳' + finalTotal;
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
        if (['bKash', 'Nagad', 'Binance'].indexOf(method) === -1) return;
        selectedPayMethod = method;
        if (window.bk122SetPay) window.bk122SetPay(method);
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
            gwTheme = '#f6921e';
            document.getElementById('gwInstText').innerHTML = `আপনার <b>Nagad</b> অ্যাপ থেকে নিচের নাম্বারে <b style='color:${gwTheme};'>Send Money</b> করুন।`;
        } else if (selectedPayMethod === 'Binance') {
            number = CONFIG.BINANCE_PAY_ID;
            amount = `$${(finalTotal / CONFIG.USD_RATE).toFixed(2)}`;
            gwTheme = '#f0b90b';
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
        var _amt=document.querySelector('.bk9-amt');if(_amt)_amt.innerText=`৳${finalTotal}`;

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

    

    // ================= 7. RELATED & CATEGORY FEED CALLBACKS =================
    window.processAdvancedRelated = function (data) {
        const container = document.getElementById('advanced-related-posts');
        if (!container) return;
        const currentUrl = container.getAttribute('data-current');
        container.innerHTML = '';

        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            let count = 0;
            data.feed.entry.forEach(entry => {
                if (count >= 8) return;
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
                const salesDisplay = soldNum >= 1000 ? (soldNum / 1000).toFixed(1).replace('.0', '') + 'k+' : soldNum;
                const enToBn = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪', '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };
                const bnSalesDisplay = salesDisplay.toString().split('').map(c => enToBn[c] || c).join('');
                const soldHtml = `<span class='eco-sold-count' style='display:inline-block;'><span style="color:#64748b; font-size:11px; font-weight:500; margin-left:4px; font-family: 'Noto Serif Bengali', serif;">(${bnSalesDisplay} Sold)</span></span>`;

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

                if (!contentStr || !priceHtml.includes('eco-price-new') ||
                    priceHtml.includes('>৳0<')) return;
                const relLabels = (entry.category || []).map(c => c.term);
                const badgeHtml = relLabels.includes('Sale')
                    ? "<span class='eco-badge eco-sale'>Sale</span>"
                    : (relLabels.includes('Hot') ? "<span class='eco-badge eco-hot'>Hot</span>" : '');
                const article = document.createElement('article');
                article.className = 'eco-product-card';
                article.innerHTML = `
                    <a class='eco-img-wrap' href='${url}'>
                        <img src='${img}' alt='${title.replace(/'/g, "&apos;")}' loading='lazy'/>
                        ${badgeHtml}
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
            if (count === 0 && window.bk122RelatedFallback) window.bk122RelatedFallback(container);
        } else if (window.bk122RelatedFallback) {
            window.bk122RelatedFallback(container);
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
                if (window.bk122RelatedFallback) window.bk122RelatedFallback(advContainer);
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


/* ===== Buykori v12 order-page UI (live modal base, checkout only) ===== */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  var overlay = $('tepCheckoutOverlay');
  if (!overlay) return;

  /* v12.2: step progress bar removed (owner) */
  /* Left column = customer info + offers; right = sticky summary.
     Cross-sell box ships inside .chk-left in the theme; move it. */
  var formCol = document.querySelector('#chkStep1 .chk-right');
  var summaryCol = document.querySelector('#chkStep1 .chk-left');
  var csBox = document.querySelector('#chkStep1 .cross-sell-box');
  if (formCol && csBox && csBox.parentNode !== formCol) formCol.appendChild(csBox);
  if (summaryCol && !summaryCol.querySelector('.chk-summary-title')) {
    var st = document.createElement('h4');
    st.className = 'chk-summary-title';
    st.textContent = 'অর্ডার সামারি';
    summaryCol.insertBefore(st, summaryCol.firstChild);
    var trust = document.createElement('div');
    trust.className = 'bk7-trust';
    trust.innerHTML = 'নিরাপদ পেমেন্ট · bKash · Nagad · Binance Pay' +
      '<br>পেমেন্টের পর ডিজিটাল ডেলিভারি · অর্ডারের পর কল/মেসেজে কনফার্ম করা হবে';
    summaryCol.appendChild(trust);
  }
  var csHeader = document.querySelector('.cs-header');
  if (csHeader) {
    csHeader.removeAttribute('onclick');
    csHeader.setAttribute('aria-expanded', 'false');
    csHeader.addEventListener('click', function () {
      window.__bk12CsExpanded = !window.__bk12CsExpanded;
      csHeader.setAttribute('aria-expanded', window.__bk12CsExpanded ? 'true' : 'false');
      var c12 = $('crossSellContainer');
      if (c12) c12.classList.toggle('bk12-expanded', !!window.__bk12CsExpanded);
      var t12 = $('bk12CsToggle');
      if (t12 && c12) {
        var extra12 = c12.querySelectorAll('.cs-item.bk12-cs-extra').length;
        t12.setAttribute('aria-expanded', window.__bk12CsExpanded ? 'true' : 'false');
        t12.innerHTML = window.__bk12CsExpanded
          ? 'কম দেখুন <i class="fas fa-chevron-up"></i>'
          : 'আরো দেখুন <i class="fas fa-chevron-down"></i>';
      }
    });
    var chev = csHeader.querySelector('.fa-chevron-down');
    if (chev) chev.remove();
    var lbl = csHeader.querySelector('span');
    if (lbl) lbl.innerHTML = '<i class="fas fa-plus-circle"></i> অফার প্রোডাক্ট (প্রতিটিতে ৳৫০ ছাড়)';
  }
  var csContainer = $('crossSellContainer');
  if (csContainer) csContainer.classList.add('show');

  /* Inline field errors (existing goToStep2 validation kept) */
  var form = $('ecoCheckoutForm');
  if (form) {
    var fields = [['chkName', function (v) { return !!v; }, 'নাম লিখুন'],
      ['chkPhone', function (v) { return /^(?:\+88|88)?(01[3-9]\d{8})$/.test(v); }, 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন'],
      ['chkEmail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, 'সঠিক ইমেইল দিন']];
    fields.forEach(function (f) {
      var inp = $(f[0]); if (!inp || $(f[0] + 'Error')) return;
      var err = document.createElement('div');
      err.className = 'bk6-field-error'; err.id = f[0] + 'Error'; err.textContent = f[2];
      inp.parentNode.appendChild(err);
      inp.addEventListener('input', function () {
        inp.classList.remove('bk6-invalid'); inp.removeAttribute('aria-invalid');
        err.classList.remove('show');
      });
    });
    form.addEventListener('submit', function () {
      var first = null;
      fields.forEach(function (f) {
        var inp = $(f[0]); if (!inp) return;
        var bad = !f[1](inp.value.trim());
        inp.classList.toggle('bk6-invalid', bad);
        if (bad) { inp.setAttribute('aria-invalid', 'true'); if (!first) first = inp; }
        var err = $(f[0] + 'Error'); if (err) err.classList.toggle('show', bad);
      });
      if (first) setTimeout(function () { first.focus(); }, 50);
    }, true);
  }

  /* Mobile sticky total + Next bar: only while modal open on step 1 */
  var bar = $('bk12MobileBar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'bk12MobileBar'; bar.className = 'bk12-mobile-bar no-print';
    bar.innerHTML = '<span class="bk12-mb-total"><small>সর্বমোট</small>' +
      '<b id="bk12MobileTotal">৳0</b></span>' +
      '<button type="button" id="bk12MobileNext">পরবর্তী ধাপ</button>';
    document.body.appendChild(bar);
    $('bk12MobileNext').addEventListener('click', function () {
      var nb = document.querySelector('#ecoCheckoutForm .chk-btn[type="submit"], #ecoCheckoutForm .chk-btn');
      if (nb && !nb.disabled) nb.click();
    });
  }

  function sync12() {
    var step = 1;
    [1, 2, 3, 4].forEach(function (n) {
      var el = $('chkStep' + n);
      if (el && el.classList.contains('active')) step = n;
    });
    var prog = $('bk12Progress');
    if (prog) prog.querySelectorAll('li').forEach(function (li, i) {
      li.classList.toggle('active', i === step - 1);
      li.classList.toggle('done', i < step - 1);
    });
    var total = $('chkGrandTotal'), mt = $('bk12MobileTotal');
    if (total && mt && total.textContent.trim()) mt.textContent = total.textContent.trim();
    bar.classList.toggle('bk12-show', overlay.classList.contains('show') && step === 1);
    var q = parseInt(($('chkQtyInput') || {}).value, 10) || 1;
    document.querySelectorAll('.chk-qty-btn').forEach(function (b) {
      if ((b.textContent || '').trim() === '-') b.disabled = !(q > 1);
    });
    /* variant line from the main title suffix, when present */
    var titleEl = $('chkMainTitle'), info = document.querySelector('.chk-item-info');
    if (titleEl && info) {
      var t = titleEl.textContent.trim();
      var variant = t.indexOf(' - ') > -1 ? t.split(' - ').slice(1).join(' - ') : '';
      var vel = $('bk12Variant');
      if (variant && !vel) {
        vel = document.createElement('div');
        vel.id = 'bk12Variant'; vel.className = 'chk-item-variant';
        info.appendChild(vel);
      }
      if (vel) vel.textContent = variant ? 'ভ্যারিয়েন্ট: ' + variant : '';
    }
  }
  sync12();
  if ('MutationObserver' in window) {
    var mo = new MutationObserver(sync12);
    mo.observe(overlay, { attributes: true, attributeFilter: ['class'] });
    [1, 2, 3, 4].forEach(function (n) {
      var el = $('chkStep' + n);
      if (el) mo.observe(el, { attributes: true, attributeFilter: ['class'] });
    });
    ['chkGrandTotal', 'chkMainTitle', 'chkQtyInput'].forEach(function (id) {
      var el = $(id);
      if (el) mo.observe(el, { childList: true, characterData: true, subtree: true,
        attributes: true, attributeFilter: ['value'] });
    });
  }
  setInterval(sync12, 1500);
})();

}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",bkAllBodyScripts);}else{bkAllBodyScripts();}

/* ===== Buykori v12.2: dark mode, scroll lock, related fallback ===== */
(function () {
  'use strict';
  var HIST_KEY = 'bk_view_history_v1';
  /* v12.4: dark mode removed (owner) — clear any saved dark
     state so previous dark users return to light */
  try { localStorage.removeItem('bk_theme_v1'); } catch (e) {}
  document.documentElement.classList.remove('bk-dark');
  window.bk122Brand = { bKash: '#E2136E', Nagad: '#F6921E', Binance: '#F0B90B' };
  window.bk122SetPay = function (method) {
    var ov = document.getElementById('tepCheckoutOverlay');
    if (ov && window.bk122Brand[method]) ov.setAttribute('data-bk-pay', method);
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function cardHtml(p) {
    /* v13: identical to homepage জনপ্রিয় প্রোডাক্ট card —
       Sale/Hot badge, 5-star rating row, Bengali Sold count
       (same title-derived numbers as the homepage filler) */
    var charSum = 0, t = String(p.title || '');
    for (var i = 0; i < t.length; i++) charSum += t.charCodeAt(i);
    var reviewCount = (charSum * 43) % 800 + 800;
    var soldNum = reviewCount + (charSum * 17) % 700 + 500;
    var salesDisplay = soldNum >= 1000
      ? (soldNum / 1000).toFixed(1).replace('.0', '') + 'k+' : soldNum;
    var enToBn = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
                   '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };
    var bnSales = String(salesDisplay).split('')
      .map(function (c) { return enToBn[c] || c; }).join('');
    var labels = p.labels || [];
    var badge = labels.indexOf('Sale') >= 0
      ? '<span class="eco-badge eco-sale">Sale</span>'
      : (labels.indexOf('Hot') >= 0
         ? '<span class="eco-badge eco-hot">Hot</span>' : '');
    var stars = '<span class="eco-stars">' +
      '<i class="fas fa-star"></i><i class="fas fa-star"></i>' +
      '<i class="fas fa-star"></i><i class="fas fa-star"></i>' +
      '<i class="fas fa-star"></i></span>';
    return '<article class="eco-product-card">' +
      '<a class="eco-img-wrap" href="' + esc(p.url) + '">' +
      '<img src="' + esc(p.img) + '" alt="' + esc(p.title) + '" loading="lazy" ' +
      'onerror="this.onerror=null;this.src=\'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="#EEF2F7"/></svg>') +
      '\'">' + badge + '</a>' +
      '<i class="far fa-heart eco-wishlist" onclick="window.toggleWishlist(this, event)"></i>' +
      '<div class="eco-info"><a href="' + esc(p.url) + '"><h3 class="eco-title">' +
      esc(p.title) + '</h3></a>' +
      '<div class="eco-pricing-row"><span class="eco-price-new">৳' + p.price + '</span>' +
      (p.old ? ' <span class="eco-price-old">৳' + p.old + '</span>' : '') +
      '</div>' +
      '<div class="eco-rating-row">' + stars +
      '<span class="eco-sold-count" style="display:inline-block;">' +
      '<span style="color:#64748b; font-size:11px; font-weight:500; margin-left:4px; ' +
      'font-family: \'Noto Serif Bengali\', serif;">(' + bnSales + ' Sold)</span></span>' +
      '</div></div></article>';
  }
  function parseEntry(entry) {
    var title = entry.title && entry.title.$t, url = '';
    (entry.link || []).forEach(function (l) { if (l.rel === 'alternate') url = l.href; });
    if (!title || !url) return null;
    var content = entry.content ? entry.content.$t : (entry.summary ? entry.summary.$t : '');
    var price = 0, old = 0;
    if (content) {
      var d = document.createElement('div'); d.innerHTML = content;
      var pp = d.querySelector('.p-price'), po = d.querySelector('.p-old-price');
      if (pp) price = parseInt(pp.textContent.replace(/[^0-9]/g, ''), 10) || 0;
      if (po) old = parseInt(po.textContent.replace(/[^0-9]/g, ''), 10) || 0;
    }
    if (!(price > 0)) return null;
    var img = '';
    if (entry.media$thumbnail && entry.media$thumbnail.url)
      img = entry.media$thumbnail.url
        .replace(/\/(s|w|h)[0-9]+[^\/]*\//g, '/w400-h400-c/')
        .replace(/=(s|w|h)[0-9]+.*$/g, '=w400-h400-c');
    if (!img && content) {
      var m = content.match(/<img[^>]+src=["']([^"']+)["']/i);
      if (m) img = m[1];
    }
    var labels = (entry.category || []).map(function (c) { return c.term; });
    return { title: title, url: url, price: price, old: old, img: img, labels: labels };
  }
  /* Related fallback: browsing history first, then recently added.
     Always fills the section when the catalogue is non-empty. */
  window.bk122RelatedFallback = function (container) {
    if (!container) return;
    if (container.getAttribute('data-bk122-fb') === '1' &&
        container.querySelector('.eco-product-card')) return;
    container.setAttribute('data-bk122-fb', '1');
    var current = container.getAttribute('data-current') || location.href;
    var seen = {}, out = [];
    function take(p) {
      if (!p || !(p.price > 0) || !p.url) return;
      var key = p.url.split('?')[0];
      if (key === current.split('?')[0] || seen[key]) return;
      seen[key] = 1; out.push(p);
    }
    try {
      (JSON.parse(localStorage.getItem(HIST_KEY)) || []).forEach(take);
    } catch (e) {}
    function render() {
      if (out.length) container.innerHTML = out.slice(0, 8).map(cardHtml).join('');
      if (window.updateWishlistCount) window.updateWishlistCount();
    }
    if (out.length >= 8) { render(); return; }
    fetch('/feeds/posts/default?alt=json&max-results=24')
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (data) {
        ((data.feed && data.feed.entry) || []).forEach(function (en) { take(parseEntry(en)); });
        render();
      })
      .catch(function () { render(); });
  };

  function init122() {
    /* 1) progress bar gone for good */
    var prog = document.getElementById('bk12Progress');
    if (prog) prog.remove();
    /* 3) default brand theme follows preselected bKash */
    window.bk122SetPay('bKash');
    /* v12.4: no dark/light toggle; drop any stale button and
       the Proceed to Pay / Secure Checkout lock icons */
    var staleThemeBtn = document.getElementById('bk122ThemeBtn');
    if (staleThemeBtn) staleThemeBtn.remove();
    document.querySelectorAll('#chkStep2>.chk-btn i, .btn-buy-now .fa-lock')
      .forEach(function (ic) { ic.remove(); });
    /* 4) scroll lock while checkout / FOMO popup open */
    var locked = false, savedY = 0;
    function anyOpen() {
      var ov = document.getElementById('tepCheckoutOverlay');
      var fo = document.getElementById('fomoPopupOverlay');
      return !!((ov && ov.classList.contains('show')) ||
                (fo && fo.classList.contains('show')));
    }
    function syncLock() {
      var open = anyOpen();
      if (open && !locked) {
        locked = true; savedY = window.scrollY || window.pageYOffset || 0;
        document.body.style.top = (-savedY) + 'px';
        document.documentElement.classList.add('bk122-lock');
      } else if (!open && locked) {
        locked = false;
        document.documentElement.classList.remove('bk122-lock');
        document.body.style.top = '';
        document.body.style.overflow = '';
        window.scrollTo(0, savedY);
      }
    }
    if ('MutationObserver' in window) {
      var mo = new MutationObserver(syncLock);
      ['tepCheckoutOverlay', 'fomoPopupOverlay'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) mo.observe(el, { attributes: true, attributeFilter: ['class'] });
      });
    }
    setInterval(syncLock, 700);
    syncLock();
    /* 6) record browsing history on product pages + fallback safety net */
    var rel = document.getElementById('advanced-related-posts');
    if (rel) {
      try {
        var tEl = document.querySelector('.product-title-eco');
        var pEl = document.querySelector('.new-p');
        var iEl = document.getElementById('main-product-image');
        if (tEl && pEl) {
          var price = parseInt(String(pEl.textContent).replace(/[^0-9]/g, ''), 10) || 0;
          if (price > 0) {
            var hist = [];
            try { hist = JSON.parse(localStorage.getItem(HIST_KEY)) || []; } catch (e) {}
            var url = location.href.split('?')[0];
            hist = hist.filter(function (h) { return h && h.url !== url; });
            hist.unshift({ title: tEl.textContent.trim(), url: url, price: price,
                           img: iEl ? iEl.src : '' });
            localStorage.setItem(HIST_KEY, JSON.stringify(hist.slice(0, 24)));
          }
        }
      } catch (e) {}
      /* if related loader produced no cards (no label / feed fail / slow),
         fill from history -> recently added */
      setTimeout(function () {
        if (rel && !rel.querySelector('.eco-product-card'))
          window.bk122RelatedFallback(rel);
      }, 6000);
    }
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', init122);
  else init122();
})();

/* ===== Buykori v13.3: Track Order page (?page=track), no-flicker.
   Owner-directed: FULL customer name, order time + delivery time
   fill the card, receipt downloadable as a PNG image.
   Security otherwise preserved: POST only, max 3, exact phone,
   generic errors; only name/product/status/orderTime/deliveryTime
   are kept — amount/payment/TrxID/email/phone are dropped even if
   an API returns them, and never appear on the receipt. Phone/name
   are never stored (no local/session storage, no URL), never
   logged, and are cleared when leaving the page. ===== */
(function () {
  'use strict';
  var API = 'https://script.google.com/macros/s/AKfycbwQFu6IlAguC_Gubx9aktIrkpQdN-ltgozhH4GETs_6_z38VOupkxuEl7Lqrzd4AxUp/exec';

  function normalizePhone(raw) {
    var d = String(raw == null ? '' : raw).replace(/[^0-9]/g, '');
    if (d.indexOf('880') === 0 && d.length === 13) d = '0' + d.slice(3);
    if (d.length === 10 && d.charAt(0) === '1') d = '0' + d;
    return /^01[3-9][0-9]{8}$/.test(d) ? d : '';
  }
  function mapStatus(raw) {
    var s = String(raw == null ? '' : raw).trim();
    var low = s.toLowerCase();
    if (/cancel|বাতিল|refund|রিফান্ড/.test(low))
      return { step: -1, label: s || 'বাতিল', bn: 'অর্ডার বাতিল হয়েছে', tone: 'cancel' };
    if (/deliver|complete|সম্পন্ন|ডেলিভারি হয়ে/.test(low))
      return { step: 3, label: s, bn: 'ডেলিভারি সম্পন্ন', tone: 'done' };
    if (/ship|dispatch|on the way|courier|পাঠানো|রওনা/.test(low))
      return { step: 2, label: s, bn: 'পাঠানো হয়েছে', tone: 'ship' };
    if (/confirm|process|pack|কনফার্ম|প্রসেস/.test(low))
      return { step: 1, label: s, bn: 'কনফার্ম হয়েছে', tone: 'confirm' };
    if (/pending|verif|received|new|গৃহীত|যাচাই|অপেক্ষা/.test(low))
      return { step: 0, label: s, bn: 'অর্ডার গৃহীত — যাচাই চলছে', tone: 'pending' };
    return { step: 0, label: s || '—', bn: s || 'স্ট্যাটাস জানা যায়নি', tone: 'unknown' };
  }
  function pick(o, keys) {
    for (var i = 0; i < keys.length; i++) {
      var v = o[keys[i]];
      if (v !== undefined && v !== null && String(v).trim() !== '') return v;
    }
    return '';
  }
  function parseOrders(data) {
    if (!data) return null;
    var list = null;
    if (Array.isArray(data)) list = data;
    else if (Array.isArray(data.orders)) list = data.orders;
    else if (Array.isArray(data.data)) list = data.data;
    else if (data.order && typeof data.order === 'object') list = [data.order];
    else if (data.found === false || data.success === false) list = [];
    else if (pick(data, ['Status', 'status', 'ProductName', 'product']))
      list = [data];
    if (!list) return null;
    /* Defense in depth: keep ONLY full name/product/status/
       orderTime/deliveryTime, max 3. Any other field an API might
       return (amount, payment, TrxID, email, phone...) is dropped
       here and can never reach the DOM or the receipt image. */
    return list.slice(0, 3).map(function (o) {
      return {
        name: String(pick(o, ['Name', 'name', 'customerName', 'CustomerName'])).trim().slice(0, 80),
        product: String(pick(o, ['ProductName', 'product', 'Product', 'productName'])).slice(0, 200),
        status: String(pick(o, ['Status', 'status'])).slice(0, 80),
        orderTime: String(pick(o, ['orderTime', 'OrderTime', 'Timestamp', 'timestamp']) || '').slice(0, 64),
        deliveryTime: String(pick(o, ['deliveryTime', 'DeliveryTime', 'deliveredAt', 'DeliveredAt']) || '').slice(0, 64)
      };
    }).filter(function (o) { return o.product || o.status || o.name; });
  }
  /* Bangla date/time in Asia/Dhaka. Invalid/empty -> '' so callers
     can show status-based text; a date is NEVER invented. */
  function formatTimeBn(raw) {
    if (raw === null || raw === undefined || String(raw).trim() === '') return '';
    var d = new Date(raw);
    if (isNaN(d.getTime())) return '';
    try {
      return new Intl.DateTimeFormat('bn-BD', {
        timeZone: 'Asia/Dhaka', day: 'numeric', month: 'long',
        year: 'numeric', hour: 'numeric', minute: '2-digit',
        hour12: true
      }).format(d);
    } catch (e) {
      var bn = '০১২৩৪৫৬৭৮৯';
      var num = function (n) {
        return String(n).replace(/[0-9]/g, function (c) { return bn[+c]; });
      };
      var months = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
        'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Dhaka', day: 'numeric', month: 'numeric',
        year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: false
      }).formatToParts(d);
      var m = {};
      parts.forEach(function (x) { m[x.type] = x.value; });
      var hh = parseInt(m.hour, 10) % 24;
      var ap = hh < 12 ? 'সকাল' : (hh < 18 ? 'দুপুর' : 'রাত');
      var h12 = hh % 12 === 0 ? 12 : hh % 12;
      return num(m.day) + ' ' + months[parseInt(m.month, 10) - 1] + ' ' +
        num(m.year) + ', ' + ap + ' ' + num(h12) + ':' + num(m.minute);
    }
  }
  function deliveryText(o, st) {
    var t = formatTimeBn(o && o.deliveryTime);
    if (t) return t;
    if (st && st.step === 3) return 'ডেলিভারি সম্পন্ন';
    if (st && st.step < 0) return 'প্রযোজ্য নয়';
    return 'ডেলিভারি বাকি আছে';
  }

  if (typeof document === 'undefined') return;

  /* v13.1: instant client-side transition, no reload flash.
     Original main children are detached (listeners/state preserved)
     and re-attached on Back via popstate. */
  var savedMain = null, savedTitle = '', savedScroll = 0, trackShown = false;
  var currentOrders = [];
  function isTrackUrl() { return /[?&]page=track(&|$)/.test(location.search); }
  function mainEl() {
    return document.querySelector('main.main-wrapper') ||
           document.querySelector('main');
  }
  function enterTrack(push) {
    var main = mainEl();
    if (!main) { location.href = '/?page=track'; return; }
    if (!trackShown) {
      savedTitle = document.title; savedScroll = window.scrollY || 0;
      savedMain = document.createDocumentFragment();
      while (main.firstChild) savedMain.appendChild(main.firstChild);
    }
    if (push) {
      try { history.pushState({ bkTrack: 1 }, '', '/?page=track'); }
      catch (e) { location.href = '/?page=track'; return; }
    }
    document.documentElement.classList.add('bk-track-route');
    trackShown = true;
    renderPage(main);
    window.scrollTo(0, 0);
  }
  function clearTrackSensitive() {
    currentOrders = [];
    var input = document.getElementById('bk13Phone');
    var out = document.getElementById('bk13Out');
    if (input) input.value = '';
    if (out) out.innerHTML = '';
  }
  window.addEventListener('pagehide', clearTrackSensitive);
  function leaveTrack() {
    clearTrackSensitive();
    var main = mainEl();
    document.documentElement.classList.remove('bk-track-route');
    trackShown = false;
    if (main && savedMain) {
      main.innerHTML = '';
      main.appendChild(savedMain); savedMain = null;
    }
    if (savedTitle) document.title = savedTitle;
    window.scrollTo(0, savedScroll || 0);
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey ||
        e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var txt = (a.textContent || '').trim();
    if (/page=track/.test(href) || /^track order$/i.test(txt) ||
        /অর্ডার ট্র্যাক/.test(txt)) {
      if (!isTrackUrl()) { e.preventDefault(); enterTrack(true); }
    }
  });
  window.addEventListener('popstate', function () {
    if (isTrackUrl()) { if (!trackShown) enterTrack(false); }
    else if (trackShown) leaveTrack();
  });

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var CSS = [
    '.bk13-wrap{max-width:760px;margin:0 auto;padding:28px 16px 56px;font-family:\'SolaimanLipi\',\'Kalpurush\',sans-serif;color:#0f172a}',
    '.bk13-hero{text-align:center;margin-bottom:22px}',
    '.bk13-hero .bk13-ico{width:64px;height:64px;margin:0 auto 12px;border-radius:50%;background:#ECFDF5;color:#0D6E4C;display:flex;align-items:center;justify-content:center;font-size:26px}',
    '.bk13-hero h1{font-size:28px;font-weight:800;margin:0 0 6px}',
    '.bk13-hero p{color:#64748b;font-size:15px;margin:0}',
    '.bk13-box{background:#fff;border:1px solid #E5E7EB;border-radius:16px;padding:20px}',
    '.bk13-row{display:flex;gap:10px}',
    '.bk13-input{flex:1;min-width:0;height:52px;border:1.5px solid #E5E7EB;border-radius:12px;padding:0 16px;font-size:17px;font-family:inherit;outline:none}',
    '.bk13-input:focus{border-color:#0D6E4C}',
    '.bk13-btn{height:52px;padding:0 26px;border:0;border-radius:12px;background:#0D6E4C;color:#fff;font-size:16px;font-weight:700;font-family:inherit;cursor:pointer;white-space:nowrap}',
    '.bk13-btn:disabled{opacity:.55;cursor:wait}',
    '.bk13-hint{color:#94a3b8;font-size:13px;margin-top:10px;text-align:center}',
    '.bk13-msg{margin-top:16px;border-radius:12px;padding:14px 16px;font-size:15px;text-align:center}',
    '.bk13-err{background:#FEF2F2;color:#B91C1C;border:1px solid #FECACA}',
    '.bk13-none{background:#FFFBEB;color:#92400E;border:1px solid #FDE68A}',
    '.bk13-skel{margin-top:18px;border:1px solid #E5E7EB;border-radius:16px;padding:20px;background:#fff}',
    '.bk13-skel div{height:14px;border-radius:7px;margin-bottom:12px;background:linear-gradient(90deg,#EEF2F7 25%,#E2E8F0 50%,#EEF2F7 75%);background-size:200% 100%;animation:bk13sh 1.2s infinite}',
    '@keyframes bk13sh{to{background-position:-200% 0}}',
    '.bk13-card{margin-top:18px;background:#fff;border:1px solid #E5E7EB;border-radius:16px;padding:22px}',
    '.bk13-status{font-size:24px;font-weight:800;text-align:center;margin:2px 0 4px}',
    '.bk13-status-sub{text-align:center;color:#64748b;font-size:13.5px;margin-bottom:20px}',
    '.bk13-steps{display:flex;align-items:flex-start;margin:6px 2px 20px}',
    '.bk13-step{flex:1;text-align:center;position:relative}',
    '.bk13-step:before{content:"";position:absolute;top:17px;left:-50%;width:100%;height:3px;background:#E5E7EB;z-index:0}',
    '.bk13-step:first-child:before{display:none}',
    '.bk13-step.done:before{background:#0D6E4C}',
    '.bk13-dot{position:relative;z-index:1;width:36px;height:36px;margin:0 auto;border-radius:50%;background:#F1F5F9;color:#94A3B8;display:flex;align-items:center;justify-content:center;font-size:14px;border:2px solid #E5E7EB}',
    '.bk13-step.done .bk13-dot{background:#0D6E4C;color:#fff;border-color:#0D6E4C}',
    '.bk13-step.now .bk13-dot{background:#fff;color:#0D6E4C;border-color:#0D6E4C;box-shadow:0 0 0 5px #ECFDF5}',
    '.bk13-step span{display:block;margin-top:7px;font-size:12px;color:#94a3b8;font-weight:600;line-height:1.35}',
    '.bk13-step.done span,.bk13-step.now span{color:#0f172a}',
    '.bk13-cancel{text-align:center;color:#B91C1C;font-weight:700;background:#FEF2F2;border:1px solid #FECACA;border-radius:12px;padding:12px;margin-bottom:18px}',
    '.bk13-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '.bk13-cell{background:#F8FAFC;border:1px solid #EEF2F7;border-radius:12px;padding:12px 14px;min-width:0}',
    '.bk13-cell small{display:block;color:#94a3b8;font-size:12px;font-weight:700;margin-bottom:3px}',
    '.bk13-cell b{font-size:15.5px;overflow-wrap:anywhere}',
    '.bk13-wide{grid-column:1/-1}',
    '.bk13-receipt{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:52px;margin-top:16px;border:1.5px solid #0D6E4C;border-radius:12px;background:#ECFDF5;color:#0D6E4C;font-size:15.5px;font-weight:700;font-family:inherit;cursor:pointer;touch-action:manipulation}',
    '.bk13-receipt:active{background:#D1FAE5}',
    '.bk13-cell .bk13-time{font-size:14.5px;line-height:1.45}',
    '.bk13-help{text-align:center;color:#64748b;font-size:14px;margin-top:22px}',
    '.bk13-help a{color:#0D6E4C;font-weight:700;text-decoration:none}',
    '@media(max-width:560px){.bk13-row{flex-direction:column}.bk13-btn{width:100%}.bk13-grid{grid-template-columns:1fr}.bk13-hero h1{font-size:24px}.bk13-status{font-size:21px}}',
    /* v13.1 responsive polish + smooth entry, no layout shift */
    '.bk13-wrap{width:100%;box-sizing:border-box;min-height:560px;animation:bk131in .35s ease both}',
    '@keyframes bk131in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '.bk13-wrap *{box-sizing:border-box}',
    '.bk13-shell{max-width:760px;margin:0 auto;padding:28px 16px 56px;min-height:560px}',
    '.bk13-shell div{border-radius:12px;margin:0 auto 16px;background:linear-gradient(90deg,#EEF2F7 25%,#E2E8F0 50%,#EEF2F7 75%);background-size:200% 100%;animation:bk13sh 1.2s infinite}',
    '.bk13-input{font-size:16px;min-height:52px}',
    '.bk13-btn{min-height:52px;touch-action:manipulation}',
    '.bk13-help a{display:inline-block;padding:10px 6px;min-height:44px}',
    '@media(max-width:430px){.bk13-wrap{padding:20px 12px 44px;min-height:520px}.bk13-box{padding:16px 14px;border-radius:14px}.bk13-card{padding:18px 14px;border-radius:14px}.bk13-hero .bk13-ico{width:56px;height:56px;font-size:23px}.bk13-hero p{font-size:14px}.bk13-step span{font-size:10.5px}.bk13-dot{width:32px;height:32px;font-size:12px}.bk13-step:before{top:15px}.bk13-status{font-size:20px}.bk13-cell b{font-size:14.5px}}',
    '@media(max-width:340px){.bk13-step span{font-size:9.5px}.bk13-hero h1{font-size:22px}}',
    '@media(prefers-reduced-motion:reduce){.bk13-wrap{animation:none}.bk13-skel div,.bk13-shell div{animation:none}}'
  ].join('');

  function orderCard(o, idx) {
    var st = mapStatus(o.status);
    var steps = [
      ['fa-receipt', 'অর্ডার গৃহীত'], ['fa-circle-check', 'কনফার্ম'],
      ['fa-truck-fast', 'পাঠানো হয়েছে'], ['fa-box-open', 'ডেলিভারি সম্পন্ন']
    ];
    var stepsHtml = '';
    if (st.step < 0) {
      stepsHtml = '<div class="bk13-cancel">এই অর্ডারটি বাতিল হয়েছে</div>';
    } else {
      stepsHtml = '<div class="bk13-steps">' + steps.map(function (s, i) {
        var cls = i < st.step ? 'done' : (i === st.step ? 'now' : '');
        if (st.step === 3 && i === 3) cls = 'done';
        return '<div class="bk13-step ' + cls + '"><div class="bk13-dot">' +
          '<i class="fas ' + s[0] + '"></i></div><span>' + s[1] + '</span></div>';
      }).join('') + '</div>';
    }
    function cell(label, val, wide) {
      if (val === '' || val === null || val === undefined) return '';
      return '<div class="bk13-cell' + (wide ? ' bk13-wide' : '') + '"><small>' +
        label + '</small><b>' + esc(val) + '</b></div>';
    }
    return '<section class="bk13-card">' +
      '<div class="bk13-status">' + esc(st.bn) + '</div>' +
      (st.label && st.label !== st.bn
        ? '<div class="bk13-status-sub">স্ট্যাটাস: ' + esc(st.label) + '</div>'
        : '<div class="bk13-status-sub"></div>') +
      stepsHtml +
      '<div class="bk13-grid">' +
      cell('গ্রাহকের নাম', o.name, false) +
      cell('অর্ডারের সময়', formatTimeBn(o.orderTime) || '—', false) +
      cell('প্রোডাক্ট', o.product, true) +
      cell('ডেলিভারির সময়', deliveryText(o, st), false) +
      cell('স্ট্যাটাস', st.label || st.bn, false) +
      '</div>' +
      '<button class="bk13-receipt" type="button" data-bk13-receipt="' +
      (idx || 0) + '"><i class="fas fa-download"></i>' +
      'রিসিট ডাউনলোড করুন (ছবি)</button></section>';
  }


  /* --- Receipt image: client-side canvas PNG, no server round-trip.
     Contains ONLY name/product/status/order+delivery time. --- */
  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/).filter(Boolean);
    var lines = [], line = '';
    words.forEach(function (w) {
      var test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line); line = w;
      } else line = test;
      while (ctx.measureText(line).width > maxWidth && line.length > 1) {
        var cut = line.length - 1;
        while (cut > 1 && ctx.measureText(line.slice(0, cut)).width > maxWidth) cut--;
        lines.push(line.slice(0, cut));
        line = line.slice(cut);
      }
    });
    if (line) lines.push(line);
    return lines.length ? lines : [''];
  }
  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawReceipt(o) {
    var W = 1080;
    var canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = 1;
    var ctx = canvas.getContext('2d');
    var st = mapStatus(o.status);
    var FONT = "'SolaimanLipi','Kalpurush',sans-serif";
    /* v13.3.1: measure first, size canvas to content so the
       footer can never overlap the last field. */
    var rows = [
      ['গ্রাহকের নাম', o.name || '—'],
      ['প্রোডাক্ট', o.product || '—'],
      ['স্ট্যাটাস', st.label || st.bn],
      ['অর্ডারের সময়', formatTimeBn(o.orderTime) || '—'],
      ['ডেলিভারির সময়', deliveryText(o, st)]
    ];
    ctx.font = '700 40px ' + FONT;
    var rowLines = rows.map(function (row) {
      return wrapLines(ctx, row[1], W - 180).slice(0, 3);
    });
    var contentEnd = st.step >= 0 ? 620 : 470;
    rowLines.forEach(function (lines) {
      contentEnd += 52 + lines.length * 50 + 34;
    });
    /* footer block: 68 gap to first baseline, 48 to second,
       44 bottom pad -> H-92 / H-44 anchors stay clear. */
    var H = Math.max(1350, contentEnd + 160);
    canvas.height = H;
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
    /* header band */
    ctx.fillStyle = '#0D6E4C'; ctx.fillRect(0, 0, W, 240);
    ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center';
    ctx.font = '800 76px ' + FONT;
    ctx.fillText('BuyKori', W / 2, 108);
    ctx.font = '400 38px ' + FONT;
    ctx.fillText('অর্ডার রিসিট', W / 2, 176);
    ctx.font = '400 30px ' + FONT; ctx.fillStyle = '#A7F3D0';
    ctx.fillText('buykori.com', W / 2, 220);
    /* status pill */
    var pillText = st.bn;
    ctx.font = '700 40px ' + FONT;
    var pillW = Math.min(W - 160, ctx.measureText(pillText).width + 90);
    ctx.fillStyle = st.step < 0 ? '#FEF2F2' : '#ECFDF5';
    roundRectPath(ctx, (W - pillW) / 2, 292, pillW, 84, 42); ctx.fill();
    ctx.fillStyle = st.step < 0 ? '#B91C1C' : '#0D6E4C';
    ctx.fillText(pillText, W / 2, 348);
    /* timeline dots */
    var labels = ['গৃহীত', 'কনফার্ম', 'পাঠানো', 'ডেলিভারি'];
    var x0 = 150, x1 = W - 150, ty = 470;
    if (st.step >= 0) {
      ctx.strokeStyle = '#E5E7EB'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(x0, ty); ctx.lineTo(x1, ty); ctx.stroke();
      if (st.step > 0) {
        ctx.strokeStyle = '#0D6E4C';
        ctx.beginPath(); ctx.moveTo(x0, ty);
        ctx.lineTo(x0 + (x1 - x0) * (st.step / 3), ty); ctx.stroke();
      }
      labels.forEach(function (lb, i) {
        var x = x0 + (x1 - x0) * (i / 3);
        var done = i <= st.step;
        ctx.beginPath(); ctx.arc(x, ty, 26, 0, Math.PI * 2);
        ctx.fillStyle = done ? '#0D6E4C' : '#F1F5F9'; ctx.fill();
        ctx.strokeStyle = done ? '#0D6E4C' : '#E5E7EB'; ctx.lineWidth = 4;
        ctx.stroke();
        if (done) {
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(x - 11, ty); ctx.lineTo(x - 3, ty + 9);
          ctx.lineTo(x + 12, ty - 10); ctx.stroke();
        }
        ctx.font = (done ? '700 ' : '400 ') + '30px ' + FONT;
        ctx.fillStyle = done ? '#0f172a' : '#94A3B8';
        ctx.fillText(lb, x, ty + 66);
      });
    }
    /* info rows (rows/rowLines measured above) */
    var y = st.step >= 0 ? 620 : 470;
    ctx.textAlign = 'left';
    rows.forEach(function (row, ri) {
      ctx.font = '700 30px ' + FONT; ctx.fillStyle = '#94A3B8';
      ctx.fillText(row[0], 90, y);
      ctx.font = '700 40px ' + FONT; ctx.fillStyle = '#0f172a';
      var lines = rowLines[ri];
      lines.forEach(function (ln, i) { ctx.fillText(ln, 90, y + 52 + i * 50); });
      y += 52 + lines.length * 50 + 34;
      ctx.strokeStyle = '#EEF2F7'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(90, y - 18); ctx.lineTo(W - 90, y - 18);
      ctx.stroke();
    });
    /* footer */
    ctx.textAlign = 'center';
    ctx.font = '400 30px ' + FONT; ctx.fillStyle = '#64748b';
    ctx.fillText('অর্ডারের অবস্থা জানতে buykori.com-এ Track Order ব্যবহার করুন', W / 2, H - 92);
    ctx.font = '700 30px ' + FONT; ctx.fillStyle = '#0D6E4C';
    ctx.fillText('ধন্যবাদ — BuyKori', W / 2, H - 44);
    return canvas;
  }
  function downloadTrackReceipt(o) {
    var ready = (document.fonts && document.fonts.ready)
      ? document.fonts.ready : Promise.resolve();
    return ready.then(function () {
      var canvas = drawReceipt(o);
      var done = function (url) {
        var a = document.createElement('a');
        a.href = url;
        a.download = 'buykori-order-receipt.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        if (url.indexOf('blob:') === 0) {
          setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        }
      };
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          if (blob) done(URL.createObjectURL(blob));
          else done(canvas.toDataURL('image/png'));
        }, 'image/png');
      } else {
        done(canvas.toDataURL('image/png'));
      }
    });
  }

  function renderPage(mainArg) {
    var main0 = mainArg || mainEl();
    if (main0 && !main0.querySelector('.bk13-wrap')) {
      ensureHead();
      main0.innerHTML = '<div class="bk13-shell" aria-hidden="true">' +
        '<div style="width:64px;height:64px;border-radius:50%"></div>' +
        '<div style="width:55%;height:30px"></div>' +
        '<div style="width:80%;height:16px"></div>' +
        '<div style="width:100%;height:128px;border-radius:16px;margin-top:24px"></div></div>';
      var self = this;
      requestAnimationFrame(function () { fillPage(main0); });
      return;
    }
    fillPage(main0);
  }
  var headDone = false;
  function ensureHead() {
    if (headDone) return; headDone = true;
    document.title = 'অর্ডার ট্র্যাক করুন — BuyKori';
    var meta = document.createElement('meta');
    meta.name = 'robots'; meta.content = 'noindex,follow';
    document.head.appendChild(meta);
    var style = document.createElement('style');
    style.id = 'bk131-style'; style.textContent = CSS;
    document.head.appendChild(style);
  }
  function fillPage(mainArg) {
    ensureHead();
    var main = mainArg || mainEl() || document.body;
    main.innerHTML =
      '<div class="bk13-wrap">' +
      '<div class="bk13-hero"><div class="bk13-ico"><i class="fas fa-truck-fast"></i></div>' +
      '<h1>অর্ডার ট্র্যাক করুন</h1>' +
      '<p>অর্ডার করার সময় যে মোবাইল নম্বর দিয়েছিলেন, সেটি দিয়ে আপনার অর্ডারের সর্বশেষ অবস্থা দেখুন।</p></div>' +
      '<div class="bk13-box"><div class="bk13-row">' +
      '<input class="bk13-input" id="bk13Phone" type="tel" inputmode="numeric" ' +
      'autocomplete="off" autocorrect="off" spellcheck="false" ' +
      'placeholder="মোবাইল নম্বর (01XXXXXXXXX)" maxlength="14">' +
      '<button class="bk13-btn" id="bk13Btn" type="button">খুঁজুন</button></div>' +
      '<div class="bk13-hint">উদাহরণ: 01712345678 — +880 দিয়েও লিখতে পারবেন। ' +
      'শুধু আপনার অর্ডারের অবস্থাই দেখানো হয়।</div>' +
      '<div id="bk13Out"></div></div>' +
      '<div class="bk13-help">সাহায্য লাগলে <a href="https://wa.me/8801721864124" ' +
      'target="_blank" rel="noopener">WhatsApp-এ মেসেজ করুন</a></div></div>';

    var input = document.getElementById('bk13Phone');
    var btn = document.getElementById('bk13Btn');
    var out = document.getElementById('bk13Out');
    var busy = false;

    function showMsg(cls, text) {
      out.innerHTML = '<div class="bk13-msg ' + cls + '">' + esc(text) + '</div>';
    }
    function fetchWithTimeout(url, opts, ms) {
      if (typeof AbortController === 'undefined') return fetch(url, opts);
      var ctl = new AbortController();
      var timer = setTimeout(function () { ctl.abort(); }, ms);
      opts = opts || {}; opts.signal = ctl.signal;
      return fetch(url, opts).then(function (r) {
        clearTimeout(timer); return r;
      }, function (e) { clearTimeout(timer); throw e; });
    }
    function readResponse(r) {
      return r.text().then(function (text) {
        try { return JSON.parse(text); }
        catch (e) { throw new Error('generic'); }
      });
    }
    function search() {
      if (busy) return;
      var phone = normalizePhone(input.value);
      if (!phone) {
        showMsg('bk13-err', 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01 দিয়ে শুরু)।');
        input.focus(); return;
      }
      busy = true; btn.disabled = true; btn.textContent = 'খুঁজছি…';
      out.innerHTML = '<div class="bk13-skel"><div style="width:55%"></div>' +
        '<div style="width:85%"></div><div style="width:70%"></div>' +
        '<div style="width:40%"></div></div>';
      /* POST only — phone never goes in a URL (no GET fallback, so it
         cannot land in browser history, logs, or shared links). */
      fetchWithTimeout(API, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'track_order', phone: phone }),
        credentials: 'omit', cache: 'no-store',
        referrerPolicy: 'no-referrer'
      }, 15000).then(readResponse)
      .then(function (data) {
        if (data && data.found === false && data.error === 'try-again-later') {
          showMsg('bk13-none', 'অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।');
          return;
        }
        var orders = parseOrders(data);
        if (!orders) throw new Error('generic');
        if (!orders.length) {
          showMsg('bk13-none', 'এই নম্বরে কোনো অর্ডার পাওয়া যায়নি। নম্বরটি ঠিক আছে কিনা দেখে আবার চেষ্টা করুন।');
          return;
        }
        currentOrders = orders;
        out.innerHTML = orders.map(orderCard).join('');
      })
      .catch(function () {
        /* One generic message: never reveal server/API details. */
        showMsg('bk13-err', 'তথ্য আনতে সমস্যা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।');
      })
      .then(function () {
        phone = '';
        busy = false; btn.disabled = false; btn.textContent = 'খুঁজুন';
      });
    }
    out.addEventListener('click', function (e) {
      var b = e.target && e.target.closest
        ? e.target.closest('[data-bk13-receipt]') : null;
      if (!b) return;
      var o = currentOrders[parseInt(b.getAttribute('data-bk13-receipt'), 10)];
      if (o) downloadTrackReceipt(o);
    });
    btn.addEventListener('click', search);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') search();
    });
    /* Phone is never read from the URL and never stored. */
    if (window.innerWidth > 768) input.focus();
  }

  if (isTrackUrl()) {
    trackShown = true;
    var boot = function () {
      var main = mainEl();
      if (!main) return false;
      renderPage(main);
      return true;
    };
    if (!boot()) {
      var mo = new MutationObserver(function () {
        if (boot()) mo.disconnect();
      });
      mo.observe(document.documentElement, { childList: true, subtree: true });
      document.addEventListener('DOMContentLoaded', function () {
        mo.disconnect(); boot();
      });
    }
  }
})();

/* ===== v14: homepage hero image slider (image-only, soft crossfade) ===== */
(function () {
  'use strict';
  var OLD_HERO_SELECTORS = ['#bkAutoHero', '.hero-bento-grid',
    '.bk-auto-hero:not(.bk14-hero)'];
  var MAX_SLIDES = 5, INTERVAL = 4500;

  function isHome(pathname, search) {
    if (pathname !== '/' && pathname !== '/index.html') return false;
    return !/[?&]page=/.test(search || '');
  }
  function nextIndex(i, n, dir) {
    if (n <= 0) return 0;
    return ((i + (dir || 1)) % n + n) % n;
  }
  function upgradeImg(url) {
    if (!url) return '';
    var u = String(url).trim();
    if (u.indexOf('//') === 0) u = 'https:' + u;
    u = u.replace(/\/(s|w)\d+(-[a-z0-9-]+)?\//i, '/s1600/');
    u = u.replace(/=s\d+(-[a-z0-9-]+)?$/i, '=s1600');
    return u;
  }
  function dedupeSlides(list) {
    var seen = {}, out = [];
    (list || []).forEach(function (s) {
      if (!s || !s.img) return;
      var img = upgradeImg(s.img);
      if (!img || seen[img]) return;
      seen[img] = 1;
      out.push({ img: img, href: s.href || '', title: s.title || '' });
    });
    return out.slice(0, MAX_SLIDES);
  }
  function parseFeed(data) {
    var entries = (data && data.feed && data.feed.entry) || [];
    return dedupeSlides(entries.map(function (en) {
      var href = '';
      (en.link || []).forEach(function (l) {
        if (l.rel === 'alternate') href = l.href || '';
      });
      var img = (en['media$thumbnail'] && en['media$thumbnail'].url) || '';
      if (!img && en.content && en.content.$t) {
        var m = en.content.$t.match(/<img[^>]+src=["']([^"']+)["']/i);
        if (m) img = m[1];
      }
      return { img: img, href: href,
               title: (en.title && en.title.$t) || '' };
    }));
  }
  /* exposed for tests only */
  window.__bk14 = { isHome: isHome, nextIndex: nextIndex,
    upgradeImg: upgradeImg, dedupeSlides: dedupeSlides,
    parseFeed: parseFeed, OLD_HERO_SELECTORS: OLD_HERO_SELECTORS };

  if (!isHome(window.location.pathname, window.location.search)) return;
  if (document.getElementById('bk14Hero')) return;

  var CSS = [
    '.bk14-hero{position:relative;width:100%;max-width:100%;box-sizing:border-box;margin:10px 0 18px;',
    'border-radius:14px;overflow:hidden;background:#eef2f0;aspect-ratio:16/9;',
    'isolation:isolate;touch-action:pan-y}',
    '.bk14-hero:focus-visible{outline:2px solid #0d6e4c;outline-offset:2px}',
    '.bk14-skel{position:absolute;inset:0;background:linear-gradient(100deg,',
    '#e8eeeb 40%,#f6f9f7 50%,#e8eeeb 60%);background-size:200% 100%;',
    'animation:bk14shim 1.4s ease-in-out infinite}',
    '@keyframes bk14shim{to{background-position:-200% 0}}',
    '.bk14-slide{position:absolute;inset:0;opacity:0;visibility:hidden;',
    'transition:opacity 1.2s ease,visibility 1.2s ease;z-index:1}',
    '.bk14-slide.active{opacity:1;visibility:visible;z-index:2}',
    '.bk14-slide img{width:100%;height:100%;object-fit:cover;',
    'object-position:center;display:block;transform:scale(1.04);',
    'transition:transform 5.7s ease}',
    '.bk14-slide.active img{transform:scale(1)}',
    '.bk14-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:5;',
    'width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.55);',
    'background:rgba(15,23,42,.32);color:#fff;font-size:18px;line-height:1;',
    'display:flex;align-items:center;justify-content:center;cursor:pointer;',
    'backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);padding:0}',
    '.bk14-prev{left:12px}.bk14-next{right:12px}',
    '.bk14-dots{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);',
    'z-index:5;display:flex;gap:7px;padding:6px 11px;border-radius:99px;',
    'background:rgba(15,23,42,.32);backdrop-filter:blur(6px);',
    '-webkit-backdrop-filter:blur(6px)}',
    '.bk14-dot{width:8px;height:8px;border-radius:99px;border:0;padding:0;',
    'background:rgba(255,255,255,.55);cursor:pointer;transition:all .35s ease}',
    '.bk14-dot.active{width:22px;background:#fff}',
    '.bk14-hero.bk14-single .bk14-arrow,.bk14-hero.bk14-single .bk14-dots{display:none}',
    '@media(max-width:900px){.bk14-hero{aspect-ratio:16/9}}',
    '@media(max-width:560px){.bk14-hero{width:100%;',
    'aspect-ratio:16/9;margin:8px 0 14px;border-radius:12px}',
    '.bk14-arrow{width:28px;height:28px;font-size:16px}',
    '.bk14-prev{left:8px}.bk14-next{right:8px}.bk14-dots{bottom:9px}}',
    '@media(prefers-reduced-motion:reduce){.bk14-slide{transition:none}',
    '.bk14-slide img{transition:none;transform:none}',
    '.bk14-skel{animation:none}}'
  ].join('');

  var hiddenOld = [];
  function hideOld() {
    OLD_HERO_SELECTORS.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (el.id === 'bk14Hero' || el.getAttribute('data-bk14-hidden')) return;
        el.setAttribute('data-bk14-hidden', '1');
        hiddenOld.push({ el: el, display: el.style.display });
        el.style.display = 'none';
      });
    });
  }
  function restoreOld() {
    hiddenOld.forEach(function (h) {
      h.el.style.display = h.display;
      h.el.removeAttribute('data-bk14-hidden');
    });
    hiddenOld = [];
  }

  function harvest() {
    var list = [];
    document.querySelectorAll(
      '#bkAutoHero .bk-auto-slide img,.eco-hero-slide img,.bk-auto-hero img'
    ).forEach(function (img) {
      var a = img.closest ? img.closest('a') : null;
      list.push({
        img: img.getAttribute('data-src') || img.getAttribute('src') || '',
        href: a ? (a.getAttribute('href') || '') : '',
        title: img.getAttribute('alt') || ''
      });
    });
    return dedupeSlides(list);
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function mount(target) {
    if (!document.getElementById('bk14Css')) {
      var st = document.createElement('style');
      st.id = 'bk14Css'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var sec = document.createElement('section');
    sec.id = 'bk14Hero'; sec.className = 'bk14-hero';
    sec.setAttribute('aria-label', 'BuyKori');
    sec.setAttribute('tabindex', '0');
    sec.innerHTML = '<div class="bk14-skel" aria-hidden="true"></div>';
    target.insertBefore(sec, target.firstChild);
    hideOld();

    var slides = [], idx = 0, timer = null, pauses = {};
    var reduced = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function paused() {
      return Object.keys(pauses).some(function (k) { return pauses[k]; });
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() {
      stop();
      if (reduced || slides.length < 2 || paused()) return;
      timer = setInterval(function () { go(nextIndex(idx, slides.length, 1)); },
        INTERVAL);
    }
    function go(n) {
      if (!slides.length) return;
      idx = ((n % slides.length) + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.el.classList.toggle('active', i === idx);
        if (s.dot) s.dot.classList.toggle('active', i === idx);
      });
    }
    function step(dir) { go(nextIndex(idx, slides.length, dir)); start(); }

    function render(list) {
      if (!list.length) { sec.remove(); restoreOld(); return; }
      var html = list.map(function (s, i) {
        var img = '<img src="' + esc(s.img) + '" alt="" ' +
          (i === 0 ? 'fetchpriority="high" ' : 'loading="lazy" ') +
          'decoding="async">';
        var inner = s.href
          ? '<a href="' + esc(s.href) + '" aria-label="' +
            esc(s.title || 'প্রোডাক্ট দেখুন') + '">' + img + '</a>'
          : img;
        return '<div class="bk14-slide' + (i === 0 ? ' active' : '') +
          '">' + inner + '</div>';
      }).join('');
      html += '<button type="button" class="bk14-arrow bk14-prev" ' +
        'aria-label="আগের ছবি">&#8249;</button>' +
        '<button type="button" class="bk14-arrow bk14-next" ' +
        'aria-label="পরের ছবি">&#8250;</button>' +
        '<div class="bk14-dots">' + list.map(function (_, i) {
          return '<button type="button" class="bk14-dot' +
            (i === 0 ? ' active' : '') + '" data-i="' + i +
            '" aria-label="' + (i + 1) + ' নম্বর ছবি"></button>';
        }).join('') + '</div>';
      sec.innerHTML = html;
      if (list.length < 2) sec.classList.add('bk14-single');

      var slideEls = sec.querySelectorAll('.bk14-slide');
      var dotEls = sec.querySelectorAll('.bk14-dot');
      slides = list.map(function (s, i) {
        return { el: slideEls[i], dot: dotEls[i], data: s };
      });
      slides.forEach(function (s) {
        var img = s.el.querySelector('img');
        if (!img) return;
        img.addEventListener('error', function () {
          var at = slides.indexOf(s);
          if (at < 0) return;
          s.el.remove(); if (s.dot) s.dot.remove();
          slides.splice(at, 1);
          if (!slides.length) { stop(); sec.remove(); restoreOld(); return; }
          if (slides.length < 2) sec.classList.add('bk14-single');
          idx = Math.min(idx, slides.length - 1);
          go(idx); start();
        });
      });
      sec.querySelector('.bk14-prev').addEventListener('click',
        function () { step(-1); });
      sec.querySelector('.bk14-next').addEventListener('click',
        function () { step(1); });
      dotEls.forEach(function (d) {
        d.addEventListener('click', function () {
          go(parseInt(d.getAttribute('data-i'), 10) || 0); start();
        });
      });
      start();
    }

    /* pause on hover / focus / touch / hidden tab */
    function setPause(k, v) { pauses[k] = v; if (v) stop(); else start(); }
    sec.addEventListener('mouseenter', function () { setPause('hover', true); });
    sec.addEventListener('mouseleave', function () { setPause('hover', false); });
    sec.addEventListener('focusin', function () { setPause('focus', true); });
    sec.addEventListener('focusout', function () { setPause('focus', false); });
    document.addEventListener('visibilitychange', function () {
      setPause('hidden', !!document.hidden);
    });
    sec.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
    var startX = null;
    sec.addEventListener('pointerdown', function (e) {
      startX = e.clientX; setPause('touch', true);
    });
    sec.addEventListener('pointerup', function (e) {
      if (startX !== null && Math.abs(startX - e.clientX) > 40) {
        step(startX > e.clientX ? 1 : -1);
      }
      startX = null; setPause('touch', false);
    });
    sec.addEventListener('pointercancel', function () {
      startX = null; setPause('touch', false);
    });

    render([{img:'https://images.pexels.com/photos/4440841/pexels-photo-4440841.jpeg?auto=compress&cs=tinysrgb&w=1600',href:'',title:''},{img:'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=1600',href:'',title:''},{img:'https://images.pexels.com/photos/4440846/pexels-photo-4440846.jpeg?auto=compress&cs=tinysrgb&w=1600',href:'',title:''},{img:'https://images.pexels.com/photos/4568810/pexels-photo-4568810.jpeg?auto=compress&cs=tinysrgb&w=1600',href:'',title:''},{img:'https://images.pexels.com/photos/4464482/pexels-photo-4464482.jpeg?auto=compress&cs=tinysrgb&w=1600',href:'',title:''}]);
  }

  function target() {
    return document.getElementById('home-view') ||
      document.getElementById('main-content') ||
      document.querySelector('main') ||
      document.querySelector('.main-wrapper');
  }
  var t = target();
  if (t) { mount(t); return; }
  var mo = new MutationObserver(function () {
    var el = target();
    if (el) { mo.disconnect(); mount(el); }
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', function () {
    mo.disconnect();
    var el = target();
    if (el && !document.getElementById('bk14Hero')) mount(el);
  });
})();


/* ===== v14.2: homepage 12+12 via existing Older Posts button ===== */
(function () {
  'use strict';
  var PAGE = 12;
  function isHome(p, q) {
    if (p !== '/' && p !== '/index.html') return false;
    return !/[?&]page=/.test(q || '');
  }
  function normUrl(u) {
    try { return new URL(u, location.href).pathname.replace(/\/$/, ''); }
    catch (e) { return String(u || '').split('?')[0]; }
  }
  /* pure helpers (tests) */
  function revealCount(visible, hidden) {
    return Math.min(PAGE, Math.max(0, hidden));
  }
  function dedupeNew(items, seen) {
    var out = [];
    (items || []).forEach(function (it) {
      if (!it || !it.url) return;
      var k = normUrl(it.url);
      if (seen[k]) return;
      seen[k] = 1; out.push(it);
    });
    return out;
  }
  function endState(visible, hidden, exhausted) {
    if (hidden > 0) return 'more';
    return exhausted ? 'end' : 'fetch';
  }
  window.__bk142 = { PAGE: PAGE, isHome: isHome, normUrl: normUrl,
    revealCount: revealCount, dedupeNew: dedupeNew, endState: endState,
    OLDER_SEL: '[id$="_blog-pager-older-link"]' };
  if (!isHome(location.pathname, location.search)) return;
  if (window.__bk142Init) return; window.__bk142Init=1;

  var CSS = [
    '.bk142-hidden{display:none!important}',
    '.bk142-older-off{pointer-events:none!important;opacity:.65!important}',
    '.bk142-end{font-family:SolaimanLipi,Kalpurush,sans-serif;font-size:14px;',
    'color:#94a3b8}',
    '.bk142-err{font-family:SolaimanLipi,Kalpurush,sans-serif;font-size:14px;',
    'color:#b91c1c}',
    '.bk142-skel{border-radius:10px;min-height:260px;background:linear-gradient(',
    '100deg,#eef2f0 40%,#f7faf8 50%,#eef2f0 60%);background-size:200% 100%;',
    'animation:bk142shim 1.3s ease-in-out infinite}',
    '@keyframes bk142shim{to{background-position:-200% 0}}',
    '@media(max-width:560px){.bk142-skel{min-height:200px}}',
    '@media(prefers-reduced-motion:reduce){.bk142-skel{animation:none}}'
  ].join('');
  var st = document.createElement('style');
  st.id = 'bk142-css'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;')
      .replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function cardHtml(p) {
    var charSum = 0, t = String(p.title || '');
    for (var i = 0; i < t.length; i++) charSum += t.charCodeAt(i);
    var reviewCount = (charSum * 43) % 800 + 800;
    var soldNum = reviewCount + (charSum * 17) % 700 + 500;
    var sales = soldNum >= 1000
      ? (soldNum / 1000).toFixed(1).replace('.0', '') + 'k+' : soldNum;
    var en = {'0':'০','1':'১','2':'২','3':'৩','4':'৪','5':'৫','6':'৬',
              '7':'৭','8':'৮','9':'৯'};
    var bn = String(sales).split('').map(function (c) {
      return en[c] || c; }).join('');
    var labels = p.labels || [];
    var badge = labels.indexOf('Sale') >= 0
      ? '<span class="eco-badge eco-sale">Sale</span>'
      : (labels.indexOf('Hot') >= 0
         ? '<span class="eco-badge eco-hot">Hot</span>' : '');
    var stars = '<span class="eco-stars">' +
      '<i class="fas fa-star"></i><i class="fas fa-star"></i>' +
      '<i class="fas fa-star"></i><i class="fas fa-star"></i>' +
      '<i class="fas fa-star"></i></span>';
    var ph = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">' +
      '<rect width="200" height="200" fill="#EEF2F7"/></svg>');
    return '<article class="eco-product-card bk142-new">' +
      '<a class="eco-img-wrap" href="' + esc(p.url) + '">' +
      '<img src="' + esc(p.img || ph) + '" alt="' + esc(p.title) +
      '" loading="lazy" decoding="async" onerror="this.onerror=null;' +
      'this.src=\'' + ph + '\'">' + badge + '</a>' +
      '<i class="far fa-heart eco-wishlist" ' +
      'onclick="window.toggleWishlist(this, event)"></i>' +
      '<div class="eco-info"><a href="' + esc(p.url) + '">' +
      '<h3 class="eco-title">' + esc(p.title) + '</h3></a>' +
      '<div class="eco-pricing-row"><span class="eco-price-new">৳' +
      p.price + '</span>' +
      (p.old ? ' <span class="eco-price-old">৳' + p.old + '</span>' : '') +
      '</div><div class="eco-rating-row">' + stars +
      '<span class="eco-sold-count" style="display:inline-block;">' +
      '<span style="color:#64748b;font-size:11px;font-weight:500;' +
      'margin-left:4px;">(' + bn + ' Sold)</span></span>' +
      '</div></div></article>';
  }
  function parseEntry(entry) {
    var title = entry.title && entry.title.$t, url = '';
    (entry.link || []).forEach(function (l) {
      if (l.rel === 'alternate') url = l.href; });
    if (!title || !url) return null;
    var content = entry.content ? entry.content.$t
      : (entry.summary ? entry.summary.$t : '');
    var price = 0, old = 0;
    if (content) {
      var d = document.createElement('div'); d.innerHTML = content;
      var pp = d.querySelector('.p-price'),
          po = d.querySelector('.p-old-price');
      if (pp) price = parseInt(pp.textContent.replace(/[^0-9]/g, ''), 10) || 0;
      if (po) old = parseInt(po.textContent.replace(/[^0-9]/g, ''), 10) || 0;
      if (!(price > 0)) {
        var mp = content.match(/class=["']p-price["'][^>]*>\s*([0-9,]+)/);
        if (mp) price = parseInt(mp[1].replace(/[^0-9]/g, ''), 10) || 0;
      }
    }
    if (!(price > 0)) return null;
    var img = '';
    if (entry.media$thumbnail && entry.media$thumbnail.url)
      img = entry.media$thumbnail.url
        .replace(/\/(s|w|h)[0-9]+[^\//]*\//g, '/w400-h400-c/')
        .replace(/=(s|w|h)[0-9]+.*$/g, '=w400-h400-c');
    if (!img && content) {
      var m = content.match(/<img[^>]+src=["']([^"']+)["']/i);
      if (m) img = m[1];
    }
    var labels = (entry.category || []).map(function (c) { return c.term; });
    return { title: title, url: url, price: price, old: old,
             img: img, labels: labels };
  }

  function findGrid() {
    var scope = document.getElementById('home-view') ||
      document.querySelector('main') || document.body;
    var grids = scope.querySelectorAll('.eco-grid-layout');
    var best = null, bestN = 0;
    grids.forEach(function (g) {
      if (g.closest && g.closest('#bk14Hero')) return;
      var n = g.querySelectorAll(':scope > .eco-product-card').length;
      if (n > bestN) { bestN = n; best = g; }
    });
    return bestN >= 1 ? best : null;
  }

  var grid = null, btn = null, note = null, btnHtml = '';
  var seen = {}, startIndex = 1, exhausted = false, loading = false;
  var FEED_PAGE = 50;

  function cards() {
    return Array.prototype.slice.call(
      grid.querySelectorAll(':scope > .eco-product-card'));
  }
  function hiddenCards() {
    return cards().filter(function (c) {
      return c.classList.contains('bk142-hidden'); });
  }
  function visibleCount() {
    return cards().filter(function (c) {
      return !c.classList.contains('bk142-hidden'); }).length;
  }
  function refreshSeen() {
    cards().forEach(function (c) {
      var a = c.querySelector('a[href]');
      if (a) seen[normUrl(a.getAttribute('href'))] = 1;
    });
  }
  function setBtn(mode) {
    if (!btn) return;
    if (mode === 'loading') {
      btn.classList.add('bk142-older-off');
      btn.setAttribute('aria-disabled', 'true');
      btn.textContent = 'লোড হচ্ছে…'; if (note) note.textContent = '';
    } else if (mode === 'end') {
      btn.style.display = 'none';
      if (note) { note.className = 'bk142-end';
        note.textContent = 'সব প্রোডাক্ট দেখানো হয়েছে'; }
    } else if (mode === 'error') {
      btn.classList.remove('bk142-older-off');
      btn.removeAttribute('aria-disabled');
      btn.style.display = ''; btn.innerHTML = btnHtml;
      if (note) { note.className = 'bk142-err';
        note.textContent = 'প্রোডাক্ট লোড করা যায়নি, আবার চেষ্টা করুন।'; }
    } else {
      btn.classList.remove('bk142-older-off');
      btn.removeAttribute('aria-disabled');
      btn.style.display = ''; btn.innerHTML = btnHtml;
      if (note) note.textContent = '';
    }
  }
  function appendProducts(list) {
    var html = list.map(cardHtml).join('');
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    while (tmp.firstChild) grid.appendChild(tmp.firstChild);
    if (window.updateWishlistCount) window.updateWishlistCount();
  }
  function fetchMore(need, attempt, target) {
    need = need || PAGE;
    attempt = attempt || 0;
    if (loading) return;
    if (typeof target !== 'number') target = visibleCount() + need;
    if (exhausted) {
      /* short grid but feed marked exhausted: seen/startIndex may be
         polluted by a failed initial pass - reset once and retry */
      if (visibleCount() < target && cards().length < target && attempt < 3) {
        exhausted = false; startIndex = 1; seen = {}; refreshSeen();
      } else { return; }
    }
    refreshSeen();
    loading = true; setBtn('loading');
    var skels = [];
    for (var i = 0; i < 4; i++) {
      var s = document.createElement('div');
      s.className = 'bk142-skel'; grid.appendChild(s); skels.push(s);
    }
    var collected = [];
    function cleanup() { skels.forEach(function (s) { s.remove(); }); }
    function page() {
      return fetch('/feeds/posts/default?alt=json&max-results=' +
        FEED_PAGE + '&start-index=' + startIndex)
        .then(function (r) {
          if (!r.ok) throw new Error('http ' + r.status);
          return r.json();
        })
        .then(function (data) {
          var entries = (data.feed && data.feed.entry) || [];
          startIndex += entries.length;
          var parsed = entries.map(parseEntry).filter(Boolean);
          collected = collected.concat(dedupeNew(parsed, seen));
          if (entries.length < FEED_PAGE) exhausted = true;
          if (collected.length < need && !exhausted) return page();
        });
    }
    page().then(function () {
      cleanup(); loading = false;
      var show = collected.slice(0, need);
      var extra = collected.slice(need);
      appendProducts(show);
      /* keep surplus for next click without refetch: append hidden */
      if (extra.length) {
        appendProducts(extra);
        cards().slice(-extra.length).forEach(function (c) {
          c.classList.add('bk142-hidden'); });
      }
      if (visibleCount() < target && attempt < 3 &&
          (!exhausted || cards().length < target)) {
        setTimeout(function () {
          fetchMore(target - visibleCount(), attempt + 1, target);
        }, 600);
        return;
      }
      if (!show.length && exhausted) setBtn('end');
      else if (exhausted && !hiddenCards().length) setBtn('end');
      else setBtn('more');
    }).catch(function () {
      cleanup(); loading = false;
      if (attempt < 3) {
        setBtn('loading');
        setTimeout(function () {
          fetchMore(Math.max(1, target - visibleCount()),
            attempt + 1, target);
        }, 800 * (attempt + 1));
      } else setBtn('error');
    });
  }
  function onClick() {
    if (loading) return;
    var hidden = hiddenCards();
    if (hidden.length) {
      var reveal = revealCount(0, hidden.length);
      hidden.slice(0, reveal)
        .forEach(function (c) { c.classList.remove('bk142-hidden'); });
      if (reveal < PAGE && !exhausted) {
        fetchMore(PAGE - reveal, 0, visibleCount() + (PAGE - reveal));
        return;
      }
      if (!hiddenCards().length && exhausted) setBtn('end');
      else setBtn('more');
      return;
    }
    fetchMore();
  }
  var OLDER_SEL = '[id$="_blog-pager-older-link"],' +
    '#blog-pager-older-link,.blog-pager-older-link,' +
    '#blog-pager a[href*="updated-max"],.pagination-flex a[href*="updated-max"]';
  function findOlder() {
    var el = document.querySelector(OLDER_SEL);
    if (el) return el;
    var links = document.querySelectorAll('#blog-pager a,.pagination-flex a');
    for (var i = 0; i < links.length; i++) {
      if (/older posts/i.test(links[i].textContent || '')) return links[i];
    }
    return null;
  }
  window.__bk142.OLDER_SEL = OLDER_SEL;
  function init() {
    grid = findGrid();
    btn = findOlder();
    if (!grid || !btn) return false;
    var list = cards();
    if (!list.length) return false;
    list.forEach(function (c, i) {
      if (i >= PAGE) c.classList.add('bk142-hidden'); });
    refreshSeen();
    btnHtml = btn.innerHTML;
    btn.setAttribute('data-bk142-older', '1');
    note = document.createElement('span');
    note.setAttribute('aria-live', 'polite');
    btn.parentNode.insertBefore(note, btn.nextSibling);
    /* Blogger may render only 10 initially: fill to exactly 12 from feed */
    if (visibleCount() < PAGE) fetchMore(PAGE - visibleCount(), 0, PAGE);
    /* watchdog: if initial fill failed/was undone by late re-render,
       refill to 12 (bounded; stops once Older takes grid past 12) */
    var wd = 0, wdFetch = 0;
    var wdIv = setInterval(function () {
      wd++;
      if (wd > 20) { clearInterval(wdIv); return; }
      if (visibleCount() >= PAGE || loading || wdFetch >= 3) return;
      wdFetch++;
      fetchMore(PAGE - visibleCount(), 0, PAGE);
    }, 1000);
    return true;
  }
  /* hijack existing Older Posts: load next 12 in place, no navigation */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var a = t && t.closest ? t.closest('[data-bk142-older="1"]') : null;
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    if (a.classList.contains('bk142-older-off')) return;
    onClick();
  }, true);
  /* wait for homepage render/personalization to settle, then cap 12 */
  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    var g = findGrid();
    var n = g ? g.querySelectorAll(':scope > .eco-product-card').length : 0;
    if ((n >= 1 && tries >= 5 && findOlder()) || tries >= 40) {
      clearInterval(iv);
      if (n >= 1) init();
    }
  }, 400);
})();

/* ===== v14.3: hero redesign — left 16:9 slider + right 2 offer boxes ===== */
(function () {
  'use strict';
  function isHome(p, q) {
    if (p !== '/' && p !== '/index.html') return false;
    return !/[?&]page=/.test(q || '');
  }
  function discountPct(price, old) {
    price = +price || 0; old = +old || 0;
    if (!(price > 0) || !(old > price)) return 0;
    return Math.round((old - price) / old * 100);
  }
  function pickOffers(list, n) {
    var seen = {}, out = [];
    (list || []).filter(function (p) {
      return p && p.url && p.price > 0 && p.img;
    }).sort(function (a, b) {
      var d = discountPct(b.price, b.old) - discountPct(a.price, a.old);
      if (d) return d;
      d = ((b.old || 0) - b.price) - ((a.old || 0) - a.price);
      return d || (b.price - a.price);
    }).forEach(function (p) {
      if (seen[p.url] || out.length >= (n || 2)) return;
      seen[p.url] = 1; out.push(p);
    });
    return out;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;')
      .replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function bnNum(n) {
    var en = {'0':'০','1':'১','2':'২','3':'৩','4':'৪','5':'৫','6':'৬',
              '7':'৭','8':'৮','9':'৯'};
    return String(n).split('').map(function (c) { return en[c] || c; }).join('');
  }
  function parseEntry(entry) {
    var title = entry.title && entry.title.$t, url = '';
    (entry.link || []).forEach(function (l) {
      if (l.rel === 'alternate') url = l.href; });
    if (!title || !url) return null;
    var content = entry.content ? entry.content.$t
      : (entry.summary ? entry.summary.$t : '');
    function grab(cls) {
      var m = content.match(new RegExp(
        'class=["\'][^"\']*' + cls + '[^"\']*["\'][^>]*>([^<]+)', 'i'));
      return m ? (parseInt(m[1].replace(/[^0-9]/g, ''), 10) || 0) : 0;
    }
    var price = grab('p-price'), old = grab('p-old-price');
    if (!(price > 0)) return null;
    var img = '';
    if (entry.media$thumbnail && entry.media$thumbnail.url)
      img = entry.media$thumbnail.url
        .replace(/\/(s|w|h)[0-9]+[^\//]*\//g, '/w400-h300-c/')
        .replace(/=(s|w|h)[0-9]+.*$/g, '=w400-h300-c');
    if (!img && content) {
      var m = content.match(/<img[^>]+src=["']([^"']+)["']/i);
      if (m) img = m[1];
    }
    return { title: title, url: url, price: price, old: old, img: img };
  }
  var FALLBACK = [
    { img: 'https://images.pexels.com/photos/5650026/pexels-photo-5650026.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { img: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=800' }
  ];
  if (typeof window !== 'undefined')
    window.__bk143 = { isHome: isHome, discountPct: discountPct,
      pickOffers: pickOffers, parseEntry: parseEntry, FALLBACK: FALLBACK };
  if (typeof document === 'undefined') return;
  if (!isHome(location.pathname, location.search)) return;
  if (window.__bk143Init) return; window.__bk143Init = 1;

  var CSS = [
    /* container = other sections width, NOT edge-to-edge / full-screen */
    '.bk143-wrap{display:grid;grid-template-columns:minmax(0,69%) minmax(0,1fr);',
    'gap:14px;width:100%;max-width:100%;box-sizing:border-box;',
    'margin:10px 0 16px;align-items:stretch}',
    '.bk143-wrap .bk14-hero{width:100%;max-width:100%;margin:0;',
    'aspect-ratio:16/9;max-height:420px;height:100%;min-height:0}',
    '.bk143-side{display:grid;grid-template-rows:1fr 1fr;gap:14px;min-width:0}',
    '.bk143-offer{display:flex;gap:12px;align-items:center;min-width:0;',
    'background:#fff;border:1px solid #e5e7eb;border-radius:14px;',
    'box-shadow:0 2px 10px rgba(15,23,42,.05);padding:12px;',
    'text-decoration:none;color:#0f172a;overflow:hidden;',
    'font-family:SolaimanLipi,Kalpurush,sans-serif;transition:box-shadow .25s}',
    '.bk143-offer:hover{box-shadow:0 6px 18px rgba(15,23,42,.10)}',
    '.bk143-offer img{width:38%;max-width:150px;height:100%;max-height:150px;',
    'object-fit:cover;border-radius:10px;flex:0 0 auto;background:#eef2f7}',
    '.bk143-offer .bk143-info{min-width:0}',
    '.bk143-badge{display:inline-block;background:#e2136e;color:#fff;',
    'font-size:11px;font-weight:700;border-radius:99px;padding:2px 8px;',
    'margin-bottom:6px}',
    '.bk143-title{font-size:15px;font-weight:600;line-height:1.35;margin:0 0 6px;',
    'display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;',
    'overflow:hidden}',
    '.bk143-price{font-size:17px;font-weight:700;color:#0d6e4c}',
    '.bk143-old{font-size:13px;color:#94a3b8;text-decoration:line-through;',
    'margin-left:6px}',
    '.bk143-skel{border-radius:14px;border:1px solid #e5e7eb;min-height:90px;',
    'background:linear-gradient(100deg,#eef2f0 40%,#f7faf8 50%,#eef2f0 60%);',
    'background-size:200% 100%;animation:bk143shim 1.3s ease-in-out infinite}',
    '@keyframes bk143shim{to{background-position:-200% 0}}',
    '.bk143-fallback{padding:0}.bk143-fallback img{width:100%;max-width:none;',
    'height:100%;max-height:none;border-radius:14px}',
    '@media(max-width:900px){.bk143-wrap{grid-template-columns:minmax(0,1fr);',
    'gap:10px;margin:8px 0 14px}',
    '.bk143-wrap .bk14-hero{aspect-ratio:16/9;max-height:320px;height:auto}',
    '.bk143-side{grid-template-rows:none;grid-template-columns:1fr 1fr;gap:10px}',
    '.bk143-offer{flex-direction:column;align-items:stretch;gap:8px;padding:10px}',
    '.bk143-offer img{width:100%;max-width:none;height:84px;max-height:84px}',
    '.bk143-title{font-size:13px}.bk143-price{font-size:15px}}',
    '@media(prefers-reduced-motion:reduce){.bk143-skel{animation:none}}'
  ].join('');

  function offerHtml(p) {
    var pct = discountPct(p.price, p.old);
    return '<a class="bk143-offer" href="' + esc(p.url) + '">' +
      '<img src="' + esc(p.img) + '" alt="' + esc(p.title) +
      '" loading="lazy" decoding="async" ' +
      'onerror="this.onerror=null;this.style.display=\'none\'">' +
      '<span class="bk143-info">' +
      (pct ? '<span class="bk143-badge">' + bnNum(pct) + '% ছাড়</span>' : '') +
      '<span class="bk143-title">' + esc(p.title) + '</span>' +
      '<span class="bk143-price">৳' + bnNum(p.price) + '</span>' +
      (p.old > p.price
        ? '<span class="bk143-old">৳' + bnNum(p.old) + '</span>' : '') +
      '</span></a>';
  }
  function fallbackHtml() {
    return FALLBACK.map(function (f) {
      return '<div class="bk143-offer bk143-fallback">' +
        '<img src="' + esc(f.img) + '" alt="" loading="lazy" ' +
        'decoding="async" onerror="this.onerror=null;' +
        'this.parentNode.style.display=\'none\'"></div>';
    }).join('');
  }

  function restructure(hero) {
    if (!hero || hero.parentNode.classList.contains('bk143-wrap')) return;
    if (!document.getElementById('bk143Css')) {
      var st = document.createElement('style');
      st.id = 'bk143Css'; st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    var wrap = document.createElement('div');
    wrap.className = 'bk143-wrap'; wrap.id = 'bk143Wrap';
    hero.parentNode.insertBefore(wrap, hero);
    wrap.appendChild(hero);
    var side = document.createElement('div');
    side.className = 'bk143-side';
    side.innerHTML = '<div class="bk143-skel"></div>' +
      '<div class="bk143-skel"></div>';
    wrap.appendChild(side);
    fetch('/feeds/posts/default?alt=json&max-results=50')
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (data) {
        var entries = (data.feed && data.feed.entry) || [];
        var offers = pickOffers(entries.map(parseEntry).filter(Boolean), 2);
        side.innerHTML = offers.length === 2
          ? offers.map(offerHtml).join('') : fallbackHtml();
      })
      .catch(function () { side.innerHTML = fallbackHtml(); });
  }
  var hero = document.getElementById('bk14Hero');
  if (hero) { restructure(hero); return; }
  var mo = new MutationObserver(function () {
    var h = document.getElementById('bk14Hero');
    if (h) { mo.disconnect(); restructure(h); }
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(function () { mo.disconnect(); }, 15000);
})();

/* bk144 skeleton / no-flicker reserve */
(function(){
'use strict';
var css=[
'@keyframes bk144sh{0%{background-position:200% 0}100%{background-position:-200% 0}}',
'.bk144-sh{background:linear-gradient(90deg,#eef2f7 25%,#f8fafc 50%,#eef2f7 75%);background-size:200% 100%;animation:bk144sh 1.4s ease-in-out infinite}',
/* FOMO discount box: reserve exact shape from first paint */
'#fomoOfferBox{display:flex!important;min-height:106px;box-sizing:border-box;position:relative;overflow:hidden;transition:opacity .35s ease}',
'#fomoOfferBox:not(.bk144-ready)>*{opacity:0}',
'#fomoOfferBox:not(.bk144-ready)::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#fdf6e3 25%,#fffdf7 50%,#fdf6e3 75%);background-size:200% 100%;animation:bk144sh 1.4s ease-in-out infinite}',
'#fomoOfferBox.bk144-ready>*{opacity:1;transition:opacity .35s ease}',
'@media(max-width:900px){#fomoOfferBox{min-height:128px}}',
/* price / variant area */
'.eco-price-wrap,.product-price-wrap,#priceWrap{min-height:44px}',
'.variant-wrap,.eco-variant-wrap,#variantWrap{min-height:52px}',
/* related: reserve 2 rows PC / cards mobile */
'#relatedProducts,.related-products-wrap,.bk-related-wrap{min-height:560px}',
'@media(max-width:900px){#relatedProducts,.related-products-wrap,.bk-related-wrap{min-height:640px}}',
/* hero + offer boxes (bk14/bk143) already aspect-reserved; ensure shimmer bg */
'.bk14-hero,.bk143-hero{background:#eef2f7}',
'.bk143-offer{min-height:120px}',
/* homepage grid cards */
'.eco-grid-layout .eco-product-card{min-height:320px}',
'@media(max-width:900px){.eco-grid-layout .eco-product-card{min-height:280px}}',
'.eco-img-wrap{aspect-ratio:1/1;background:linear-gradient(90deg,#eef2f7 25%,#f8fafc 50%,#eef2f7 75%);background-size:200% 100%;animation:bk144sh 1.4s ease-in-out infinite}',
'.eco-img-wrap img{opacity:0;transition:opacity .35s ease}',
'.eco-img-wrap img.bk144-loaded,.eco-img-wrap img[src][complete]{opacity:1}',
/* track page shell reserved in bk13 (560px) - keep */
'@media(prefers-reduced-motion:reduce){.bk144-sh,#fomoOfferBox:not(.bk144-ready)::after,.eco-img-wrap{animation:none!important}#fomoOfferBox,.eco-img-wrap img{transition:none!important}}'
].join('\n');
try{var st=document.createElement('style');st.id='bk144-skeleton';st.textContent=css;(document.head||document.documentElement).appendChild(st);}catch(e){}
function ready(){
  var box=document.getElementById('fomoOfferBox');
  if(box&&!box.classList.contains('bk144-ready')){
    var t=box.textContent||'';
    if(t.indexOf('ফ্ল্যাট')>-1||t.indexOf('ডিসকাউন্ট')>-1){box.classList.add('bk144-ready');}
  }
  var imgs=document.querySelectorAll('.eco-img-wrap img:not(.bk144-loaded)');
  for(var i=0;i<imgs.length;i++){var im=imgs[i];
    if(im.complete&&im.naturalWidth>0){im.classList.add('bk144-loaded');}
    else if(!im.__bk144){im.__bk144=1;(function(x){x.addEventListener('load',function(){x.classList.add('bk144-loaded');});x.addEventListener('error',function(){x.classList.add('bk144-loaded');});})(im);}
  }
  /* related loaded -> drop reserve */
  var rel=document.querySelector('#relatedProducts,.related-products-wrap,.bk-related-wrap');
  if(rel&&rel.querySelector('.eco-product-card')){rel.style.minHeight='0';}
}
var tries=0;var iv=setInterval(function(){ready();tries++;var b=document.getElementById('fomoOfferBox');if(tries>16&&b&&!b.classList.contains('bk144-ready')){b.style.setProperty('display','none','important');}if(tries>40)clearInterval(iv);},250);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
try{new MutationObserver(function(){ready();}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});}catch(e){}
window.__bk144={ready:ready};
})();

/* ===== v14.5: hero container width = other homepage sections =====
   Sections live in .container.max-w-1440 {max-width:1360px;padding:0 12px}
   @media(min-width:768px){padding:0 20px}. Hero mounts as direct child of
   #home-view (outside that container) so it ran edge-to-edge. Mirror the
   container exactly on the hero wrap; slider+offer boxes stay inside. */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;
  if (!((location.pathname === '/' || location.pathname === '/index.html') &&
        !/[?&]page=/.test(location.search || ''))) return;
  if (document.getElementById('bk145Css')) return;
  var CSS = [
    /* wrap = same max-width + side padding as জনপ্রিয়/section container */
    '.bk143-wrap{width:100%;max-width:1360px;box-sizing:border-box;',
    'margin:10px auto 16px;padding:0 12px}',
    '@media(min-width:768px){.bk143-wrap{padding:0 20px}}',
    /* before bk143 restructure, lone slider obeys same container (no wide flash) */
    '#home-view>.bk14-hero{width:100%;max-width:1360px;box-sizing:border-box;',
    'margin:10px auto 16px}',
    /* inside wrap: slider fills its 69% column, no extra inset */
    '.bk143-wrap .bk14-hero{width:100%;max-width:100%;margin:0;padding:0;',
    'aspect-ratio:16/9;max-height:420px}',
    '@media(max-width:900px){.bk143-wrap{margin:8px auto 14px}',
    '.bk143-wrap .bk14-hero{aspect-ratio:16/9;max-height:320px;height:auto}}'
  ].join('');
  var st = document.createElement('style');
  st.id = 'bk145Css'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);
})();

/* ===== v14.6: hero ONLY slideshow inside section container + shimmer everywhere =====
   Owner screenshot (red lines): hero must stay within the same edges as
   category / জনপ্রিয় প্রোডাক্ট sections, right 2 product offer boxes REMOVED,
   only the image slideshow, full container width.
   Root cause of overflow: hero mounts as direct child of #home-view, OUTSIDE
   .container.max-w-1440 that holds category+popular sections. Fix by moving
   the hero INSIDE that container as its first child -> edges match exactly
   at every viewport, whatever the container max-width/padding is.
   Plus: every async layout keeps same-shape skeleton shimmer, and busy
   buttons show shimmer while loading (disabled, no layout shift). */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;
  if (window.__bk146Init) return; window.__bk146Init = 1;

  function isHome() {
    return (location.pathname === '/' || location.pathname === '/index.html') &&
      !/[?&]page=/.test(location.search || '');
  }

  var CSS = [
    '@keyframes bk146sh{0%{background-position:200% 0}100%{background-position:-200% 0}}',
    '.bk146-sh{background:linear-gradient(90deg,#eef2f7 25%,#f8fafc 50%,#eef2f7 75%);' +
      'background-size:200% 100%;animation:bk146sh 1.4s ease-in-out infinite}',

    /* --- hero: only slideshow, full container width, no offer boxes --- */
    '.bk143-side,.bk143-offer{display:none!important}',
    '.bk143-wrap{display:block!important;width:100%!important;max-width:100%!important;' +
      'margin:0!important;padding:0!important}',
    '#bk14Hero{position:relative;width:100%!important;max-width:100%!important;' +
      'box-sizing:border-box;margin:10px 0 16px!important;aspect-ratio:16/9;' +
      'max-height:440px;border-radius:14px;overflow:hidden;' +
      'background:linear-gradient(90deg,#eef2f7 25%,#f8fafc 50%,#eef2f7 75%);' +
      'background-size:200% 100%;animation:bk146sh 1.4s ease-in-out infinite}',
    '#bk14Hero .bk14-slide img{width:100%;height:100%;object-fit:cover;display:block}',
    '@media(max-width:900px){#bk14Hero{aspect-ratio:16/9;max-height:320px;' +
      'margin:8px 0 14px!important;border-radius:12px}}',

    /* --- skeleton shimmer: every async layout, same shape reserved --- */
    /* category tiles */
    '.bk-cat-box .bk-cat-ico{background:linear-gradient(90deg,#eef2f7 25%,#f8fafc 50%,#eef2f7 75%);' +
      'background-size:200% 100%;animation:bk146sh 1.4s ease-in-out infinite}',
    '.bk-cat-matrix{min-height:96px}',
    '@media(max-width:900px){.bk-cat-matrix{min-height:180px}}',
    /* grid cards (image shimmer in bk144; keep card shape + price/title reserve) */
    '.eco-grid-layout .eco-product-card{min-height:320px}',
    '@media(max-width:900px){.eco-grid-layout .eco-product-card{min-height:280px}}',
    '.eco-product-card .eco-title{min-height:44px}',
    '.eco-product-card .eco-pricing-row{min-height:24px}',
    '.eco-product-card .eco-rating-row{min-height:20px}',
    /* related: reserve + shimmer until cards arrive (class toggled by JS) */
    '#relatedProducts,.related-products-wrap,.bk-related-wrap,#advanced-related-posts{min-height:560px}',
    '@media(max-width:900px){#relatedProducts,.related-products-wrap,.bk-related-wrap,' +
      '#advanced-related-posts{min-height:640px}}',
    '.bk146-rel-loading{border-radius:14px;background:linear-gradient(90deg,#eef2f7 25%,#f8fafc 50%,#eef2f7 75%);' +
      'background-size:200% 100%;animation:bk146sh 1.4s ease-in-out infinite}',
    /* discount box reserve kept from bk144; ensure shimmer shape */
    '#fomoOfferBox{min-height:106px}',
    '@media(max-width:900px){#fomoOfferBox{min-height:128px}}',
    /* track page shell + result skeleton */
    '.bk13-shell{min-height:560px}',
    '.bk13-skel{background:linear-gradient(90deg,#eef2f7 25%,#f8fafc 50%,#eef2f7 75%)!important;' +
      'background-size:200% 100%!important;animation:bk146sh 1.4s ease-in-out infinite!important}',
    /* generic image wraps shimmer until loaded (bk144 fade-in kept) */
    '.eco-img-wrap{background:linear-gradient(90deg,#eef2f7 25%,#f8fafc 50%,#eef2f7 75%);' +
      'background-size:200% 100%;animation:bk146sh 1.4s ease-in-out infinite}',

    /* --- button shimmer while busy: sweep overlay, size unchanged --- */
    '.bk146-busy{position:relative!important;overflow:hidden!important;' +
      'pointer-events:none!important;opacity:.85!important}',
    '.bk146-busy::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;' +
      'background:linear-gradient(100deg,transparent 20%,rgba(255,255,255,.55) 50%,transparent 80%);' +
      'background-size:200% 100%;animation:bk146sh 1.1s ease-in-out infinite}',
    /* known busy states get shimmer automatically */
    '.bk142-older-off,.bk13-btn:disabled,.chk-btn:disabled,button:disabled.bk146-busy' +
      '{position:relative;overflow:hidden}',
    '.bk142-older-off::after,.bk13-btn:disabled::after,.chk-btn:disabled::after' +
      '{content:"";position:absolute;inset:0;pointer-events:none;' +
      'background:linear-gradient(100deg,transparent 20%,rgba(255,255,255,.55) 50%,transparent 80%);' +
      'background-size:200% 100%;animation:bk146sh 1.1s ease-in-out infinite}',

    '@media(prefers-reduced-motion:reduce){.bk146-sh,#bk14Hero,.bk-cat-box .bk-cat-ico,' +
      '.bk146-rel-loading,.bk13-skel,.eco-img-wrap,.bk146-busy::after,' +
      '.bk142-older-off::after,.bk13-btn:disabled::after,.chk-btn:disabled::after' +
      '{animation:none!important}}'
  ].join('');
  var st = document.createElement('style');
  st.id = 'bk146Css'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  /* --- hero placement: unwrap offer layout, move inside section container --- */
  function sectionContainer() {
    var cat = document.getElementById('category-section');
    if (cat && cat.parentNode) return cat.parentNode;
    var grid = document.querySelector('#home-view .eco-grid-layout');
    if (grid) {
      var c = grid.closest ? grid.closest('.container') : null;
      if (c) return c;
    }
    return document.querySelector('#home-view .container.max-w-1440') ||
           document.querySelector('#home-view .container');
  }
  function placeHero() {
    if (!isHome()) return false;
    var hero = document.getElementById('bk14Hero');
    if (!hero) return false;
    /* remove right offer boxes + unwrap bk143 grid */
    var side = document.querySelector('.bk143-side');
    if (side) side.remove();
    var wrap = hero.parentNode;
    if (wrap && wrap.classList && wrap.classList.contains('bk143-wrap')) {
      wrap.parentNode.insertBefore(hero, wrap);
      wrap.remove();
    }
    var box = sectionContainer();
    if (box && hero.parentNode !== box) {
      box.insertBefore(hero, box.firstChild);
    }
    return !!(box && hero.parentNode === box &&
              !document.querySelector('.bk143-side'));
  }
  /* bk14 mount + bk143 restructure are async; keep checking until settled,
     then a few extra passes in case of late re-wrap. */
  var settled = 0, mo = null;
  var iv = setInterval(function () {
    if (placeHero()) {
      settled++;
      if (settled >= 6) { clearInterval(iv); if (mo) mo.disconnect(); }
    }
  }, 400);
  setTimeout(function () { clearInterval(iv); if (mo) mo.disconnect(); }, 30000);
  try {
    mo = new MutationObserver(function () { placeHero(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  placeHero();

  /* --- related shimmer until cards exist --- */
  function relatedShimmer() {
    var rels = document.querySelectorAll(
      '#relatedProducts,.related-products-wrap,.bk-related-wrap,#advanced-related-posts');
    rels.forEach(function (rel) {
      var has = !!rel.querySelector('.eco-product-card');
      rel.classList.toggle('bk146-rel-loading', !has);
      if (has) rel.style.minHeight = '0';
    });
  }
  var rt = 0;
  var riv = setInterval(function () {
    relatedShimmer(); rt++; if (rt > 60) clearInterval(riv);
  }, 500);
  relatedShimmer();

  /* --- button busy shimmer --- */
  var BUSY_SEL = [
    '[data-bk142-older="1"]',           /* Older Posts */
    '.bk13-btn',                        /* Track খুঁজুন */
    '.chk-btn', '.chk-btn-sec',         /* checkout Next / Proceed */
    '.search-btn', '.mobile-search-btn', '.bk-mob-search-btn',
    '.bk-btn-brand', '.action-btn',     /* buy / add style buttons */
    'button[type="submit"]'
  ].join(',');
  function markBusy(el, ms) {
    if (!el || el.classList.contains('bk146-busy')) return;
    el.classList.add('bk146-busy');
    el.setAttribute('aria-busy', 'true');
    setTimeout(function () {
      el.classList.remove('bk146-busy');
      el.removeAttribute('aria-busy');
    }, ms || 2500);
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    var btn = t && t.closest ? t.closest(BUSY_SEL) : null;
    if (!btn) return;
    /* checkout/track manage their own disabled state; shimmer only, and
       pointer-events none via class would block the very click handler
       chain if added in capture — we are in bubble phase, handlers on the
       button itself already ran. Keep duration short for nav buttons. */
    markBusy(btn, btn.classList.contains('bk13-btn') ? 4000 : 1600);
  }, false);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.querySelector) return;
    var btn = f.querySelector('button[type="submit"],.search-btn,input[type="submit"]');
    if (btn) markBusy(btn, 2500);
  }, false);

  window.__bk146 = { isHome: isHome, placeHero: placeHero,
    relatedShimmer: relatedShimmer, markBusy: markBusy, BUSY_SEL: BUSY_SEL };
})();

/* ===== v15: SEO/schema/meta/index fixes ONLY — no design/function change =====
   Visible UI identical (star/Sold/viewer/stock stay, never in schema).
   - Rendered DOM: dedupe meta description/canonical/og, COD text in meta
     descriptions replaced with bKash/Nagad/Binance Pay (raw source of COD is
     Blogger settings meta description + per-post search description: owner/
     post-batch, reported in REPORT-V15-BN.md).
   - Price placeholder never shows 0: same-shape skeleton until real price.
   - Index-view cards: full post body template removed in theme XML (duplicate
     description + incomplete Product schemas gone from raw HTML); card price
     filled from Blogger feed by URL, same final look.
   - Product page: exactly ONE complete Product schema (price>0 only).
   - Homepage: ItemList schema with urls instead of incomplete Products.
   - img alt filled where missing. Breadcrumb schema ensured once. */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;
  if (window.__bk15Init) return; window.__bk15Init = 1;

  var CSS = [
    '@keyframes bk15sh{0%{background-position:200% 0}100%{background-position:-200% 0}}',
    '.bk15-price-skel{display:inline-block;min-width:84px;min-height:1em;border-radius:6px;' +
      'background:linear-gradient(90deg,#eef2f7 25%,#f8fafc 50%,#eef2f7 75%);' +
      'background-size:200% 100%;animation:bk15sh 1.4s ease-in-out infinite;color:transparent!important}',
    '.bk15-sr-only{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;' +
      'overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
    '@media (prefers-reduced-motion:reduce){.bk15-price-skel{animation:none}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'bk15Css'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  function cleanCOD(t) {
    return String(t || '')
      .replace(/with cash on delivery/gi, 'with bKash, Nagad and Binance Pay')
      .replace(/cash on delivery,?\s*/gi, '')
      .replace(/\bCOD\b/g, 'bKash/Nagad/Binance Pay')
      .replace(/\s{2,}/g, ' ').trim();
  }

  function dedupeHead() {
    var seen = {};
    document.querySelectorAll('meta[name="description"],meta[property^="og:"],' +
      'meta[name^="twitter:"],link[rel="canonical"]').forEach(function (el) {
      var k = el.getAttribute('name') || el.getAttribute('property') || 'canonical';
      if (seen[k]) { el.remove(); return; }
      seen[k] = 1;
      if (/description/.test(k)) el.setAttribute('content', cleanCOD(el.getAttribute('content')));
      if (k === 'twitter:image' && /teplive-logo/.test(el.getAttribute('content') || '')) {
        el.setAttribute('content', location.origin + '/favicon.ico');
      }
    });
  }

  function fillAlt(root) {
    (root || document).querySelectorAll('img:not([alt]),img[alt=""]').forEach(function (img) {
      var card = img.closest && img.closest('.eco-product-card');
      var t = card && card.querySelector('.eco-title');
      img.setAttribute('alt', (t && t.textContent.trim()) ||
        img.getAttribute('title') || document.title.replace(/\s*[-|].*$/, '').trim() || 'BuyKori product');
    });
  }

  function scrubZeroPrices(root) {
    (root || document).querySelectorAll('.eco-price-new,.new-p').forEach(function (el) {
      var t = el.textContent.trim();
      if (/^৳\s*0(\.00)?$/.test(t)) {
        el.textContent = '\u00a0';
        el.classList.add('bk15-price-skel');
      } else if (/৳\s*[1-9]/.test(t)) {
        el.classList.remove('bk15-price-skel');
      }
    });
  }

  function soldText(title) {
    var sum = 0;
    for (var i = 0; i < title.length; i++) sum += title.charCodeAt(i);
    var reviewCount = (sum * 43) % 800 + 800;
    var soldNum = reviewCount + (sum * 17) % 700 + 500;
    var disp = soldNum >= 1000 ? (soldNum / 1000).toFixed(1).replace('.0', '') + 'k+' : String(soldNum);
    var bn = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪', '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };
    return '(' + disp.replace(/[0-9]/g, function (d) { return bn[d]; }) + ' Sold)';
  }

  function fillCardPrices() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.eco-product-card'));
    var need = cards.filter(function (c) {
      var p = c.querySelector('.eco-price-new');
      return p && !/৳\s*[1-9]/.test(p.textContent);
    });
    if (!need.length) return;
    var byUrl = {};
    need.forEach(function (c) {
      var a = c.querySelector('a[href]');
      if (a) byUrl[a.href.split('?')[0]] = c;
    });
    var start = 1, pages = 0;
    function next() {
      if (!Object.keys(byUrl).length || pages >= 4) return;
      pages++;
      fetch('/feeds/posts/default?alt=json&max-results=50&start-index=' + start, { credentials: 'omit' })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          var entries = (j.feed && j.feed.entry) || [];
          entries.forEach(function (e) {
            var link = (e.link || []).filter(function (l) { return l.rel === 'alternate'; })[0];
            if (!link) return;
            var card = byUrl[link.href.split('?')[0]];
            if (!card) return;
            var html = (e.content && e.content.$t) || '';
            var m = html.match(/class=["']p-price["'][^>]*>\s*([0-9,]+)/);
            var mo = html.match(/class=["']p-old-price["'][^>]*>\s*([0-9,]+)/);
            if (!m) return;
            var pEl = card.querySelector('.eco-price-new');
            if (pEl) { pEl.textContent = '৳' + m[1]; pEl.classList.remove('bk15-price-skel'); }
            var oEl = card.querySelector('.eco-price-old');
            if (oEl && mo) { oEl.textContent = '৳' + mo[1]; oEl.style.display = ''; }
            var sold = card.querySelector('.eco-sold-count');
            var title = card.querySelector('.eco-title');
            if (sold && title && !sold.textContent.trim()) {
              sold.textContent = soldText(title.textContent.trim());
              sold.style.display = '';
            }
            delete byUrl[link.href.split('?')[0]];
          });
          start += 50;
          if (entries.length === 50) next();
        })
        .catch(function () { /* skeleton stays, no 0 price shown */ });
    }
    next();
  }

  function productSchemas() {
    return Array.prototype.slice.call(
      document.querySelectorAll('script[type="application/ld+json"]')).filter(function (s) {
        return /"@type"\s*:\s*"Product"/.test(s.textContent);
      });
  }

  function ensureBreadcrumb() {
    var has = Array.prototype.some.call(
      document.querySelectorAll('script[type="application/ld+json"]'), function (s) {
        return /BreadcrumbList/.test(s.textContent);
      });
    if (has) return;
    var items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: location.origin + '/' }];
    if (location.pathname !== '/') {
      items.push({ '@type': 'ListItem', position: 2,
        name: document.title.replace(/\s*[-|].*$/, '').trim(),
        item: location.origin + location.pathname });
    }
    var s = document.createElement('script');
    s.type = 'application/ld+json'; s.id = 'bk15-breadcrumb';
    s.textContent = JSON.stringify({ '@context': 'https://schema.org',
      '@type': 'BreadcrumbList', itemListElement: items });
    document.head.appendChild(s);
  }

  function fixProductSchema(tries) {
    var isProduct = !!document.querySelector('.product-page-layout, #single-post-view');
    if (!isProduct) {
      /* Homepage / index: no incomplete Product schemas; ItemList with urls. */
      productSchemas().forEach(function (s) { s.remove(); });
      var cards = document.querySelectorAll('.eco-product-card a[href]');
      if (cards.length && !document.getElementById('bk15-itemlist')) {
        var seen = {}, items = [];
        cards.forEach(function (a) {
          var card = a.closest('.eco-product-card');
          var t = card && card.querySelector('.eco-title');
          if (!t || seen[a.href]) return;
          seen[a.href] = 1;
          items.push({ '@type': 'ListItem', position: items.length + 1,
            name: t.textContent.trim(), url: a.href.split('?')[0] });
        });
        if (items.length) {
          var s = document.createElement('script');
          s.type = 'application/ld+json'; s.id = 'bk15-itemlist';
          s.textContent = JSON.stringify({ '@context': 'https://schema.org',
            '@type': 'ItemList', itemListElement: items.slice(0, 24) });
          document.head.appendChild(s);
        }
      }
      return;
    }
    var price = 0;
    var pp = document.querySelector('#raw-article-content .p-price');
    if (pp) price = parseInt(pp.textContent.replace(/[^0-9]/g, ''), 10) || 0;
    if (!price) {
      var np = document.querySelector('#rendered-price .new-p');
      if (np) price = parseInt(np.textContent.replace(/[^0-9]/g, ''), 10) || 0;
    }
    if (!(price > 0)) {
      if (tries < 20) setTimeout(function () { fixProductSchema(tries + 1); }, 300);
      return; /* never emit price-0 schema */
    }
    var brand = 'BuyKori';
    productSchemas().forEach(function (s) {
      try {
        var j = JSON.parse(s.textContent);
        if (j.brand && j.brand.name && !/BuyKori\.com/i.test(j.brand.name)) brand = j.brand.name;
      } catch (e) { /* ignore */ }
      s.remove();
    });
    var h1 = document.querySelector('h1');
    var ogImg = document.querySelector('meta[property="og:image"]');
    var mainImg = document.querySelector('#main-product-image');
    var desc = document.querySelector('meta[name="description"]');
    var canon = document.querySelector('link[rel="canonical"]');
    var schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: h1 ? h1.textContent.trim() : document.title,
      image: (ogImg && ogImg.getAttribute('content')) ||
             (mainImg && /^https?:/.test(mainImg.src) ? mainImg.src : undefined),
      description: desc ? cleanCOD(desc.getAttribute('content')) : undefined,
      brand: { '@type': 'Brand', name: brand },
      url: canon ? canon.href : location.origin + location.pathname,
      offers: {
        '@type': 'Offer',
        url: canon ? canon.href : location.origin + location.pathname,
        priceCurrency: 'BDT',
        price: String(price),
        availability: 'https://schema.org/InStock',
        seller: { '@type': 'Organization', name: 'BuyKori' }
      }
    };
    var s2 = document.createElement('script');
    s2.type = 'application/ld+json'; s2.id = 'bk15-product-schema';
    s2.textContent = JSON.stringify(schema);
    document.head.appendChild(s2);
  }

  function run() {
    dedupeHead();
    fillAlt(document);
    scrubZeroPrices(document);
    fillCardPrices();
    ensureBreadcrumb();
    fixProductSchema(0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else { run(); }

  /* Load-more / related cards injected later: same rules, no design change. */
  var mo = new MutationObserver(function (muts) {
    var touched = false;
    muts.forEach(function (m) { if (m.addedNodes.length) touched = true; });
    if (!touched) return;
    scrubZeroPrices(document);
    fillAlt(document);
    fillCardPrices();
  });
  function observe() {
    if (document.body) mo.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observe);
  else observe();

  window.__bk15 = { cleanCOD: cleanCOD, soldText: soldText };
})();

/* ===== v15.2: design restore — price back in original place, equal-height
   cards, price+rating bottom-pinned. SEO fixes of v15 kept (no 0 price in
   raw HTML, single Product schema). No other design/function change. ===== */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;
  if (window.__bk152Init) return; window.__bk152Init = 1;

  var CSS = [
    /* equal-height rows, content bottom-pinned (homepage + related) */
    '.eco-product-card{display:flex!important;flex-direction:column!important;height:100%!important}',
    '.eco-product-card>.eco-img-wrap{order:1!important;flex:0 0 auto!important}',
    '.eco-product-card>.eco-info{order:2!important;display:flex!important;' +
      'flex-direction:column!important;flex:1 1 auto!important}',
    '.eco-product-card .eco-title{min-height:44px!important;display:-webkit-box!important;' +
      '-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important}',
    /* price row: original place below title, pinned to card bottom */
    '.eco-product-card .eco-info>.eco-pricing-row{margin-top:auto!important;' +
      'position:static!important;order:initial!important}',
    '.eco-product-card .eco-info>.eco-rating-row{position:static!important}',
    '.eco-product-card .eco-price-new,.eco-product-card .eco-price-old{' +
      'position:static!important;float:none!important;transform:none!important;' +
      'top:auto!important;left:auto!important}',
    /* filled price: never skeleton pill, original green sale price */
    '.eco-product-card .eco-price-new:not(.bk15-price-skel){background:none!important;' +
      'animation:none!important;min-width:0!important;color:#0d6e4c!important}',
    '.eco-product-card .eco-price-old{text-decoration:line-through!important}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'bk152Css'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  var BN = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4',
             '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
  function parseNum(t) {
    var s = String(t || '').replace(/[০-৯]/g, function (d) { return BN[d]; })
      .replace(/[^0-9.]/g, '');
    var n = parseFloat(s);
    return isNaN(n) ? 0 : n;
  }
  function soldText(title) {
    var sum = 0;
    for (var i = 0; i < title.length; i++) sum += title.charCodeAt(i);
    var reviewCount = (sum * 43) % 800 + 800;
    var soldNum = reviewCount + (sum * 17) % 700 + 500;
    var disp = soldNum >= 1000
      ? (soldNum / 1000).toFixed(1).replace('.0', '') + 'k+' : String(soldNum);
    var en = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
               '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };
    return '(' + disp.replace(/[0-9]/g, function (d) { return en[d]; }) + ' Sold)';
  }

  function setPrice(card, sale, old) {
    var pEl = card.querySelector('.eco-price-new');
    if (pEl && sale > 0) {
      if (pEl.textContent !== '৳' + sale) pEl.textContent = '৳' + sale;
      pEl.classList.remove('bk15-price-skel');
      pEl.removeAttribute('aria-hidden');
    }
    var oEl = card.querySelector('.eco-price-old');
    if (oEl) {
      if (old > 0 && old > sale) {
        if (oEl.textContent !== '৳' + old) oEl.textContent = '৳' + old;
        oEl.style.display = '';
      } else {
        if (oEl.textContent) oEl.textContent = '';
        oEl.style.display = 'none';
      }
    }
    var sold = card.querySelector('.eco-sold-count');
    var title = card.querySelector('.eco-title');
    if (sold && title && !sold.textContent.trim()) {
      sold.textContent = soldText(title.textContent.trim());
      sold.style.display = '';
    }
  }

  /* Move any stray price element (outside the pricing row, e.g. above the
     image) back into the pricing row below the title; drop duplicates;
     hide 0 old-price; unstick skeleton when a real price is present. */
  function repairCards(root) {
    (root || document).querySelectorAll('.eco-product-card').forEach(function (card) {
      var info = card.querySelector('.eco-info');
      if (!info) return;
      var row = info.querySelector('.eco-pricing-row');
      if (!row) {
        row = document.createElement('div');
        row.className = 'eco-pricing-row';
        var rating = info.querySelector('.eco-rating-row');
        if (rating) info.insertBefore(row, rating); else info.appendChild(row);
      }
      var sale = 0, old = 0;
      card.querySelectorAll('.eco-price-new').forEach(function (el) {
        var n = parseNum(el.textContent);
        if (n > 0 && !sale) sale = n;
        if (el.parentNode !== row) el.remove();
      });
      card.querySelectorAll('.eco-price-old').forEach(function (el) {
        var n = parseNum(el.textContent);
        if (n > 0 && !old) old = n;
        if (el.parentNode !== row) el.remove();
      });
      var news = row.querySelectorAll('.eco-price-new');
      for (var i = 1; i < news.length; i++) news[i].remove();
      var olds = row.querySelectorAll('.eco-price-old');
      for (var j = 1; j < olds.length; j++) olds[j].remove();
      if (!row.querySelector('.eco-price-new')) {
        var s = document.createElement('span');
        s.className = 'eco-price-new bk15-price-skel';
        s.textContent = ' ';
        row.insertBefore(s, row.firstChild);
      }
      if (sale > 0) setPrice(card, sale, old);
      else {
        var oEl = row.querySelector('.eco-price-old');
        if (oEl && !(parseNum(oEl.textContent) > 0)) {
          if (oEl.textContent) oEl.textContent = ''; oEl.style.display = 'none';
        }
      }
    });
    /* product page price: unstick skeleton once real */
    (root || document).querySelectorAll('.new-p').forEach(function (el) {
      if (parseNum(el.textContent) > 0) {
        el.classList.remove('bk15-price-skel');
        el.removeAttribute('aria-hidden');
      }
    });
  }

  var filling = false, fillTries = 0;
  function fillPrices() {
    if (filling || typeof fetch === 'undefined') return;
    var byUrl = {}, need = 0;
    document.querySelectorAll('.eco-product-card').forEach(function (card) {
      var p = card.querySelector('.eco-price-new');
      if (p && parseNum(p.textContent) > 0) return;
      var a = card.querySelector('a[href]');
      if (!a || !a.href) return;
      var key = a.href.split('?')[0].split('#')[0];
      (byUrl[key] = byUrl[key] || []).push(card); /* ALL duplicate-URL cards */
      need++;
    });
    if (!need) return;
    filling = true; fillTries++;
    var start = 1, pages = 0;
    function done() {
      filling = false;
      repairCards(document);
      var still = 0;
      document.querySelectorAll('.eco-product-card .eco-price-new').forEach(function (p) {
        if (!(parseNum(p.textContent) > 0)) still++;
      });
      if (still && fillTries < 4) setTimeout(fillPrices, 1500 * fillTries);
    }
    function next() {
      if (!Object.keys(byUrl).length || pages >= 4) { done(); return; }
      pages++;
      fetch('/feeds/posts/default?alt=json&max-results=50&start-index=' + start,
            { credentials: 'omit' })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          var entries = (j.feed && j.feed.entry) || [];
          entries.forEach(function (e) {
            var link = (e.link || []).filter(function (l) {
              return l.rel === 'alternate'; })[0];
            if (!link) return;
            var cards = byUrl[link.href.split('?')[0].split('#')[0]];
            if (!cards) return;
            var html = (e.content && e.content.$t) || '';
            var m = html.match(/p-price["'][^>]*>\s*৳?\s*([0-9,০-৯]+)/);
            var mo = html.match(/p-old-price["'][^>]*>\s*৳?\s*([0-9,০-৯]+)/);
            var sale = m ? parseNum(m[1]) : 0;
            var old = mo ? parseNum(mo[1]) : 0;
            if (sale > 0) cards.forEach(function (c) { setPrice(c, sale, old); });
            delete byUrl[link.href.split('?')[0].split('#')[0]];
          });
          start += 50;
          if (entries.length === 50) next(); else done();
        })
        .catch(function () { done(); });
    }
    next();
  }

  function run() { repairCards(document); fillPrices(); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else { run(); }
  /* late personalization / related injection: repair again, debounced */
  setTimeout(run, 1000);
  setTimeout(run, 3000);
  var deb = null;
  if (typeof MutationObserver !== 'undefined' && document.body) {
    new MutationObserver(function () {
      clearTimeout(deb);
      deb = setTimeout(run, 300);
    }).observe(document.body, { childList: true, subtree: true });
  }

  window.__bk152 = { repairCards: repairCards, fillPrices: fillPrices,
                     parseNum: parseNum, setPrice: setPrice };
})();


/* ===== Buykori v8: recreated receipt page + RoyalShop-style validation process =====
   Receipt buttons never merge: 2x2 responsive grid + full-width WhatsApp/Home.
   Receipt image is drawn on canvas (no html2canvas/CORS failure) and downloaded
   via Blob; PDF via jsPDF when present; print prints receipt only. */
(function(){
function val(id){var e=document.getElementById(id);return e?(e.value||e.textContent||'').trim():'';}
function rebuildReceipt(){
  var step=document.getElementById('chkStep4');
  if(!step||step.__bk8)return;
  step.__bk8=true;
  var old={
    name:val('rcptName'),date:val('rcptDate'),oid:val('rcptOrderId'),
    prod:val('rcptProducts'),total:val('rcptTotal'),phone:val('chkPhone')
  };
  step.innerHTML=
    '<div class="bk8-success"><div class="bk8-success-icon"><i class="fas fa-check"></i></div>'
    +'<h2>অর্ডার সম্পন্ন হয়েছে!</h2>'
    +'<p>আপনার অর্ডারটি কনফার্ম হয়েছে। নিচের বাটনে ক্লিক করে আমাদের WhatsApp-এ অর্ডার আইডিটি পাঠান।</p></div>'
    +'<div class="eco-receipt bk9-receipt" id="receiptCard">'
    +'<div class="eco-receipt-watermark">BUYKORI</div>'
    +'<div class="bk9-rcpt-head"><div><h2>BUYKORI<span>.COM</span></h2><p>Smart Digital Marketplace</p></div><div class="bk9-inv-tag">INVOICE<br><span>ORDER RECEIPT</span></div></div>'
    +'<table class="bk9-meta"><tbody>'
    +'<tr><th>Customer</th><td id="rcptName"></td></tr>'
    +'<tr><th>Phone</th><td id="rcptPhone"></td></tr>'
    +'<tr><th>Date &amp; Time</th><td id="rcptDate"></td></tr>'
    +'<tr><th>Order ID</th><td id="rcptOrderId"></td></tr>'
    +'<tr><th>Order Status</th><td id="rcptStatus">Confirmed</td></tr>'
    +'</tbody></table>'
    +'<table class="bk9-table"><thead><tr><th style="width:44px">#</th><th>Product / Service</th><th style="width:130px;text-align:right">Amount</th></tr></thead>'
    +'<tbody><tr><td>01</td><td id="rcptProducts"></td><td style="text-align:right"><span class="bk9-amt"></span></td></tr></tbody>'
    +'<tfoot><tr><td colspan="2">Total Paid</td><td style="text-align:right"><span id="rcptTotal"></span></td></tr></tfoot></table>'
    +'<div class="bk8-qr-row"><div id="bkReceiptQr"></div>'
    +'<div class="bk8-qr-text"><strong>QR স্ক্যান করে অর্ডার ট্র্যাক করুন</strong>ইনভয়েসটি সেভ করে রাখুন। যেকোনো প্রয়োজনে Order ID দিয়ে Track Order পেজে অর্ডারের অবস্থা দেখতে পারবেন।</div></div>'
    +'<div class="bk9-thanks"><strong>ধন্যবাদ! আবার আসবেন।</strong><span>BuyKori থেকে কেনাকাটা করার জন্য ধন্যবাদ। পরের বার ৳৫০০+ অর্ডারে ৳৫০ ফ্ল্যাট ডিসকাউন্ট পাবেন — আবার অর্ডার করুন!</span><span class="bk9-thanks-en">Thank you for shopping with BuyKori — see you again soon!</span></div>'
    +'</div>'
    +'<div class="bk9-actions">'
    +'<button type="button" class="bk9-btn bk9-btn-img"><i class="fas fa-file-download"></i> Download Image (HD)</button>'
    +'<button type="button" class="bk9-btn bk9-btn-print"><i class="fas fa-print"></i> Print Receipt</button>'
    +'<button type="button" class="bk9-btn bk9-btn-pdf"><i class="fas fa-file-pdf"></i> Download PDF</button>'
    +'<button type="button" class="bk9-btn" onclick="trackThisOrder()"><i class="fas fa-truck-fast"></i> Track Order</button>'
    +'</div>'
    +'<button type="button" class="bk9-btn bk9-btn-wa" onclick="contactAdminWA()"><i class="fab fa-whatsapp"></i> অ্যাক্সেস নিন (WhatsApp)</button>'
    +'<button type="button" class="bk9-btn bk9-btn-home" onclick="closeCheckout()">হোমে ফিরে যান</button>';
  function set(id,v){var e=document.getElementById(id);if(e&&v)e.textContent=v;}
  set('rcptName',old.name);set('rcptDate',old.date);set('rcptOrderId',old.oid);
  set('rcptProducts',old.prod);set('rcptTotal',old.total);set('rcptPhone',old.phone);
  var _amt=document.querySelector('.bk9-amt');if(_amt&&old.total)_amt.textContent=old.total;
  renderQr();
}
function renderQr(){
  var box=document.getElementById('bkReceiptQr');
  if(!box)return;
  var oid=val('rcptOrderId');
  if(box.__bkQrOid===oid&&box.innerHTML)return;
  box.__bkQrOid=oid;
  var url='https://www.buykori.com/?page=track'+(oid?('&order='+encodeURIComponent(oid)):'');
  box.innerHTML='';
  if(window.QRCode){
    try{new window.QRCode(box,{text:url,width:72,height:72});return;}catch(e){}
  }
  var img=document.createElement('img');
  img.alt='Track QR';
  img.src='https://api.qrserver.com/v1/create-qr-code/?size=160x160&data='+encodeURIComponent(url);
  box.appendChild(img);
}






window.trackThisOrder=function(){
  var oid=val('rcptOrderId'),phone=val('chkPhone');
  location.href='/?page=track'+(oid?('&order='+encodeURIComponent(oid)):'')+(phone?('&phone='+encodeURIComponent(phone)):'');
};
/* RoyalShop-style strict validation (UI unchanged) */
function warn(title,msg){
  if(window.Swal&&Swal.fire)Swal.fire({icon:'error',title:title,text:msg,confirmButtonText:'ঠিক আছে'});
  else if(window.showErrorAlert)window.showErrorAlert(msg);
  else alert(msg);
}
function initValidation(){
  var form1=document.getElementById('ecoCheckoutForm');
  if(form1&&!form1.__bk8){
    form1.__bk8=true;
    form1.addEventListener('submit',function(e){
      var phone=val('chkPhone').replace(/[\s-]/g,'');
      var email=val('chkEmail');
      var msg='';
      if(!/^01[3-9]\d{8}$/.test(phone.replace(/^\+?880/,'0')))msg='ফোন নাম্বার অবশ্যই সঠিক হতে হবে।';
      else if(!/(@gmail\.com|@yahoo\.com)$/i.test(email))msg='জিমেইল এড্রেস অবশ্যই সঠিক হতে হবে।';
      if(msg){
        e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
        warn('ভুল তথ্য!',msg);
        return false;
      }
    },true);
  }
  var consent=document.getElementById('bk5Consent');
  if(consent&&consent.parentNode&&!consent.parentNode.__bk8){
    consent.parentNode.__bk8=true;
    var span=consent.parentNode.querySelector('span');
    if(span&&span.textContent.indexOf('Refund')===-1){
      span.textContent+=' আমি জানি যে ডিজিটাল প্রোডাক্ট হওয়ার কারণে অর্ডার Cancel/Refund করা যাবে না।';
    }
  }
}
function init(){
  rebuildReceipt();
  initValidation();
  renderQr();
  /* BK11: one canonical receipt implementation; no delegating stubs. */
}
init();
document.addEventListener('DOMContentLoaded',init);
window.addEventListener('load',init);
var n=0,t=setInterval(function(){init();if(++n>20)clearInterval(t);},600);
/* v9: MutationObserver removed - it looped with QR rendering and froze the page */
})();

/* ===== BK12 Receipt Export - rebuilt from scratch (single owner) =====
   Image / PDF / Print are owned by ONE small module. It installs once
   (loading both the theme script and buykori-all.js cannot double-install
   it), it reads order data straight from the receipt DOM, and buttons work
   through document-level click delegation, so re-rendering the receipt
   can never detach the handlers. Primary render captures the real receipt
   card with html2canvas at a fixed 680px PC width (so the file matches
   the on-screen preview exactly, on PC and on mobile). If that fails, a
   hand-drawn black/white canvas with the same layout is used instead.
   BK14: ink-friendly — no fills anywhere (the DOM clone strips backgrounds,
   the painter draws borders only); the receipt also carries the phone,
   order status and a thank-you / come-back note.
*/
(function(){
'use strict';
if(window.__bkReceiptExportInstalled)return;
window.__bkReceiptExportInstalled=true;

function el(id){return document.getElementById(id);}
function txt(id){var e=el(id);return e?(e.textContent||'').trim():'';}
function oid(){return txt('rcptOrderId');}
function fileBase(){var o=oid();return 'Buykori-Receipt'+(o?'-'+o:'');}

function bkToast(msg){
  try{
    var t=document.createElement('div');
    t.textContent=msg;
    t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:999999;background:#111111;color:#ffffff;font:600 14px Arial,sans-serif;padding:12px 18px;border-radius:8px;max-width:92vw;text-align:center;';
    document.body.appendChild(t);
    setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t);},4200);
  }catch(e){try{alert(msg);}catch(e2){}}
}

function renderDomImage(done){
  var card=el('receiptCard');
  if(!card){done(null);return;}
  if(typeof html2canvas==='undefined'){done(null);return;}
  var clone=card.cloneNode(true);
  clone.style.cssText='position:fixed!important;left:-9999px!important;top:0!important;width:680px!important;max-width:680px!important;background:#ffffff!important;overflow:visible!important;';
  var wm=clone.querySelector('.eco-receipt-watermark');
  if(wm)wm.remove();
  var nodes=clone.querySelectorAll('*');
  for(var k=0;k<nodes.length;k++){nodes[k].style.animation='none';nodes[k].style.background='transparent';nodes[k].style.backgroundColor='transparent';nodes[k].style.color='#111111';}
  var srcC=card.querySelectorAll('canvas'),dstC=clone.querySelectorAll('canvas');
  for(var i=0;i<srcC.length&&i<dstC.length;i++){
    try{dstC[i].width=srcC[i].width;dstC[i].height=srcC[i].height;dstC[i].getContext('2d').drawImage(srcC[i],0,0);}catch(e){}
  }
  document.body.appendChild(clone);
  var rr=clone.getBoundingClientRect();
  if(!rr.width||rr.height<100){cleanup();done(null);return;}
  var settled=false;
  function cleanup(){if(clone.parentNode)clone.parentNode.removeChild(clone);}
  var timer=setTimeout(function(){if(!settled){settled=true;cleanup();done(null);}},8000);
  try{
    html2canvas(clone,{scale:2,backgroundColor:'#ffffff',useCORS:true,logging:false}).then(function(c){
      if(settled)return;settled=true;clearTimeout(timer);cleanup();
      if(!c||!c.width||!c.height||c.height<100){done(null);return;}
      done(c);
    }).catch(function(){
      if(settled)return;settled=true;clearTimeout(timer);cleanup();done(null);
    });
  }catch(e){
    if(!settled){settled=true;clearTimeout(timer);cleanup();done(null);}
  }
}

function paintReceiptCanvas(done){
  try{
    var name=txt('rcptName'),date=txt('rcptDate'),o=oid(),prod=txt('rcptProducts'),total=txt('rcptTotal');
    var phone=txt('rcptPhone');
    if(!phone){var pe=document.getElementById('chkPhone');if(pe)phone=(pe.value||'').trim();}
    var status=txt('rcptStatus')||'Confirmed';
    var W=1240,H=1754,c=document.createElement('canvas');
    c.width=W;c.height=H;
    var x=c.getContext('2d');
    var F='"Hind Siliguri","SolaimanLipi","Noto Sans Bengali",Arial,sans-serif';
    x.fillStyle='#ffffff';x.fillRect(0,0,W,H);
    /* Header: black text on white, no fill bar — saves ink. */
    x.fillStyle='#111111';x.font='900 62px '+F;x.textAlign='left';x.fillText('BUYKORI.COM',80,95);
    x.textAlign='right';x.font='800 30px '+F;x.fillText('INVOICE',W-80,72);
    x.font='700 22px '+F;x.fillStyle='#737373';x.fillText('ORDER RECEIPT',W-80,108);
    x.textAlign='left';x.fillStyle='#737373';x.font='700 20px '+F;x.fillText('SMART DIGITAL MARKETPLACE',80,138);
    x.fillStyle='#111111';x.fillRect(80,168,W-160,3);
    var y=252;
    [['Customer',name],['Phone',phone],['Date & Time',date],['Order ID',o],['Order Status',status]].forEach(function(r){
      x.fillStyle='#737373';x.font='600 26px '+F;x.fillText(r[0],80,y);
      x.fillStyle='#111111';x.font='700 28px '+F;x.fillText(r[1]||'-',380,y);y+=62;
    });
    var tx=80,tw=W-160,ty=y+34;
    x.strokeStyle='#111111';x.lineWidth=2;
    x.fillStyle='#111111';x.font='800 26px '+F;
    x.fillText('#',tx+24,ty+42);x.fillText('Product / Service',tx+90,ty+42);
    x.textAlign='right';x.fillText('Amount',tx+tw-24,ty+42);x.textAlign='left';
    x.fillRect(tx,ty+64,tw,3);
    var ry=ty+64;
    x.strokeRect(tx,ty,tw,64+120+72);
    x.fillStyle='#111111';x.font='700 28px '+F;x.fillText('01',tx+24,ry+52);
    var words=(prod||'-').split(/\s+/),line='',ly=ry+52,ln=0;
    words.forEach(function(w){
      if(x.measureText(line+w+' ').width>tw-260&&ln<2){x.fillText(line,tx+90,ly);ly+=42;line='';ln++;}
      line+=w+' ';
    });
    x.fillText(line.trim(),tx+90,ly);
    x.fillStyle='#111111';x.font='800 30px '+F;x.textAlign='right';x.fillText(total||'',tx+tw-24,ry+52);x.textAlign='left';
    var fy=ry+120;
    x.fillRect(tx,fy,tw,3);
    x.fillStyle='#111111';x.font='800 28px '+F;x.fillText('TOTAL PAID',tx+24,fy+47);
    x.font='900 40px '+F;x.textAlign='right';x.fillText(total||'',tx+tw-24,fy+50);x.textAlign='left';
    /* QR row: thin border box only, no fill. */
    var qy=fy+72+90;
    x.strokeStyle='#111111';x.lineWidth=2;x.strokeRect(tx,qy,tw,240);
    var qrDone=false;
    try{
      if(window.QRCode){
        var holder=document.createElement('div');
        holder.style.cssText='position:fixed;left:-9999px;top:0';
        document.body.appendChild(holder);
        new window.QRCode(holder,{text:'https://www.buykori.com/?page=track&order='+encodeURIComponent(o),width:200,height:200});
        var qc=holder.querySelector('canvas');
        if(qc){x.drawImage(qc,tx+20,qy+20,200,200);qrDone=true;}
        holder.remove();
      }
    }catch(e){}
    var qtx=tx+(qrDone?240:20);
    x.fillStyle='#111111';x.font='800 30px '+F;x.textAlign='left';
    x.fillText('QR স্ক্যান করে অর্ডার ট্র্যাক করুন',qtx,qy+90);
    x.fillStyle='#737373';x.font='400 26px '+F;
    x.fillText('Save this invoice. Track with your Order ID.',qtx,qy+140);
    /* Thank-you / come-back note. */
    var hy=qy+240+70;
    x.fillStyle='#111111';x.fillRect(tx,hy,tw,2);
    x.textAlign='center';x.fillStyle='#111111';x.font='800 34px '+F;
    x.fillText('ধন্যবাদ! আবার আসবেন।',W/2,hy+58);
    x.font='400 26px '+F;
    x.fillText('পরের বার ৳৫০০+ অর্ডারে ৳৫০ ফ্ল্যাট ডিসকাউন্ট পাবেন — আবার অর্ডার করুন!',W/2,hy+106);
    x.fillStyle='#737373';x.font='400 24px '+F;
    x.fillText('Thank you for shopping with BuyKori — see you again soon!',W/2,hy+150);
    x.fillText('www.buykori.com',W/2,H-52);
    done(c);
  }catch(e){done(null);}
}

function renderReceipt(done){
  function go(){
    renderDomImage(function(c){if(c){done(c);return;}paintReceiptCanvas(done);});
  }
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){setTimeout(go,50);}).catch(go);}
  else{go();}
}

function saveImageCanvas(c,filename){
  if(!c||!c.width||!c.height){bkToast('Receipt image is empty. Please try again.');return;}
  function viaDataUrl(){
    try{
      var a=document.createElement('a');a.download=filename;a.href=c.toDataURL('image/png');
      document.body.appendChild(a);a.click();a.remove();return true;
    }catch(e){return false;}
  }
  function openTab(){
    try{
      var w=window.open('','_blank');
      if(!w)return false;
      w.document.write('<img src="'+c.toDataURL('image/png')+'" style="max-width:100%"/>');
      return true;
    }catch(e){return false;}
  }
  if(c.toBlob){
    try{
      c.toBlob(function(blob){
        if(!blob){if(!viaDataUrl())openTab();return;}
        var url=URL.createObjectURL(blob);
        var a=document.createElement('a');a.href=url;a.download=filename;
        document.body.appendChild(a);a.click();a.remove();
        setTimeout(function(){URL.revokeObjectURL(url);},5000);
      },'image/png');
    }catch(e){if(!viaDataUrl())openTab();}
  }else if(!viaDataUrl()){openTab();}
}

function busy(btn,on,label){
  if(!btn)return '';
  if(on){
    var old=btn.innerHTML||'';
    btn.disabled=true;btn.style.opacity='.75';btn.innerHTML=label;
    return old;
  }
  btn.disabled=false;btn.style.opacity='';btn.innerHTML=label||'';
  return '';
}

function downloadImage(btn){
  var b=(btn&&btn.tagName)?btn:document.querySelector('.bk9-btn-img');
  var old=busy(b,true,'<i class="fas fa-spinner fa-spin"></i> Generating HD Image...');
  renderReceipt(function(c){
    if(c){saveImageCanvas(c,fileBase()+'.png');}
    else{bkToast('Receipt image could not be generated. Please try Print instead.');}
    if(b)busy(b,false,old);
  });
}

function downloadPdf(btn){
  var b=(btn&&btn.tagName)?btn:document.querySelector('.bk9-btn-pdf');
  var old=busy(b,true,'<i class="fas fa-spinner fa-spin"></i> Generating PDF...');
  renderReceipt(function(c){
    if(!c||!c.width||!c.height){bkToast('Receipt PDF could not be generated.');if(b)busy(b,false,old);return;}
    if(window.jspdf&&window.jspdf.jsPDF){
      try{
        var pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait'});
        var imgW=190,imgH=c.height*imgW/c.width;
        if(imgH>277){imgH=277;imgW=c.width*imgH/c.height;}
        pdf.addImage(c.toDataURL('image/png'),'PNG',(210-imgW)/2,10,imgW,imgH);
        pdf.save(fileBase()+'.pdf');
      }catch(e){saveImageCanvas(c,fileBase()+'.png');}
    }else{saveImageCanvas(c,fileBase()+'.png');}
    if(b)busy(b,false,old);
  });
}

function printReceipt(){
  renderReceipt(function(c){
    if(!c||!c.width||!c.height){bkToast('Receipt could not be rendered for printing. Please try Download Image.');return;}
    try{
      var iframe=document.createElement('iframe');
      iframe.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
      document.body.appendChild(iframe);
      var doc=iframe.contentWindow.document;
      doc.open();
      doc.write('<html><head><title>Buykori Receipt</title><style>@page{size:A4;margin:10mm}body{margin:0;text-align:center}img{width:190mm;max-width:100%}</style></head><body><img src="'+c.toDataURL('image/png')+'"/></body></html>');
      doc.close();
      setTimeout(function(){
        try{iframe.contentWindow.focus();iframe.contentWindow.print();}catch(e){window.print();}
        setTimeout(function(){iframe.remove();},1500);
      },400);
    }catch(e){window.print();}
  });
}

window.downloadReceipt=downloadImage;
window.downloadReceiptPdf=downloadPdf;
window.printReceipt=printReceipt;
window.BKReceipt={downloadImage:downloadImage,downloadPdf:downloadPdf,printReceipt:printReceipt,render:renderReceipt};

/* Delegated clicks: the receipt is re-rendered after every order, so the
   handlers live on the document, not on the buttons themselves. */
document.addEventListener('click',function(ev){
  var t=ev.target&&ev.target.closest?ev.target.closest('.bk9-btn-img,.bk9-btn-pdf,.bk9-btn-print'):null;
  if(!t)return;
  if(t.classList.contains('bk9-btn-img'))downloadImage(t);
  else if(t.classList.contains('bk9-btn-pdf'))downloadPdf(t);
  else if(t.classList.contains('bk9-btn-print'))printReceipt();
});
})();
