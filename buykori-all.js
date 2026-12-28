/* Buykori v9 (2026-12-28) personalization + COD */
/* Buykori v8 (2026-12-28) checkout state-scope bridge fix */
/* BuyKori.com - all CSS + JavaScript in one file. v7 2026-12-28 (order page premium fix per V7-SPEC.md).
   Teplive theme updates ported (SEO/skeleton/404/schema/a11y/speed/
   liquid-glass) per PORTING-CHECKLIST.md A-K; Buykori cart/checkout/
   product customization preserved verbatim. Based on 2026-12-24
   extraction (buykori.css@b8f1db5, buykori.js@6ecb889, mdroiseuddin/bk).
   CSS segments in original order with fixes + v2 CSS segment appended
   last + libs/gtag/pixel + body scripts + v2 JS block.
   JSON-LD schema and Blogger comment scripts stay in Blogger. */
(function(){var css=[/*CSS:checkout-override-1*/"@media(min-width:992px){#tepCheckoutOverlay{align-items:center!important;padding:24px!important}#ecoCheckoutWrap{max-width:1100px!important;width:92vw!important;font-size:16px!important}.chk-grid{grid-template-columns:1.15fr .85fr!important;gap:28px!important}.chk-input{padding:13px!important;font-size:16px!important}.chk-btn-main{padding:16px!important;font-size:17px!important}}.eco-title{min-height:44px!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important}.eco-img-wrap{background:#f8fafc!important}.eco-img-wrap img{object-fit:contain!important}@media(min-width:992px){.chk-grid{min-height:68vh!important;align-content:space-between!important}}",/*CSS:checkout-overrides-2-7*/"@media(min-width:992px){#tepCheckoutOverlay{align-items:center!important;justify-content:center!important;padding:18px!important}#tepCheckoutOverlay #ecoCheckoutWrap.chk-container{max-width:1150px!important;height:90vh!important;overflow-y:auto!important}}#bkAutoHero{display:none!important}\n@media(min-width:992px){#tepCheckoutOverlay #ecoCheckoutWrap.chk-container{display:flex!important;flex-direction:column!important;height:90vh!important;padding:28px 34px!important;box-sizing:border-box!important}#ecoCheckoutWrap .chk-grid{flex:1 1 auto!important;min-height:0!important;align-items:stretch!important;gap:36px!important;padding-top:18px!important}#ecoCheckoutWrap .chk-grid>*{display:flex!important;flex-direction:column!important;justify-content:space-between!important;gap:18px!important;height:100%!important}#ecoCheckoutWrap .chk-input{min-height:58px!important;padding:16px!important}#ecoCheckoutWrap .chk-btn-main{min-height:60px!important;margin-top:auto!important}}\n@media(min-width:992px){#ecoCheckoutWrap .chk-grid{min-height:calc(90vh - 150px)!important;height:calc(90vh - 150px)!important}}\n@media(min-width:992px){#ecoCheckoutWrap .chk-grid{grid-template-rows:1fr!important;align-content:stretch!important;align-items:stretch!important}#ecoCheckoutWrap .chk-grid>*{display:flex!important;flex-direction:column!important;justify-content:space-between!important;gap:20px!important;height:100%!important}#ecoCheckoutWrap .chk-input{min-height:64px!important;margin-bottom:14px!important}#ecoCheckoutWrap .chk-btn-main{min-height:64px!important;margin-top:auto!important}}\n@media(min-width:992px){#ecoCheckoutWrap .chk-split{min-height:calc(90vh - 170px)!important}#ecoCheckoutWrap .chk-right,#ecoCheckoutWrap .chk-left{min-height:calc(90vh - 190px)!important}#ecoCheckoutForm{min-height:calc(90vh - 250px)!important}}\n@media(min-width:992px){#ecoCheckoutWrap .chk-step.active{flex:1 1 auto!important;display:flex!important;flex-direction:column!important;min-height:0!important}#ecoCheckoutWrap .chk-split{flex:1 1 auto!important;height:100%!important;align-items:stretch!important;gap:40px!important;padding-top:20px!important}#ecoCheckoutWrap .chk-right,#ecoCheckoutWrap .chk-left{display:flex!important;flex-direction:column!important;height:100%!important}#ecoCheckoutWrap .chk-left{justify-content:space-between!important;gap:20px!important}#ecoCheckoutForm{flex:1 1 auto!important;display:flex!important;flex-direction:column!important;justify-content:space-between!important;gap:24px!important;height:100%!important}#ecoCheckoutWrap .chk-input-group input,#ecoCheckoutWrap .chk-input-group select,#ecoCheckoutWrap .chk-input-group textarea{min-height:64px!important;padding:16px!important;font-size:16px!important}#ecoCheckoutWrap .chk-btn{min-height:64px!important;margin-top:auto!important;font-size:17px!important}}",/*CSS:buykori.css-pinned-b8f1db5*/"/* \n==========================================================================\n   BUYKORI.COM - PREMIUM BLOGGER THEME (NO TAILWIND)\n   Fully Responsive, AdSense Optimized, Ultra Fast Loading\n========================================================================== \n*/\n\n/* \n--------------------------------------------------------------------------\n   1. CSS VARIABLES (COLORS, FONTS, SHADOWS)\n   - Change these variables to completely alter the look of your site.\n--------------------------------------------------------------------------\n*/\n:root {\n    /* Brand Primary Colors */\n    --brand-50: #f8fafc;\n    --brand-100: #f1f5f9;\n    --brand-200: #e2e8f0;\n    --brand-300: #cbd5e1;\n    --brand-400: #94a3b8;\n    --brand-500: #64748b;\n    --brand-600: #0f172a;\n    --brand-700: #020617;\n    --brand-800: #000000;\n    --brand-900: #000000;\n    \n    /* Accent & Alert Colors */\n    --brand-accent: #1d4ed8;\n    --brand-accent-hover: #1e3a8a;\n    --brand-red: #dc2626;\n    --brand-green: #16a34a;\n\n    /* Base Website Colors */\n    --bg-main: #f8fafc;\n    --bg-white: #ffffff;\n    --text-main: #1e293b;\n    --text-muted: #64748b;\n    --text-dark: #0f172a;\n    --border-color: #e2e8f0;\n\n    /* Fonts Setup */\n    --font-primary: 'Hind Siliguri', 'Inter', 'SolaimanLipi', sans-serif;\n    \n    /* Flat E-commerce Setup (No Shadows) */\n    --shadow-sm: none;\n    --shadow-md: none;\n    --shadow-lg: none;\n    --shadow-nav: none;\n    \n    /* Transitions */\n    --transition-fast: 0.2s ease;\n    --transition-normal: 0.3s ease;\n}\n\n/* \n--------------------------------------------------------------------------\n   2. GLOBAL RESET & BASE HTML STYLES\n--------------------------------------------------------------------------\n*/\n* {\n    box-sizing: border-box;\n    margin: 0;\n    padding: 0;\n}\n\nhtml {\n    scroll-behavior: smooth;\n    overflow-x: clip;\n    width: 100%;\n}\n\nbody {\n    background-color: var(--bg-main);\n    color: var(--text-main);\n    font-family: var(--font-primary);\n    line-height: 1.6;\n    -webkit-font-smoothing: antialiased;\n    -moz-osx-font-smoothing: grayscale;\n    overflow-x: clip;\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    min-height: 100vh;\n    top: 0 !important;\n    position: static !important;\n}\n\na {\n    text-decoration: none;\n    color: inherit;\n    background-color: transparent;\n}\n\nul, ol {\n    list-style: none;\n    margin: 0;\n    padding: 0;\n}\n\nbutton, input, select, textarea {\n    font-family: inherit;\n    font-size: 100%;\n    line-height: 1.15;\n    margin: 0;\n}\n\nbutton {\n    text-transform: none;\n    cursor: pointer;\n}\n\nimg {\n    max-width: 100%;\n    height: auto;\n    border-style: none;\n}\n\np, h1, h2, h3, h4, h5, h6, a, span {\n    word-break: break-word;\n    overflow-wrap: break-word;\n}\n\n/* Google Translate Fixes & Hide Default Blogger Elements */\n.goog-te-banner-frame,\n.skiptranslate,\n#hidden_google_translate {\n    display: none !important;\n}\n\n/* =========================================\n   PREMIUM E-COMMERCE HEADER CSS\n========================================= */\n.eco-header { background: #ffffff; border-bottom: 1px solid #eaeaea; position: sticky; top: 0; z-index: 999; box-shadow: 0 2px 10px rgba(0,0,0,0.03); width: 100%; }\n.eco-header-top { display: flex; align-items: center; justify-content: space-between; padding: 10px 0; gap: 20px; position: relative; }\n.eco-logo { font-size: 30px; font-weight: 800; color: #000; letter-spacing: -0.5px; flex-shrink: 0; text-decoration: none; }\n.eco-logo span { font-weight: 400; color: #16a34a; font-size: 16px; }\n\n.eco-search-container { flex-grow: 1; max-width: 700px; display: flex; transition: all 0.3s ease; }\n.eco-search-container form { display: flex; width: 100%; border: 2px solid #16a34a; border-radius: 6px; overflow: hidden; background: #fff; }\n.eco-search-container input { width: 100%; padding: 10px 16px; border: none; outline: none; font-size: 15px; }\n.eco-search-container button { background: #16a34a; color: #fff; border: none; padding: 0 20px; cursor: pointer; font-size: 16px; transition: background 0.2s; }\n.eco-search-container button:hover { background: #15803d; }\n\n.eco-header-actions { display: flex; align-items: center; gap: 16px; flex-shrink: 0; }\n.action-btn { background: none; border: none; font-size: 22px; color: #333; cursor: pointer; position: relative; display: flex; align-items: center; transition: color 0.2s; }\n.action-btn:hover { color: #16a34a; }\n\n.mobile-search-btn { display: none; }\n\n@media (max-width: 768px) {\n    .eco-header-top { padding: 10px 12px; gap: 10px; }\n    .eco-logo { font-size: 24px; }\n    .eco-header-actions { gap: 12px; }\n    .mobile-search-btn { display: flex; }\n    \n    /* Mobile Search Collapse Logic */\n    .eco-search-container { \n        position: absolute; \n        top: 100%; \n        left: 0; \n        width: 100%; \n        padding: 10px 15px; \n        background: #ffffff; \n        box-shadow: 0 4px 6px rgba(0,0,0,0.05); \n        z-index: 99; \n        border-top: 1px solid #eaeaea;\n        opacity: 0;\n        visibility: hidden;\n        transform: translateY(-10px);\n        max-width: 100%;\n    }\n    .eco-search-container.show-mobile { \n        opacity: 1; \n        visibility: visible; \n        transform: translateY(0); \n    }\n}\n\n\n/* \n--------------------------------------------------------------------------\n   3. REUSABLE UTILITY CLASSES\n--------------------------------------------------------------------------\n*/\n.hidden {\n    display: none !important;\n}\n\n.block {\n    display: block;\n}\n\n.flex {\n    display: flex;\n}\n\n.flex-col {\n    display: flex;\n    flex-direction: column;\n}\n\n.items-center {\n    align-items: center;\n}\n\n.justify-between {\n    justify-content: space-between;\n}\n\n.justify-center {\n    justify-content: center;\n}\n\n.relative {\n    position: relative;\n}\n\n.w-full {\n    width: 100%;\n}\n\n.h-full {\n    height: 100%;\n}\n\n.text-center {\n    text-align: center;\n}\n\n.text-left {\n    text-align: left;\n}\n\n.font-bold {\n    font-weight: 700;\n}\n\n.text-white {\n    color: #ffffff;\n}\n\n/* Clamp Text Helpers */\n.line-clamp-2 {\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n}\n\n.line-clamp-3 {\n    display: -webkit-box;\n    -webkit-line-clamp: 3;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n}\n\n/* Image Zoom Helper */\n.img-hover-zoom {\n    transition: none; /* Removed hover effect for minimalism */\n}\n/* Removed scale on hover */\n\n.img-fit-contain {\n    object-fit: contain !important;\n    background-color: var(--brand-50);\n}\n\n/* Changed to 1:1 for Product Images */\n.aspect-16-9 {\n    aspect-ratio: 1 / 1; \n    background-color: #f8fafc; /* Subtle background for products */\n}\n\n.aspect-4-3 {\n    aspect-ratio: 4 / 3;\n}\n\n/* Custom Scrollbar */\n::-webkit-scrollbar {\n    width: 8px;\n    height: 8px;\n}\n\n::-webkit-scrollbar-track {\n    background: var(--brand-100);\n}\n\n::-webkit-scrollbar-thumb {\n    background: var(--brand-300);\n    border-radius: 4px;\n}\n\n::-webkit-scrollbar-thumb:hover {\n    background: var(--brand-400);\n}\n\n.no-scrollbar::-webkit-scrollbar {\n    display: none;\n}\n\n.no-scrollbar {\n    -ms-overflow-style: none;\n    scrollbar-width: none;\n}\n\n/* Animations */\n@keyframes pulse {\n    0%, 100% { opacity: 1; }\n    50% { opacity: .5; }\n}\n\n.animate-pulse {\n    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n}\n\n/* \n--------------------------------------------------------------------------\n   4. LAYOUT CONTAINERS\n--------------------------------------------------------------------------\n*/\n.container {\n    width: 100%;\n    margin: 0 auto;\n    padding: 0px; /* মোবাইলের জন্য ন্যারো প্যাডিং */\n}\n\n@media (min-width: 768px) {\n    .container {\n        padding: 0 12px; /* পিসির জন্য ন্যারো প্যাডিং */\n    }\n}\n\n.max-w-1440 {\n    max-width: 98%; /* বড় স্ক্রিনের ৯৮% জায়গা নিবে */\n}\n\n.max-w-1240 {\n    max-width: 96%; /* ভেতরের কন্টেন্ট ৯৬% জায়গা নিবে */\n}\n\n.max-w-800 {\n    max-width: 800px;\n}\n\n.main-wrapper {\n    flex-grow: 1;\n    width: 100%;\n    background: var(--bg-white);\n}\n\n/* \n--------------------------------------------------------------------------\n   5. TOP BAR (Date & Quick Links)\n--------------------------------------------------------------------------\n*/\n.site-topbar {\n    background-color: var(--brand-900);\n    padding: 6px 0;\n    font-size: 14px;\n    width: 100%;\n    display: none;\n}\n\n@media (min-width: 768px) {\n    .site-topbar {\n        display: block;\n    }\n}\n\n.topbar-inner {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    color: #d1d5db;\n}\n\n.topbar-date {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    flex-shrink: 0;\n    letter-spacing: 0.025em;\n}\n\n.topbar-links {\n    display: flex;\n    gap: 20px;\n    flex-wrap: wrap;\n    justify-content: flex-end;\n}\n\n.topbar-links a {\n    transition: color var(--transition-normal);\n    white-space: nowrap;\n}\n\n.topbar-links a:hover {\n    color: var(--bg-white);\n}\n\n/* \n--------------------------------------------------------------------------\n   6. MAIN HEADER & LOGO\n--------------------------------------------------------------------------\n*/\n.site-header {\n    background-color: var(--bg-white);\n    padding: 1rem 0;\n    width: 100%;\n    display: none;\n    box-shadow: var(--shadow-sm);\n}\n\n@media (min-width: 1024px) {\n    .site-header {\n        display: block;\n    }\n}\n\n.header-inner {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 1.5rem;\n}\n\n.site-logo {\n    display: block;\n    flex-shrink: 0;\n}\n\n.site-logo h1 {\n    font-size: 48px;\n    font-weight: 800;\n    color: var(--brand-900);\n    letter-spacing: -0.025em;\n    line-height: 1;\n}\n\n.site-logo h1 span {\n    font-size: 24px;\n    font-weight: 400;\n    color: var(--brand-accent);\n}\n\n/* Header Dynamic Posts Wrapper */\n.header-dynamic-posts {\n    display: flex;\n    align-items: center;\n    gap: 1rem;\n    justify-content: flex-end;\n    flex-grow: 1;\n    min-width: 0;\n}\n\n.header-post-skeleton {\n    display: flex;\n    gap: 8px;\n    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n}\n\n.header-post-skeleton.bordered {\n    border-left: 1px solid var(--border-color);\n    padding-left: 1rem;\n}\n\n.header-post-img-skel {\n    width: 75px;\n    height: 55px;\n    background: var(--border-color);\n    border-radius: 2px;\n}\n\n.header-post-txt-skel {\n    width: 128px;\n    height: 16px;\n    background: var(--border-color);\n    border-radius: 4px;\n    margin-top: 8px;\n}\n\n.header-article-link {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    max-width: 280px;\n    min-width: 0;\n}\n\n.header-article-link.bordered {\n    border-left: 1px solid var(--brand-100);\n    padding-left: 1.25rem;\n}\n\n.header-article-img {\n    width: 75px;\n    height: 55px;\n    object-fit: cover;\n    flex-shrink: 0;\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n}\n\n.header-article-title {\n    font-size: 15px;\n    font-weight: 700;\n    color: var(--text-dark);\n    line-height: 1.3;\n    transition: color var(--transition-normal);\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n}\n\n.header-article-link:hover .header-article-title {\n    color: var(--brand-accent);\n}\n\n.red-dot {\n    margin-top: 8px;\n    flex-shrink: 0;\n    width: 8px;\n    height: 8px;\n    background: var(--brand-red);\n    border-radius: 50%;\n    display: inline-block;\n}\n\n/* \n--------------------------------------------------------------------------\n   7. MAIN NAVIGATION BAR (STICKY)\n--------------------------------------------------------------------------\n*/\n.main-nav {\n    background: var(--bg-white);\n    border-top: 1px solid var(--border-color);\n    border-bottom: 1px solid var(--border-color);\n    position: sticky;\n    top: 0;\n    z-index: 50;\n    transition: box-shadow var(--transition-normal);\n    width: 100%;\n}\n\n.shadow-nav-active {\n    box-shadow: var(--shadow-nav) !important;\n}\n\n.nav-inner {\n    display: flex;\n    align-items: stretch;\n    height: 54px;\n}\n\n/* Mobile Nav Header Elements */\n.mobile-nav-header {\n    display: flex;\n    width: 100%;\n    align-items: center;\n    justify-content: space-between;\n    padding: 0 4px; /* একদম বর্ডারের কাছে নিয়ে যাবে */\n}\n\n@media (min-width: 1024px) {\n    .mobile-nav-header {\n        display: none;\n    }\n}\n\n.mobile-logo {\n    font-size: 32px;\n    font-weight: 800;\n    color: var(--brand-900);\n    letter-spacing: -0.025em;\n    line-height: 1;\n    margin-top: 4px;\n}\n\n.mobile-logo span {\n    font-size: 18px;\n    font-weight: 400;\n    color: var(--brand-accent);\n}\n\n.icon-btn {\n    color: var(--text-dark);\n    font-size: 1.35rem; /* আইকন সামান্য বড় করা হলো */\n    background: none;\n    border: none;\n    cursor: pointer;\n    padding: 8px 12px;\n    transition: color var(--transition-normal);\n}\n\n/* Desktop Nav Links Wrapper */\n.desktop-nav-links {\n    display: none;\n    flex-grow: 1;\n    align-items: center;\n    overflow-x: auto;\n    padding: 0 1rem;\n    scrollbar-width: none;\n}\n\n.desktop-nav-links::-webkit-scrollbar {\n    display: none;\n}\n\n@media (min-width: 1024px) {\n    .desktop-nav-links {\n        display: flex;\n    }\n}\n\n/* The actual ul menu */\n.nav-menu {\n    display: flex;\n    gap: 1.5rem;\n    font-size: 19px;\n    font-weight: 700;\n    color: var(--text-dark);\n    height: 100%;\n    align-items: center;\n    white-space: nowrap;\n}\n\n@media (min-width: 1280px) {\n    .nav-menu {\n        gap: 2rem;\n    }\n}\n\n.nav-menu li {\n    height: 100%;\n    display: flex;\n    align-items: center;\n}\n\n.nav-menu a {\n    transition: color var(--transition-normal), border-color var(--transition-normal);\n    height: 100%;\n    display: flex;\n    align-items: center;\n    border-bottom: 3px solid transparent;\n}\n\n.nav-menu a:hover {\n    color: var(--brand-accent);\n    border-color: var(--brand-accent);\n}\n\n/* Desktop Nav Actions (Search, Translate, Hamburger) */\n.desktop-nav-actions {\n    display: none;\n    align-items: stretch;\n    flex-shrink: 0;\n}\n\n@media (min-width: 1024px) {\n    .desktop-nav-actions {\n        display: flex;\n    }\n}\n\n.search-btn, .menu-btn {\n    padding: 0 1rem;\n    border: none; outline: none;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: var(--text-dark);\n    cursor: pointer;\n    transition: all var(--transition-normal);\n    background: none;\n}\n\n.menu-btn {\n    border: none; outline: none;\n    font-size: 20px;\n    padding: 0 1.5rem;\n}\n\n.search-btn:hover, .menu-btn:hover {\n    color: var(--brand-accent);\n    background: var(--brand-50);\n}\n\n/* Language Dropdown Customization */\n.custom-lang-dropdown {\n    padding: 0 1rem;\n    border: none; outline: none;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    position: relative;\n    height: 100%;\n}\n\n.lang-btn {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    font-size: 16px;\n    font-weight: 700;\n    color: var(--text-dark);\n    background: none;\n    border: none;\n    cursor: pointer;\n    transition: color var(--transition-normal);\n}\n\n.lang-btn:hover {\n    color: var(--brand-accent);\n}\n\n/* Ultra Minimal Language Dropdown - No Shadow, No Hover Effects */\n.lang-menu {\n    position: absolute;\n    top: 54px;\n    right: 0;\n    width: 150px;\n    background: var(--bg-white);\n    border: 1px solid var(--border-color); /* Flat clean border */\n    border-radius: 4px;\n    box-shadow: none; /* Completely shadowless */\n    display: none;\n    z-index: 100;\n}\n\n.lang-menu.show {\n    display: block !important;\n}\n\n.lang-menu-inner {\n    display: flex;\n    flex-direction: column;\n    padding: 0;\n}\n\n.lang-title {\n    font-size: 11px;\n    text-transform: uppercase;\n    color: var(--brand-400);\n    font-weight: 800;\n    letter-spacing: 0.5px;\n    padding: 10px 16px 6px 16px;\n    border-bottom: 1px solid var(--border-color);\n}\n\n.lang-menu button {\n    display: flex;\n    align-items: center;\n    width: 100%;\n    text-align: left;\n    padding: 10px 16px;\n    font-size: 14px;\n    font-weight: 600;\n    color: var(--text-dark);\n    background: transparent;\n    border: none;\n    cursor: pointer;\n    transition: none; /* strictly no animation/hover effects */\n}\n\n.lang-menu button .flag-img {\n    width: 20px;\n    height: 14px;\n    object-fit: cover;\n    border-radius: 2px;\n    margin-right: 12px;\n    border: 1px solid var(--brand-100);\n}\n\n.lang-menu button:hover {\n    background: transparent;\n    color: var(--brand-accent); /* Only text color changes to indicate link */\n    padding-left: 16px; /* Prevents jumping */\n}\n\n.lang-menu .reset-btn {\n    font-size: 13px;\n    color: var(--brand-red);\n    border-top: 1px solid var(--border-color);\n    padding-top: 10px;\n    padding-bottom: 10px;\n}\n\n.lang-menu .reset-btn:hover {\n    background: transparent;\n    color: #b91c1c;\n}\n\n/* Search Box Dropdown Animation & Layout */\n.search-box-dropdown {\n    display: none;\n    position: absolute;\n    top: 54px;\n    left: 0;\n    width: 100%;\n    background: var(--bg-white);\n    border-bottom: 1px solid var(--border-color);\n    padding: 1rem;\n    box-shadow: var(--shadow-md);\n    z-index: 40;\n}\n\n.search-box-dropdown.show {\n    display: block !important;\n}\n\n.search-form {\n    position: relative;\n    width: 100%;\n    display: flex;\n    align-items: center;\n}\n\n.search-input {\n    width: 100%;\n    background: var(--brand-50);\n    border: 1px solid var(--brand-200);\n    border-radius: 2px;\n    padding: 12px 16px;\n    font-size: 18px;\n    transition: background var(--transition-normal), border-color var(--transition-normal);\n    box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);\n    outline: none;\n}\n\n.search-input:focus {\n    border-color: var(--brand-accent);\n    background: var(--bg-white);\n}\n\n.search-submit {\n    position: absolute;\n    right: 0;\n    background: var(--brand-900);\n    color: var(--bg-white);\n    padding: 12px 32px;\n    border-radius: 0 2px 2px 0;\n    font-weight: 700;\n    font-size: 18px;\n    border: none;\n    cursor: pointer;\n    transition: background var(--transition-normal);\n}\n\n.search-submit:hover {\n    background: var(--brand-accent);\n}\n\n/* \n--------------------------------------------------------------------------\n   8. MOBILE MENU OVERLAY & SIDEBAR\n--------------------------------------------------------------------------\n*/\n.mobile-menu-overlay {\n    position: fixed;\n    inset: 0;\n    background: rgba(0,0,0,0.7);\n    z-index: 9999; /* Z-index বাড়ানো হয়েছে যাতে হেডারের নিচে ঢাকা না পড়ে */\n    backdrop-filter: blur(4px);\n    display: none;\n    width: 100%;\n    height: 100%;\n}\n\n/* Buykori Style Sidebar Categories */\n.m-sidebar-cat-item { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid var(--border-color); color: var(--text-dark); text-decoration: none; transition: background 0.2s; }\n.m-sidebar-cat-item:hover { background: var(--brand-50); }\n.m-sidebar-cat-img { width: 32px; height: 32px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border-color); box-shadow: 0 2px 4px rgba(0,0,0,0.05); }\n.m-sidebar-cat-text { font-size: 14px; font-weight: 700; color: var(--text-main); }\n.m-sidebar-hidden { display: none !important; }\n.m-sidebar-hidden.show { display: flex !important; animation: fadeIn 0.3s ease; }\n.m-sidebar-toggle-btn { width: 100%; text-align: center; padding: 14px; background: transparent; border: none; border-bottom: 1px solid var(--border-color); color: var(--text-muted); font-size: 13px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; transition: 0.2s; }\n.m-sidebar-toggle-btn:hover { color: var(--brand-accent); background: var(--brand-50); }\n\n.mobile-menu-overlay.show {\n    display: block !important;\n}\n\n.mobile-menu-content {\n    background: var(--bg-white);\n    width: 85%;\n    max-width: 320px;\n    height: 100%;\n    box-shadow: var(--shadow-lg);\n    overflow-y: auto;\n    transform: translateX(-100%);\n    transition: transform 0.3s ease-in-out;\n    display: flex;\n    flex-direction: column;\n}\n\n.mobile-menu-content.open {\n    transform: translateX(0);\n}\n\n.mobile-menu-header {\n    padding: 1.25rem;\n    border-bottom: 1px solid var(--border-color);\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    background: var(--brand-50);\n}\n\n.mobile-menu-header h2 {\n    font-size: 1.875rem;\n    font-weight: 800;\n    color: var(--brand-900);\n    letter-spacing: -0.025em;\n}\n\n.mobile-menu-header h2 span {\n    color: var(--brand-accent);\n    font-size: 1.25rem;\n    font-weight: 400;\n}\n\n.mobile-close-btn {\n    color: var(--text-muted);\n    font-size: 1.5rem;\n    background: none;\n    border: none;\n    cursor: pointer;\n    padding: 0.25rem;\n    transition: color var(--transition-normal);\n}\n\n.mobile-close-btn:hover {\n    color: var(--brand-red);\n}\n\n.mobile-lang-bar {\n    padding: 0.75rem 1.5rem;\n    border-bottom: 1px solid var(--border-color);\n    background: var(--bg-white);\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    position: relative;\n    height: auto !important; /* অতিরিক্ত ফাঁকা স্পেস দূর করবে */\n    flex-shrink: 0; /* মেনুকে বড় হওয়া থেকে আটকে রাখবে */\n}\n\n.mobile-nav-list {\n    padding: 0;\n    margin: 0;\n    display: block;\n    width: 100%;\n    font-size: 16px;\n    overflow-x: hidden;\n}\n\n.mobile-nav-list a {\n    display: flex;\n    align-items: center;\n    padding: 12px 20px; /* প্যাডিং কমিয়ে সুন্দর করা হয়েছে */\n    border-bottom: 1px solid var(--border-color);\n    font-weight: 700;\n    color: var(--text-dark);\n    transition: color var(--transition-normal), background var(--transition-normal);\n}\n\n.mobile-nav-list a:hover {\n    color: var(--brand-accent);\n    background: var(--brand-50);\n}\n\n.mobile-nav-list .active-nav {\n    color: var(--brand-accent);\n    background: rgba(239, 246, 255, 0.5);\n}\n\n/* \n--------------------------------------------------------------------------\n   9. TICKER (BREAKING NEWS)\n--------------------------------------------------------------------------\n*/\n.ticker-section {\n    width: 100%;\n    background: var(--bg-white);\n    border-bottom: 1px solid var(--border-color);\n    box-shadow: var(--shadow-sm);\n    display: flex;\n    align-items: center;\n    overflow: hidden;\n    margin-bottom: 2rem;\n}\n\n.ticker-label {\n    background: var(--brand-red);\n    color: var(--bg-white);\n    padding: 10px 16px;\n    font-weight: 700;\n    white-space: nowrap;\n    z-index: 10;\n    flex-shrink: 0;\n    font-size: 16px;\n    letter-spacing: 0.025em;\n}\n\n@media (min-width: 768px) {\n    .ticker-label {\n        padding: 10px 24px;\n        font-size: 17px;\n    }\n}\n\n.ticker-content {\n    flex-grow: 1;\n    overflow: hidden;\n    position: relative;\n    width: 100%;\n    height: 45px;\n    display: flex;\n    align-items: center;\n    background: var(--brand-50);\n}\n\n.ticker-wrap {\n    width: 100%;\n    overflow: hidden;\n    white-space: nowrap;\n}\n\n.ticker {\n    display: inline-block;\n    animation: ticker 40s linear infinite;\n    font-size: 16px;\n    font-weight: 700;\n    color: var(--text-main);\n}\n\n@media (min-width: 768px) {\n    .ticker {\n        font-size: 18px;\n    }\n}\n\n.ticker:hover {\n    animation-play-state: paused;\n}\n\n@keyframes ticker {\n    0% { transform: translate3d(0, 0, 0); }\n    100% { transform: translate3d(-100%, 0, 0); }\n}\n\n.ticker-item {\n    display: inline-block;\n    position: relative;\n    padding-right: 20px;\n    margin-right: 10px;\n    transition: color var(--transition-normal);\n}\n\n.ticker-item:hover {\n    color: var(--brand-accent);\n}\n\n.ticker-item::after {\n    content: '\\2022';\n    position: absolute;\n    right: 0px;\n    top: 50%;\n    transform: translateY(-50%);\n    color: var(--brand-red);\n    font-weight: bold;\n}\n\n.ticker-item:last-child::after {\n    display: none;\n}\n\n/* \n--------------------------------------------------------------------------\n   10. SECTION BORDERS & HEADINGS\n--------------------------------------------------------------------------\n*/\n.section-border {\n    position: relative;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding-top: 12px;\n    margin-bottom: 1.5rem;\n    width: 100%;\n}\n\n.section-border::before {\n    content: '';\n    position: absolute;\n    top: -2px;\n    left: 0;\n    width: 60px;\n    height: 2px;\n    background-color: var(--brand-red);\n}\n\n.section-title {\n    font-size: 24px;\n    font-weight: 700;\n    color: var(--brand-900);\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    padding-right: 1rem;\n}\n\n@media (min-width: 768px) {\n    .section-title {\n        font-size: 28px;\n    }\n}\n\n.section-link {\n    font-size: 16px;\n    font-weight: 700;\n    color: var(--brand-accent);\n    flex-shrink: 0;\n    white-space: nowrap;\n    transition: text-decoration var(--transition-normal);\n    display: flex;\n    align-items: center;\n}\n\n.section-link:hover {\n    text-decoration: underline;\n}\n\n/* \n--------------------------------------------------------------------------\n   11. HOME HERO LAYOUT\n--------------------------------------------------------------------------\n*/\n.home-hero-layout {\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n    margin-bottom: 3rem;\n    width: 100%;\n}\n\n@media (min-width: 1024px) {\n    .home-hero-layout {\n        flex-direction: row;\n        gap: 2rem;\n    }\n}\n\n.hero-main-col {\n    width: 100%;\n    min-width: 0;\n}\n\n@media (min-width: 1024px) {\n    .hero-main-col {\n        width: 58%;\n    }\n}\n\n.hero-box {\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n    width: 100%;\n    height: 100%;\n    background: var(--bg-white);\n    border: 1px solid var(--border-color);\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n    padding: 1rem;\n}\n\n@media (min-width: 640px) {\n    .hero-box {\n        flex-direction: row;\n        padding: 1.25rem;\n    }\n}\n\n.hero-featured {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    border-bottom: 1px solid var(--brand-100);\n    padding-bottom: 1.25rem;\n    height: 100%;\n}\n\n@media (min-width: 640px) {\n    .hero-featured {\n        width: 55%;\n        border-bottom: none;\n        border-right: 1px solid var(--brand-100);\n        padding-bottom: 0;\n        padding-right: 1.5rem;\n    }\n}\n\n.hero-featured-img-wrap {\n    position: relative;\n    overflow: hidden;\n    background: var(--brand-100);\n    border-radius: 2px;\n    width: 100%;\n    margin-bottom: 1rem;\n}\n\n.lead-badge {\n    position: absolute;\n    top: 12px;\n    left: 12px;\n    background: var(--brand-red);\n    color: var(--bg-white);\n    font-size: 14px;\n    font-weight: 700;\n    padding: 4px 12px;\n    border-radius: 2px;\n    box-shadow: var(--shadow-md);\n    z-index: 10;\n}\n\n.hero-featured-title {\n    font-size: 25px;\n    font-weight: 700;\n    line-height: 1.35;\n    margin-bottom: 12px;\n    color: var(--brand-900);\n    transition: color var(--transition-normal);\n    width: 100%;\n    text-align: left;\n}\n\n@media (min-width: 768px) {\n    .hero-featured-title {\n        font-size: 25px;\n    }\n}\n\n.hero-featured:hover .hero-featured-title {\n    color: var(--brand-accent);\n}\n\n.hero-featured-desc {\n    color: var(--text-muted);\n    margin-bottom: 1rem;\n    font-size: 18px;\n    line-height: 1.6;\n    width: 100%;\n    text-align: justify;\n}\n\n.post-meta {\n    display: flex;\n    align-items: center;\n    font-size: 14px;\n    font-weight: 700;\n    color: var(--text-muted);\n    margin-top: auto;\n    padding-top: 12px;\n    border-top: 1px solid var(--brand-50);\n    width: 100%;\n}\n\n@media (min-width: 640px) {\n    .post-meta {\n        font-size: 15px;\n    }\n}\n\n.post-meta i {\n    color: #9ca3af;\n    margin-right: 6px;\n}\n\n.meta-divider {\n    margin: 0 12px;\n}\n\n.hero-list {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n    gap: 1rem;\n    height: 100%;\n}\n\n@media (min-width: 640px) {\n    .hero-list {\n        width: 45%;\n    }\n}\n\n.hero-list-item {\n    display: flex;\n    align-items: center;\n    height: 100%;\n    border-bottom: 1px solid var(--brand-100);\n    padding-bottom: 12px;\n}\n\n.hero-list-item:last-child {\n    border-bottom: none;\n    padding-bottom: 0;\n}\n\n.list-item-link {\n    display: flex;\n    gap: 1rem;\n    align-items: center;\n    width: 100%;\n    min-width: 0;\n}\n\n.list-item-img {\n    width: 130px; /* থাম্বনেইল একটু বড় ও সুন্দর দেখাবে */\n    aspect-ratio: 16 / 9; /* পারফেক্ট ১৬:৯ রেশিও */\n    height: auto;\n    flex-shrink: 0;\n    overflow: hidden;\n    background: var(--brand-100);\n    border-radius: 2px;\n    position: relative;\n}\n\n.list-item-content {\n    flex-grow: 1;\n    min-width: 0;\n}\n\n.list-item-title {\n    font-size: 17px;\n    font-weight: 700;\n    line-height: 1.3;\n    color: var(--brand-900);\n    transition: color var(--transition-normal);\n    text-align: left;\n}\n\n@media (min-width: 768px) {\n    .list-item-title {\n        font-size: 18px;\n    }\n}\n\n.hero-list-item:hover .list-item-title {\n    color: var(--brand-accent);\n}\n\n.list-item-date {\n    font-size: 13px;\n    font-weight: 700;\n    color: var(--text-muted);\n    margin-top: 8px;\n    display: block;\n}\n\n/* \n--------------------------------------------------------------------------\n   12. SIDEBAR STYLES (HOME & POST)\n--------------------------------------------------------------------------\n*/\n.home-sidebar-col {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n    min-width: 0;\n}\n\n@media (min-width: 1024px) {\n    .home-sidebar-col {\n        width: 42%;\n        gap: 2rem;\n    }\n}\n\n.tabbed-widget {\n    border: 1px solid var(--border-color);\n    background: var(--bg-white);\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n    width: 100%;\n    overflow: hidden;\n    display: flex;\n    flex-direction: column;\n    height: 100%;\n    min-height: 400px;\n}\n\n.tab-header {\n    display: flex;\n    border-bottom: 1px solid var(--border-color);\n    width: 100%;\n    flex-shrink: 0;\n    background: var(--brand-50);\n}\n\n.tab-btn {\n    width: 50%;\n    padding: 14px 0;\n    text-align: center;\n    font-size: 19px;\n    font-weight: 700;\n    border: none;\n    background: none;\n    cursor: pointer;\n    transition: all var(--transition-normal);\n    white-space: nowrap;\n    border-bottom: 3px solid transparent;\n}\n\n@media (min-width: 768px) {\n    .tab-btn {\n        font-size: 20px;\n    }\n}\n\n.tab-btn.active {\n    color: var(--brand-900);\n    border-bottom-color: var(--brand-900);\n}\n\n.tab-btn.inactive {\n    color: var(--text-muted);\n}\n\n.tab-btn.inactive:hover {\n    color: var(--brand-900);\n}\n\n.tab-content {\n    padding: 1rem;\n    transition: opacity var(--transition-normal);\n    width: 100%;\n    flex-grow: 1;\n}\n\n@media (min-width: 640px) {\n    .tab-content {\n        padding: 1.25rem;\n    }\n}\n\n.tab-pane {\n    width: 100%;\n    height: 100%;\n}\n\n.sidebar-list {\n    display: flex;\n    flex-direction: column;\n    height: auto; /* অটো হাইট করা হলো যেন কন্টেন্ট বের না হয় */\n    gap: 1.25rem;\n    width: 100%;\n}\n\n.article-border {\n    border-bottom: 1px solid var(--border-color);\n    padding-bottom: 1rem;\n    width: 100%;\n}\n\n.article-border:last-child {\n    border-bottom: none;\n    padding-bottom: 0;\n}\n\n.sidebar-widget-box {\n    width: 100%;\n    background: var(--bg-white);\n    border: 1px solid var(--border-color);\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n    padding: 1rem;\n}\n\n@media (min-width: 640px) {\n    .sidebar-widget-box {\n        padding: 1.25rem;\n    }\n}\n\n.sidebar-widget-title {\n    font-size: 22px;\n    font-weight: 700;\n    color: var(--brand-900);\n    margin-bottom: 1.25rem;\n    border-left: 4px solid var(--brand-accent);\n    padding-left: 12px;\n    line-height: 1;\n}\n\n.sidebar-widget-area {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n}\n\n@media (min-width: 1024px) {\n    .sidebar-widget-area {\n        gap: 2rem;\n    }\n}\n\n.sidebar-sticky {\n    position: sticky;\n    top: 70px;\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n    width: 100%;\n}\n\n@media (min-width: 1024px) {\n    .sidebar-sticky {\n        gap: 2rem;\n    }\n}\n\n/* Category/Label Widget Design */\n.label-widget-list li {\n    margin-bottom: 12px;\n}\n\n.label-widget-list a {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    font-size: 17px;\n    color: var(--text-muted);\n    transition: color var(--transition-normal);\n}\n\n.label-widget-list a:hover {\n    color: var(--brand-accent);\n}\n\n.label-widget-list .label-icon {\n    color: #9ca3af;\n    margin-right: 8px;\n    transition: color var(--transition-normal);\n}\n\n.label-widget-list a:hover .label-icon {\n    color: var(--brand-accent);\n}\n\n.label-widget-list .label-count {\n    background: var(--brand-100);\n    color: var(--text-muted);\n    padding: 2px 10px;\n    border-radius: 4px;\n    font-size: 14px;\n    font-weight: 700;\n    transition: all var(--transition-normal);\n}\n\n.label-widget-list a:hover .label-count {\n    background: var(--brand-accent);\n    color: var(--bg-white);\n}\n\n/* \n--------------------------------------------------------------------------\n   13. POST GRID CATEGORY BLOCKS\n--------------------------------------------------------------------------\n*/\n.post-grid-container {\n    margin-top: 8px !important;\n    margin-bottom: 8px !important;\n    width: 100%;\n}\n\n.grid-layout {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 1.25rem;\n    width: 100%;\n}\n\n@media (min-width: 640px) {\n    .grid-layout {\n        grid-template-columns: repeat(2, 1fr);\n        gap: 1.5rem;\n    }\n}\n\n@media (min-width: 1024px) {\n    .grid-layout {\n        grid-template-columns: repeat(4, 1fr);\n    }\n}\n\n.grid-card {\n    background: var(--bg-white);\n    min-width: 0;\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    border: 1px solid #e5e7eb; /* Flat minimalist border */\n    padding: 0px; /* Removed padding for edge-to-edge product image */\n    border-radius: 0px; /* Square premium edges */\n    height: 100%;\n}\n/* Completely removed hover shadow */\n.grid-card-content {\n    padding: 12px 16px; /* Space for Title and Price */\n}\n\n.card-img-wrap {\n    overflow: hidden;\n    background: var(--brand-100);\n    border-radius: 2px;\n    width: 100%;\n    margin-bottom: 1rem;\n    position: relative;\n}\n\n.card-title {\n    font-weight: 700;\n    font-size: 20px;\n    color: var(--brand-900);\n    line-height: 1.4;\n    margin-bottom: 8px;\n    transition: color var(--transition-normal);\n    text-align: left;\n}\n\n@media (min-width: 640px) {\n    .card-title {\n        font-size: 21px;\n        line-height: 1.3;\n    }\n}\n\n.grid-card:hover .card-title {\n    color: var(--brand-accent);\n}\n\n.card-meta {\n    font-size: 13px;\n    font-weight: 700;\n    color: var(--text-muted);\n    margin-top: auto;\n    padding-top: 8px;\n    display: block;\n    border-top: 1px solid var(--brand-50);\n}\n\n@media (min-width: 640px) {\n    .card-meta {\n        font-size: 14px;\n    }\n}\n\n/* \n--------------------------------------------------------------------------\n   14. SEARCH & LABEL PAGE\n--------------------------------------------------------------------------\n*/\n.search-page-layout {\n    display: flex;\n    flex-direction: column;\n    gap: 2rem;\n    width: 100%;\n    padding-bottom: 3rem;\n}\n\n@media (min-width: 1024px) {\n    .search-page-layout {\n        flex-direction: row;\n    }\n}\n\n.search-main-col {\n    width: 100%;\n    min-width: 0;\n}\n\n@media (min-width: 1024px) {\n    .search-main-col {\n        width: 66.666%;\n    }\n}\n\n.search-header-box {\n    margin-bottom: 2rem;\n    border-bottom: 3px solid var(--brand-900);\n    padding-bottom: 12px;\n}\n\n.search-title {\n    font-size: 28px;\n    font-weight: 700;\n    color: var(--brand-900);\n}\n\n@media (min-width: 768px) {\n    .search-title {\n        font-size: 34px;\n    }\n}\n\n.search-results-list {\n    display: flex;\n    flex-direction: column;\n    gap: 1.5rem;\n    width: 100%;\n}\n\n.search-result-card {\n    background: var(--bg-white);\n    min-width: 0;\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    border: 1px solid var(--border-color);\n    padding: 12px;\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n    transition: box-shadow var(--transition-normal);\n    gap: 1.25rem;\n}\n\n@media (min-width: 640px) {\n    .search-result-card {\n        flex-direction: row;\n    }\n}\n\n.search-result-card:hover {\n    box-shadow: var(--shadow-md);\n}\n\n.search-card-img-wrap {\n    width: 100%;\n    flex-shrink: 0;\n    display: block;\n}\n\n@media (min-width: 640px) {\n    .search-card-img-wrap {\n        width: 280px;\n    }\n}\n\n.search-card-content {\n    display: flex;\n    flex-direction: column;\n    flex-grow: 1;\n    min-width: 0;\n    padding: 4px 0;\n}\n\n.search-card-title {\n    font-weight: 700;\n    font-size: 22px;\n    line-height: 1.3;\n    margin-bottom: 10px;\n    color: var(--brand-900);\n    transition: color var(--transition-normal);\n    text-align: left;\n}\n\n@media (min-width: 768px) {\n    .search-card-title {\n        font-size: 24px;\n    }\n}\n\n.search-result-card:hover .search-card-title {\n    color: var(--brand-accent);\n}\n\n.search-card-snippet {\n    color: var(--text-muted);\n    font-size: 17px;\n    margin-bottom: 8px;\n    text-align: justify;\n    line-height: 1.6;\n}\n\n.search-card-meta {\n    font-size: 14px;\n    font-weight: 700;\n    color: var(--text-muted);\n    margin-top: auto;\n    padding-top: 12px;\n    display: block;\n    border-top: 1px solid var(--brand-50);\n}\n\n/* Pagination Styles */\n.pagination-area {\n    margin-top: 8px !important;\n    margin-bottom: 3px !important;\n}\n\n.pagination-flex {\n    display: flex;\n    align-items: center;\n    justify-content: center; /* মাঝখানে আনার জন্য */\n    gap: 15px;\n    width: 100%;\n    margin: 2rem 0;\n}\n\n.btn-paginate {\n    background: #ffffff;\n    color: var(--brand-900);\n    padding: 12px 32px;\n    border-radius: 50px; /* রাউন্ড শেপ বা পিল ডিজাইন */\n    border: 2px solid var(--brand-900);\n    font-weight: 800;\n    font-size: 16px;\n    text-transform: uppercase;\n    letter-spacing: 0.5px;\n    transition: all 0.3s ease;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n}\n\n.btn-paginate:hover {\n    background: var(--brand-900);\n    color: #ffffff;\n    box-shadow: 0 4px 15px rgba(0,0,0,0.1);\n}\n\n.btn-paginate:hover {\n    background: var(--brand-accent);\n}\n\n.btn-paginate i {\n    margin: 0 8px;\n}\n\n/* \n--------------------------------------------------------------------------\n   15. SINGLE POST VIEW (ARTICLE PAGE)\n--------------------------------------------------------------------------\n*/\n.single-post-wrapper {\n    max-width: 1240px;\n    margin: 0 auto;\n    background: var(--bg-white);\n    padding: 10px;\n    width: 100%;\n    position: relative;\n    z-index: 10;\n}\n\n.single-post-flex {\n    display: flex;\n    flex-direction: column;\n    gap: 2rem;\n    width: 100%;\n    margin-top: 1rem;\n}\n@media (min-width: 1024px) {\n    .single-post-flex {\n        flex-direction: row; /* For placing Image left, details right */\n        gap: 3rem;\n    }\n}\n/* Hide Author & Dates for Products */\n.post-meta-bar, .author-bio-box, .post-tags-area {\n    display: none !important;\n}\n\n@media (min-width: 1024px) {\n    .single-post-flex {\n        flex-direction: row;\n        gap: 3rem;\n    }\n}\n\n.single-main-col {\n    width: 100%;\n    min-width: 0;\n}\n\n@media (min-width: 1024px) {\n    .single-main-col {\n        width: 66.666%;\n    }\n}\n\n/* Breadcrumb */\n.breadcrumb {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    color: var(--text-muted);\n    font-size: 16px;\n    margin-bottom: 1.25rem;\n    font-weight: 700;\n    gap: 6px;\n}\n\n.breadcrumb a {\n    transition: color var(--transition-normal);\n}\n\n.breadcrumb a:hover {\n    color: var(--brand-accent);\n}\n\n.breadcrumb span {\n    color: #9ca3af;\n}\n\n/* Post Header */\n.post-header-area {\n    margin-bottom: 1.75rem;\n    width: 100%;\n}\n\n.post-title-main {\n    text-align: left;\n    font-size: 30px;\n    font-weight: 700;\n    color: var(--brand-900);\n    line-height: 1.3;\n    margin-bottom: 1.25rem;\n    letter-spacing: -0.025em;\n    width: 100%;\n    word-break: break-word;\n}\n\n@media (min-width: 768px) {\n    .post-title-main {\n        font-size: 42px;\n    }\n}\n\n.post-meta-bar {\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n    gap: 1rem;\n    border-top: 1px solid var(--brand-100);\n    border-bottom: 1px solid var(--brand-100);\n    padding: 12px 0;\n    width: 100%;\n}\n\n@media (min-width: 640px) {\n    .post-meta-bar {\n        flex-direction: row;\n        align-items: center;\n    }\n}\n\n.post-author-info {\n    display: flex;\n    align-items: center;\n    gap: 14px;\n}\n\n.author-icon {\n    width: 44px;\n    height: 44px;\n    border-radius: 50%;\n    background: var(--brand-50);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: var(--brand-accent);\n    border: 1px solid var(--brand-100);\n    box-shadow: var(--shadow-sm);\n    flex-shrink: 0;\n    font-size: 18px;\n}\n\n.author-details {\n    min-width: 0;\n}\n\n.author-name {\n    text-align: left;\n    font-size: 18px;\n    font-weight: 700;\n    color: var(--text-dark);\n    line-height: 1;\n    margin-bottom: 6px;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n\n.author-time {\n    text-align: left;\n    font-size: 14px;\n    font-weight: 700;\n    color: var(--text-muted);\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n\n.author-time .read-time {\n    color: var(--brand-accent);\n}\n\n/* Post Share Actions */\n.post-share-actions {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n}\n\n.share-btn {\n    width: 36px;\n    height: 36px;\n    flex-shrink: 0;\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: var(--bg-white);\n    transition: opacity var(--transition-normal), background var(--transition-normal);\n    box-shadow: var(--shadow-sm);\n    border: none;\n    cursor: pointer;\n}\n\n.share-btn:hover {\n    opacity: 0.9;\n}\n\n.share-fb { background: #1877F2; }\n.share-wa { background: #25D366; font-size: 17px; }\n.share-tw { background: #1DA1F2; }\n.share-link { background: var(--brand-500); }\n.share-print { background: var(--brand-100); color: var(--text-dark); }\n.share-print:hover { background: var(--brand-200); }\n.share-translate { background: var(--brand-900); font-size: 16px; }\n.share-translate:hover { background: var(--brand-accent); }\n\n/* Featured Image */\n.post-featured-figure {\n    margin-bottom: 2rem;\n    position: relative;\n    width: 100%;\n}\n\n.post-featured-img {\n    width: 100%;\n    height: auto;\n    border-radius: 4px;\n}\n\n/* Post Content & Typography */\n.post-body-content {\n    font-size: 18px;\n    color: #000000;\n    line-height: 30px;\n    width: 100%;\n    word-break: break-word;\n    text-align: justify;\n}\n\n/* Safe Content CSS (Bulletproof for Pages Custom HTML & Codes) */\n.post-body-content p {\n    text-align: justify;\n    margin-bottom: 15px;\n}\n.post-body-content table, \n.post-body-content form, \n.post-body-content iframe,\n.post-body-content .custom-html-block {\n    max-width: 100%;\n    margin-bottom: 15px;\n}\n\n.post-body-content img {\n    opacity: 1 !important;\n    max-width: 100% !important;\n    width: auto !important;\n    height: auto !important;\n    object-fit: unset !important;\n    display: block;\n    margin: 20px auto !important;\n    border-radius: 8px;\n    box-shadow: 0 1px 1px rgba(0, 0, 0, 0.08);\n    cursor: zoom-in;\n    transition: transform 0.2s ease;\n}\n\n.post-body-content img:hover {\n    transform: scale(1.01);\n}\n\n.post-body-content a {\n    color: var(--brand-accent);\n    text-decoration: underline;\n    font-weight: 700;\n}\n\n.post-body-content h1, \n.post-body-content h2, \n.post-body-content h3, \n.post-body-content h4, \n.post-body-content h5, \n.post-body-content h6 {\n    font-weight: 700;\n    color: #000000;\n    line-height: 1.4;\n    margin-top: 1.5em;\n    margin-bottom: 0.5em;\n    text-align: left;\n}\n\n.post-body-content h1 { font-size: 30px; } \n.post-body-content h2 { font-size: 26px; } \n.post-body-content h3 { font-size: 22px; } \n.post-body-content h4 { font-size: 20px; } \n.post-body-content h5, .post-body-content h6 { font-size: 18px; }\n\n.post-body-content ul {\n    list-style-type: disc;\n    margin-left: 2rem;\n    margin-bottom: 10px;\n}\n\n.post-body-content ol {\n    list-style-type: decimal;\n    margin-left: 2rem;\n    margin-bottom: 10px;\n}\n\n.post-body-content li {\n    margin-bottom: 0.5rem;\n}\n\n.post-body-content blockquote {\n    border-left: 4px solid var(--brand-accent);\n    padding-left: 1rem;\n    margin-left: 0;\n    font-style: italic;\n    color: var(--text-muted);\n    background: var(--brand-50);\n    padding: 1rem;\n    border-radius: 0 4px 4px 0;\n}\n\n/* Bulletproof logic to hide ONLY the first image/duplicate featured image */\n#article-content > .separator:first-child,\n#article-content > p:first-child .separator,\n#article-content > div:first-child .separator,\n#article-content > a:first-child:has(img) {\n    display: none !important;\n}\n\n/* Post Tags */\n.post-tags-area {\n    margin-top: 2.5rem;\n    padding-top: 1.5rem;\n    border-top: 1px solid var(--border-color);\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 10px;\n    width: 100%;\n}\n\n.tags-label {\n    text-align: left;\n    font-size: 17px;\n    font-weight: 700;\n    color: var(--text-dark);\n    margin-right: 8px;\n    display: flex;\n    align-items: center;\n    white-space: nowrap;\n}\n\n.tag-btn {\n    background: var(--brand-100);\n    color: var(--text-muted);\n    padding: 6px 14px;\n    font-size: 16px;\n    font-weight: 700;\n    border-radius: 2px;\n    transition: background var(--transition-normal), color var(--transition-normal);\n    white-space: nowrap;\n}\n\n.tag-btn:hover {\n    background: var(--brand-accent);\n    color: var(--bg-white);\n}\n\n/* Post Author Bio Box */\n.author-bio-box {\n    margin-top: 3rem;\n    background: var(--brand-50);\n    border: 1px solid var(--border-color);\n    padding: 2rem;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    text-align: center;\n    border-radius: 2px;\n    box-shadow: var(--shadow-sm);\n    width: 100%;\n}\n\n.author-bio-img-wrap {\n    width: 96px;\n    height: 96px;\n    border-radius: 50%;\n    background: var(--bg-white);\n    border: 2px solid var(--brand-accent);\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    overflow: hidden;\n    box-shadow: var(--shadow-sm);\n    margin-bottom: 1rem;\n}\n\n.author-bio-img {\n    object-fit: cover;\n    width: 100%;\n    height: 100%;\n}\n\n.author-bio-name {\n    font-weight: 700;\n    font-size: 24px;\n    color: var(--brand-900);\n    margin-bottom: 8px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    word-break: break-word;\n}\n\n.author-bio-desc {\n    font-size: 18px;\n    color: var(--text-muted);\n    margin-bottom: 1rem;\n    line-height: 1.6;\n    max-width: 42rem;\n    margin-left: auto;\n    margin-right: auto;\n}\n\n.author-bio-link {\n    background: var(--brand-900);\n    color: var(--bg-white);\n    padding: 8px 24px;\n    border-radius: 2px;\n    font-size: 16px;\n    font-weight: 700;\n    transition: background var(--transition-normal);\n    display: inline-flex;\n    align-items: center;\n    box-shadow: var(--shadow-sm);\n    border: none;\n}\n\n.author-bio-link:hover {\n    background: var(--brand-accent);\n}\n\n/* Comments Section */\n.comments-section-area {\n    margin-top: 3rem;\n    padding-top: 2rem;\n    border-top: 2px solid var(--brand-900);\n    width: 100%;\n}\n\n.comments-title {\n    text-align: left;\n    font-size: 26px;\n    font-weight: 700;\n    color: var(--brand-900);\n    margin-bottom: 1.5rem;\n    display: flex;\n    align-items: center;\n    word-break: break-word;\n}\n\n.comments-container {\n    background: var(--bg-white);\n    padding: 1.5rem;\n    box-shadow: var(--shadow-sm);\n    border: 1px solid var(--border-color);\n    border-radius: 2px;\n}\n\n.comment-block {\n    background: var(--bg-white);\n    border-bottom: 1px solid var(--border-color);\n    padding: 20px 0;\n    margin-bottom: 0;\n}\n\n.comment-block:last-child {\n    border-bottom: none;\n}\n\n.comment-author {\n    font-weight: 700;\n    font-size: 19px;\n    color: var(--brand-900);\n    margin-bottom: 3px;\n    display: flex;\n    align-items: center;\n}\n\n.comment-body {\n    font-size: 18px;\n    color: var(--text-muted);\n    line-height: 1.7;\n    margin-top: 5px;\n}\n\n.comment-footer {\n    font-size: 14px;\n    color: var(--text-muted);\n    margin-top: 10px;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n}\n\n.avatar-image-container img {\n    width: 45px;\n    height: 45px;\n    border-radius: 50%;\n    object-fit: cover;\n} \n\n.tprr-container{margin:3rem 0;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;font-family:inherit}\n.tprr-heading{font-size:22px;font-weight:700;color:#334155;margin-bottom:2px}\n.tprr-pill{background-color:#f8fafc;border-radius:50px;padding:8px 24px;display:inline-flex;align-items:center;gap:12px;border:1px solid #e2e8f0}\n.tprr-stars{display:flex;gap:4px;color:#fbbf24;font-size:22px;cursor:pointer}\n.tprr-star-icon{transition:transform .2s ease}\n.tprr-star-icon:hover{transform:scale(1.15)}\n.tprr-avg-txt{font-size:14px;color:#475569;font-weight:600}\n.tprr-count-txt{font-size:13px;color:#64748b;margin-top:2px}\n.tprr-msg{color:#16a34a;font-size:14px;font-weight:700;margin-top:4px;display:none}\n.tprr-msg-show{display:block;animation:tprrFadeIn .3s ease}\n@keyframes tprrFadeIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}\n\n/* Shimmer Effect for Performance */\n.tprr-shimmer{background:linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%);background-size:200% 100%;animation:tprrShimmer 1.5s infinite;color:transparent!important;border-radius:4px}\n@keyframes tprrShimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}\n\n/* Related Posts Bottom (Full Width for E-commerce) */\n.related-posts-bottom {\n    margin-top: 3rem;\n    padding-top: 2rem;\n    border-top: 1px solid var(--border-color);\n    width: 100%;\n    max-width: 100%; /* Full Width */\n    margin-left: auto;\n    margin-right: auto;\n}\n\n/* Footer Padding Adjustment */\n.site-footer { padding-left: 8px; padding-right: 8px; }\n@media (max-width: 768px) { .site-footer { padding-left: 15px; padding-right: 15px; } }\n\n/* Mobile Floating Bar CSS */\n.mobile-floating-bar { display: none; }\n@media (max-width: 768px) {\n    .mobile-floating-bar {\n        display: flex; justify-content: space-between; align-items: center;\n        position: fixed; bottom: 0; left: 0; width: 100%;\n        background: #ffffff; box-shadow: 0 -4px 15px rgba(0,0,0,0.1);\n        padding: 8px 12px; z-index: 99999; border-top: 1px solid #e2e8f0;\n        transition: transform 0.3s ease; flex-wrap: nowrap;\n    }\n    body.is-product-page { padding-bottom: 70px !important; }\n    .mfb-left { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; overflow: hidden; }\n    .mfb-left img { width: 44px; height: 44px; object-fit: cover; border-radius: 6px; border: 1px solid #e2e8f0; flex-shrink: 0; background: #f8fafc; }\n    .mfb-info { display: flex; flex-direction: column; min-width: 0; flex: 1; }\n    .mfb-info h4 { font-size: 13px; font-weight: 700; margin: 0 0 2px 0; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.2; }\n    .mfb-info span { font-size: 15px; font-weight: 800; color: #dc2626; line-height: 1; white-space: nowrap; }\n    .mfb-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; margin-left: 8px; }\n    .mfb-btn { height: 40px; border: none; border-radius: 6px; font-weight: 800; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; font-family: inherit; }\n    .mfb-wa { width: 40px; background: #25D366; color: #fff; text-decoration: none; font-size: 20px; }\n    .mfb-buy { padding: 0 16px; background: #0f172a; color: #fff; white-space: nowrap; letter-spacing: 0.5px; text-transform: uppercase; }\n    .mfb-buy:hover { background: #1d4ed8; }\n}\n\n.related-bottom-title {\n    text-align: left;\n    font-size: 26px;\n    font-weight: 700;\n    color: var(--brand-900);\n    margin-bottom: 1.5rem;\n    word-break: break-word;\n    border-left: 4px solid var(--brand-accent);\n    padding-left: 12px;\n    line-height: 1;\n}\n\n/* Hide Dates and Authors Globally on Homepage Post Cards */\n.post-meta, \n.list-item-date, \n.card-meta, \n.search-card-meta {\n    display: none !important;\n}\n\narticle.group .search-card-meta {\n    display: none !important;\n}\n\n/* \n--------------------------------------------------------------------------\n   16. ERROR (404) PAGE\n--------------------------------------------------------------------------\n*/\n.error-page-container {\n    width: 100%;\n    min-height: 65vh;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    background: var(--bg-white);\n    padding: 4rem 1rem;\n    text-align: center;\n}\n\n.error-inner {\n    max-width: 42rem;\n    margin: 0 auto;\n}\n\n.error-404-text {\n    font-size: 120px;\n    font-weight: 800;\n    color: var(--brand-100);\n    line-height: 1;\n    user-select: none;\n    letter-spacing: -0.05em;\n    margin-bottom: 2rem;\n    display: inline-block;\n}\n\n@media (min-width: 768px) {\n    .error-404-text {\n        font-size: 160px;\n    }\n}\n\n.error-heading {\n    font-size: 28px;\n    font-weight: 700;\n    color: var(--brand-900);\n    margin-bottom: 1rem;\n    letter-spacing: -0.025em;\n}\n\n@media (min-width: 768px) {\n    .error-heading {\n        font-size: 34px;\n    }\n}\n\n.error-desc {\n    font-size: 18px;\n    color: var(--text-muted);\n    margin-bottom: 2rem;\n    line-height: 1.6;\n}\n\n@media (min-width: 768px) {\n    .error-desc {\n        font-size: 20px;\n    }\n}\n\n.error-notice-box {\n    background: var(--brand-50);\n    border: 1px solid var(--border-color);\n    border-radius: 6px;\n    padding: 1rem;\n    margin-bottom: 2rem;\n    display: inline-block;\n    box-shadow: var(--shadow-sm);\n}\n\n.error-notice-text {\n    font-size: 17px;\n    font-weight: 700;\n    color: var(--text-dark);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 10px;\n}\n\n.error-countdown {\n    color: var(--brand-red);\n    font-size: 24px;\n    margin: 0 4px;\n    display: inline-block;\n    width: 1rem;\n    text-align: center;\n}\n\n.error-btn {\n    background: var(--brand-900);\n    color: var(--bg-white);\n    font-weight: 700;\n    padding: 14px 32px;\n    border-radius: 2px;\n    transition: background var(--transition-normal);\n    box-shadow: var(--shadow-md);\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    font-size: 18px;\n}\n\n.error-btn:hover {\n    background: var(--brand-accent);\n}\n\n/* \n--------------------------------------------------------------------------\n   17. MINIMALIST E-COMMERCE FOOTER\n--------------------------------------------------------------------------\n*/\n.site-footer {\n    background-color: #ffffff;\n    color: #333333;\n    padding-top: 16px !important; /* অতিরিক্ত ৪ রেম (64px) প্যাডিং কমানো হয়েছে */\n    padding-bottom: 2rem;\n    border-top: 1px solid #f0f0f0;\n    margin-top: 8px !important;\n    width: 100%;\n}\n.footer-grid {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 2.5rem;\n    margin-bottom: 3rem;\n    padding-bottom: 3rem;\n    border-bottom: 1px solid #f0f0f0;\n}\n@media (min-width: 640px) { .footer-grid { grid-template-columns: repeat(2, 1fr); } }\n@media (min-width: 1024px) { .footer-grid { grid-template-columns: repeat(4, 1fr); } }\n\n.footer-col { display: flex; flex-direction: column; gap: 1.25rem; }\n.footer-logo h2 { font-size: 26px; font-weight: 800; color: #000000; letter-spacing: -0.02em; line-height: 1; }\n.footer-logo h2 span { color: #888888; font-size: 15px; font-weight: 400; }\n.footer-about-text { font-size: 14px; color: #666666; line-height: 1.6; text-align: left; }\n\n.footer-col-title { color: #000000; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }\n.footer-links { display: flex; flex-direction: column; gap: 12px; font-size: 14px; color: #666666; }\n.footer-links a { transition: opacity 0.2s ease, color 0.2s ease; }\n.footer-links a:hover { opacity: 0.7; color: #000000; }\n\n.social-icons-row { display: flex; gap: 16px; align-items: center; }\n.social-icon { font-size: 16px; color: #000000; transition: opacity 0.2s ease; display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; border: 1px solid #f0f0f0; border-radius: 50%; }\n.social-icon:hover { opacity: 0.6; background: #fafafa; }\n\n.contact-info { font-size: 14px; color: #666666; display: flex; flex-direction: column; gap: 8px; }\n.contact-info p { display: flex; align-items: center; gap: 10px; }\n.contact-info i { width: 16px; color: #000000; }\n\n.footer-bottom { display: flex; flex-direction: column; justify-content: space-between; align-items: center; font-size: 13px; color: #999999; gap: 1rem; width: 100%; text-align: center; }\n@media (min-width: 768px) { .footer-bottom { flex-direction: row; text-align: left; } }\n.dev-credit { color: #000000; font-weight: 600; }\n\n/* \n--------------------------------------------------------------------------\n   18. BACK TO TOP BUTTON\n--------------------------------------------------------------------------\n*/\n.back-to-top {\n    position: fixed;\n    bottom: 1.5rem;\n    right: 1.5rem;\n    background: var(--brand-900);\n    color: var(--bg-white);\n    width: 48px;\n    height: 48px;\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    box-shadow: var(--shadow-lg);\n    transition: all var(--transition-normal);\n    z-index: 50;\n    cursor: pointer;\n    border: 1px solid #374151;\n    opacity: 0;\n    visibility: hidden;\n    transform: translateY(20px);\n}\n\n.back-to-top:hover {\n    background: var(--brand-accent);\n}\n\n.back-to-top.show {\n    opacity: 1;\n    visibility: visible;\n    transform: translateY(0);\n}\n\n/* 19. PERFECT AD SPACES WITH FALLBACK SYSTEM */\n.responsive-ad-wrapper {\n    width: 100%;\n    margin: 8px auto !important;\n    text-align: center;\n    display: block; \n    min-height: 90px; /* AdSense Policy Safe Min-Height */\n    overflow: hidden;\n    transition: all 0.3s ease;\n}\n.fallback-slot {\n    min-height: 250px; /* শুধুমাত্র Adsterra এর জন্য 250px ফিক্সড */\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n/* যদি পুরোটাই খালি থাকে তবে গায়েব হয়ে যাবে */\n.responsive-ad-wrapper.collapsed-ad {\n    display: none !important;\n    margin: 0 !important;\n    min-height: 0 !important;\n    height: 0 !important;\n}\n\n.adsense-slot ins.adsbygoogle {\n    display: block !important;\n    width: 100% !important;\n}\n\n\n\n\n\n/* \n--------------------------------------------------------------------------\n   20. COMMUNITY JOIN WIDGETS & POPUP CSS (FLAT & PREMIUM)\n--------------------------------------------------------------------------\n*/\n.community-join-wrapper {\n    background: var(--bg-white);\n    border: 1px solid var(--brand-200);\n    border-radius: 8px;\n    padding: 24px 20px;\n    margin: 25px 0;\n    text-align: center;\n    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.02); /* Very flat & premium shadow */\n}\n.community-title {\n    font-size: 20px;\n    font-weight: 700;\n    color: var(--brand-900);\n    margin-bottom: 8px;\n}\n.community-desc {\n    font-size: 15px;\n    color: var(--text-muted);\n    margin-bottom: 20px;\n    line-height: 1.6;\n}\n.community-buttons {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 12px;\n    justify-content: center;\n}\n.btn-join {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    padding: 12px 20px;\n    border-radius: 6px;\n    color: #ffffff !important;\n    font-size: 15px;\n    font-weight: 700;\n    transition: opacity 0.3s ease;\n    text-decoration: none;\n    flex: 1 1 calc(33.333% - 12px);\n    min-width: 140px;\n    white-space: nowrap;\n}\n.btn-join:hover {\n    opacity: 0.85; /* Premium flat hover effect */\n}\n.btn-join.fb-join { background: #2929FF; }\n.btn-join.tg-join { background: #2929FF; }\n.btn-join.wa-join { background: #186100; }\n.btn-join i { font-size: 18px; }\n\n/* 100% Mobile Responsive for Buttons */\n@media (max-width: 640px) {\n    .btn-join {\n        flex: 1 1 100%;\n        width: 100%;\n    }\n}\n\n/* Popup Specific CSS (100% Responsive & Bulletproof) */\n.community-popup-overlay {\n    position: fixed;\n    top: 0; left: 0; right: 0; bottom: 0; /* মোবাইলের ফুল স্ক্রিন কভার করবে */\n    width: 100%; height: 100%;\n    background: rgba(15, 23, 42, 0.75);\n    backdrop-filter: blur(5px);\n    -webkit-backdrop-filter: blur(5px); /* Safari / iPhone সাপোর্ট */\n    z-index: 999999 !important; /* সর্বোচ্চ প্রায়োরিটি, কোনো কিছুর নিচে ঢাকা পড়বে না */\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    opacity: 0;\n    visibility: hidden;\n    transition: all 0.3s ease-in-out;\n}\n.community-popup-overlay.show {\n    opacity: 1;\n    visibility: visible;\n}\n.community-popup-content {\n    background: var(--bg-white);\n    width: 92%;\n    max-width: 420px;\n    border-radius: 12px;\n    padding: 32px 24px;\n    position: relative;\n    transform: scale(0.95) translateY(20px);\n    transition: all 0.3s ease-out;\n    text-align: center;\n    border: 1px solid var(--brand-100);\n    box-shadow: 0 10px 40px rgba(0,0,0,0.15);\n    max-height: 90vh; /* ছোট মোবাইলে কনটেন্ট কেটে গেলে স্ক্রল হবে */\n    overflow-y: auto; \n}\n\n/* এক্সট্রা মোবাইল অপ্টিমাইজেশন */\n@media (max-width: 480px) {\n    .community-popup-content {\n        padding: 24px 16px; /* মোবাইলের জন্য পারফেক্ট প্যাডিং */\n    }\n    .community-popup-content .community-title {\n        font-size: 20px !important;\n    }\n    .community-popup-content .community-desc {\n        font-size: 15px !important;\n        margin-bottom: 16px;\n    }\n    .popup-icon-top {\n        width: 48px; height: 48px; font-size: 22px; margin-bottom: 12px;\n    }\n}\n.community-popup-overlay.show .community-popup-content {\n    transform: scale(1) translateY(0);\n}\n.popup-close-btn {\n    position: absolute;\n    top: 12px; right: 12px;\n    background: var(--brand-50);\n    color: var(--text-muted);\n    width: 32px; height: 32px;\n    border-radius: 6px;\n    display: flex; align-items: center; justify-content: center;\n    font-size: 16px;\n    cursor: pointer;\n    transition: all 0.2s ease;\n}\n.popup-close-btn:hover { \n    background: #fef2f2;\n    color: var(--brand-red);\n}\n.popup-icon-top {\n    width: 56px; height: 56px;\n    background: var(--brand-50);\n    border-radius: 12px; /* Flat square-rounded style */\n    display: flex; align-items: center; justify-content: center;\n    font-size: 26px; color: var(--brand-accent);\n    margin: 0 auto 16px auto;\n}\n\n/* \n--------------------------------------------------------------------------\n   21. PRINT MEDIA CSS (PRINTER FRIENDLY)\n--------------------------------------------------------------------------\n*/\n@media print {\n    body {\n        background: #fff !important;\n        color: #000 !important;\n        overflow: visible !important;\n    }\n    .no-print, aside, nav, footer, header, .mobile-menu-overlay, .back-to-top, .responsive-ad-wrapper, .site-topbar, .custom-lang-dropdown {\n        display: none !important;\n    }\n    .main-wrapper {\n        margin: 0 !important;\n        padding: 0 !important;\n        width: 100% !important;\n        max-width: 100% !important;\n        background: transparent !important;\n    }\n    .single-post-wrapper {\n        width: 100% !important;\n        margin: 0 !important;\n        padding: 0 !important;\n        box-shadow: none !important;\n        border: none !important;\n        position: static !important;\n    }\n    #article-content {\n        text-align: justify !important;\n        color: #000;\n        font-size: 16pt !important;\n        line-height: 1.6;\n        z-index: 10;\n        position: relative;\n    }\n    #article-title {\n        text-align: left !important;\n        font-size: 26pt !important;\n        margin-bottom: 15px;\n    }\n    h2, h3, h4 {\n        text-align: left !important;\n        page-break-after: avoid;\n    }\n    img {\n        max-width: 100% !important;\n        page-break-inside: avoid;\n    }\n    body::after {\n        content: \"\";\n        position: fixed;\n        top: 0;\n        left: 0;\n        right: 0;\n        bottom: 0;\n        background-image: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0icmdiYSgwLDAsMCwwLjA4KSIgdHJhbnNmb3JtPSJyb3RhdGUoLTQ1IDE1MCAxNTApIiBmb250LWZhbWlseT0iQXJpYWwiPlRlcGxpdmUuY29tPC90ZXh0Pjwvc3ZnPg==');\n        background-repeat: repeat;\n        pointer-events: none;\n        z-index: -1;\n    }\n}\n\n/* =======================================================\n   PREMIUM MINIMALIST E-COMMERCE PRODUCT PAGE (FULL WIDTH)\n   ======================================================= */\n/* Force Full Width & Hide Sidebar on Product Page */\n.single-post-wrapper { max-width: 100% !important; padding: 0 15px !important; margin: 0 auto !important; }\n.single-post-flex { display: block !important; }\n.single-main-col { width: 100% !important; max-width: 100% !important; }\n#sidebar-post { display: none !important; }\n\n.product-page-layout {\n    display: flex;\n    flex-direction: column;\n    gap: 2rem;\n    width: 100%;\n    margin-bottom: 3rem;\n    margin-top: 1rem;\n}\n@media (min-width: 992px) {\n    .product-page-layout {\n        flex-direction: row;\n        align-items: flex-start;\n    }\n}\n\n\n/* --- Left: Minimalist Product Gallery (1:1 Ratio) --- */\n.product-gallery { width: 100%; flex-shrink: 0; }\n@media (min-width: 992px) {\n    .product-gallery { width: 45%; position: sticky; top: 80px; }\n}\n.main-image-container {\n    width: 100%; \n    aspect-ratio: 1 / 1; /* পারফেক্ট স্কয়ার */\n    background: #fafafa;\n    border: 1px solid #f0f0f0; \n    margin-bottom: 10px;\n    display: flex; align-items: center; justify-content: center; overflow: hidden;\n}\n.main-image-container img { \n    width: 100%; \n    height: 100%; \n    object-fit: cover; /* ছবিকে স্কয়ারের সাথে ফিট করবে */\n}\n.thumbnail-gallery { \n    display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; \n}\n.thumbnail-gallery::-webkit-scrollbar { display: none; }\n.p-thumb {\n    width: calc(20% - 6.4px); /* ৫টি থাম্বনেইল সুন্দরভাবে বসবে */\n    aspect-ratio: 1 / 1; /* থাম্বনেইলও পারফেক্ট স্কয়ার */\n    height: auto; \n    object-fit: cover; \n    background: #fafafa;\n    border: 1px solid #f0f0f0; \n    cursor: pointer; \n    opacity: 0.5; \n    transition: opacity 0.2s ease; /* হোভারলেস, শুধু অপাসিটি চেঞ্জ */\n}\n.p-thumb.active-thumb, .p-thumb:hover { \n    opacity: 1; \n    border-color: #000000; \n}\n\n/* ================= MINIMAL DARAZ/AMAZON STYLE HERO SECTION (SHADOWLESS) ================= */\n.hero-bento-grid {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 10px;\n    width: 100%;\n    margin: 10px 0 18px 0;\n}\n\n.eco-hero-wrapper {\n    width: 100%;\n    position: relative;\n    overflow: hidden;\n    background: #f8fafc;\n    aspect-ratio: 16 / 9;\n    border: 1px solid #e2e8f0;\n    border-radius: 6px;\n    box-shadow: none !important;\n}\n\n.eco-hero-slide {\n    position: absolute;\n    inset: 0;\n    opacity: 0;\n    visibility: hidden;\n    transition: opacity 0.8s ease-in-out, visibility 0.8s ease-in-out;\n}\n.eco-hero-slide.active { opacity: 1; visibility: visible; z-index: 2; }\n.eco-hero-slide img { width: 100%; height: 100%; object-fit: cover; display: block; }\n\n.hero-dots-container {\n    position: absolute;\n    bottom: 10px;\n    left: 50%;\n    transform: translateX(-50%);\n    display: flex;\n    gap: 7px;\n    z-index: 10;\n    padding: 5px 12px;\n    background: rgba(15, 23, 42, 0.38);\n    border-radius: 20px;\n}\n.hero-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255, 255, 255, 0.45); cursor: pointer; transition: 0.25s ease; }\n.hero-dot.active { background: #ffffff; width: 20px; border-radius: 10px; }\n\n/* Right Side Panel (Minimal & Strictly Shadowless) */\n.hero-side-panel {\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    width: 100%;\n    min-width: 0;\n}\n\n.hero-promo-card {\n    background: #ffffff;\n    border: 1px solid #e2e8f0;\n    border-radius: 6px;\n    padding: 14px;\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    gap: 8px;\n    box-shadow: none !important;\n}\n\n.hero-promo-top {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n}\n.hero-flat-badge {\n    background: #dcfce7;\n    color: #15803d;\n    font-size: 11px;\n    font-weight: 800;\n    padding: 3px 9px;\n    border-radius: 4px;\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n}\n.hero-verified-tag {\n    font-size: 11px;\n    font-weight: 700;\n    color: #64748b;\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n}\n\n.hero-promo-title {\n    font-size: 17px;\n    font-weight: 800;\n    color: #0f172a;\n    line-height: 1.3;\n    margin: 0;\n}\n.hero-promo-desc {\n    font-size: 13px;\n    color: #64748b;\n    line-height: 1.45;\n    margin: 0;\n}\n\n.hero-coupon-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    background: #f8fafc;\n    border: 1px dashed #cbd5e1;\n    border-radius: 4px;\n    padding: 7px 10px;\n    margin-top: 2px;\n}\n.hero-coupon-code { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #64748b; }\n.hero-coupon-code strong { font-size: 14px; font-weight: 900; color: #0f172a; letter-spacing: 0.8px; font-family: monospace; }\n.hero-coupon-copy {\n    background: #0f172a;\n    color: #ffffff;\n    border: none;\n    border-radius: 4px;\n    padding: 5px 12px;\n    font-size: 11px;\n    font-weight: 800;\n    text-transform: uppercase;\n    cursor: pointer;\n    transition: background 0.2s ease;\n}\n.hero-coupon-copy:hover { background: #16a34a; }\n\n/* 4 Quick Links Grid */\n.hero-quick-grid {\n    display: grid;\n    grid-template-columns: repeat(4, 1fr);\n    gap: 8px;\n}\n.hero-quick-item {\n    background: #ffffff;\n    border: 1px solid #e2e8f0;\n    border-radius: 6px;\n    padding: 10px 6px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    text-align: center;\n    text-decoration: none;\n    color: #0f172a;\n    transition: border-color 0.2s ease, background 0.2s ease;\n    box-shadow: none !important;\n}\n.hero-quick-item:hover {\n    border-color: #16a34a;\n    background: #f8fafc;\n}\n.hq-icon {\n    width: 34px;\n    height: 34px;\n    border-radius: 6px;\n    background: #f1f5f9;\n    color: #0f172a;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 15px;\n}\n.hq-icon.hq-wa { background: #dcfce7; color: #16a34a; }\n.hq-icon.hq-app { background: #eff6ff; color: #1d4ed8; }\n.hq-text { font-size: 11.5px; font-weight: 700; color: #334155; line-height: 1.25; }\n\n/* Mobile Compact Polish */\n@media (max-width: 767px) {\n    .hero-bento-grid { padding: 0 8px; margin: 8px 0 14px 0; }\n    .hero-promo-desc { display: none; }\n    .hero-promo-card { padding: 10px 12px; gap: 6px; }\n    .hero-promo-title { font-size: 15px; }\n    .hq-text { font-size: 10.5px; }\n}\n\n/* Tablet View */\n@media (min-width: 768px) and (max-width: 1023px) {\n    .hero-side-panel {\n        display: grid;\n        grid-template-columns: 1fr 1fr;\n        gap: 12px;\n    }\n    .hero-quick-grid {\n        grid-template-columns: repeat(2, 1fr);\n    }\n}\n\n/* PC / Desktop Daraz-Amazon Split Layout */\n@media (min-width: 1024px) {\n    .hero-bento-grid {\n        grid-template-columns: minmax(0, 62%) minmax(0, 38%);\n        gap: 14px;\n        align-items: stretch;\n        margin: 14px 0 22px 0;\n    }\n    .eco-hero-wrapper {\n        max-height: 460px;\n    }\n    .hero-side-panel {\n        justify-content: space-between;\n        gap: 12px;\n    }\n    .hero-promo-card {\n        flex: 1;\n        padding: 18px 20px;\n    }\n    .hero-promo-title { font-size: 20px; }\n    .hero-quick-grid {\n        flex: 1;\n        grid-template-columns: repeat(2, 1fr);\n        gap: 10px;\n    }\n    .hero-quick-item {\n        flex-direction: row;\n        justify-content: flex-start;\n        text-align: left;\n        padding: 12px 14px;\n        gap: 10px;\n    }\n    .hq-text { font-size: 13.5px; }\n}\n\n/* ================= MINIMAL CATEGORY (GRID + SLIDER WITH ARROWS) ================= */\n.eco-cat-wrapper { background: transparent; margin-bottom: 2rem; position: relative; padding: 0 8px; }\n#cat-toggle-btn { order: 99; } \n.mobile-menu-btn-custom { display: none; }\n@media (max-width: 768px) { .mobile-menu-btn-custom { display: flex; } }\n.eco-cat-grid-slider { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px 4px; padding: 0 4px; }\n.eco-cat-item-b { display: flex; flex-direction: column; align-items: center; gap: 6px; text-decoration: none; text-align: center; cursor: pointer; }\n\n/* Minimal Image Box without Shadows and Hover effects, Light rounded corner */\n.eco-cat-img-b { width: 62px; height: 62px; margin: 0 auto; border-radius: 12px; background: #f8fafc; border: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: center; overflow: hidden; transition: 0.2s; }\n.eco-cat-img-b img { width: 100%; height: 100%; object-fit: cover; }\n\n.eco-cat-text-b { font-size: 11px; font-weight: 700; color: #334155; line-height: 1.2; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; height: 2.4em; padding: 0 2px; width: 100%; }\n.cat-hidden-mobile { display: none; }\n.cat-hidden-mobile.show { display: flex; }\n\n/* Navigation Arrows (Hidden on Mobile) */\n.cat-nav-btn { display: none; position: absolute; top: 35px; transform: translateY(-50%); z-index: 10; width: 32px; height: 32px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 50%; box-shadow: 0 2px 5px rgba(0,0,0,0.1); cursor: pointer; align-items: center; justify-content: center; color: #64748b; transition: 0.2s; outline: none; }\n.cat-nav-btn:hover { color: #000; background: #f8fafc; }\n.cat-nav-left { left: -5px; }\n.cat-nav-right { right: -5px; }\n\n/* PC Styles: Slider with Buttons */\n@media (min-width: 768px) {\n    .eco-cat-wrapper { padding: 0 25px; }\n    .eco-cat-grid-slider { display: flex; overflow-x: auto; scrollbar-width: none; scroll-behavior: smooth; gap: 16px; padding: 5px 0; }\n    .eco-cat-grid-slider::-webkit-scrollbar { display: none; }\n    .eco-cat-item-b { flex: 0 0 calc((100% - 160px) / 11); min-width: 80px; }\n    .eco-cat-img-b { width: 80px; height: 80px; border-radius: 12px; }\n    .eco-cat-text-b { font-size: 13px; }\n    .cat-hidden-mobile { display: flex; }\n    #cat-toggle-btn { display: none !important; }\n    .cat-nav-btn { display: flex; top: 45px;} /* Show buttons on PC */\n}\n\n/* ================= SLIDE-OUT CART DRAWER & QTY BOX ================= */\n.cart-drawer-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); z-index: 999998; opacity: 0; visibility: hidden; transition: 0.3s; }\n.cart-drawer-overlay.show { opacity: 1; visibility: visible; }\n.cart-drawer { position: fixed; top: 0; right: -400px; width: 100%; max-width: 380px; height: 100%; background: #fff; z-index: 999999; transition: right 0.3s ease; display: flex; flex-direction: column; box-shadow: -5px 0 15px rgba(0,0,0,0.1); }\n.cart-drawer.open { right: 0; }\n.cart-header { padding: 20px; border-bottom: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; }\n.cart-header h3 { font-size: 18px; font-weight: 800; margin: 0; color: #000; }\n.close-cart-btn { background: none; border: none; font-size: 20px; cursor: pointer; color: #000; }\n.cart-body { padding: 20px; flex-grow: 1; overflow-y: auto; }\n.cart-footer { padding: 20px; border-top: 1px solid #e5e7eb; background: #f8fafc; }\n.cart-item-mini { display: flex; gap: 15px; border-bottom: 1px solid #e5e7eb; padding-bottom: 15px; margin-bottom: 15px; }\n.cart-item-mini:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }\n.cart-item-mini img { width: 75px; height: 75px; object-fit: cover; border: 1px solid #e5e7eb; border-radius: 4px; }\n.cart-item-details { flex-grow: 1; display: flex; flex-direction: column; justify-content: center; }\n.cart-item-title-mini { font-size: 14px; font-weight: 700; color: #000; margin-bottom: 6px; line-height: 1.3; }\n.cart-item-price-mini { font-size: 15px; font-weight: 800; color: #16a34a; }\n.remove-mini-btn { color: #ef4444; background: none; border: none; font-size: 13px; cursor: pointer; padding: 4px 8px; border-radius: 4px; font-weight: 700; transition: 0.2s; }\n.remove-mini-btn:hover { background: #fef2f2; }\n.mini-qty-box { display: flex; border: 1px solid #e2e8f0; border-radius: 4px; overflow: hidden; height: 28px; width: 80px; }\n.mini-qty-box button { background: #f8fafc; border: none; width: 26px; cursor: pointer; font-weight: bold; color: #334155; transition: 0.2s; }\n.mini-qty-box button:hover { background: #e2e8f0; }\n.mini-qty-box input { width: 28px; text-align: center; border: none; font-size: 13px; font-weight: 700; color: #000; outline: none; background: #fff; padding: 0; pointer-events: none; }\n.empty-cart-msg { text-align: center; color: #64748b; font-weight: 700; margin-top: 50px; }\n\n\n/* ================= SIMPLE PAGE VIEW (About, Contact etc) ================= */\n.simple-page-wrapper { width: 100%; padding: 40px 15px; background: #f8fafc; min-height: 60vh; }\n.simple-page-inner { max-width: 800px; margin: 0 auto; background: #fff; padding: 40px; border-radius: 8px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); }\n.simple-page-title { font-size: 28px; font-weight: 800; color: #0f172a; margin-bottom: 24px; padding-bottom: 16px; text-align: center; }\n@media (max-width: 768px) {\n    .simple-page-wrapper { padding: 20px 10px; }\n    .simple-page-inner { padding: 10px; }\n    .simple-page-title { font-size: 22px; }\n}\n\n/* --- Right: Product Details --- */\n.product-details { width: 100%; flex-grow: 1; }\n.product-title-eco { font-size: 20px; font-weight: 800; color: #000000; margin-bottom: 8px; line-height: 1.3; }\n.product-reviews-mini { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; color: #64748b; margin-bottom: 1.5rem; }\n.product-reviews-mini .fa-star { color: #fbbf24; }\n/* --- Product Pricing (1-Line No-Wrap Fix) --- */\n.product-pricing { \n    display: flex; \n    align-items: center; \n    gap: 6px; \n    margin-bottom: 1.5rem; \n    flex-wrap: nowrap; /* এক লাইনে রাখার জন্য */\n    overflow-x: auto; /* যদি স্ক্রিনের চেয়ে বড় হয় তবে স্ক্রল হবে */\n    scrollbar-width: none; /* স্ক্রলবার হাইড */\n    white-space: nowrap;\n    width: 100%;\n}\n.product-pricing::-webkit-scrollbar { display: none; }\n\n.product-pricing .new-p { \n    font-size: 26px; /* মোবাইলের জন্য একটু ছোট করা হলো */\n    font-weight: 800; \n    color: #ff3366; \n    white-space: nowrap; \n    line-height: 1; \n    display: flex;\n    align-items: baseline;\n    flex-shrink: 0;\n}\n.product-pricing .new-p span.currency {\n    font-size: 20px; \n    margin-right: 2px;\n    font-weight: 700;\n}\n.product-pricing .old-p { \n    font-size: 15px; \n    font-weight: 600; \n    color: #94a3b8; \n    text-decoration: line-through; \n    white-space: nowrap; \n    line-height: 1; \n    flex-shrink: 0;\n}\n.product-pricing .price-divider {\n    width: 1.5px;\n    height: 18px;\n    background-color: #cbd5e1;\n    margin: 0 2px;\n    flex-shrink: 0;\n}\n.product-pricing .save-amount { \n    color: #0d9488; \n    font-size: 14px; \n    font-weight: 600; \n    white-space: nowrap; \n    line-height: 1; \n    flex-shrink: 0;\n}\n.product-pricing .discount-tag { \n    background-color: rgb(92, 15, 139); \n    color: #ffffff; \n    font-size: 12px; \n    font-weight: 700; \n    padding: 4px 10px; \n    border-radius: 0 12px 0 12px; \n    white-space: nowrap; \n    line-height: 1; \n    display: inline-flex; \n    align-items: center; \n    justify-content: center;\n    margin-left: 2px;\n    flex-shrink: 0;\n}\n\n@media (min-width: 768px) {\n    .product-pricing { gap: 10px; overflow: visible; }\n    .product-pricing .new-p { font-size: 32px; }\n    .product-pricing .new-p span.currency { font-size: 26px; margin-right: 3px; }\n    .product-pricing .old-p { font-size: 18px; }\n    .product-pricing .save-amount { font-size: 17px; }\n    .product-pricing .discount-tag { font-size: 14px; padding: 5px 14px; border-radius: 0 16px 0 16px; }\n    .product-pricing .price-divider { height: 22px; margin: 0 4px; }\n}\n.product-short-desc { font-size: 15px; color: #334155; line-height: 1.6; margin-bottom: 2rem; }\n\n/* --- Variants & Actions --- */\n.variant-label { font-size: 11px; font-weight: 800; text-transform: uppercase; color: #000000; margin-bottom: 8px; display: block; letter-spacing: 0.5px; }\n.size-options { display: flex; gap: 10px; margin-bottom: 2rem; }\n.size-btn { padding: 8px 16px; border: 1px solid #e5e7eb; background: transparent; font-size: 13px; font-weight: 700; color: #000000; cursor: pointer; }\n.size-btn.active { background: #000000; color: #ffffff; border-color: #000000; }\n.action-row { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 15px; align-items: stretch; }\n.qty-selector { display: flex; border: 1px solid #e5e7eb; width: 120px; height: 48px; flex-shrink: 0; }\n.qty-btn { width: 35px; background: #f8fafc; border: none; font-size: 18px; cursor: pointer; color: #000; transition: 0.2s; }\n.qty-btn:hover { background: #e2e8f0; }\n.qty-input { width: 50px; text-align: center; border: none; font-size: 16px; font-weight: 700; color: #000; outline: none; }\n.btn-add-cart { flex-grow: 1; min-width: 200px; height: 48px; background: transparent; border: 2px solid #000000; color: #000000; font-weight: 800; font-size: 15px; cursor: pointer; transition: 0.2s; display: flex; justify-content: center; align-items: center; gap: 8px; }\n.btn-add-cart:hover { background: #000000; color: #ffffff; }\n.buy-action-grid { display: grid; grid-template-columns: 1fr 1.6fr; gap: 10px; margin-bottom: 1.5rem; }\n.btn-wa-contact { width: 100%; height: 48px; background: #25D366; color: #ffffff; border: none; font-weight: 800; font-size: 14px; cursor: pointer; transition: all 0.3s ease; display: flex; justify-content: center; align-items: center; gap: 6px; border-radius: 4px; white-space: nowrap; }\n.btn-buy-now { width: 100%; height: 48px; background: #0f172a; color: #ffffff; border: none; font-weight: 800; font-size: 15px; cursor: pointer; transition: all 0.3s ease; display: flex; justify-content: center; align-items: center; border-radius: 4px; white-space: nowrap; box-shadow: 0 4px 12px rgba(15,23,42,0.15); letter-spacing: 0.5px; }\n.btn-wa-contact:hover { background: #16a34a; }\n.btn-buy-now:hover { background: #000000; transform: translateY(-2px); box-shadow: 0 6px 15px rgba(0,0,0,0.2); }\n\n.fomo-offer-box { background: #f8fafc; border: 1px solid #e2e8f0; padding: 16px 12px; border-radius: 4px; margin-bottom: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; }\n.fomo-offer-text { font-size: 14px; color: #0f172a; font-weight: 800; display: flex; align-items: center; gap: 6px; line-height: 1.4; text-align: center; justify-content: center; letter-spacing: 0.5px; }\n.fomo-timer-display { display: flex; gap: 8px; align-items: center; justify-content: center; flex-wrap: wrap; width: 100%; }\n.fomo-time-block { background: #ffffff; border: 1px solid #cbd5e1; color: #64748b; font-weight: 700; font-size: 11px; padding: 6px 10px; border-radius: 4px; display: flex; align-items: center; gap: 4px; letter-spacing: 0.5px; white-space: nowrap; text-transform: uppercase; }\n.fomo-time-block b { font-weight: 800; font-size: 14px; color: #0f172a; }\n\n/* Live Viewers & Stock Box (Responsive 1-Line) */\n.live-stock-wrapper { display: flex; align-items: center; justify-content: flex-start; gap: 4px; margin-top: -5px; margin-bottom: 20px; flex-wrap: nowrap; font-size: 11px; font-weight: 600; color: #0f172a; overflow: hidden; white-space: nowrap; width: 100%; letter-spacing: -0.2px; }\n.live-viewers-plain { display: flex; align-items: center; gap: 3px; }\n.live-viewers-plain .blink-icon { animation: blinker 1.5s linear infinite; color: #ef4444; font-size: 12px; }\n.live-viewers-plain strong { color: #dc2626; font-weight: 800; font-size: 12.5px; transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); display: inline-block; min-width: 16px; text-align: center; }\n.live-viewers-plain strong.pop { transform: scale(1.3) translateY(-1px); color: #991b1b; }\n.stock-left-plain { display: flex; align-items: center; gap: 3px; }\n.stock-left-plain strong { color: #ff3366; font-weight: 800; font-size: 12.5px; }\n@keyframes blinker { 50% { opacity: 0.2; } }\n\n@media (min-width: 640px) {\n    .live-stock-wrapper { gap: 10px; font-size: 14.5px; letter-spacing: normal; }\n    .live-viewers-plain { gap: 6px; }\n    .live-viewers-plain .blink-icon { font-size: 15px; }\n    .live-viewers-plain strong { font-size: 16px; min-width: 22px; }\n    .stock-left-plain { gap: 6px; }\n    .stock-left-plain strong { font-size: 16px; }\n}\n\n@media (min-width: 640px) {\n    .fomo-offer-box { padding: 20px 16px; }\n    .fomo-offer-text { font-size: 15px; }\n    .fomo-time-block { font-size: 12px; padding: 6px 12px; }\n    .fomo-time-block b { font-size: 15px; }\n    .buy-action-grid { grid-template-columns: 1fr 2fr; gap: 14px; }\n    .btn-wa-contact { font-size: 15px; gap: 8px; }\n    .btn-buy-now { font-size: 16px; }\n}\n.stock-alert { background: #f8fafc; border: 1px solid #e5e7eb; padding: 1rem; font-size: 13px; color: #334155; font-weight: 700; }\n\n/* --- Review Static UI (Exact Play Store Style, Full Width) --- */\n.review-static-ui { border-top: 1px solid #e5e7eb; padding-top: 1.5rem; margin-top: 1rem; margin-bottom: 0.5rem; display: flex; flex-direction: column; width: 100%; }\n.review-header { margin-bottom: 1rem; width: 100%; display: flex; justify-content: space-between; align-items: center; flex-wrap: nowrap; gap: 10px; }\n.review-header h3 { font-size: 20px !important; font-weight: 800; color: #000; margin: 0; white-space: nowrap; }\n\n/* Minimalist Write Review Button */\n.write-review-btn { background: transparent; border: 1px solid #000; color: #000; font-weight: 700; font-size: 13px; padding: 6px 16px; border-radius: 2px; cursor: pointer; transition: all 0.2s ease; white-space: nowrap; text-transform: uppercase; letter-spacing: 0.5px; display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0; font-family: inherit; }\n.write-review-btn:hover { background: #000; color: #fff; }\n\n/* Review Iframe Modal CSS */\n.review-modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); z-index: 999999; display: flex; align-items: center; justify-content: center; opacity: 0; visibility: hidden; transition: 0.3s ease; }\n.review-modal-overlay.show { opacity: 1; visibility: visible; }\n.review-modal-content { background: #fff; width: 92%; max-width: 550px; border-radius: 4px; box-shadow: 0 10px 40px rgba(0,0,0,0.15); transform: translateY(20px); transition: 0.3s ease; overflow: hidden; display: flex; flex-direction: column; }\n.review-modal-overlay.show .review-modal-content { transform: translateY(0); }\n.review-modal-header { padding: 15px 20px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center; background: #fafafa; }\n.review-modal-header h4 { margin: 0; font-size: 16px; font-weight: 800; color: #000; text-transform: uppercase; letter-spacing: 0.5px; }\n.close-modal-btn { background: none; border: none; font-size: 20px; cursor: pointer; color: #666; transition: 0.2s; padding: 0; line-height: 1; display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; }\n.close-modal-btn:hover { color: #e60000; }\n.review-iframe-container { padding: 0; width: 100%; height: 320px; background: #fff; }\n.review-iframe-container iframe { width: 100%; height: 100%; border: none; }\n.review-score-area { display: flex; gap: 3rem; align-items: flex-start; width: 100%; flex-wrap: nowrap; }\n@media (max-width: 640px) { .review-score-area { gap: 1.5rem; } }\n.review-stars-col { display: flex; flex-direction: column; min-width: 100px; flex-shrink: 0; }\n.review-score-big { font-size: 60px; font-weight: 700; color: #000; line-height: 1; letter-spacing: -2px; }\n.review-stars-col .stars-wrap { color:#fbbf24; font-size:15px; margin-top:8px; display:flex; gap:2px; }\n.review-stars-col .rev-count { font-size:12px; color:#64748b; margin-top:6px; }\n.progress-bars-area { flex-grow: 1; width: 100%; display: flex; flex-direction: column; gap: 8px; margin-top: 6px; }\n.bar-row { display: flex; align-items: center; gap: 12px; font-size: 13px; font-weight: 700; color: #000; line-height: 1; }\n.bar-track { flex-grow: 1; height: 8px; background: #e2e8f0; border-radius: 4px; overflow: hidden; width: 100%; }\n.bar-fill { height: 100%; background: #fbbf24; border-radius: 4px; }\n\n/* --- Tabs Area --- */\n.product-tabs-section { width: 100%; border-top: none; padding-top: 0.5rem; margin-top: 0; }\n.tab-headers { display: flex; gap: 2rem; border-bottom: 1px solid #e5e7eb; margin-bottom: 2rem; }\n.tab-head { font-size: 16px; font-weight: 800; color: #94a3b8; padding-bottom: 12px; cursor: pointer; border-bottom: 3px solid transparent; transition: 0.2s; }\n.tab-head.active { color: #000000; border-bottom-color: #000000; }\n.tab-body { display: none; }\n.tab-body.active { display: block; animation: fadeIn 0.3s ease; }\n.tab-body p, .tab-body ul { margin-bottom: 15px; color: #334155; font-size: 16px; line-height: 1.7; }\n/* Clean up native blogger comments & Hide Comment Form */\n#tab-reviews .comments-section-area { margin-top: 0 !important; border-top: none !important; padding-top: 0 !important; }\n#tab-reviews .comments-title { display: none; }\n.comments .footer.w-full { display: none !important; } /* Hides Review Comment Box */\n\n/* =========================================\n   NEW E-COMMERCE PRODUCT GRID (NATIVE)\n========================================= */\n/* Grid Layout: Mobile 2, PC 6 */\n.eco-grid-layout {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr); /* মোবাইলে ২টি */\n    gap: 8px; /* মোবাইলে একদম কম গ্যাপ */\n    width: 100%;\n}\n@media (min-width: 640px) {\n    .eco-grid-layout {\n        grid-template-columns: repeat(4, 1fr); /* ট্যাবলেটে ৪টি */\n        gap: 12px;\n    }\n}\n@media (min-width: 1024px) {\n    .eco-grid-layout {\n        grid-template-columns: repeat(6, 1fr); /* পিসিতে ৬টি */\n        gap: 14px;\n    }\n}\n\n/* Card Design Matching Your Image (Minimal Premium with 2px Radius) */\n.eco-product-card {\n    background: #ffffff;\n    border: 1px solid #f0f0f0;\n    display: flex;\n    flex-direction: column;\n    position: relative;\n    transition: box-shadow 0.2s ease;\n    border-radius: 2px;\n    overflow: hidden;\n}\n.eco-product-card:hover {\n    box-shadow: 0 4px 10px rgba(0,0,0,0.06);\n}\n.eco-img-wrap {\n    position: relative;\n    width: 100%;\n    aspect-ratio: 1 / 1; /* স্কয়ার সাইজ ছবি */\n    background-color: #f4f6f8; /* হালকা ব্যাকগ্রাউন্ড */\n    overflow: hidden;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border-radius: 3px 3px 0 0;\n}\n.eco-img-wrap img {\n    width: 100%;\n    height: 100%;\n    object-fit: contain; /* ছবি ক্রপ হবে না, পুরোটা ফ্রেমের ভেতর ফিট থাকবে */\n}\n\n/* Tags & Wishlist Icon */\n.eco-badge {\n    position: absolute;\n    top: 8px;\n    left: 8px;\n    font-size: 10px;\n    font-weight: 800;\n    padding: 3px 6px;\n    color: #fff;\n    text-transform: uppercase;\n    letter-spacing: 0.5px;\n    border-radius: 2px;\n}\n.eco-sale { background-color: #f05c5c; }\n.eco-hot { background-color: #222222; }\n.eco-wishlist {\n    position: absolute;\n    top: 12px;\n    right: 12px;\n    color: #cbd5e1;\n    font-size: 24px;\n    cursor: pointer;\n    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.27), color 0.3s;\n    z-index: 10;\n    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.15)); /* ছবির উপর আইকনটি স্পষ্ট বোঝাতে শ্যাডো */\n}\n.eco-wishlist:hover { color: #ef4444; transform: scale(1.15); }\n.eco-wishlist.active { color: #ef4444; filter: none; }\n\n/* Wishlist Drawer CSS */\n.wishlist-drawer { position: fixed; top: 0; right: -400px; width: 100%; max-width: 380px; height: 100%; background: #fff; z-index: 999999; transition: right 0.3s ease; display: flex; flex-direction: column; box-shadow: -5px 0 15px rgba(0,0,0,0.1); }\n.wishlist-drawer.open { right: 0; }\n.wishlist-item-mini { display: flex; gap: 15px; border-bottom: 1px solid #e5e7eb; padding-bottom: 15px; margin-bottom: 15px; }\n.wishlist-item-mini img { width: 75px; height: 75px; aspect-ratio: 1 / 1; object-fit: cover; background: #f4f6f8; border: 1px solid #e5e7eb; border-radius: 4px; }\n\n/* Content Area */\n.eco-info {\n    padding: 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n}\n.eco-title {\n    font-size: 13px;\n    color: #222;\n    line-height: 1.4;\n    font-weight: 600;\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n    text-align: left;\n    margin: 0;\n    height: 36px; /* টাইটেল ২ লাইন সমান রাখার জন্য */\n}\n.eco-pricing-row {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n.eco-price-new {\n    font-size: 16px;\n    font-weight: 800;\n    color: #111;\n}\n.eco-price-old {\n    font-size: 12px;\n    font-weight: 500;\n    color: #a0a0a0;\n    text-decoration: line-through;\n}\n.eco-rating-row {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    font-size: 11px;\n    color: #888;\n    margin-top: 2px;\n}\n.eco-stars {\n    color: #fbbc04; /* হলুদ রেটিং স্টার */\n    font-size: 10px;\n}\n\n/* ================= BUYKORI STYLE 3-STEP CHECKOUT (FULL PAGE VIEW) ================= */\n.chk-overlay { position: fixed; inset: 0; background: #f1f5f9; z-index: 9999999; display: none; overflow-y: auto; padding: 0; align-items: flex-start; justify-content: center; }\n.chk-overlay.show { display: flex; animation: fadeIn 0.3s ease; }\n\n/* Desktop Split Screen Container */\n.chk-container { background: #fff; width: 100%; max-width: 960px; box-shadow: none; border: 1px solid #e2e8f0; margin: 0 auto; min-height: 100vh; position: relative; overflow: hidden; display: flex; flex-direction: column; }\n\n/* SweetAlert Z-Index Fix (Error Popup on Top) */\n.swal2-container { z-index: 99999999 !important; }\n\n/* SweetAlert Z-Index Fix (Error Popup on Top) */\n.swal2-container { z-index: 99999999 !important; }\n@media (min-width: 992px) {\n    .chk-overlay { padding: 40px 10px; }\n    .chk-container { border-radius: 12px; min-height: auto; }\n}\n\n/* Zoom Problem Fix (iOS) & Input Styling */\n.chk-input-group input, .eco-promo-wrap input, .chk-input-group textarea {\n    font-size: 16px !important; /* Prevents auto-zoom on mobile */\n    touch-action: manipulation;\n}\n\n/* TrxID Helper Expand Box */\n.trx-helper-box { max-height: 0; overflow: hidden; transition: max-height 0.4s ease, margin-top 0.4s ease, opacity 0.4s ease; opacity: 0; border: none; padding: 0; }\n.trx-helper-box.show { max-height: 500px; margin-top: 12px; opacity: 1; border: 1px dashed #cbd5e1; border-radius: 6px; padding: 4px; background: #f8fafc; }\n.trx-helper-box img { width: 100%; border-radius: 4px; display: block; object-fit: contain; }\n\n/* Header modifications for Page-like feel */\n.chk-header { padding: 16px 20px; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; background: #fff; position: sticky; top: 0; z-index: 50; box-shadow: 0 2px 5px rgba(0,0,0,0.02); }\n.chk-close { background: #f1f5f9; border: none; font-size: 14px; font-weight: 700; color: #475569; cursor: pointer; padding: 8px 16px; border-radius: 50px; transition: 0.2s; display: flex; align-items: center; gap: 6px; }\n.chk-close:hover { background: #e2e8f0; color: #0f172a; }\n.chk-step-centered { max-width: 500px; margin: 0 auto; } /* For Step 2 & 3 */\n\n.chk-header { padding: 18px 24px; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; background: #fff; }\n.chk-header h3 { font-size: 20px; font-weight: 800; color: #0f172a; margin: 0; display: flex; align-items: center; gap: 10px; }\n.chk-header h3 .step-num { width: 28px; height: 28px; background: #0f172a; color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px; }\n.chk-close { background: none; border: none; font-size: 20px; color: #94a3b8; cursor: pointer; transition: 0.2s; }\n.chk-close:hover { color: #dc2626; }\n.chk-step { display: none; padding: 24px; }\n.chk-step.active { display: block; animation: slideUp 0.3s ease; }\n\n/* Split Layout */\n.chk-split { display: flex; flex-direction: column; gap: 24px; align-items: flex-start; }\n.chk-left { width: 100%; border: 1px solid #e2e8f0; border-radius: 6px; padding: 20px; background: #fff; }\n.chk-right { width: 100%; border: 1px solid #e2e8f0; border-radius: 6px; padding: 20px; background: #fff; }\n@media (min-width: 768px) {\n    .chk-split { flex-direction: row; }\n    .chk-left { width: 55%; }\n    .chk-right { width: 45%; }\n}\n\n/* Product Item Layout */\n.chk-item-row { display: flex; align-items: center; gap: 15px; margin-bottom: 20px; }\n.chk-item-img { width: 64px; height: 64px; object-fit: cover; border-radius: 6px; border: 1px solid #e2e8f0; }\n.chk-item-info { flex: 1; min-width: 0; }\n.chk-item-title { font-size: 14px; font-weight: 700; color: #0f172a; margin-bottom: 4px; line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.chk-item-price { font-size: 18px; font-weight: 800; color: #000; }\n.chk-qty-wrap { display: flex; align-items: center; border: 1px solid #cbd5e1; border-radius: 4px; overflow: hidden; height: 32px; width: 90px; }\n.chk-qty-btn { width: 30px; background: #f8fafc; border: none; font-weight: bold; cursor: pointer; color: #334155; }\n.chk-qty-input { width: 30px; text-align: center; border: none; font-weight: bold; font-size: 14px; pointer-events: none; background: #fff; padding: 0; }\n\n/* Cross Sell */\n.cross-sell-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 15px; margin-bottom: 20px; }\n.cs-header { display: flex; justify-content: space-between; align-items: center; cursor: pointer; font-weight: 700; font-size: 14px; color: #0f172a; }\n.cs-header i.fa-chevron-down { transition: transform 0.3s; }\n.cs-header.open i.fa-chevron-down { transform: rotate(180deg); }\n.cs-content { display: none; margin-top: 15px; border-top: 1px solid #e2e8f0; padding-top: 15px; max-height: 200px; overflow-y: auto; }\n.cs-content.show { display: flex; flex-direction: column; gap: 10px; }\n.cs-item { display: flex; align-items: center; gap: 10px; border: 1px solid #e2e8f0; padding: 8px; border-radius: 4px; cursor: pointer; background: #fff; transition: 0.2s; position: relative; }\n.cs-item.selected { border-color: #1d4ed8; background: #eff6ff; }\n.cs-item img { width: 40px; height: 40px; border-radius: 4px; object-fit: cover; }\n.cs-item-info { flex: 1; }\n.cs-item-title { font-size: 13px; font-weight: 700; color: #1e293b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 180px; }\n.cs-item-price { font-size: 13px; font-weight: 800; color: #000; }\n.cs-check { width: 20px; height: 20px; border: 1px solid #cbd5e1; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: transparent; transition: 0.2s; }\n.cs-item.selected .cs-check { background: #1d4ed8; border-color: #1d4ed8; color: #fff; }\n\n/* Breakdowns & Promo */\n.chk-breakdown { font-size: 14px; color: #475569; margin-bottom: 15px; line-height: 1.8; }\n.chk-bd-row { display: flex; justify-content: space-between; }\n.chk-promo-btn { font-size: 14px; font-weight: 700; color: #475569; cursor: pointer; background: none; border: none; display: flex; align-items: center; gap: 6px; padding: 10px 0; border-top: 1px solid #f1f5f9; width: 100%; }\n.eco-promo-wrap { display: none; gap: 8px; margin-top: 5px; }\n.eco-promo-wrap.show { display: flex; }\n.eco-promo-wrap input { flex: 1; padding: 10px; border: 1px solid #cbd5e1; border-radius: 4px; text-transform: uppercase; font-weight: 700; outline: none; }\n.eco-promo-wrap button { background: #0f172a; color: #fff; border: none; padding: 0 16px; border-radius: 4px; font-weight: 700; cursor: pointer; }\n.chk-total-row { display: flex; justify-content: space-between; align-items: center; border-top: 2px solid #e2e8f0; padding-top: 15px; margin-top: 10px; }\n.chk-total-lbl { font-size: 18px; font-weight: 700; color: #0f172a; }\n.chk-total-val { font-size: 28px; font-weight: 900; color: #0f172a; }\n\n/* Right Form */\n.chk-form-title { font-size: 16px; font-weight: 800; border-bottom: 1px solid #f1f5f9; padding-bottom: 10px; margin-bottom: 15px; color: #0f172a; }\n.chk-input-group { margin-bottom: 16px; text-align: left; }\n.chk-input-group label { display: block; font-size: 13px; font-weight: 700; color: #475569; margin-bottom: 6px; }\n.chk-input-group input { width: 100%; padding: 12px 16px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 15px; outline: none; transition: 0.2s; background: #f8fafc; font-weight: 600; }\n.chk-input-group input:focus { border-color: #1d4ed8; background: #fff; }\n.chk-btn { width: 100%; background: #0f172a; color: #fff; padding: 16px; border: none; border-radius: 6px; font-size: 16px; font-weight: 800; cursor: pointer; transition: 0.2s; display: flex; justify-content: center; align-items: center; gap: 8px; }\n.chk-btn:hover { background: #1e40af; }\n.chk-btn:disabled { opacity: 0.7; cursor: not-allowed; }\n.chk-btn-sec { width: 100%; background: transparent; color: #64748b; padding: 14px; border: none; font-size: 13px; font-weight: 700; cursor: pointer; margin-top: 10px; text-transform: uppercase; }\n.chk-btn-sec:hover { color: #1d4ed8; }\n\n/* Step 2: Payment Gateway NO WRAP */\n.pay-methods { display: flex; flex-wrap: nowrap; gap: 12px; overflow-x: auto; margin-bottom: 24px; padding-bottom: 5px; scrollbar-width: none; }\n.pay-methods::-webkit-scrollbar { display: none; }\n.pay-option { flex: 1 0 calc(33.33% - 8px); min-width: 110px; border: 2px dashed #cbd5e1; border-radius: 8px; padding: 16px 10px; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; transition: 0.2s; background: #fff; }\n.pay-option:hover, .pay-option.selected { border-color: #0f172a; background: #f8fafc; }\n.pay-option img { height: 35px; object-fit: contain; }\n.pay-option span { font-size: 14px; font-weight: 700; color: #334155; }\n\n/* Checkout Responsive Fixes */\n@media (max-width: 768px) {\n    .chk-container { max-width: 95%; border-radius: 12px; margin-top: 10px; margin-bottom: 10px; }\n    .chk-header { padding: 15px 16px; }\n    .chk-step { padding: 16px; }\n    .chk-left, .chk-right { padding: 16px; border: none; box-shadow: 0 2px 8px rgba(0,0,0,0.04); margin-bottom: 10px; }\n    .chk-split { gap: 10px; }\n    .pay-methods { gap: 8px; }\n    .pay-option { padding: 12px 8px; min-width: 100px; }\n    .gw-instruction { padding: 12px; }\n    .gw-copy-box { padding: 8px 12px; }\n}\n\n/* TrxID Helper Expand Box */\n.trx-helper-box { max-height: 0; overflow: hidden; transition: max-height 0.4s ease, margin-top 0.4s ease, opacity 0.4s ease; opacity: 0; }\n.trx-helper-box.show { max-height: 400px; margin-top: 10px; opacity: 1; border: 1px dashed #cbd5e1; border-radius: 6px; padding: 4px; background: #f8fafc; }\n.trx-helper-box img { width: 100%; border-radius: 4px; display: block; }\n\n/* Exit Intent / FOMO Popup */\n.fomo-overlay { position: fixed; inset: 0; z-index: 99999999; display: none; align-items: center; justify-content: center; background: rgba(15, 23, 42, 0.8); backdrop-filter: blur(5px); opacity: 0; transition: 0.3s; }\n.fomo-overlay.show { display: flex; opacity: 1; }\n.fomo-content { background: #fff; border: 3px solid #ef4444; border-radius: 12px; padding: 32px 24px; max-width: 400px; width: 92%; text-align: center; transform: scale(0.95); transition: 0.3s; position: relative; box-shadow: 0 20px 50px rgba(0,0,0,0.2); }\n.fomo-overlay.show .fomo-content { transform: scale(1); }\n.fomo-icon { width: 72px; height: 72px; background: #fef2f2; color: #ef4444; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 36px; margin: 0 auto 20px auto; animation: pulse 2s infinite; }\n.fomo-title { font-size: 24px; font-weight: 900; color: #0f172a; margin-bottom: 12px; }\n.fomo-desc { font-size: 15px; color: #475569; margin-bottom: 24px; line-height: 1.6; font-weight: 500; }\n.fomo-actions { display: flex; flex-direction: column; gap: 12px; }\n.fomo-btn-stay { background: linear-gradient(135deg, #10b981, #059669); color: #fff; font-weight: 800; padding: 14px; border-radius: 6px; border: none; font-size: 16px; cursor: pointer; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3); transition: 0.2s; display: flex; align-items: center; justify-content: center; gap: 8px; }\n.fomo-btn-stay:hover { transform: translateY(-2px); box-shadow: 0 6px 15px rgba(16, 185, 129, 0.4); }\n.fomo-btn-leave { background: transparent; border: 1px solid #cbd5e1; color: #64748b; font-weight: 700; padding: 12px; border-radius: 6px; font-size: 14px; cursor: pointer; transition: 0.2s; }\n.fomo-btn-leave:hover { background: #f8fafc; color: #0f172a; border-color: #94a3b8; }\n\n/* Step 3: Timer & Gateway Validation */\n.eco-timer-box { background: rgba(255,255,255,0.7); backdrop-filter: blur(5px); border: 1px solid rgba(220,38,38,0.3); padding: 16px; border-radius: 12px; text-align: center; margin-bottom: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.02); }\n.eco-timer-box p { margin: 0 0 10px 0; font-size: 13px; font-weight: 800; color: #dc2626; text-transform: uppercase; }\n.eco-timer-display { display: flex; justify-content: center; align-items: center; gap: 10px; }\n.timer-block { background: rgba(220,38,38,0.1); color: #dc2626; border: 1px solid rgba(220,38,38,0.5); width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 900; border-radius: 8px; font-family: monospace; }\n.timer-colon { font-size: 20px; font-weight: 900; color: #94a3b8; }\n\n.gw-instruction { background: #f0f9ff; border: 1px solid #bae6fd; padding: 16px; border-radius: 8px; margin-bottom: 20px; text-align: center; }\n.gw-instruction p { margin: 0 0 12px 0; font-size: 13px; color: #0369a1; font-weight: 600; line-height: 1.5; }\n.gw-copy-box { display: flex; justify-content: space-between; align-items: center; background: #fff; border: 1.5px dashed #7dd3fc; padding: 10px 16px; border-radius: 6px; margin-bottom: 8px; }\n.gw-copy-box .lbl { font-size: 11px; font-weight: 800; color: #94a3b8; text-transform: uppercase; }\n.gw-copy-box .val { font-size: 20px; font-weight: 900; font-family: monospace; color: #0f172a; background: #f8fafc; padding: 2px 8px; border-radius: 4px; border: 1px solid #e2e8f0; }\n.gw-copy-btn { background: transparent; border: 1.5px dashed #0ea5e9; padding: 6px 16px; border-radius: 4px; font-size: 13px; font-weight: 800; cursor: pointer; color: #0ea5e9; transition: 0.2s; text-transform: uppercase; }\n.gw-copy-btn:hover { background: #e0f2fe; }\n\n/* Buykori Exact Receipt */\n.eco-receipt { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; text-align: left; position: relative; margin-bottom: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.02); max-width: 360px; margin-left: auto; margin-right: auto; box-sizing: border-box; }\n.eco-receipt-watermark { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-35deg); font-size: 55px; font-weight: 900; color: rgba(0,0,0,0.03); z-index: 0; pointer-events: none; letter-spacing: 4px; white-space: nowrap; }\n.eco-receipt-header { border-bottom: 2px dashed #e2e8f0; padding-bottom: 16px; margin-bottom: 16px; text-align: center; position: relative; z-index: 1; }\n.eco-receipt-header h2 { font-size: 28px; font-weight: 900; margin: 0; color: #0f172a; letter-spacing: 2px; font-family: Arial, sans-serif; }\n.eco-receipt-header h2 span { color: #1d4ed8; }\n.eco-receipt-row { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 13px; position: relative; z-index: 1; border-bottom: 1px solid #f1f5f9; padding-bottom: 6px; }\n.eco-receipt-row .lbl { color: #64748b; font-weight: 800; text-transform: uppercase; font-size: 11px; }\n.eco-receipt-row .val { color: #0f172a; font-weight: 800; text-align: right; }\n.eco-receipt-item { background: #f8fafc; border: 1px solid #e2e8f0; padding: 12px; border-radius: 8px; margin-top: 16px; position: relative; z-index: 1; }\n.eco-receipt-item-title { font-size: 14px; font-weight: 700; color: #334155; line-height: 1.4; margin-bottom: 8px; }\n.eco-receipt-item-total { display: flex; justify-content: space-between; border-top: 1px solid #e2e8f0; padding-top: 10px; margin-top: 10px; font-size: 18px; font-weight: 900; color: #1d4ed8; }\n\n@keyframes slideUp { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }\n@keyframes zoomIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }\n/* ==========================================================================\n   BUYKORI.COM — PURE WHITE MINIMAL PREMIUM UI + AUTO-LISTS + SKELETON ENGINE\n   Zero Shadow, Ultra-Fast Content-Visibility, Mobile & PC Responsive\n========================================================================== */\n:root {\n    --bk-brand: #B45309;\n    --bk-brand-hover: #92400E;\n    --bk-brand-light: #FEFCE8;\n    --bk-brand-border: #FDE047;\n    --bk-brand-accent: #EAB308;\n    --bk-gold-grad: linear-gradient(135deg, #FEF08A 0%, #FACC15 52%, #F59E0B 100%);\n    --bk-gold-grad-hover: linear-gradient(135deg, #FDE047 0%, #EAB308 55%, #D97706 100%);\n    --bk-gold-grad-soft: linear-gradient(135deg, #FFFDF5 0%, #FEF9C3 55%, #FEF3C7 100%);\n    --bk-crimson: #DC2626;\n    --bk-crimson-light: #FEF2F2;\n    --bk-crimson-border: #FECACA;\n    --bk-amber: #B45309;\n    --bk-amber-light: #FFFBEB;\n    --bk-amber-border: #FDE68A;\n    --bk-slate: #0F172A;\n    --bk-slate-card: #1E293B;\n    --bk-bg: #FFFFFF;\n    --bk-card: #FFFFFF;\n    --bk-subtle: #F8FAFC;\n    --bk-text: #0F172A;\n    --bk-body: #334155;\n    --bk-muted: #64748B;\n    --bk-border: #EAECEF;\n    --bk-border-strong: #D5DCE4;\n    --bk-hdr-h: 56px;\n    --bk-cat-h: 40px;\n    --bk-bnav-h: 56px;\n}\n\n*, *::before, *::after {\n    box-sizing: border-box !important;\n    box-shadow: none !important;\n}\n\nhtml, body {\n    max-width: 100vw !important;\n    overflow-x: clip !important;\n    margin: 0 !important;\n    background-color: #FFFFFF !important;\n    color: var(--bk-text) !important;\n}\n\nbody {\n    padding-top: calc(var(--bk-hdr-h) + var(--bk-cat-h) + 8px) !important;\n    padding-bottom: calc(var(--bk-bnav-h) + 16px) !important;\n}\n@media (min-width: 960px) {\n    body {\n        padding-top: calc(var(--bk-hdr-h) + var(--bk-cat-h) + 14px) !important;\n        padding-bottom: 0 !important;\n    }\n}\n\n.main-wrapper, #home-view, .single-post-wrapper {\n    background: #FFFFFF !important;\n}\n.container.max-w-1440 {\n    max-width: 1360px !important;\n    padding: 0 12px !important;\n}\n@media (min-width: 768px) {\n    .container.max-w-1440 { padding: 0 20px !important; }\n}\n\n/* ================= 1. UNIVERSAL SKELETON SHIMMER SYSTEM ================= */\n@keyframes bkShimmer {\n    0% { background-position: 200% 0; }\n    100% { background-position: -200% 0; }\n}\n\n.bk-skel,\n.eco-img-wrap:not(.img-loaded),\n.main-image-container:not(.img-loaded),\n.p-thumb:not(.img-loaded),\n.ad-loading-skeleton {\n    background: linear-gradient(90deg, #F3F4F6 25%, #E5E7EB 50%, #F3F4F6 75%) !important;\n    background-size: 200% 100% !important;\n    animation: bkShimmer 1.35s ease-in-out infinite !important;\n}\n\n.eco-img-wrap.img-loaded,\n.main-image-container.img-loaded,\n.p-thumb.img-loaded {\n    background: #FAFAFA !important;\n    animation: none !important;\n}\n\n/* Smooth Image Fade-In without hurting LCP */\n.eco-img-wrap img.bk-lazy-img {\n    opacity: 0;\n    transition: opacity 0.35s ease;\n}\n.eco-img-wrap.img-loaded img.bk-lazy-img,\n.eco-img-wrap img:not(.bk-lazy-img) {\n    opacity: 1;\n}\n\n/* Realistic Skeleton Card Markup (For Related Products & Dynamic Feeds) */\n.bk-skel-card {\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    border-radius: 8px;\n    overflow: hidden;\n    display: flex;\n    flex-direction: column;\n}\n.bk-skel-img { width: 100%; aspect-ratio: 1 / 1; }\n.bk-skel-body { padding: 10px; display: flex; flex-direction: column; gap: 8px; }\n.bk-skel-line { height: 12px; border-radius: 4px; width: 100%; }\n.bk-skel-line.short { width: 62%; }\n.bk-skel-line.price { height: 18px; width: 45%; margin-top: 4px; }\n\n/* ================= 2. PURE WHITE FIXED HEADER ================= */\n.bk-header {\n    position: fixed;\n    top: 0;\n    left: 0;\n    right: 0;\n    height: var(--bk-hdr-h);\n    background: #FFFFFF;\n    border-bottom: 1px solid var(--bk-border);\n    z-index: 1100;\n    width: 100%;\n}\n.bk-header-inner {\n    max-width: 1360px;\n    width: 100%;\n    height: 100%;\n    margin: 0 auto;\n    padding: 0 12px;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 10px;\n}\n@media (min-width: 768px) {\n    .bk-header-inner { padding: 0 20px; gap: 16px; }\n}\n\n.bk-hdr-left { display: flex; align-items: center; gap: 8px; flex-shrink: 0; min-width: 0; }\n.bk-btn-sq {\n    position: relative;\n    width: 36px;\n    height: 36px;\n    border-radius: 6px;\n    border: 1px solid var(--bk-border);\n    background: #FFFFFF;\n    color: var(--bk-body);\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 15px;\n    flex-shrink: 0;\n    transition: border-color 0.15s, color 0.15s, background 0.15s;\n}\n.bk-btn-sq:hover { border-color: var(--bk-brand); color: var(--bk-brand); background: var(--bk-brand-light); }\n\n.bk-brand { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; flex-shrink: 0; }\n.bk-emblem {\n    width: 32px;\n    height: 32px;\n    border-radius: 6px;\n    background: var(--bk-slate);\n    color: var(--bk-brand-accent);\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 14px;\n    flex-shrink: 0;\n}\n.bk-brand-text { display: flex; flex-direction: column; line-height: 1.1; }\n.bk-brand-name { font-size: 18px; font-weight: 800; color: var(--bk-text); letter-spacing: -0.025em; white-space: nowrap; }\n.bk-brand-sub { display: none !important; }\n\n/* PC Inline Search */\n.bk-pc-search { display: none; flex: 1; max-width: 500px; min-width: 0; }\n@media (min-width: 768px) { .bk-pc-search { display: block; } }\n.bk-pc-search form {\n    display: flex;\n    align-items: center;\n    width: 100%;\n    height: 36px;\n    background: #F8FAFC;\n    border: 1px solid var(--bk-border);\n    border-radius: 6px;\n    padding: 0 4px 0 12px;\n    transition: border-color 0.15s, background 0.15s;\n}\n.bk-pc-search form:focus-within { background: #FFFFFF; border-color: var(--bk-brand); }\n.bk-pc-search input { flex: 1; height: 100%; border: none; background: transparent; outline: none; font-size: 13.5px; padding: 0 8px; color: var(--bk-text); }\n.bk-pc-search button { height: 28px; padding: 0 14px; background: var(--bk-gold-grad); color: #1C1917; border: 1px solid #FACC15; border-radius: 4px; font-size: 12px; font-weight: 800; flex-shrink: 0; }\n.bk-pc-search button:hover { background: var(--bk-gold-grad-hover); }\n\n/* Right Actions */\n.bk-hdr-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }\n.bk-mob-search-btn { display: inline-flex; }\n@media (min-width: 768px) { .bk-mob-search-btn { display: none; } }\n\n.bk-pc-pill {\n    display: none;\n    align-items: center;\n    gap: 5px;\n    height: 36px;\n    padding: 0 12px;\n    border-radius: 6px;\n    font-size: 12px;\n    font-weight: 600;\n    border: 1px solid var(--bk-border);\n    background: #FFFFFF;\n    color: var(--bk-body);\n    white-space: nowrap;\n}\n.bk-pc-pill:hover { border-color: var(--bk-brand); color: var(--bk-brand); background: var(--bk-brand-light); }\n@media (min-width: 960px) { .bk-pc-pill { display: inline-flex; } }\n\n.bk-cart-pill {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n    height: 36px;\n    padding: 0 12px;\n    background: var(--bk-gold-grad-soft);\n    border: 1px solid var(--bk-brand-border);\n    border-radius: 6px;\n    color: #78350F;\n    font-size: 12.5px;\n    font-weight: 800;\n    white-space: nowrap;\n    flex-shrink: 0;\n}\n.bk-cart-pill:hover { background: var(--bk-gold-grad); color: #1C1917; }\n.bk-badge-num {\n    position: absolute;\n    top: -4px;\n    right: -4px;\n    min-width: 16px;\n    height: 16px;\n    padding: 0 3px;\n    border-radius: 99px;\n    background: var(--bk-crimson);\n    color: #fff;\n    font-size: 9.5px;\n    font-weight: 700;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.bk-header .custom-lang-dropdown { padding: 0; position: relative; height: 36px; display: flex; align-items: center; }\n.bk-header .lang-menu { top: 44px; right: 0; border: 1px solid var(--bk-border-strong); border-radius: 8px; z-index: 1200; }\n\n/* Mobile Search Drawer */\n.bk-mob-search-drawer {\n    position: fixed;\n    top: var(--bk-hdr-h);\n    left: 0;\n    right: 0;\n    background: #FFFFFF;\n    border-bottom: 1.5px solid var(--bk-brand);\n    padding: 8px 12px;\n    z-index: 1150;\n    display: none;\n}\n.bk-mob-search-drawer.show-mobile { display: block !important; }\n.bk-mob-search-drawer form { display: flex; align-items: center; gap: 6px; width: 100%; }\n.bk-mob-search-drawer input {\n    flex: 1;\n    height: 36px;\n    padding: 0 10px;\n    background: #F8FAFC;\n    border: 1px solid var(--bk-border-strong);\n    border-radius: 6px;\n    font-size: 16px;\n    outline: none;\n}\n.bk-mob-search-drawer input:focus { border-color: var(--bk-brand); background: #FFFFFF; }\n.bk-mob-search-drawer .bk-ms-submit { height: 36px; padding: 0 14px; background: var(--bk-brand); color: #fff; border: none; border-radius: 6px; font-size: 13px; font-weight: 700; }\n\n/* ================= 3. CLEAN WHITE CATEGORY BAR (ULTRA MINIMAL) ================= */\n.bk-catbar {\n    position: fixed;\n    top: var(--bk-hdr-h);\n    left: 0;\n    right: 0;\n    height: var(--bk-cat-h);\n    background: #FFFFFF;\n    color: var(--bk-body);\n    border-bottom: 1px solid var(--bk-border);\n    z-index: 1080;\n}\n.bk-catbar-inner {\n    max-width: 1360px;\n    width: 100%;\n    height: 100%;\n    margin: 0 auto;\n    padding: 0 10px;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n}\n@media (min-width: 768px) { .bk-catbar-inner { padding: 0 20px; } }\n\n.bk-cat-arrow {\n    width: 26px;\n    height: 26px;\n    border-radius: 50%;\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    color: var(--bk-body);\n    display: none;\n    align-items: center;\n    justify-content: center;\n    font-size: 11px;\n    flex-shrink: 0;\n}\n.bk-cat-arrow:hover { border-color: var(--bk-brand); color: var(--bk-brand); background: var(--bk-brand-light); }\n@media (min-width: 768px) { .bk-cat-arrow { display: inline-flex; } }\n\n.bk-catbar-track {\n    flex: 1;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    overflow-x: auto;\n    scrollbar-width: none;\n    scroll-behavior: smooth;\n    min-width: 0;\n}\n.bk-catbar-track::-webkit-scrollbar { display: none; }\n.bk-cat-pill {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    height: 28px;\n    padding: 0 12px;\n    border-radius: 99px;\n    font-size: 12px;\n    font-weight: 600;\n    color: var(--bk-body);\n    background: #F8FAFC;\n    border: 1px solid var(--bk-border);\n    white-space: nowrap;\n    flex-shrink: 0;\n    transition: all 0.15s;\n}\n.bk-cat-pill:hover { color: #78350F; border-color: var(--bk-brand-border); background: var(--bk-gold-grad-soft); }\n.bk-cat-pill.active { background: var(--bk-gold-grad); color: #1C1917; border-color: #EAB308; font-weight: 800; }\n\n/* Slide-Out Drawer */\n.mobile-menu-header {\n    background: #FFFFFF !important;\n    color: var(--bk-text) !important;\n    border-bottom: 1px solid var(--bk-border) !important;\n    padding: 14px 16px !important;\n}\n.mobile-menu-header h2 { color: var(--bk-text) !important; font-size: 19px !important; margin: 0 !important; }\n.mobile-menu-header h2 span { color: var(--bk-brand) !important; font-size: 13px !important; }\n.mobile-close-btn {\n    width: 30px;\n    height: 30px;\n    border-radius: 6px;\n    background: #F8FAFC !important;\n    border: 1px solid var(--bk-border) !important;\n    color: var(--bk-body) !important;\n    font-size: 13px !important;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n/* ================= 4. PURE WHITE HERO STRIP, CATEGORY GRID & OFFER BAR ================= */\n.bk-hero-strip {\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    border-radius: 10px;\n    padding: 14px 16px;\n    margin: 6px 0 14px 0;\n}\n.bk-hero-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }\n.bk-badge {\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    height: 24px;\n    padding: 0 9px;\n    border-radius: 99px;\n    font-size: 11px;\n    font-weight: 700;\n    border: 1px solid transparent;\n    white-space: nowrap;\n}\n.bk-badge-brand { background: var(--bk-brand-light); color: var(--bk-brand); border-color: var(--bk-brand-border); }\n.bk-badge-neutral { background: #F8FAFC; color: var(--bk-body); border-color: var(--bk-border); }\n.bk-badge-amber { background: var(--bk-amber-light); color: var(--bk-amber); border-color: var(--bk-amber-border); }\n.bk-live-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--bk-brand-accent); display: inline-block; animation: pulse 1.5s infinite; }\n\n.bk-hero-main { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }\n.bk-hero-h1 { font-size: 17px; font-weight: 800; color: var(--bk-text); line-height: 1.35; margin: 0; letter-spacing: -0.015em; }\n@media (min-width: 768px) { .bk-hero-h1 { font-size: 20px; } }\n.bk-hero-sub { font-size: 12.5px; color: var(--bk-muted); margin-top: 3px; }\n\n.bk-hero-btns { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; width: 100%; max-width: 390px; }\n.bk-btn {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n    height: 34px;\n    padding: 0 12px;\n    border-radius: 6px;\n    font-size: 12px;\n    font-weight: 700;\n    border: 1px solid transparent;\n    white-space: nowrap;\n    cursor: pointer;\n    transition: all 0.15s;\n}\n.bk-btn-brand { background: var(--bk-brand); color: #fff; border-color: var(--bk-brand); }\n.bk-btn-brand:hover { background: var(--bk-brand-hover); }\n.bk-btn-wa { background: #16A34A; color: #fff; border-color: #16A34A; }\n.bk-btn-outline { background: #FFFFFF; color: var(--bk-body); border-color: var(--bk-border-strong); }\n.bk-btn-outline:hover { border-color: var(--bk-brand); color: var(--bk-brand); background: var(--bk-brand-light); }\n\n/* 11-Category Minimal Visual Matrix */\n.bk-cat-matrix { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-bottom: 14px; }\n@media (min-width: 640px) { .bk-cat-matrix { grid-template-columns: repeat(6, minmax(0, 1fr)); } }\n@media (min-width: 1100px) { .bk-cat-matrix { grid-template-columns: repeat(11, minmax(0, 1fr)); } }\n\n.bk-cat-box {\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    border-radius: 8px;\n    padding: 10px 4px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    text-align: center;\n    text-decoration: none;\n    transition: border-color 0.15s, background 0.15s;\n}\n.bk-cat-box:hover { border-color: var(--bk-brand); background: var(--bk-brand-light); }\n.bk-cat-ico {\n    width: 34px;\n    height: 34px;\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border: 1px solid var(--bk-border);\n    background: #FFFFFF;\n    font-size: 14px;\n}\n.bk-cat-lbl { font-size: 11px; font-weight: 700; color: var(--bk-text); line-height: 1.25; }\n\n/* Minimal Coupon CTA Strip */\n.bk-offer-strip {\n    background: #FFFFFF;\n    border: 1px solid var(--bk-brand-border);\n    border-left: 4px solid var(--bk-brand);\n    border-radius: 8px;\n    padding: 12px 16px;\n    margin-bottom: 18px;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 10px;\n}\n.bk-offer-left { display: flex; align-items: center; gap: 10px; min-width: 0; }\n.bk-offer-ico {\n    width: 36px;\n    height: 36px;\n    border-radius: 8px;\n    background: var(--bk-brand-light);\n    color: var(--bk-brand);\n    border: 1px solid var(--bk-brand-border);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 15px;\n    flex-shrink: 0;\n}\n.bk-offer-title { font-size: 14px; font-weight: 800; color: var(--bk-text); margin: 0; }\n.bk-offer-desc { font-size: 12px; color: var(--bk-muted); margin: 2px 0 0 0; }\n\n/* Section Header */\n.bk-sec-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n    margin-bottom: 12px;\n    padding-bottom: 8px;\n    border-bottom: 1px solid var(--bk-border);\n}\n.bk-sec-title { font-size: 16px; font-weight: 800; color: var(--bk-text); display: flex; align-items: center; gap: 7px; margin: 0; }\n\n/* ================= 5. PREMIUM PURE-WHITE PRODUCT CARDS (HIGH-SPEED RENDER) ================= */\n.eco-grid-layout {\n    display: grid !important;\n    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n    gap: 10px !important;\n}\n@media (min-width: 640px) { .eco-grid-layout { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 12px !important; } }\n@media (min-width: 960px) { .eco-grid-layout { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 14px !important; } }\n@media (min-width: 1220px) { .eco-grid-layout { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; gap: 14px !important; } }\n\n.eco-product-card {\n    background: #FFFFFF !important;\n    border: 1px solid var(--bk-border) !important;\n    border-radius: 10px !important;\n    overflow: hidden !important;\n    transition: border-color 0.15s ease !important;\n    content-visibility: auto;\n    contain-intrinsic-size: 1px 290px;\n}\n.eco-product-card:hover { border-color: var(--bk-brand) !important; }\n\n.eco-img-wrap {\n    aspect-ratio: 1 / 1 !important;\n    border-bottom: 1px solid #F1F5F9 !important;\n    border-radius: 0 !important;\n}\n.eco-img-wrap img { width: 100%; height: 100%; object-fit: cover !important; display: block; }\n\n.eco-wishlist {\n    top: 8px !important;\n    right: 8px !important;\n    width: 28px !important;\n    height: 28px !important;\n    border-radius: 6px !important;\n    background: rgba(255, 255, 255, 0.94) !important;\n    border: 1px solid var(--bk-border) !important;\n    font-size: 13px !important;\n    display: flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    color: var(--bk-muted) !important;\n    filter: none !important;\n}\n.eco-wishlist:hover, .eco-wishlist.active {\n    color: var(--bk-crimson) !important;\n    background: var(--bk-crimson-light) !important;\n    border-color: var(--bk-crimson-border) !important;\n}\n\n.eco-info { padding: 10px 12px 12px !important; gap: 6px !important; background: #FFFFFF !important; }\n.eco-title {\n    font-size: 13.5px !important;\n    font-weight: 600 !important;\n    color: var(--bk-text) !important;\n    line-height: 1.4 !important;\n    min-height: 38px !important;\n    height: auto !important;\n}\n.eco-title:hover { color: var(--bk-brand) !important; }\n\n.eco-pricing-row {\n    background: transparent !important;\n    border: none !important;\n    padding: 2px 0 0 0 !important;\n    display: flex;\n    align-items: baseline;\n    gap: 7px;\n}\n.eco-price-new { font-size: 16.5px !important; font-weight: 800 !important; color: var(--bk-brand) !important; }\n.eco-price-old { font-size: 12px !important; color: #94A3B8 !important; }\n.eco-rating-row { padding-top: 6px; border-top: 1px solid #F1F5F9; margin-top: 2px; }\n\n/* ================= 6. AUTO-DESIGNED LISTS, TABLES & TYPOGRAPHY IN DESCRIPTIONS ================= */\n.product-short-desc,\n#rendered-full-desc,\n#rendered-specs,\n.post-body-content {\n    color: var(--bk-body);\n    font-size: 15.5px;\n    line-height: 1.75;\n}\n\n/* Auto-Styled Unordered Lists (Clean Emerald Checkmark Cards) */\n.product-short-desc ul,\n#rendered-full-desc ul,\n#rendered-specs ul,\n.post-body-content ul {\n    list-style: none !important;\n    margin: 12px 0 18px 0 !important;\n    padding: 0 !important;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n}\n\n.product-short-desc ul li,\n#rendered-full-desc ul li,\n#rendered-specs ul li,\n.post-body-content ul li {\n    position: relative;\n    padding: 9px 12px 9px 38px !important;\n    margin: 0 !important;\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    border-radius: 6px;\n    font-size: 14.5px;\n    line-height: 1.55;\n    color: var(--bk-text);\n}\n\n.product-short-desc ul li::before,\n#rendered-full-desc ul li::before,\n#rendered-specs ul li::before,\n.post-body-content ul li::before {\n    content: \"\\2713\";\n    position: absolute;\n    left: 11px;\n    top: 10px;\n    width: 19px;\n    height: 19px;\n    border-radius: 50%;\n    background: var(--bk-brand-light);\n    color: var(--bk-brand);\n    border: 1px solid var(--bk-brand-border);\n    font-size: 11px;\n    font-weight: 800;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    line-height: 1;\n}\n\n/* Compact style for Short Description bullets */\n.product-short-desc ul { gap: 6px; margin: 8px 0 14px 0 !important; }\n.product-short-desc ul li {\n    padding: 6px 10px 6px 34px !important;\n    background: #FAFAFA;\n    border-color: #F1F5F9;\n    font-size: 14px;\n}\n.product-short-desc ul li::before { left: 9px; top: 7px; width: 17px; height: 17px; font-size: 10px; }\n\n/* Auto-Styled Ordered Lists (Clean Numbered Badges) */\n.product-short-desc ol,\n#rendered-full-desc ol,\n#rendered-specs ol,\n.post-body-content ol {\n    list-style: none !important;\n    counter-reset: bk-list-counter;\n    margin: 12px 0 18px 0 !important;\n    padding: 0 !important;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n}\n\n.product-short-desc ol li,\n#rendered-full-desc ol li,\n#rendered-specs ol li,\n.post-body-content ol li {\n    counter-increment: bk-list-counter;\n    position: relative;\n    padding: 10px 12px 10px 42px !important;\n    margin: 0 !important;\n    background: #FFFFFF;\n    border: 1px solid var(--bk-border);\n    border-radius: 6px;\n    font-size: 14.5px;\n    line-height: 1.55;\n    color: var(--bk-text);\n}\n\n.product-short-desc ol li::before,\n#rendered-full-desc ol li::before,\n#rendered-specs ol li::before,\n.post-body-content ol li::before {\n    content: counter(bk-list-counter);\n    position: absolute;\n    left: 11px;\n    top: 10px;\n    width: 22px;\n    height: 22px;\n    border-radius: 6px;\n    background: var(--bk-slate);\n    color: #FFFFFF;\n    font-size: 11.5px;\n    font-weight: 800;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n/* Auto-Styled Spec Tables & Subheadings inside Description */\n#rendered-full-desc h2, #rendered-full-desc h3, #rendered-specs h2, #rendered-specs h3 {\n    font-size: 17px;\n    font-weight: 800;\n    color: var(--bk-text);\n    margin: 20px 0 10px 0;\n    padding-left: 10px;\n    border-left: 3px solid var(--bk-brand);\n    line-height: 1.3;\n}\n\n#rendered-full-desc table, #rendered-specs table, .post-body-content table {\n    width: 100% !important;\n    border-collapse: collapse;\n    border: 1px solid var(--bk-border);\n    border-radius: 8px;\n    overflow: hidden;\n    margin: 14px 0;\n    font-size: 14px;\n}\n#rendered-full-desc td, #rendered-full-desc th,\n#rendered-specs td, #rendered-specs th,\n.post-body-content td, .post-body-content th {\n    padding: 10px 12px;\n    border-bottom: 1px solid var(--bk-border);\n    text-align: left;\n}\n#rendered-full-desc th, #rendered-specs th, .post-body-content th {\n    background: #F8FAFC;\n    color: var(--bk-text);\n    font-weight: 700;\n}\n\n/* Sticky Product Gallery + Variants + Toast */\n@media (min-width: 992px) {\n    .product-gallery { top: 108px !important; }\n    .single-post-wrapper { max-width: 1360px !important; }\n}\n.size-options { flex-wrap: wrap !important; }\n.related-posts-bottom {\n    content-visibility: auto;\n    contain-intrinsic-size: 1px 400px;\n}\n.eco-toast {\n    position: fixed;\n    bottom: 70px;\n    left: 50%;\n    transform: translateX(-50%) translateY(40px);\n    background: #0F172A;\n    color: #FFFFFF;\n    padding: 10px 20px;\n    border-radius: 50px;\n    font-size: 13.5px;\n    font-weight: 700;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    z-index: 9999999;\n    opacity: 0;\n    visibility: hidden;\n    transition: all 0.25s ease;\n    white-space: nowrap;\n}\n.eco-toast.show { opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0); }\n\n/* ================= 7. CLEAN MINIMAL FOOTER (LIGHT/SLATE) ================= */\n.site-footer.bk-footer {\n    background: #FFFFFF !important;\n    color: var(--bk-muted) !important;\n    border-top: 1px solid var(--bk-border) !important;\n    margin-top: 32px !important;\n    padding: 28px 0 20px 0 !important;\n    font-size: 13px !important;\n}\n.bk-footer-cols {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 20px;\n    margin-bottom: 20px;\n}\n@media (min-width: 768px) {\n    .bk-footer-cols { grid-template-columns: 1.5fr repeat(4, minmax(0, 1fr)); }\n}\n.bk-footer-h { font-size: 12.5px; font-weight: 800; color: var(--bk-text); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 10px; }\n.bk-footer-list { display: flex; flex-direction: column; gap: 7px; }\n.bk-footer-list a { color: var(--bk-muted); font-size: 13px; transition: color 0.15s; }\n.bk-footer-list a:hover { color: var(--bk-brand); }\n.bk-footer-copy {\n    padding-top: 14px;\n    border-top: 1px solid var(--bk-border);\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 8px;\n    font-size: 12px;\n    color: var(--bk-muted);\n}\n\n/* ================= 8. MOBILE 5-ITEM BOTTOM NAVIGATION ================= */\n.bk-mobile-bnav {\n    position: fixed;\n    bottom: 0;\n    left: 0;\n    right: 0;\n    height: var(--bk-bnav-h);\n    background: #FFFFFF;\n    border-top: 1px solid var(--bk-border);\n    display: grid;\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n    z-index: 1090;\n}\n@media (min-width: 960px) { .bk-mobile-bnav { display: none !important; } }\nbody.is-product-page .bk-mobile-bnav { display: none !important; }\n.bk-bnav-btn {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 3px;\n    font-size: 10.5px;\n    font-weight: 600;\n    color: var(--bk-muted);\n    background: none;\n    border: none;\n    text-decoration: none;\n}\n.bk-bnav-btn i { font-size: 16px; }\n.bk-bnav-btn.active, .bk-bnav-btn:hover { color: var(--bk-brand); }\n\n/* ================= MINIMAL CLEANUP & AUTO-SLIDE IMAGE HERO ================= */\n/* অতিরিক্ত টেক্সট ও অপ্রয়োজনীয় ব্যাজ হাইড (প্রোডাক্ট ডিটেইলস পেজ বাদে) */\n.bk-offer-strip,\n.bk-hero-strip,\n.eco-rating-row,\n.bk-footer-cols p {\n    display: none !important;\n}\n\n.bk-emblem {\n    background: var(--bk-gold-grad) !important;\n    color: #1C1917 !important;\n    border: 1px solid #FACC15 !important;\n}\n\n.bk-btn-brand {\n    background: var(--bk-gold-grad) !important;\n    color: #1C1917 !important;\n    border-color: #EAB308 !important;\n    font-weight: 800 !important;\n}\n.bk-btn-brand:hover {\n    background: var(--bk-gold-grad-hover) !important;\n}\n\n/* Responsive Auto-Slide Image Hero Section */\n.bk-auto-hero {\n    position: relative;\n    width: 100%;\n    margin: 6px 0 16px 0;\n    border-radius: 12px;\n    overflow: hidden;\n    background: var(--bk-gold-grad-soft);\n    border: 1px solid var(--bk-brand-border);\n    aspect-ratio: 16 / 9;\n    user-select: none;\n}\n\n@media (min-width: 768px) {\n    .bk-auto-hero {\n        aspect-ratio: 21 / 8;\n        max-height: 380px;\n        margin: 8px 0 20px 0;\n    }\n}\n\n.bk-auto-slides {\n    position: relative;\n    width: 100%;\n    height: 100%;\n}\n\n.bk-auto-slide {\n    position: absolute;\n    inset: 0;\n    opacity: 0;\n    visibility: hidden;\n    transition: opacity 0.65s ease-in-out, visibility 0.65s ease-in-out;\n    display: block;\n}\n\n.bk-auto-slide.active {\n    opacity: 1;\n    visibility: visible;\n    z-index: 2;\n}\n\n.bk-auto-slide img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    display: block;\n}\n\n/* Slider Arrows (PC Only for Ultra Clean Mobile) */\n.bk-hero-arrow {\n    position: absolute;\n    top: 50%;\n    transform: translateY(-50%);\n    z-index: 10;\n    width: 34px;\n    height: 34px;\n    border-radius: 50%;\n    background: rgba(255, 255, 255, 0.9);\n    border: 1px solid var(--bk-brand-border);\n    color: #1C1917;\n    display: none;\n    align-items: center;\n    justify-content: center;\n    font-size: 13px;\n    cursor: pointer;\n    opacity: 0;\n    transition: opacity 0.2s ease, background 0.2s ease;\n}\n\n@media (min-width: 768px) {\n    .bk-hero-arrow { display: flex; }\n    .bk-auto-hero:hover .bk-hero-arrow { opacity: 1; }\n}\n\n.bk-hero-arrow:hover {\n    background: var(--bk-gold-grad);\n}\n.bk-hero-prev { left: 12px; }\n.bk-hero-next { right: 12px; }\n\n/* Minimal Pill Dots */\n.bk-hero-dots {\n    position: absolute;\n    bottom: 10px;\n    left: 50%;\n    transform: translateX(-50%);\n    z-index: 10;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    padding: 5px 10px;\n    border-radius: 99px;\n    background: rgba(15, 23, 42, 0.35);\n    backdrop-filter: blur(4px);\n}\n\n.bk-hero-dot {\n    width: 7px;\n    height: 7px;\n    border-radius: 99px;\n    border: none;\n    padding: 0;\n    background: rgba(255, 255, 255, 0.55);\n    cursor: pointer;\n    transition: all 0.25s ease;\n}\n\n.bk-hero-dot.active {\n    width: 22px;\n    background: var(--bk-gold-grad);\n}\n\n/* ১১টি ক্যাটাগরি বক্স ও আইকনে প্রিমিয়াম হলুদাভ লুক */\n.bk-cat-box:hover {\n    border-color: #EAB308 !important;\n    background: var(--bk-gold-grad-soft) !important;\n}\n.bk-cat-ico {\n    color: #92400E !important;\n    border-color: #FDE047 !important;\n    background: var(--bk-gold-grad-soft) !important;\n}\n\n/* ==========================================================================\n   PRODUCT DETAIL PAGE — ULTRA CLEAN, EYE-SOOTHING & THIN TYPOGRAPHY\n========================================================================== */\n.single-post-wrapper {\n    max-width: 1240px !important;\n    padding: 0 12px !important;\n    margin: 8px auto 2rem auto !important;\n}\n@media (min-width: 768px) {\n    .single-post-wrapper { padding: 0 20px !important; }\n}\n\n/* Breadcrumb & Top Spacing */\n.single-post-wrapper .breadcrumb {\n    font-size: 12.5px !important;\n    font-weight: 400 !important;\n    color: #64748B !important;\n    margin-bottom: 12px !important;\n    gap: 5px !important;\n}\n\n/* Main 2-Column Product Grid */\n.product-page-layout {\n    gap: 1.5rem !important;\n    margin-top: 0.5rem !important;\n    margin-bottom: 2.25rem !important;\n}\n@media (min-width: 992px) {\n    .product-page-layout {\n        gap: 2.75rem !important;\n        align-items: flex-start !important;\n    }\n    .product-gallery {\n        width: 44% !important;\n        top: 106px !important;\n    }\n}\n\n/* Soft Rounded Gallery & Thumbnails */\n.main-image-container {\n    border-radius: 12px !important;\n    border: 1px solid #EAECEF !important;\n    background: #FAFAFA !important;\n    margin-bottom: 10px !important;\n}\n.thumbnail-gallery {\n    gap: 8px !important;\n}\n.p-thumb {\n    border-radius: 8px !important;\n    border: 1px solid #EAECEF !important;\n    opacity: 0.6 !important;\n    transition: opacity 0.2s ease, border-color 0.2s ease !important;\n}\n.p-thumb.active-thumb,\n.p-thumb:hover {\n    opacity: 1 !important;\n    border-color: #EAB308 !important;\n}\n\n/* Eye-Soothing Thin Product Title & Rating */\n.product-title-eco {\n    font-size: 19px !important;\n    font-weight: 500 !important;\n    color: #1E293B !important;\n    line-height: 1.48 !important;\n    letter-spacing: -0.01em !important;\n    margin-bottom: 8px !important;\n}\n@media (min-width: 768px) {\n    .product-title-eco {\n        font-size: 24px !important;\n        line-height: 1.4 !important;\n    }\n}\n\n.product-reviews-mini {\n    font-size: 13px !important;\n    font-weight: 400 !important;\n    color: #64748B !important;\n    margin-bottom: 1.1rem !important;\n}\n\n/* Clean, Non-Glaring Pricing Row (Responsive Wrap on Small Phones) */\n.product-pricing {\n    display: flex !important;\n    flex-wrap: wrap !important;\n    align-items: center !important;\n    gap: 6px 10px !important;\n    margin-bottom: 1.2rem !important;\n    padding-bottom: 1.1rem !important;\n    border-bottom: 1px solid #F1F5F9 !important;\n    overflow: visible !important;\n    white-space: normal !important;\n}\n.product-pricing .new-p {\n    font-size: 24px !important;\n    font-weight: 600 !important;\n    color: #0F172A !important;\n    letter-spacing: -0.02em !important;\n}\n@media (min-width: 768px) {\n    .product-pricing .new-p { font-size: 29px !important; }\n}\n.product-pricing .new-p span.currency {\n    font-size: 18px !important;\n    font-weight: 400 !important;\n    color: #64748B !important;\n    margin-right: 3px !important;\n}\n.product-pricing .old-p {\n    font-size: 14.5px !important;\n    font-weight: 400 !important;\n    color: #94A3B8 !important;\n}\n.product-pricing .price-divider {\n    height: 16px !important;\n    background-color: #E2E8F0 !important;\n}\n.product-pricing .save-amount {\n    font-size: 12.5px !important;\n    font-weight: 500 !important;\n    color: #0D9488 !important;\n    background: #F0FDFA !important;\n    padding: 3px 8px !important;\n    border-radius: 6px !important;\n}\n.product-pricing .discount-tag {\n    background: #FEF9C3 !important;\n    color: #854D0E !important;\n    border: 1px solid #FDE047 !important;\n    font-size: 12px !important;\n    font-weight: 500 !important;\n    padding: 4px 10px !important;\n    border-radius: 6px !important;\n}\n\n/* Soft Short Description */\n.product-short-desc {\n    font-size: 14.5px !important;\n    font-weight: 400 !important;\n    color: #475569 !important;\n    line-height: 1.75 !important;\n    margin-bottom: 1.25rem !important;\n}\n\n/* Subtle Live Viewers & Stock Pill */\n.live-stock-wrapper {\n    background: #FAFAFA !important;\n    border: 1px solid #F1F5F9 !important;\n    border-radius: 8px !important;\n    padding: 8px 12px !important;\n    margin-top: 0 !important;\n    margin-bottom: 1.25rem !important;\n    font-size: 12.5px !important;\n    font-weight: 400 !important;\n    color: #475569 !important;\n    gap: 8px !important;\n    flex-wrap: wrap !important;\n    white-space: normal !important;\n}\n@media (min-width: 640px) {\n    .live-stock-wrapper { font-size: 13.5px !important; }\n}\n.live-viewers-plain strong,\n.stock-left-plain strong {\n    font-weight: 600 !important;\n    font-size: 13.5px !important;\n}\n\n/* Variants, Quantity & Action Buttons (1-Row Mobile Fit + Golden Theme) */\n.variant-label {\n    font-size: 12px !important;\n    font-weight: 500 !important;\n    color: #64748B !important;\n    letter-spacing: 0.03em !important;\n    margin-bottom: 8px !important;\n}\n.size-options {\n    gap: 8px !important;\n    margin-bottom: 1.25rem !important;\n}\n.size-btn {\n    padding: 7px 14px !important;\n    border: 1px solid #E2E8F0 !important;\n    border-radius: 8px !important;\n    font-size: 13px !important;\n    font-weight: 500 !important;\n    color: #334155 !important;\n    transition: all 0.15s ease !important;\n}\n.size-btn:hover {\n    border-color: #CBD5E1 !important;\n    background: #F8FAFC !important;\n}\n.size-btn.active {\n    background: var(--bk-gold-grad-soft, #FEFCE8) !important;\n    color: #78350F !important;\n    border-color: #EAB308 !important;\n    font-weight: 600 !important;\n}\n\n.action-row {\n    display: flex !important;\n    flex-wrap: nowrap !important;\n    gap: 10px !important;\n    margin-bottom: 10px !important;\n}\n.qty-selector {\n    width: 108px !important;\n    height: 44px !important;\n    border: 1px solid #E2E8F0 !important;\n    border-radius: 8px !important;\n    overflow: hidden !important;\n}\n.qty-btn {\n    width: 34px !important;\n    font-size: 16px !important;\n    font-weight: 400 !important;\n    color: #475569 !important;\n}\n.qty-input {\n    width: 40px !important;\n    font-size: 14.5px !important;\n    font-weight: 500 !important;\n    color: #1E293B !important;\n}\n.btn-add-cart {\n    min-width: 0 !important;\n    height: 44px !important;\n    border-radius: 8px !important;\n    border: 1px solid #CBD5E1 !important;\n    background: #FFFFFF !important;\n    color: #1E293B !important;\n    font-size: 14px !important;\n    font-weight: 500 !important;\n    letter-spacing: 0.01em !important;\n}\n.btn-add-cart:hover {\n    background: #FEFCE8 !important;\n    border-color: #EAB308 !important;\n    color: #78350F !important;\n}\n\n.buy-action-grid {\n    display: grid !important;\n    grid-template-columns: auto 1fr !important;\n    gap: 10px !important;\n    margin-bottom: 1.25rem !important;\n}\n@media (min-width: 640px) {\n    .buy-action-grid { grid-template-columns: 1fr 1.8fr !important; }\n}\n.btn-wa-contact {\n    height: 46px !important;\n    padding: 0 16px !important;\n    border-radius: 8px !important;\n    background: #F0FDF4 !important;\n    color: #15803D !important;\n    border: 1px solid #BBF7D0 !important;\n    font-size: 14px !important;\n    font-weight: 500 !important;\n}\n.btn-wa-contact:hover {\n    background: #DCFCE7 !important;\n}\n.btn-buy-now {\n    height: 46px !important;\n    border-radius: 8px !important;\n    background: var(--bk-gold-grad, linear-gradient(135deg, #FEF08A 0%, #FACC15 52%, #F59E0B 100%)) !important;\n    color: #1C1917 !important;\n    border: 1px solid #EAB308 !important;\n    font-size: 15px !important;\n    font-weight: 600 !important;\n    letter-spacing: 0.01em !important;\n    transform: none !important;\n}\n.btn-buy-now:hover {\n    background: var(--bk-gold-grad-hover, linear-gradient(135deg, #FDE047 0%, #EAB308 55%, #D97706 100%)) !important;\n}\n\n/* Calm & Minimal Offer Timer Box */\n.fomo-offer-box {\n    background: #FFFDF7 !important;\n    border: 1px solid #FDE68A !important;\n    border-radius: 10px !important;\n    padding: 14px 12px !important;\n    gap: 10px !important;\n}\n.fomo-offer-text {\n    font-size: 13px !important;\n    font-weight: 500 !important;\n    color: #78350F !important;\n}\n.fomo-time-block {\n    border-radius: 6px !important;\n    border: 1px solid #FDE68A !important;\n    font-size: 11px !important;\n    font-weight: 400 !important;\n    color: #78350F !important;\n}\n.fomo-time-block b {\n    font-weight: 600 !important;\n    font-size: 13px !important;\n    color: #92400E !important;\n}\n\n/* Clean Description Tabs & Comfortable Reading Typography */\n.tab-headers {\n    gap: 1.5rem !important;\n    overflow-x: auto !important;\n    scrollbar-width: none !important;\n    white-space: nowrap !important;\n    margin-bottom: 1.25rem !important;\n}\n.tab-headers::-webkit-scrollbar { display: none; }\n.tab-head {\n    font-size: 15px !important;\n    font-weight: 500 !important;\n    color: #64748B !important;\n    padding-bottom: 10px !important;\n    border-bottom-width: 2px !important;\n}\n.tab-head.active {\n    color: #0F172A !important;\n    border-bottom-color: #EAB308 !important;\n    font-weight: 600 !important;\n}\n\n#rendered-full-desc,\n#rendered-specs,\n.tab-body p,\n.tab-body li {\n    font-size: 15px !important;\n    font-weight: 400 !important;\n    color: #334155 !important;\n    line-height: 1.85 !important;\n}\n#rendered-full-desc h2,\n#rendered-full-desc h3,\n#rendered-specs h2,\n#rendered-specs h3 {\n    font-size: 16.5px !important;\n    font-weight: 600 !important;\n    color: #1E293B !important;\n    border-left: 3px solid #EAB308 !important;\n}\n.product-short-desc ul li,\n#rendered-full-desc ul li,\n#rendered-specs ul li {\n    font-weight: 400 !important;\n    color: #334155 !important;\n}\n\n/* Softened Review Summary & Related Section */\n.review-static-ui {\n    border-top: 1px solid #F1F5F9 !important;\n    padding-top: 1.25rem !important;\n}\n.review-header h3 {\n    font-size: 17px !important;\n    font-weight: 500 !important;\n    color: #1E293B !important;\n}\n.write-review-btn {\n    border-radius: 6px !important;\n    border: 1px solid #CBD5E1 !important;\n    color: #334155 !important;\n    font-size: 12.5px !important;\n    font-weight: 500 !important;\n    text-transform: none !important;\n    letter-spacing: 0 !important;\n}\n.write-review-btn:hover {\n    background: #FEFCE8 !important;\n    border-color: #EAB308 !important;\n    color: #78350F !important;\n}\n.review-score-big {\n    font-size: 48px !important;\n    font-weight: 500 !important;\n    color: #1E293B !important;\n}\n.bar-row {\n    font-weight: 400 !important;\n    color: #475569 !important;\n}\n.related-bottom-title {\n    font-size: 18px !important;\n    font-weight: 600 !important;\n    color: #1E293B !important;\n    border-left: 3px solid #EAB308 !important;\n}\n\n/* Mobile Floating Bottom Buy Bar (Clean & Soft) */\n@media (max-width: 768px) {\n    .mobile-floating-bar {\n        background: rgba(255, 255, 255, 0.96) !important;\n        backdrop-filter: blur(8px) !important;\n        border-top: 1px solid #EAECEF !important;\n        padding: 8px 12px !important;\n    }\n    .mfb-info h4 {\n        font-weight: 500 !important;\n        color: #1E293B !important;\n    }\n    .mfb-info span {\n        font-weight: 600 !important;\n        color: #92400E !important;\n    }\n    .mfb-wa {\n        border-radius: 8px !important;\n        background: #F0FDF4 !important;\n        color: #15803D !important;\n        border: 1px solid #BBF7D0 !important;\n    }\n    .mfb-buy {\n        border-radius: 8px !important;\n        background: var(--bk-gold-grad, linear-gradient(135deg, #FEF08A 0%, #FACC15 52%, #F59E0B 100%)) !important;\n        color: #1C1917 !important;\n        border: 1px solid #EAB308 !important;\n        font-weight: 600 !important;\n        text-transform: none !important;\n    }\n}\n",/*CSS:bk-ui-refinements*/"/* 1. Strict Single-Line Currency & Price (Kills <br> & line breaks everywhere) */\n#mfb-price, .eco-price-new, .eco-price-old, .new-p, .old-p,\n.chk-item-price, .chk-total-val, .eco-pricing-row, .product-pricing {\n    display: inline-flex !important;\n    align-items: baseline !important;\n    flex-wrap: nowrap !important;\n    white-space: nowrap !important;\n    word-break: keep-all !important;\n    overflow-wrap: normal !important;\n}\n#mfb-price *, .eco-price-new *, .eco-price-old *, .new-p *, .old-p *,\n.chk-item-price *, .chk-total-val * {\n    display: inline !important;\n    white-space: nowrap !important;\n    word-break: keep-all !important;\n    float: none !important;\n    width: auto !important;\n    margin: 0 !important;\n    padding: 0 !important;\n}\n#mfb-price br, .eco-price-new br, .eco-price-old br, .new-p br, .old-p br,\n.chk-item-price br, .chk-total-val br {\n    display: none !important;\n}\n\n/* Mobile Floating Bar Compact Single-Line Layout */\n.mobile-floating-bar {\n    display: flex !important;\n    align-items: center !important;\n    justify-content: space-between !important;\n    gap: 8px !important;\n    padding: 7px 10px !important;\n}\n.mfb-left {\n    display: flex !important;\n    align-items: center !important;\n    gap: 8px !important;\n    flex: 1 1 auto !important;\n    min-width: 0 !important;\n}\n.mfb-left img {\n    width: 38px !important;\n    height: 38px !important;\n    object-fit: cover !important;\n    flex-shrink: 0 !important;\n    border-radius: 4px !important;\n}\n.mfb-info {\n    display: flex !important;\n    flex-direction: column !important;\n    align-items: flex-start !important;\n    justify-content: center !important;\n    min-width: 0 !important;\n    flex: 1 1 auto !important;\n}\n#mfb-title {\n    width: 100% !important;\n    white-space: nowrap !important;\n    overflow: hidden !important;\n    text-overflow: ellipsis !important;\n    font-size: 12px !important;\n    line-height: 1.25 !important;\n    margin: 0 0 2px 0 !important;\n}\n#mfb-price {\n    display: inline-block !important;\n    font-size: 14px !important;\n    font-weight: 800 !important;\n    line-height: 1.2 !important;\n}\n.mfb-right {\n    display: flex !important;\n    align-items: center !important;\n    gap: 6px !important;\n    flex: 0 0 auto !important;\n}\n.mfb-btn {\n    white-space: nowrap !important;\n    border-radius: 5px !important;\n    height: 36px !important;\n    padding: 0 12px !important;\n    font-size: 12.5px !important;\n}\n\n/* 2. Minimal Top Spacing Between Header/Category Bar & Product Image */\n.bk-catbar {\n    margin-bottom: 0 !important;\n}\n.single-post-wrapper {\n    padding-top: 6px !important;\n    margin-top: 0 !important;\n}\n.single-post-flex,\n.single-main-col,\n.product-page-layout,\n.product-gallery {\n    padding-top: 0 !important;\n    margin-top: 0 !important;\n}\n.breadcrumb {\n    display: inline-flex !important;\n    align-items: center !important;\n    gap: 6px !important;\n    font-size: 11.5px !important;\n    color: #64748b !important;\n    background: #f8fafc !important;\n    border: 1px solid #e2e8f0 !important;\n    border-radius: 4px !important;\n    padding: 4px 10px !important;\n    margin: 0 0 10px 0 !important;\n    line-height: 1.2 !important;\n}\n.breadcrumb a {\n    color: #334155 !important;\n    font-weight: 600 !important;\n    text-decoration: none !important;\n}\n.breadcrumb i {\n    font-size: 9.5px !important;\n    color: #94a3b8 !important;\n}\n\n/* 3. Order / Checkout Modal: Full-Wide Single Box, Narrow Margin, Zero Nested Boxes */\n#tepCheckoutOverlay {\n    padding: 6px !important;\n    align-items: flex-start !important;\n}\n#ecoCheckoutWrap.chk-container {\n    width: 100% !important;\n    max-width: 780px !important;\n    margin: 0 auto !important;\n    border-radius: 6px !important;\n    background: #ffffff !important;\n    border: 1px solid #e2e8f0 !important;\n    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.12) !important;\n    overflow: hidden !important;\n}\n#ecoCheckoutWrap .chk-header {\n    padding: 12px 14px !important;\n    border-bottom: 1px solid #f1f5f9 !important;\n    background: #ffffff !important;\n}\n#ecoCheckoutWrap #chkStepTitle {\n    display: flex !important;\n    align-items: center !important;\n    gap: 8px !important;\n    font-size: 15.5px !important;\n    font-weight: 800 !important;\n    color: #0f172a !important;\n    margin: 0 !important;\n}\n#ecoCheckoutWrap .step-num {\n    display: inline-flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    width: 22px !important;\n    height: 22px !important;\n    border-radius: 4px !important;\n    background: #0f172a !important;\n    color: #ffffff !important;\n    font-size: 12px !important;\n    font-weight: 800 !important;\n    line-height: 1 !important;\n    padding: 0 !important;\n}\n#ecoCheckoutWrap .chk-close {\n    font-size: 12px !important;\n    font-weight: 700 !important;\n    color: #475569 !important;\n    background: #f8fafc !important;\n    border: 1px solid #e2e8f0 !important;\n    border-radius: 4px !important;\n    padding: 5px 10px !important;\n}\n\n/* Strip All Nested Boxes Inside Step 1 */\n#chkStep1 {\n    padding: 12px 14px !important;\n}\n#chkStep1 .chk-split {\n    display: flex !important;\n    align-items: flex-start !important;\n    gap: 18px !important;\n    padding: 0 !important;\n}\n#chkStep1 .chk-right,\n#chkStep1 .chk-left {\n    background: transparent !important;\n    border: none !important;\n    border-radius: 0 !important;\n    box-shadow: none !important;\n    padding: 0 !important;\n}\n#chkStep1 .chk-right {\n    flex: 1 1 56% !important;\n}\n#chkStep1 .chk-left {\n    flex: 1 1 44% !important;\n    border-left: 1px solid #f1f5f9 !important;\n    padding-left: 16px !important;\n}\n#chkStep1 .chk-right .chk-form-title {\n    font-size: 14.5px !important;\n    font-weight: 800 !important;\n    color: #0f172a !important;\n    border-bottom: none !important;\n    padding-bottom: 0 !important;\n    margin-bottom: 10px !important;\n}\n#chkStep1 .chk-input-group {\n    margin-bottom: 10px !important;\n}\n#chkStep1 .chk-input-group label {\n    font-size: 12px !important;\n    font-weight: 700 !important;\n    color: #334155 !important;\n    margin-bottom: 4px !important;\n}\n#chkStep1 .chk-input-group input {\n    height: 40px !important;\n    border: 1px solid #cbd5e1 !important;\n    border-radius: 5px !important;\n    font-size: 13.5px !important;\n    padding: 0 11px !important;\n    background: #ffffff !important;\n}\n#chkStep1 .chk-input-group input:focus {\n    border-color: #0f172a !important;\n    box-shadow: none !important;\n    outline: none !important;\n}\n#chkStep1 .chk-btn {\n    height: 42px !important;\n    border-radius: 5px !important;\n    font-size: 14px !important;\n    margin-top: 8px !important;\n}\n\n/* Flat Minimal Order Summary (No Inner Box Borders) */\n#chkStep1 .chk-item-row {\n    background: transparent !important;\n    border: none !important;\n    border-bottom: 1px solid #f1f5f9 !important;\n    border-radius: 0 !important;\n    padding: 4px 0 10px 0 !important;\n    margin-bottom: 8px !important;\n    gap: 10px !important;\n}\n#chkStep1 .chk-item-img {\n    width: 42px !important;\n    height: 42px !important;\n    border-radius: 4px !important;\n    border: 1px solid #f1f5f9 !important;\n}\n#chkStep1 .chk-qty-wrap {\n    border: 1px solid #e2e8f0 !important;\n    border-radius: 4px !important;\n    height: 28px !important;\n}\n#chkStep1 .cross-sell-box {\n    background: #f8fafc !important;\n    border: none !important;\n    border-radius: 4px !important;\n    margin-bottom: 8px !important;\n}\n#chkStep1 .cs-header {\n    padding: 8px 10px !important;\n    font-size: 12px !important;\n}\n#chkStep1 .chk-breakdown {\n    padding: 6px 0 !important;\n    font-size: 12.5px !important;\n}\n#chkStep1 .chk-code-links {\n    display: flex !important;\n    flex-direction: row !important;\n    flex-wrap: nowrap !important;\n    align-items: center !important;\n    justify-content: space-between !important;\n    gap: 8px !important;\n    width: 100% !important;\n    border-top: 1px solid #f1f5f9 !important;\n    padding-top: 8px !important;\n    margin-top: 6px !important;\n}\n#chkStep1 .chk-code-links .chk-promo-btn {\n    display: inline-flex !important;\n    flex-direction: row !important;\n    flex-wrap: nowrap !important;\n    align-items: center !important;\n    white-space: nowrap !important;\n    word-break: keep-all !important;\n    width: auto !important;\n    flex: 0 0 auto !important;\n    gap: 5px !important;\n    font-size: clamp(11px, 3vw, 12.5px) !important;\n    padding: 4px 2px !important;\n    margin: 0 !important;\n}\n#chkStep1 .chk-code-links .chk-promo-btn i,\n#chkStep1 .chk-code-links .chk-promo-btn span {\n    display: inline-flex !important;\n    align-items: center !important;\n    white-space: nowrap !important;\n}\n#chkStep1 .chk-total-row {\n    border-top: 1px solid #e2e8f0 !important;\n    padding-top: 8px !important;\n    margin-top: 8px !important;\n}\n\n@media (max-width: 768px) {\n    #tepCheckoutOverlay {\n        padding: 4px !important;\n    }\n    #chkStep1 {\n        padding: 12px !important;\n    }\n    #chkStep1 .chk-split {\n        flex-direction: column !important;\n        gap: 14px !important;\n    }\n    #chkStep1 .chk-right,\n    #chkStep1 .chk-left {\n        width: 100% !important;\n        flex: 1 1 100% !important;\n        border-left: none !important;\n        padding-left: 0 !important;\n    }\n    #chkStep1 .chk-left {\n        border-top: 1px solid #e2e8f0 !important;\n        padding-top: 12px !important;\n    }\n}\n\n/* 4. Join Community Box: Minimal Black & White Buttons */\n.community-join-wrapper {\n    background: #ffffff !important;\n    border: 1px solid #e2e8f0 !important;\n    border-left: 1px solid #e2e8f0 !important;\n    border-radius: 6px !important;\n    padding: 16px !important;\n    text-align: center !important;\n}\n.community-title {\n    font-size: 16px !important;\n    font-weight: 800 !important;\n    color: #0f172a !important;\n    margin: 0 0 4px 0 !important;\n}\n.community-desc {\n    font-size: 12.5px !important;\n    color: #64748b !important;\n    margin: 0 0 12px 0 !important;\n}\n.community-buttons {\n    display: flex !important;\n    flex-wrap: wrap !important;\n    justify-content: center !important;\n    gap: 8px !important;\n}\n.community-buttons .btn-join,\n.community-buttons .btn-join.fb-join,\n.community-buttons .btn-join.tg-join,\n.community-buttons .btn-join.wa-join {\n    background: #ffffff !important;\n    color: #0f172a !important;\n    border: 1.5px solid #0f172a !important;\n    border-radius: 5px !important;\n    padding: 7px 14px !important;\n    font-size: 12.5px !important;\n    font-weight: 700 !important;\n    box-shadow: none !important;\n}\n.community-buttons .btn-join i {\n    color: #0f172a !important;\n}\n.community-buttons .btn-join:hover,\n.community-buttons .btn-join.fb-join:hover,\n.community-buttons .btn-join.tg-join:hover,\n.community-buttons .btn-join.wa-join:hover {\n    background: #0f172a !important;\n    color: #ffffff !important;\n}\n.community-buttons .btn-join:hover i {\n    color: #ffffff !important;\n}",/*CSS:bk-premium-cards-variants-footer*/"/* =========================================================\n   1. FLAT MINIMAL PRODUCT CARDS (ZERO SHADOW, ZERO HOVER EFFECT, LARGER IMAGE)\n   ========================================================= */\n.eco-grid-layout {\n    display: grid !important;\n    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;\n    gap: 8px !important;\n}\n@media (max-width: 1100px) {\n    .eco-grid-layout { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 8px !important; }\n}\n@media (max-width: 640px) {\n    .eco-grid-layout { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 6px !important; }\n}\n\n.eco-product-card,\n.eco-product-card:hover {\n    position: relative !important;\n    display: flex !important;\n    flex-direction: column !important;\n    background: #ffffff !important;\n    border: 1px solid #eeeeee !important;\n    border-radius: 4px !important;\n    overflow: hidden !important;\n    box-shadow: none !important;\n    transform: none !important;\n    transition: none !important;\n}\n\n/* Maximized 1:1 Edge-to-Edge Product Image */\n.eco-product-card .eco-img-wrap {\n    position: relative !important;\n    display: block !important;\n    width: 100% !important;\n    aspect-ratio: 1 / 1 !important;\n    background: #fafafa !important;\n    overflow: hidden !important;\n    margin: 0 !important;\n    padding: 0 !important;\n}\n.eco-product-card .eco-img-wrap img,\n.eco-product-card:hover .eco-img-wrap img {\n    width: 100% !important;\n    height: 100% !important;\n    object-fit: cover !important;\n    transform: none !important;\n    transition: none !important;\n}\n\n.eco-product-card .eco-badge {\n    position: absolute !important;\n    top: 6px !important;\n    left: 6px !important;\n    padding: 3px 6px !important;\n    border-radius: 3px !important;\n    font-size: 9.5px !important;\n    font-weight: 700 !important;\n    letter-spacing: 0.3px !important;\n    text-transform: uppercase !important;\n    line-height: 1 !important;\n    box-shadow: none !important;\n}\n.eco-product-card .eco-badge.eco-sale { background: #0f172a !important; color: #ffffff !important; }\n.eco-product-card .eco-badge.eco-hot { background: #0d6e4c !important; color: #ffffff !important; }\n\n.eco-product-card .eco-wishlist,\n.eco-product-card .eco-wishlist:hover {\n    position: absolute !important;\n    top: 6px !important;\n    right: 6px !important;\n    width: 24px !important;\n    height: 24px !important;\n    border-radius: 50% !important;\n    background: rgba(255, 255, 255, 0.85) !important;\n    border: none !important;\n    box-shadow: none !important;\n    backdrop-filter: none !important;\n    display: flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    font-size: 12px !important;\n    color: #475569 !important;\n    cursor: pointer !important;\n    z-index: 2 !important;\n    transform: none !important;\n    transition: none !important;\n}\n.eco-product-card .eco-wishlist.fas {\n    color: #e11d48 !important;\n}\n\n/* Tight Compact Title & Pricing Spacing */\n.eco-product-card .eco-info {\n    display: flex !important;\n    flex-direction: column !important;\n    justify-content: flex-start !important;\n    flex: 1 1 auto !important;\n    padding: 6px 7px 7px 7px !important;\n    margin: 0 !important;\n    gap: 2px !important;\n}\n.eco-product-card .eco-info > a {\n    text-decoration: none !important;\n    margin: 0 !important;\n    padding: 0 !important;\n}\n.eco-product-card .eco-title,\n.eco-product-card:hover .eco-title {\n    font-size: 13px !important;\n    font-weight: 500 !important;\n    color: #0f172a !important;\n    line-height: 1.28 !important;\n    margin: 0 !important;\n    padding: 0 !important;\n    min-height: 0 !important;\n    display: -webkit-box !important;\n    -webkit-line-clamp: 2 !important;\n    -webkit-box-orient: vertical !important;\n    overflow: hidden !important;\n    transition: none !important;\n}\n\n.eco-product-card .eco-pricing-row {\n    display: flex !important;\n    align-items: baseline !important;\n    flex-wrap: nowrap !important;\n    gap: 5px !important;\n    margin: 1px 0 0 0 !important;\n    padding: 0 !important;\n}\n.eco-product-card .eco-price-new {\n    font-size: 15px !important;\n    font-weight: 800 !important;\n    color: #0d6e4c !important;\n}\n.eco-product-card .eco-price-old {\n    font-size: 11.5px !important;\n    font-weight: 400 !important;\n    color: #94a3b8 !important;\n    text-decoration: line-through !important;\n}\n\n.eco-product-card .eco-rating-row {\n    display: flex !important;\n    align-items: center !important;\n    justify-content: flex-start !important;\n    gap: 5px !important;\n    margin: 1px 0 0 0 !important;\n    padding: 0 !important;\n    font-size: 11px !important;\n    color: #64748b !important;\n}\n.eco-product-card .eco-stars {\n    display: inline-flex !important;\n    align-items: center !important;\n    gap: 1.5px !important;\n    color: #f59e0b !important;\n    font-size: 10px !important;\n}\n.eco-product-card .eco-sold-count {\n    font-size: 11px !important;\n    font-weight: 500 !important;\n    color: #64748b !important;\n}\n\n/* =========================================================\n   2. CLEAN & LARGE SIZE / VARIANT SELECTOR\n   ========================================================= */\n#dynamic-variants-container {\n    margin: 14px 0 16px 0 !important;\n    padding: 12px 0 !important;\n    border-top: 1px solid #f1f5f9 !important;\n    border-bottom: 1px solid #f1f5f9 !important;\n}\n#selected-variant-label,\n.variant-label {\n    display: block !important;\n    font-size: 13px !important;\n    font-weight: 700 !important;\n    color: #0f172a !important;\n    margin-bottom: 10px !important;\n}\n#rendered-size-options,\n.size-options {\n    display: flex !important;\n    flex-wrap: wrap !important;\n    align-items: center !important;\n    gap: 9px !important;\n}\n#rendered-size-options > *,\n.size-options > * {\n    display: inline-flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    min-width: 58px !important;\n    height: 44px !important;\n    padding: 0 18px !important;\n    margin: 0 !important;\n    background: #ffffff !important;\n    color: #0f172a !important;\n    border: 1.5px solid #cbd5e1 !important;\n    border-radius: 6px !important;\n    font-size: 14px !important;\n    font-weight: 700 !important;\n    cursor: pointer !important;\n    box-shadow: none !important;\n}\n#rendered-size-options > *.active,\n#rendered-size-options > *.selected,\n#rendered-size-options > *[aria-checked=\"true\"],\n.size-options > *.active,\n.size-options > *.selected {\n    background: #0f172a !important;\n    color: #ffffff !important;\n    border-color: #0f172a !important;\n}\n\n/* =========================================================\n   3. ULTRA-MINIMAL TEXT-ONLY NO-WRAP FOOTER (ZERO SHAPES/BOXES)\n   ========================================================= */\n.bk-text-footer {\n    background: #ffffff !important;\n    color: #475569 !important;\n    border-top: 1px solid #eaeaea !important;\n    padding: 26px 0 20px 0 !important;\n    margin-top: 28px !important;\n}\n.bk-text-footer,\n.bk-text-footer * {\n    white-space: nowrap !important;\n    box-shadow: none !important;\n}\n.bk-tf-grid {\n    display: grid !important;\n    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;\n    gap: 20px !important;\n    padding-bottom: 20px !important;\n    border-bottom: 1px solid #f1f5f9 !important;\n}\n.bk-tf-col {\n    display: flex !important;\n    flex-direction: column !important;\n    align-items: flex-start !important;\n    gap: 7px !important;\n    min-width: 0 !important;\n}\n.bk-tf-col h4 {\n    font-size: 12px !important;\n    font-weight: 700 !important;\n    color: #0f172a !important;\n    text-transform: uppercase !important;\n    letter-spacing: 0.4px !important;\n    margin: 0 0 3px 0 !important;\n    padding: 0 !important;\n    background: none !important;\n    border: none !important;\n}\n.bk-tf-col a,\n.bk-tf-pay-text {\n    display: inline-block !important;\n    font-size: 12.5px !important;\n    font-weight: 400 !important;\n    color: #64748b !important;\n    text-decoration: none !important;\n    background: none !important;\n    border: none !important;\n    padding: 0 !important;\n    margin: 0 !important;\n    max-width: 100% !important;\n    overflow: hidden !important;\n    text-overflow: ellipsis !important;\n}\n.bk-tf-col a:hover {\n    color: #0f172a !important;\n}\n.bk-tf-bottom {\n    display: flex !important;\n    align-items: center !important;\n    justify-content: space-between !important;\n    gap: 12px !important;\n    padding-top: 14px !important;\n    font-size: 12px !important;\n    color: #94a3b8 !important;\n}\n\n/* =========================================================\n   4. DESKTOP FOOTER PADDING FIX & MOBILE-ONLY STICKY BAR\n   ========================================================= */\n@media (min-width: 769px) {\n    html,\n    body,\n    .site-wrapper,\n    .main-wrapper,\n    .single-post-wrapper {\n        padding-bottom: 0 !important;\n        margin-bottom: 0 !important;\n    }\n    .site-footer,\n    .bk-text-footer {\n        padding-top: 20px !important;\n        padding-bottom: 14px !important;\n        margin-bottom: 0 !important;\n    }\n    .bk-tf-grid {\n        padding-bottom: 14px !important;\n    }\n    .bk-tf-bottom {\n        padding-top: 10px !important;\n    }\n\n    /* Hide Mobile Fixed Bottom Buy Bar & Bottom Spacer on Desktop */\n    .bk-mobile-only-bar,\n    .mobile-fixed-bar,\n    .mobile-bottom-bar,\n    .mobile-bottom-nav,\n    .mobile-sticky-bar,\n    .sticky-bottom-bar,\n    .product-sticky-bar,\n    .mfb-bar,\n    .mfb-wrap,\n    .mfb-container,\n    #mobileFixedBar,\n    #mobileBottomNav {\n        display: none !important;\n        visibility: hidden !important;\n        height: 0 !important;\n        overflow: hidden !important;\n        opacity: 0 !important;\n        pointer-events: none !important;\n    }\n}\n\n@media (max-width: 768px) {\n    .bk-tf-grid {\n        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n        gap: 18px 14px !important;\n    }\n    .bk-text-footer {\n        padding-bottom: 68px !important;\n    }\n}",/*CSS:tooltip*/"                .post-body a.b-tooltip-container { position: relative; display: inline-block; }\n                .post-body a.b-tooltip-container .b-tooltip { display: block !important; position: absolute; top: 100%; left: 50%; transform: translate(-20%, 1px); visibility: hidden; opacity: 0; z-index: 1; transition: opacity 0.2s ease-in-out; }\n                .post-body a.b-tooltip-container .b-tooltip iframe { width: 200px; height: 198px; max-width: none; border: none; border-radius: 20px; box-shadow: 1px 1px 3px 1px rgba(0, 0, 0, 0.2); }\n                @media (hover: hover) { .post-body a.b-tooltip-container:hover .b-tooltip { visibility: visible; opacity: 1; } }\n              ",/*CSS:bk-no-scrollbar-fix*/"  \n  /* Lock Background Page Scroll When Order Modal is Open */\n  html.bk-modal-open,\n  body.bk-modal-open {\n      overflow: hidden !important;\n      height: 100% !important;\n  }\n\n  /* Single Scroll Layer & Zero Visible Scrollbar on Order Page */\n  #tepCheckoutOverlay {\n      overflow-y: auto !important;\n      overflow-x: hidden !important;\n      scrollbar-width: none !important;\n      -ms-overflow-style: none !important;\n  }\n  #tepCheckoutOverlay::-webkit-scrollbar,\n  #ecoCheckoutWrap::-webkit-scrollbar,\n  #ecoCheckoutWrap *::-webkit-scrollbar {\n      display: none !important;\n      width: 0 !important;\n      height: 0 !important;\n      background: transparent !important;\n  }\n  #ecoCheckoutWrap,\n  #ecoCheckoutWrap .chk-step,\n  #ecoCheckoutWrap .chk-split,\n  #ecoCheckoutWrap .chk-left,\n  #ecoCheckoutWrap .chk-right {\n      max-height: none !important;\n      height: auto !important;\n      overflow: visible !important;\n      scrollbar-width: none !important;\n      -ms-overflow-style: none !important;\n  }\n\n  /* Premium Action Icons */\n  .btn-add-cart, .btn-buy-now, .btn-wa-contact, .mfb-btn {\n      display: inline-flex !important;\n      align-items: center !important;\n      justify-content: center !important;\n      gap: 7px !important;\n  }\n\n  /* Smooth 3-4 Line Collapsible Description */\n  .bk-desc-collapse {\n      position: relative !important;\n      overflow: hidden !important;\n      max-height: 92px;\n      transition: max-height 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;\n  }\n  .bk-desc-collapse.is-expanded { max-height: 1600px; }\n  .bk-desc-collapse.no-collapse { max-height: none !important; }\n  .bk-desc-fade {\n      position: absolute !important;\n      left: 0; right: 0; bottom: 0;\n      height: 44px;\n      background: linear-gradient(to bottom, rgba(255,255,255,0), #ffffff 95%);\n      pointer-events: none;\n      transition: opacity 0.3s ease;\n  }\n  .bk-desc-collapse.is-expanded .bk-desc-fade,\n  .bk-desc-collapse.no-collapse .bk-desc-fade { opacity: 0 !important; }\n  .bk-desc-toggle-btn {\n      display: none;\n      align-items: center;\n      justify-content: center;\n      gap: 6px;\n      width: 100%;\n      margin-top: 10px;\n      padding: 8px 14px;\n      background: #f8fafc;\n      color: #0f172a;\n      border: 1px solid #e2e8f0;\n      border-radius: 5px;\n      font-size: 12.5px;\n      font-weight: 700;\n      cursor: pointer;\n  }\n  .bk-desc-toggle-btn:hover { background: #0f172a; color: #fff; border-color: #0f172a; }\n\n  /* Step 2 Passed Customer Bar */\n  .bk-passed-info-bar {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      flex-wrap: wrap;\n      gap: 6px;\n      background: #f8fafc;\n      border: 1px solid #e2e8f0;\n      border-radius: 5px;\n      padding: 8px 12px;\n      margin-bottom: 12px;\n      font-size: 12px;\n      color: #334155;\n      text-align: left;\n  }\n\n  /* Reviews Tab Demo Cards & See More -> Log in to View */\n  .bk-demo-reviews-wrap {\n      margin-top: 6px;\n  }\n  .bk-see-more-reviews-btn {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      gap: 7px;\n      width: 100%;\n      margin-top: 14px;\n      padding: 10px 16px;\n      background: #ffffff;\n      color: #0f172a;\n      border: 1.5px solid #0f172a;\n      border-radius: 5px;\n      font-size: 13px;\n      font-weight: 700;\n      cursor: pointer;\n      transition: all 0.2s ease;\n  }\n  .bk-see-more-reviews-btn:hover {\n      background: #0f172a;\n      color: #ffffff;\n  }\n  .bk-login-gate-box {\n      display: none;\n      align-items: center;\n      justify-content: space-between;\n      flex-wrap: wrap;\n      gap: 10px;\n      margin-top: 14px;\n      padding: 12px 14px;\n      background: #f8fafc;\n      border: 1px solid #cbd5e1;\n      border-radius: 6px;\n  }\n  .bk-login-gate-text {\n      display: flex;\n      align-items: center;\n      gap: 8px;\n      font-size: 13px;\n      font-weight: 700;\n      color: #1e293b;\n  }\n  .bk-login-gate-btn {\n      display: inline-flex;\n      align-items: center;\n      gap: 6px;\n      padding: 7px 14px;\n      background: #0f172a;\n      color: #ffffff;\n      border: none;\n      border-radius: 5px;\n      font-size: 12.5px;\n      font-weight: 700;\n      cursor: pointer;\n      white-space: nowrap;\n  }\n  \n  ",/*CSS:bk-v2-teplive-updates*/"\n/* ===== Buykori v2 (2026-12-28): Teplive updates ported, bk-v2 namespace ===== */\nhtml,body{overflow-x:clip}\n.bk-v2-breadcrumb{max-width:1240px;margin:14px auto 4px;padding:0 16px;font-size:14px;color:#64748B}\n.bk-v2-breadcrumb ol{list-style:none;display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0}\n.bk-v2-breadcrumb li{display:flex;align-items:center;gap:6px;min-width:0}\n.bk-v2-breadcrumb a{color:#0D6E4C;font-weight:600;text-decoration:none}\n.bk-v2-breadcrumb [aria-current]{color:#0F172A;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:46vw}\n.bk-v2-share{display:flex;flex-wrap:wrap;align-items:center;gap:8px;max-width:1240px;margin:18px auto;padding:0 16px}\n.bk-v2-share-title{font-weight:800;color:#0F172A;margin-right:2px}\n.bk-v2-share-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1px solid #E2E8F0;background:#fff;color:#0F172A;font-weight:700;font-size:14px;text-decoration:none;cursor:pointer}\n.bk-v2-share-btn:hover{border-color:#0D6E4C;color:#0D6E4C}\n.bk-404-wrap{max-width:1120px;margin:28px auto 40px;padding:0 14px;color:#0F172A}\n.bk-404-hero{background:#fff;border:1px solid #EAECEF;border-radius:8px;padding:32px 20px;text-align:center}\n.bk-404-code{display:inline-block;font-size:13px;font-weight:700;letter-spacing:.08em;color:#DC2626;background:#FEF2F2;border:1px solid #FECACA;padding:4px 12px;border-radius:999px;margin-bottom:10px}\n.bk-404-title{font-size:clamp(28px,4.5vw,42px);font-weight:800;line-height:1.25;margin:0 0 10px}\n.bk-404-desc{font-size:17px;color:#64748B;max-width:620px;margin:0 auto 22px;line-height:1.6}\n.bk-404-search{display:flex;max-width:520px;margin:0 auto 18px;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;background:#fff}\n.bk-404-search input{flex:1;min-width:0;border:0;padding:12px 14px;font-size:16px;color:#0F172A}\n.bk-404-search button{border:0;background:#0D6E4C;color:#fff;padding:0 22px;font-size:16px;font-weight:700;white-space:nowrap;cursor:pointer}\n.bk-404-cats{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:0 0 20px}\n.bk-404-cat{padding:8px 16px;border-radius:999px;font-size:15px;font-weight:700;color:#0F172A;background:#F1F5F9;border:1px solid #E2E8F0;text-decoration:none}\n.bk-404-cat:hover{background:#0D6E4C;color:#fff;border-color:#0D6E4C}\n.bk-404-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}\n.bk-404-btn{display:inline-flex;align-items:center;gap:8px;padding:11px 24px;border-radius:8px;background:#0D6E4C;color:#fff;font-size:16px;font-weight:700;text-decoration:none}\n.bk-404-btn.bk-404-btn-alt{background:#B45309}\n.bk-404-recent{margin-top:28px}\n.bk-cat-section{margin-top:26px}\n.bk-empty-state{grid-column:1/-1;text-align:center;padding:36px 16px;color:#475569}\n.bk-empty-state h2{color:#0F172A;margin:0 0 8px}\n.bk-empty-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:16px}\n.bk-takeaway{background:#FEFCE8;border:1px solid #FDE047;border-left:4px solid #EAB308;border-radius:8px;padding:14px 16px;margin:16px 0;line-height:1.7}\n#rendered-full-desc details,.post-body-content details{border:1px solid #E2E8F0;border-radius:8px;padding:12px 16px;margin:10px 0;background:#fff}\n#rendered-full-desc summary,.post-body-content summary{font-weight:800;cursor:pointer;color:#0F172A}\n.bk-table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:14px 0}\n.bk-table-wrap table{min-width:480px}\n.bk-v2-backtop{position:fixed;right:16px;bottom:76px;z-index:9990;width:44px;height:44px;border-radius:999px;border:1px solid #E2E8F0;background:#0D6E4C;color:#fff;font-size:18px;cursor:pointer;display:none;align-items:center;justify-content:center}\n.bk-v2-backtop.bk-show{display:inline-flex}\n@media(min-width:769px){.bk-v2-backtop{bottom:24px}}\n.bk-track-overlay{position:fixed;inset:0;z-index:9995;background:rgba(15,23,42,.55);display:none;align-items:center;justify-content:center;padding:16px}\n.bk-track-overlay.bk-open{display:flex}\n.bk-track-box{background:#fff;border-radius:12px;max-width:440px;width:100%;padding:24px;position:relative}\n.bk-track-box h2{margin:0 0 8px;color:#0F172A}\n.bk-track-box p{color:#475569;line-height:1.6}\n.bk-track-box label{font-weight:700;display:block;margin:14px 0 6px}\n.bk-track-box input{width:100%;box-sizing:border-box;padding:12px;border:1px solid #CBD5E1;border-radius:8px;font-size:16px}\n.bk-track-submit{width:100%;margin-top:14px;padding:13px;border:0;border-radius:8px;background:#25D366;color:#fff;font-weight:800;font-size:16px;cursor:pointer}\n.bk-track-close{position:absolute;top:10px;right:12px;border:0;background:none;font-size:22px;cursor:pointer;color:#64748B}\na:focus-visible,button:focus-visible,input:focus-visible,.tab-head:focus-visible,.eco-wishlist:focus-visible{outline:3px solid #0D6E4C;outline-offset:2px}\n.eco-wishlist{cursor:pointer}\n.tab-head{cursor:pointer}\n.bk-static-page .single-post-flex{grid-template-columns:1fr!important}\n@media (prefers-reduced-motion:reduce){.bk-auto-slide{transition:none!important}.ticker{animation:none!important}html{scroll-behavior:auto!important}}\n@media print{\n  .bk-header,.bk-catbar,.bk-mobile-bnav,.mobile-floating-bar,.site-footer,.bk-v2-share,.bk-v2-breadcrumb,.related-posts-bottom,.comments-section-area,.author-bio-box,.community-join-wrapper,.bk-v2-backtop,.bk-track-overlay,#cartDrawer,#wishlistDrawer,#cartOverlay,#mobile-menu,#mobileSearchBox{display:none!important}\n  body{padding-top:0!important}\n  .chk-overlay{position:static!important;background:#fff!important}\n  .chk-step{display:none!important}\n  #chkStep4.active{display:block!important}\n  .eco-receipt{border:1px solid #CBD5E1}\n}\n",/*CSS:bk-v3*/"\n/* ===== Buykori v3 CSS (2026-12-28) — 9 user fixes, last segment wins ===== */\nhtml{scrollbar-gutter:stable}\n/* 1 Breadcrumb one line, no wrap, all devices */\n.bk-v2-breadcrumb{overflow:hidden!important;max-width:100%}\n.bk-v2-breadcrumb ol{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:6px;overflow:hidden;white-space:nowrap;margin:0;padding:8px 2px;list-style:none}\n.bk-v2-breadcrumb li{display:flex;align-items:center;gap:6px;flex:0 0 auto;white-space:nowrap;min-width:0}\n.bk-v2-breadcrumb li:last-child{flex:1 1 auto;min-width:0}\n.bk-v2-breadcrumb [aria-current]{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}\n.bk-v2-breadcrumb a{white-space:nowrap}\n@media(max-width:640px){.bk-v2-breadcrumb ol{font-size:12.5px;padding:6px 12px;gap:4px}}\n/* 2 Share one line, no wrap, compact */\n.bk-v2-share{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:6px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;height:38px;padding:4px 2px!important;margin:10px 0!important;white-space:nowrap}\n.bk-v2-share::-webkit-scrollbar{display:none}\n.bk-v2-share-title{flex:0 0 auto;white-space:nowrap}\n.bk-v2-share-btn{flex:0 0 auto;white-space:nowrap;padding:6px 10px!important;line-height:1.2}\n@media(max-width:560px){.bk-v2-share .bk-share-label{display:none}.bk-v2-share-btn{padding:6px 9px!important}.bk-v2-share .bk-share-copy .bk-share-label{display:inline}}\n/* 3 Gallery smooth crossfade */\n.main-image-container{position:relative!important;aspect-ratio:1/1;overflow:hidden}\n.main-image-container img#main-product-image{width:100%;height:100%;object-fit:contain;display:block}\n#bk-main-img-next{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transform:scale(1.015);transition:opacity .9s ease,transform 1.2s ease;pointer-events:none}\n#bk-main-img-next.bk-fade-in{opacity:1;transform:scale(1)}\n.p-thumb{transition:border-color .3s ease,opacity .3s ease!important;cursor:pointer}\n.p-thumb:not(.active-thumb){opacity:.72}\n.p-thumb.active-thumb{opacity:1}\n@media(prefers-reduced-motion:reduce){#bk-main-img-next{transition:none}}\n/* 4 Placeholder image */\nimg.bk-placeholder-img{object-fit:contain!important;padding:10%!important;background:#F8FAFC;box-sizing:border-box}\n.eco-img-wrap img.bk-placeholder-img{width:100%;height:100%}\n/* 5 Skeleton geometry = live geometry, reserved space, no flip/blink */\n.bk-skel-card{display:flex;flex-direction:column;background:#fff;border:1px solid #EAECEF;border-radius:8px;overflow:hidden}\n.bk-skel-img{aspect-ratio:1/1;width:100%}\n.bk-skel-body{height:92px;box-sizing:border-box;padding:10px;display:flex;flex-direction:column;gap:8px}\n.eco-info{min-height:92px;box-sizing:border-box}\n.eco-title{min-height:2.7em}\n.bk-latest-grid,#advanced-related-posts{min-height:calc(((min(1360px,100vw - 32px) - 24px)/4 + 100px)*2 + 8px)}\n.bk-cat-section .eco-grid-layout{min-height:calc((min(1360px,100vw - 32px) - 24px)/4 + 100px)}\n@media(max-width:1100px){.bk-latest-grid,#advanced-related-posts{min-height:calc(((100vw - 32px - 16px)/3 + 100px)*3 + 16px)}.bk-cat-section .eco-grid-layout{min-height:calc(((100vw - 32px - 16px)/3 + 100px)*2 + 8px)}}\n@media(max-width:640px){.bk-latest-grid,#advanced-related-posts{min-height:calc(((100vw - 24px - 6px)/2 + 100px)*4 + 18px)}.bk-cat-section .eco-grid-layout{min-height:calc(((100vw - 24px - 6px)/2 + 100px)*2 + 6px)}}\n.bk-fade-cards .eco-product-card{animation:bkFadeIn .35s ease both}\n@keyframes bkFadeIn{from{opacity:.25}to{opacity:1}}\n@media(prefers-reduced-motion:reduce){.bk-fade-cards .eco-product-card{animation:none}}\n.bk-rel-error{grid-column:1/-1;text-align:center;color:#64748B;padding:28px 12px}\n.bk-rel-retry{margin-top:10px;border:1.5px solid #0D6E4C;color:#0D6E4C;background:#fff;border-radius:999px;padding:8px 18px;font-weight:700;cursor:pointer}\n/* 7 Hero v3 minimal premium */\n#bkAutoHero.bk-hero-v3{display:block!important;margin:14px 0 18px}\n.bk-hero-grid{display:grid;grid-template-columns:2.6fr 1fr;gap:14px;align-items:stretch}\n.bk-hero-slider{position:relative;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;box-shadow:none;background:#F8FAFC;aspect-ratio:21/9;min-height:300px}\n.bk-hero-slides,.bk-hero-slide{position:absolute;inset:0}\n.bk-hero-slide{display:flex;align-items:center;gap:20px;padding:28px 44px;opacity:0;pointer-events:none;transition:opacity .9s ease;text-decoration:none}\n.bk-hero-slide.active{opacity:1;pointer-events:auto}\n.bk-hero-slide .bk-hero-copy{flex:1 1 auto;min-width:0;color:#0F172A}\n.bk-hero-kicker{display:inline-block;background:#0D6E4C;color:#fff;font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px;margin-bottom:10px}\n.bk-hero-title{font-size:clamp(20px,3vw,34px);font-weight:800;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:0 0 8px}\n.bk-hero-price{font-size:clamp(18px,2.4vw,28px);font-weight:800;color:#0D6E4C}\n.bk-hero-old{font-size:15px;color:#94A3B8;text-decoration:line-through;margin-left:8px;font-weight:600}\n.bk-hero-cta{display:inline-block;margin-top:14px;background:#0D6E4C;color:#fff;font-weight:800;padding:11px 22px;border-radius:999px}\n.bk-hero-slide img.bk-hero-img{flex:0 0 38%;width:38%;height:100%;max-height:100%;object-fit:contain;transform:scale(1.02);transition:transform 4.5s ease}\n.bk-hero-slide.active img.bk-hero-img{transform:scale(1)}\n.bk-hero-g0{background:linear-gradient(120deg,#ECFDF5,#FEF3C7)}\n.bk-hero-g1{background:linear-gradient(120deg,#FEF3C7,#FCE7F3)}\n.bk-hero-g2{background:linear-gradient(120deg,#E0F2FE,#ECFDF5)}\n.bk-hero-g3{background:linear-gradient(120deg,#F1F5F9,#FEF3C7)}\n.bk-hero-g4{background:linear-gradient(120deg,#ECFDF5,#E0E7FF)}\n.bk-hero-skel{position:absolute;inset:0}\n.bk-hero-arrow-v3{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:38px;height:38px;border-radius:50%;border:1px solid #E2E8F0;background:rgba(255,255,255,.88);backdrop-filter:blur(6px);color:#0F172A;cursor:pointer;box-shadow:none}\n.bk-hero-prev-v3{left:10px}.bk-hero-next-v3{right:10px}\n.bk-hero-dots-v3{position:absolute;left:0;right:0;bottom:12px;z-index:3;display:flex;justify-content:center;gap:6px}\n.bk-hero-dot-v3{width:8px;height:8px;border-radius:999px;border:0;background:#CBD5E1;cursor:pointer;padding:0;transition:width .35s ease,background .35s ease}\n.bk-hero-dot-v3.active{width:26px;background:#0D6E4C}\n.bk-hero-rail{display:grid;grid-template-rows:1fr 1fr;gap:14px}\n.bk-hero-promo{display:flex;flex-direction:column;justify-content:center;gap:4px;border:1px solid #E2E8F0;border-radius:16px;padding:18px 20px;text-decoration:none;color:#0F172A;box-shadow:none;background:#fff}\n.bk-hero-promo b{font-size:18px}\n.bk-hero-promo span{color:#64748B;font-size:13.5px;line-height:1.5}\n.bk-hero-promo .bk-hero-promo-cta{color:#0D6E4C;font-weight:800;font-size:13.5px}\n.bk-hero-promo-gold{background:linear-gradient(120deg,#FFFBEB,#FEF3C7)}\n.bk-hero-promo-green{background:linear-gradient(120deg,#ECFDF5,#F0FDF4)}\n@media(max-width:900px){.bk-hero-grid{grid-template-columns:1fr}.bk-hero-slider{aspect-ratio:16/9;min-height:240px}.bk-hero-rail{grid-template-rows:none;grid-template-columns:1fr 1fr}}\n@media(max-width:560px){.bk-hero-slider{aspect-ratio:16/10;min-height:210px}.bk-hero-slide{padding:18px 34px;gap:12px}.bk-hero-slide img.bk-hero-img{flex-basis:34%;width:34%}.bk-hero-cta{padding:9px 16px;margin-top:10px}.bk-hero-promo{padding:13px 14px}.bk-hero-promo b{font-size:15px}.bk-hero-promo span{font-size:12px}}\n@media(prefers-reduced-motion:reduce){.bk-hero-slide,.bk-hero-slide img.bk-hero-img{transition:none}}\n/* 8 Search bar + search page */\n.bk-pc-search{flex:1 1 auto;min-width:0;max-width:640px;position:relative}\n.bk-pc-search form,.bk-mob-search-drawer form{display:flex;align-items:center;gap:8px;border:1.5px solid #CBD5E1;border-radius:999px;padding:4px 4px 4px 16px;background:#fff;box-shadow:none;transition:border-color .2s ease,box-shadow .2s ease;box-sizing:border-box;width:100%}\n.bk-pc-search form:focus-within,.bk-mob-search-drawer form:focus-within{border-color:#0D6E4C;box-shadow:0 0 0 4px rgba(13,110,76,.12)}\n.bk-pc-search input,.bk-mob-search-drawer input{flex:1 1 auto;min-width:0;border:0!important;outline:none!important;box-shadow:none!important;background:transparent;font-size:15px;padding:8px 2px}\n.bk-pc-search button[type=submit],.bk-mob-search-drawer .bk-ms-submit{flex:0 0 auto;border:0;background:#0D6E4C;color:#fff;font-weight:800;border-radius:999px;padding:9px 20px;cursor:pointer;box-shadow:none}\n.bk-search-suggest{position:absolute;top:calc(100% + 8px);left:0;right:0;z-index:60;background:#fff;border:1px solid #E2E8F0;border-radius:14px;padding:12px;box-shadow:none;display:none}\n.bk-search-suggest.bk-open{display:block}\n.bk-search-suggest .bk-ss-title{font-size:12px;font-weight:800;color:#64748B;margin-bottom:8px}\n.bk-search-suggest .bk-ss-chips{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:6px;scrollbar-width:none}\n.bk-search-suggest .bk-ss-chips::-webkit-scrollbar{display:none}\n.bk-ss-chip{flex:0 0 auto;border:1px solid #E2E8F0;border-radius:999px;padding:6px 12px;color:#0F172A;text-decoration:none;font-size:13px;white-space:nowrap}\n.bk-mob-search-drawer{position:relative}\n.bk-mob-search-drawer .bk-search-suggest{left:12px;right:12px}\n.bk-search-band{background:linear-gradient(120deg,#ECFDF5,#FFFBEB);border:1px solid #E2E8F0;border-radius:16px;padding:18px 20px;margin-bottom:14px;box-shadow:none}\n.bk-search-band .search-title{margin:0 0 4px;font-size:clamp(19px,3vw,26px)!important}\n.bk-search-count{color:#64748B;font-size:13.5px}\n.bk-search-chips{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:6px;margin-top:12px;scrollbar-width:none}\n.bk-search-chips::-webkit-scrollbar{display:none}\n.bk-search-toolbar{position:sticky;top:calc(var(--bk-hdr-h,56px) + var(--bk-cat-h,40px));z-index:30;display:flex;align-items:center;justify-content:space-between;gap:10px;background:#fff;border-bottom:1px solid #E2E8F0;padding:10px 2px;margin-bottom:14px;box-shadow:none}\n.bk-search-toolbar label{font-weight:700;font-size:13.5px;color:#334155;white-space:nowrap}\n.bk-search-toolbar select{border:1.5px solid #CBD5E1;border-radius:999px;padding:8px 14px;font-size:14px;background:#fff;outline:none;box-shadow:none;max-width:62vw}\n.bk-search-toolbar select:focus{border-color:#0D6E4C;box-shadow:0 0 0 4px rgba(13,110,76,.12)}\n/* 9 Checkout responsive, minimal, shadowless — kill forced heights */\n#tepCheckoutOverlay{position:fixed!important;inset:0!important;z-index:9990;display:none;align-items:center!important;justify-content:center!important;padding:16px!important;overflow-y:auto!important;background:rgba(15,23,42,.55)!important;box-sizing:border-box}\n#tepCheckoutOverlay.show{display:flex!important}\n#tepCheckoutOverlay #ecoCheckoutWrap.chk-container{width:min(1120px,96vw)!important;max-width:1120px!important;height:auto!important;min-height:0!important;max-height:calc(100dvh - 32px)!important;overflow-y:auto!important;border-radius:16px!important;border:1px solid #E2E8F0!important;background:#fff!important;box-shadow:none!important;padding:22px 26px!important;box-sizing:border-box;font-size:16px!important}\n#tepCheckoutOverlay *{box-shadow:none!important}\n#tepCheckoutOverlay .chk-header{position:sticky;top:-22px;background:#fff;z-index:5;padding:10px 0;border-bottom:1px solid #F1F5F9}\n#chkStepTitle{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#tepCheckoutOverlay .chk-close{min-height:40px}\n#tepCheckoutOverlay .chk-grid,#tepCheckoutOverlay .chk-split{display:grid!important;grid-template-columns:1.05fr .95fr!important;gap:28px!important;min-height:0!important;height:auto!important;align-items:start!important;align-content:start!important}\n#tepCheckoutOverlay .chk-grid>*,#tepCheckoutOverlay .chk-split>*{height:auto!important;min-height:0!important;justify-content:flex-start!important}\n#tepCheckoutOverlay .chk-step.active{display:block!important;height:auto!important;min-height:0!important}\n#tepCheckoutOverlay .chk-input,#tepCheckoutOverlay input,#tepCheckoutOverlay select,#tepCheckoutOverlay textarea{min-height:52px!important;font-size:16px!important;box-sizing:border-box}\n#tepCheckoutOverlay .chk-btn-main,#tepCheckoutOverlay .chk-btn,#tepCheckoutOverlay button.chk-btn-sec{min-height:54px!important}\n#tepCheckoutOverlay .pay-methods{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px!important}\n@media(max-width:900px){#tepCheckoutOverlay{align-items:flex-start!important;padding:10px!important}#tepCheckoutOverlay #ecoCheckoutWrap.chk-container{width:100%!important;max-height:calc(100dvh - 20px)!important;padding:16px!important;border-radius:14px!important}#tepCheckoutOverlay .chk-grid,#tepCheckoutOverlay .chk-split{grid-template-columns:1fr!important;gap:18px!important}#tepCheckoutOverlay .chk-header{top:-16px}}\n@media(max-width:400px){#tepCheckoutOverlay .pay-methods{gap:6px!important}#tepCheckoutOverlay .pay-option{padding:10px 4px!important;font-size:13px}}\n",/*CSS:bk-v4*/"\n/* ===== Buykori v4 CSS (2026-12-28) — user fixes, last segment wins ===== */\n/* 8 Audit: no horizontal scroll, responsive everywhere */\nhtml,body{overflow-x:clip!important;max-width:100%}\nimg{max-width:100%}\n.bk-header,.bk-catbar{max-width:100vw}\n.bk-catbar-track,#bkCatBarTrack{overflow-x:auto;scrollbar-width:none}\n#bkCatBarTrack::-webkit-scrollbar{display:none}\n.product-tabs-section .tab-heads,.product-tabs-head,.tabs-header{overflow-x:auto;flex-wrap:nowrap!important;scrollbar-width:none}\n.tab-head{white-space:nowrap;flex:0 0 auto}\n.post-body-content table,#rendered-full-desc table,#rendered-specs table{display:block;overflow-x:auto;max-width:100%}\n#cartDrawer,#wishlistDrawer,.cart-drawer,.wishlist-drawer{width:min(360px,92vw)!important;max-width:92vw}\n.bk-mobile-bnav{padding-bottom:env(safe-area-inset-bottom)}\n#ecoToast,.eco-toast{bottom:calc(76px + env(safe-area-inset-bottom))!important;max-width:92vw}\n.bk-track-box{width:min(440px,94vw)!important}\nbutton,a.bk-btn{min-height:44px}\n.bk-v2-share-btn{min-height:38px}\n@media(max-width:900px){.product-page-layout,.single-post-flex{grid-template-columns:1fr!important}.product-gallery,.product-details{min-width:0}}\n.thumbnail-gallery,#product-thumbnails{display:flex;overflow-x:auto;scrollbar-width:none;gap:8px}\n#product-thumbnails::-webkit-scrollbar{display:none}\n@media(max-width:640px){.site-footer .bk-tf-grid,.bk-tf-wrap{display:grid;grid-template-columns:1fr 1fr;gap:18px}.author-bio-box,.community-join-wrapper{flex-direction:column}}\n\n/* 1 Hero plain stock 16:9, no text, small arrows */\n#bkAutoHero.bk-hero-v4{display:block!important;margin:14px 0 18px}\n.bk-hero-v4 .bk-hero-slider-v4{position:relative;width:100%;aspect-ratio:16/9;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;box-shadow:none;background:linear-gradient(110deg,#F1F5F9 30%,#E2E8F0 50%,#F1F5F9 70%);background-size:200% 100%;animation:bkHeroShimmer 1.6s linear infinite}\n@keyframes bkHeroShimmer{to{background-position:-200% 0}}\n@media(prefers-reduced-motion:reduce){.bk-hero-v4 .bk-hero-slider-v4{animation:none}.bk-hero-slide-v4{transition:none!important}}\n.bk-hero-slide-v4{position:absolute;inset:0;display:block;opacity:0;visibility:hidden;transition:opacity .9s ease,visibility .9s;pointer-events:none}\n.bk-hero-slide-v4.active{opacity:1;visibility:visible;pointer-events:auto;z-index:1}\n.bk-hero-slide-v4 img{width:100%;height:100%;object-fit:cover;display:block}\n.bk-hero-arrow-v4{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:32px!important;height:32px!important;min-height:32px!important;border-radius:50%;border:1px solid rgba(255,255,255,.65);background:rgba(255,255,255,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#0F172A;font-size:12px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:none}\n.bk-hero-prev-v4{left:10px}.bk-hero-next-v4{right:10px}\n.bk-hero-dots-v4{position:absolute;left:0;right:0;bottom:10px;z-index:3;display:flex;justify-content:center;gap:6px}\n.bk-hero-dot-v4{width:7px;height:7px;min-height:7px;border-radius:999px;border:0;background:rgba(255,255,255,.65);padding:0;cursor:pointer;transition:width .3s ease,background .3s ease}\n.bk-hero-dot-v4.active{width:20px;background:#fff}\n@media(max-width:640px){.bk-hero-arrow-v4{width:28px!important;height:28px!important;min-height:28px!important;font-size:11px}.bk-hero-prev-v4{left:8px}.bk-hero-next-v4{right:8px}.bk-hero-v4{margin:10px 0 14px}}\n\n/* 2 Unified product card + grid everywhere (homepage popular style) */\n.eco-grid-layout{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:16px!important;width:100%;box-sizing:border-box}\n@media(max-width:1100px){.eco-grid-layout{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important}}\n@media(max-width:767px){.eco-grid-layout{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}}\n.eco-product-card{position:relative;display:flex!important;flex-direction:column;width:auto!important;min-width:0!important;max-width:100%;background:#fff;border:1px solid #EAECEF;border-radius:10px;overflow:hidden;box-sizing:border-box}\n.eco-product-card .eco-img-wrap{display:block;position:relative;aspect-ratio:1/1;width:100%;overflow:hidden;background:#F8FAFC}\n.eco-product-card .eco-img-wrap img{width:100%!important;height:100%!important;object-fit:cover;display:block}\n.eco-product-card .eco-wishlist{position:absolute;top:8px;right:8px;z-index:2;width:34px;height:34px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.92);border-radius:50%;font-size:15px;cursor:pointer}\n.eco-product-card .eco-info{padding:10px;min-height:104px;box-sizing:border-box;display:flex;flex-direction:column;gap:4px}\n.eco-product-card .eco-title{font-size:14px;line-height:1.35;font-weight:700;color:#0F172A;margin:0;min-height:2.7em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.eco-product-card .eco-pricing-row{display:flex;align-items:baseline;gap:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:22px}\n.eco-product-card .eco-price-new{font-size:16px;font-weight:800;color:#0D6E4C;white-space:nowrap}\n.eco-product-card .eco-price-old{font-size:13px;color:#94A3B8;text-decoration:line-through;white-space:nowrap}\n.eco-product-card .eco-rating-row{display:flex!important;align-items:center;gap:6px;white-space:nowrap;overflow:hidden;font-size:11px;color:#F59E0B;min-height:16px}\n.bk-skel-card{min-width:0}\n.bk-skel-body{height:104px!important}\n\n/* 3 Variant / quantity selection UI */\n.size-options{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(108px,1fr));gap:8px;width:100%;box-sizing:border-box}\n@media(max-width:480px){.size-options{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.size-btn{position:relative;display:flex!important;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;min-height:54px!important;width:100%;padding:9px 12px!important;border:1.5px solid #E2E8F0!important;border-radius:12px!important;background:#fff;color:#0F172A;cursor:pointer;text-align:left;box-sizing:border-box;transition:border-color .2s ease,background .2s ease,transform .12s ease}\n.size-btn:active{transform:scale(.98)}\n.size-btn .bk-var-name{font-weight:700;font-size:14px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\n.size-btn .bk-var-price{font-size:13px;font-weight:700;color:#0D6E4C;line-height:1.2;white-space:nowrap}\n.size-btn .bk-var-check{position:absolute;top:6px;right:6px;width:18px;height:18px;border-radius:50%;background:#0D6E4C;color:#fff;font-size:10px;display:none;align-items:center;justify-content:center}\n.size-btn.active{border-color:#0D6E4C!important;background:#ECFDF5!important}\n.size-btn.active .bk-var-check{display:flex}\n.action-row{display:flex;flex-wrap:wrap;gap:10px;align-items:stretch;width:100%;box-sizing:border-box}\n.qty-selector{flex:0 0 auto;display:flex;align-items:stretch}\n.qty-selector .qty-btn{width:44px;min-height:48px}\n.qty-selector .qty-input{width:48px;text-align:center;font-size:16px}\n.btn-add-cart{flex:1 1 140px;min-height:48px}\n.buy-action-grid{display:flex;gap:10px;width:100%;box-sizing:border-box}\n.buy-action-grid .btn-wa-contact{flex:0 1 auto;min-height:52px}\n.buy-action-grid .btn-buy-now{flex:1 1 auto;min-height:52px}\n@media(max-width:480px){.buy-action-grid{flex-wrap:wrap}.buy-action-grid .btn-buy-now{flex:1 1 100%;order:2}.buy-action-grid .btn-wa-contact{flex:1 1 100%;order:1}}\n\n/* 4 Share without X: one line, labels fit */\n@media(max-width:560px){.bk-v2-share .bk-share-label{display:inline!important;font-size:12.5px}.bk-v2-share-btn{padding:6px 8px!important}}\n\n/* 6 Dedicated checkout PAGE */\nbody.bk-checkout-page .bk-catbar,body.bk-checkout-page .site-footer,body.bk-checkout-page .bk-mobile-bnav,body.bk-checkout-page .mobile-floating-bar,body.bk-checkout-page #fomoPopupOverlay{display:none!important}\nbody.bk-checkout-page .main-wrapper>*:not(#bkCheckoutPage){display:none!important}\nbody.bk-checkout-page #tepCheckoutOverlay{visibility:hidden}\nbody.bk-checkout-page #tepCheckoutOverlay.bk-checkout-static{visibility:visible}\n#bkCheckoutPage{max-width:1180px;margin:0 auto;padding:18px 16px 40px;box-sizing:border-box;width:100%}\n.bk-ck-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin:4px 0 14px}\n.bk-ck-back{display:inline-flex;align-items:center;gap:6px;color:#0D6E4C;font-weight:700;text-decoration:none;font-size:14px;min-height:44px}\n.bk-ck-title{font-size:24px;font-weight:800;color:#0F172A;margin:0}\n.bk-ck-secure{color:#64748B;font-size:13px;display:inline-flex;gap:6px;align-items:center}\n.bk-ck-fomo{margin-left:auto;background:#FFF7ED;border:1px solid #FED7AA;color:#9A3412;border-radius:999px;padding:7px 12px;font-size:13px;font-weight:700;white-space:nowrap}\n.bk-ck-progress{display:flex;gap:6px;margin:0 0 16px;padding:0;list-style:none}\n.bk-ck-progress li{flex:1;display:flex;align-items:center;gap:7px;min-width:0;font-size:12.5px;font-weight:700;color:#94A3B8;white-space:nowrap;overflow:hidden}\n.bk-ck-progress .bk-ck-num{flex:0 0 auto;width:24px;height:24px;border-radius:50%;border:1.5px solid #CBD5E1;background:#fff;display:flex;align-items:center;justify-content:center;font-size:12px}\n.bk-ck-progress li.active{color:#0D6E4C}\n.bk-ck-progress li.active .bk-ck-num{background:#0D6E4C;border-color:#0D6E4C;color:#fff}\n.bk-ck-progress li.done{color:#0F172A}\n.bk-ck-progress li.done .bk-ck-num{background:#ECFDF5;border-color:#0D6E4C;color:#0D6E4C}\n@media(max-width:560px){.bk-ck-progress li span.bk-ck-lbl{display:none}.bk-ck-title{font-size:20px}.bk-ck-fomo{margin-left:0}}\n#tepCheckoutOverlay.bk-checkout-static{position:static!important;display:block!important;opacity:1!important;visibility:visible;background:transparent!important;padding:0!important;overflow:visible!important;width:100%}\n#tepCheckoutOverlay.bk-checkout-static #ecoCheckoutWrap.chk-container{width:100%!important;max-width:100%!important;max-height:none!important;height:auto!important;overflow:visible!important;background:#fff;border:1px solid #E2E8F0;border-radius:16px;box-shadow:none!important;padding:22px;box-sizing:border-box}\n#tepCheckoutOverlay.bk-checkout-static *{box-shadow:none!important}\n#tepCheckoutOverlay.bk-checkout-static .chk-header{position:static!important;top:auto!important;display:flex;align-items:center;justify-content:space-between;gap:12px}\n#tepCheckoutOverlay.bk-checkout-static .chk-step{display:none}\n#tepCheckoutOverlay.bk-checkout-static .chk-step.active{display:block}\n#tepCheckoutOverlay.bk-checkout-static .chk-split{display:grid!important;grid-template-columns:1.05fr .95fr!important;gap:28px!important;align-items:start;min-height:0!important;height:auto!important}\n#tepCheckoutOverlay.bk-checkout-static .chk-left{position:sticky;top:118px;max-height:calc(100dvh - 134px);overflow-y:auto;padding-right:2px;min-width:0}\n#tepCheckoutOverlay.bk-checkout-static .chk-right{min-width:0}\n#tepCheckoutOverlay.bk-checkout-static .chk-step-centered{max-width:640px;margin:0 auto}\n#tepCheckoutOverlay.bk-checkout-static input{font-size:16px;min-height:52px;box-sizing:border-box;width:100%}\n#tepCheckoutOverlay.bk-checkout-static .chk-qty-input{width:52px;text-align:center}\n#tepCheckoutOverlay.bk-checkout-static .chk-btn,#tepCheckoutOverlay.bk-checkout-static .chk-btn-sec{min-height:54px;width:100%}\n#tepCheckoutOverlay.bk-checkout-static .pay-methods{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px!important}\n@media(max-width:900px){#bkCheckoutPage{padding:12px 10px 32px}#tepCheckoutOverlay.bk-checkout-static #ecoCheckoutWrap.chk-container{padding:16px;border-radius:14px}#tepCheckoutOverlay.bk-checkout-static .chk-split{grid-template-columns:1fr!important;gap:18px!important}#tepCheckoutOverlay.bk-checkout-static .chk-left{position:static;max-height:none;overflow:visible}}\n@media(max-width:400px){#tepCheckoutOverlay.bk-checkout-static .pay-methods{gap:6px!important}}\n.bk-ck-skel{display:grid;grid-template-columns:1.05fr .95fr;gap:28px;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:22px}\n@media(max-width:900px){.bk-ck-skel{grid-template-columns:1fr}}\n.bk-ck-empty{text-align:center;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:44px 18px;color:#475569}\n.bk-ck-empty h2{color:#0F172A;margin:0 0 8px}\n.bk-ck-empty a{display:inline-flex;align-items:center;min-height:48px;background:#0D6E4C;color:#fff;font-weight:800;text-decoration:none;border-radius:10px;padding:0 22px;margin-top:14px}\n\n/* 7 Cross-sell offer rows */\n.cross-sell-box{border:1px solid #FDE68A;background:#FFFBEB;border-radius:12px;padding:10px;margin-top:14px}\n.cs-header{display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;font-weight:800;color:#92400E;min-height:44px}\n.bk-cs-count{font-size:12.5px;color:#92400E;font-weight:700;margin:2px 0 8px}\n#crossSellContainer{display:none}\n#crossSellContainer.show{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}\n@media(max-width:640px){#crossSellContainer.show{grid-template-columns:1fr}}\n.cs-item{display:flex;align-items:center;gap:10px;background:#fff;border:1.5px solid #E2E8F0;border-radius:10px;padding:8px;cursor:pointer;min-width:0;box-sizing:border-box}\n.cs-item.selected{border-color:#0D6E4C;background:#ECFDF5}\n.cs-item img{width:56px;height:56px;flex:0 0 56px;object-fit:cover;border-radius:8px}\n.cs-item-info{flex:1;min-width:0}\n.cs-item-title{font-size:13px;font-weight:700;color:#0F172A;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.cs-item-price{font-size:14px;font-weight:800;color:#0D6E4C;margin-top:2px;white-space:nowrap}\n.cs-off-badge{display:inline-block;background:#DC2626;color:#fff;font-size:10.5px;font-weight:800;border-radius:999px;padding:2px 7px;margin-left:6px;vertical-align:1px}\n.cs-check{flex:0 0 auto;width:24px;height:24px;border-radius:50%;border:1.5px solid #CBD5E1;color:transparent;display:flex;align-items:center;justify-content:center;font-size:11px}\n.cs-item.selected .cs-check{background:#0D6E4C;border-color:#0D6E4C;color:#fff}\n.bk-cs-skel-row{height:74px;border-radius:10px}\n.bk-cs-error{grid-column:1/-1;text-align:center;color:#64748B;padding:16px 8px;font-size:14px}\n",/*CSS:bk-v5*/"\n/* ===== Buykori v5 CSS (2026-12-28) — user fixes, last segment wins ===== */\n/* 1 Hero 3-block: 16/9 slider + 2 rail image blocks, plain images only */\n#bkAutoHero.bk-hero-v5{display:block!important;margin:14px 0 18px}\n.bk-hero-grid-v5{display:grid;grid-template-columns:2.2fr 1fr;gap:14px;align-items:stretch}\n.bk-hero-main-v5{position:relative;width:100%;aspect-ratio:16/9;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;box-shadow:none;background:#F1F5F9;min-width:0}\n.bk-hero-rail-v5{display:flex;flex-direction:column;gap:14px;min-width:0}\n.bk-hero-rail-block{position:relative;flex:1 1 0;display:block;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;box-shadow:none;background:#F1F5F9;min-height:0}\n.bk-hero-rail-block img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s ease}\n.bk-hero-rail-block:hover img{transform:scale(1.03)}\n@media(max-width:900px){.bk-hero-grid-v5{grid-template-columns:1fr;gap:10px}.bk-hero-rail-v5{flex-direction:row;gap:10px}.bk-hero-rail-block{aspect-ratio:16/9;flex:1 1 0}}\n@media(max-width:640px){#bkAutoHero.bk-hero-v5{margin:10px 0 14px}}\n@media(prefers-reduced-motion:reduce){.bk-hero-rail-block img{transition:none}.bk-hero-rail-block:hover img{transform:none}}\n\n/* 2 Header search beautiful + smart search panel */\n.bk-header-inner{display:flex!important;align-items:center;gap:16px;min-width:0}\n.bk-hdr-left,.bk-hdr-right{flex:0 0 auto}\n.bk-pc-search{flex:1 1 auto!important;max-width:640px;min-width:0;position:relative}\n.bk-pc-search form{display:flex!important;align-items:center;height:46px;border:1.5px solid #E2E8F0!important;border-radius:999px!important;background:#fff;padding:0 4px 0 16px;gap:8px;box-sizing:border-box;transition:border-color .2s ease,box-shadow .2s ease}\n.bk-pc-search form:focus-within{border-color:#0D6E4C!important;box-shadow:0 0 0 4px rgba(13,110,76,.12)}\n.bk-pc-search input{flex:1;min-width:0;border:0!important;outline:none!important;box-shadow:none!important;font-size:15px;height:100%;background:transparent;padding:0}\n.bk-pc-search button[type=submit]{flex:0 0 auto;height:38px;padding:0 22px;border:0;border-radius:999px;background:#0D6E4C;color:#fff;font-weight:700;font-size:14px;cursor:pointer}\n.bk-mob-search-drawer{display:none}\n@media(max-width:767px){\n .bk-pc-search{display:none!important}\n .bk-mob-search-drawer{display:block!important;position:relative;padding:8px 12px 10px;background:#fff}\n .bk-mob-search-drawer form{display:flex!important;align-items:center;height:44px;border:1.5px solid #E2E8F0;border-radius:999px;padding:0 4px 0 14px;gap:6px;box-sizing:border-box}\n .bk-mob-search-drawer form:focus-within{border-color:#0D6E4C;box-shadow:0 0 0 4px rgba(13,110,76,.12)}\n .bk-mob-search-drawer input{flex:1;min-width:0;border:0!important;outline:none!important;box-shadow:none!important;font-size:15px;height:100%;background:transparent}\n .bk-mob-search-drawer .bk-ms-submit{flex:0 0 auto;height:36px;padding:0 18px;border:0;border-radius:999px;background:#0D6E4C;color:#fff;font-weight:700;cursor:pointer}\n .bk-mob-search-drawer .bk-btn-sq{display:none!important}\n}\n.bk-smart-panel{position:absolute;top:calc(100% + 8px);left:0;right:0;z-index:9990;background:#fff;border:1px solid #E2E8F0;border-radius:16px;box-shadow:0 18px 40px rgba(15,23,42,.14);overflow:hidden;display:none;max-height:min(70vh,520px);overflow-y:auto}\n.bk-smart-panel.open{display:block}\n.bk-smart-row{display:flex;align-items:center;gap:12px;padding:10px 14px;text-decoration:none;color:#0F172A;border-bottom:1px solid #F1F5F9}\n.bk-smart-row:last-child{border-bottom:0}\n.bk-smart-row:hover,.bk-smart-row.active{background:#F0FDF4}\n.bk-smart-row img{width:48px;height:48px;flex:0 0 48px;border-radius:10px;object-fit:cover;background:#F8FAFC}\n.bk-smart-info{flex:1;min-width:0}\n.bk-smart-title{font-size:14px;font-weight:600;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.bk-smart-price{font-size:14px;font-weight:800;color:#0D6E4C;margin-top:2px}\n.bk-smart-cat{font-size:13px;color:#64748B}\n.bk-smart-foot{display:block;text-align:center;padding:12px;font-weight:800;color:#0D6E4C;text-decoration:none;background:#F8FAFC}\n.bk-smart-chips{display:flex;flex-wrap:wrap;gap:8px;padding:14px}\n.bk-smart-chips a{padding:7px 14px;border:1px solid #E2E8F0;border-radius:999px;color:#0F172A;text-decoration:none;font-size:13px;font-weight:600}\n.bk-smart-skel{display:flex;gap:12px;padding:10px 14px;align-items:center}\n.bk-smart-skel .bk-skel{border-radius:8px}\n@media(max-width:767px){.bk-smart-panel{left:12px;right:12px}}\n\n/* 3 Label/category bar arrows not squeezed */\n.bk-catbar-inner{display:flex!important;align-items:center;gap:8px;padding:8px 12px;max-width:1440px;margin:0 auto;box-sizing:border-box}\n.bk-cat-arrow{flex:0 0 36px!important;width:36px!important;min-width:36px!important;height:36px!important;min-height:36px!important;border-radius:50%!important;border:1px solid #E2E8F0!important;background:#fff;color:#0F172A;font-size:12px;display:flex!important;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:none}\n.bk-cat-arrow:hover{background:#0D6E4C;color:#fff;border-color:#0D6E4C}\n.bk-catbar-track{flex:1 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity;-webkit-mask-image:linear-gradient(90deg,transparent,#000 18px,#000 calc(100% - 18px),transparent);mask-image:linear-gradient(90deg,transparent,#000 18px,#000 calc(100% - 18px),transparent)}\n.bk-catbar-track::-webkit-scrollbar{display:none}\n.bk-cat-pill{flex:0 0 auto;scroll-snap-align:start;padding:8px 16px!important;white-space:nowrap}\n@media(max-width:640px){.bk-cat-arrow{flex-basis:32px!important;width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important}.bk-catbar-inner{padding:6px 8px;gap:6px}}\n\n/* 4 Variant Choose Option dropdown */\n.bk-variant-wrap{position:relative;width:100%}\n.bk-variant-bar{display:flex!important;align-items:center;gap:10px;width:100%;height:54px;min-height:54px;padding:0 16px;border:1.5px solid #E2E8F0;border-radius:12px;background:#fff;color:#0F172A;cursor:pointer;box-sizing:border-box;text-align:left}\n.bk-variant-bar.has-selected{border-color:#0D6E4C;background:#F0FDF4}\n.bk-variant-bar .bk-vb-label{font-weight:800;font-size:15px;white-space:nowrap}\n.bk-variant-bar .bk-vb-name{flex:1;min-width:0;font-weight:600;color:#334155;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.bk-variant-bar .bk-vb-price{font-weight:800;color:#0D6E4C;white-space:nowrap}\n.bk-variant-bar .bk-vb-chev{flex:0 0 auto;transition:transform .25s ease;color:#64748B}\n.bk-variant-wrap.open .bk-vb-chev{transform:rotate(180deg)}\n.bk-variant-panel{position:absolute;top:calc(100% + 8px);left:0;right:0;z-index:900;background:#fff;border:1px solid #E2E8F0;border-radius:14px;box-shadow:0 18px 40px rgba(15,23,42,.14);max-height:320px;overflow-y:auto;display:none;padding:6px}\n.bk-variant-wrap.open .bk-variant-panel{display:block}\n.bk-variant-row{display:flex!important;align-items:center;gap:10px;width:100%;min-height:52px;padding:10px 12px;border:0;border-radius:10px;background:#fff;color:#0F172A;cursor:pointer;box-sizing:border-box;text-align:left}\n.bk-variant-row:hover,.bk-variant-row.active{background:#F0FDF4}\n.bk-variant-row .bk-vr-name{flex:1;min-width:0;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.bk-variant-row .bk-vr-price{font-weight:800;color:#0D6E4C;white-space:nowrap}\n.bk-variant-row .bk-vr-check{width:22px;height:22px;flex:0 0 22px;border-radius:50%;border:1.5px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-size:11px;color:transparent}\n.bk-variant-row.selected .bk-vr-check{background:#0D6E4C;border-color:#0D6E4C;color:#fff}\n#rendered-size-options.bk-variant-hidden{display:none!important}\n\n/* 5 Order/checkout page redesign step 1-4, no squeeze, no empty space */\nbody.bk-checkout-page #bkCheckoutPage{max-width:1240px;margin:0 auto;padding:20px 24px 40px;box-sizing:border-box;width:100%}\nbody.bk-checkout-page #tepCheckoutOverlay.bk-checkout-static{position:static!important;display:block!important;width:100%;height:auto!important;min-height:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}\nbody.bk-checkout-page #ecoCheckoutWrap{width:100%!important;max-width:1240px!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0 auto}\nbody.bk-checkout-page .chk-step{min-height:0!important;height:auto!important;padding:0!important}\nbody.bk-checkout-page .chk-split{display:grid!important;grid-template-columns:1.15fr .85fr!important;gap:32px!important;align-items:start!important;height:auto!important;min-height:0!important}\nbody.bk-checkout-page .chk-right{grid-column:1;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:24px;box-shadow:none;min-width:0}\nbody.bk-checkout-page .chk-left{grid-column:2;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:24px;box-shadow:none;min-width:0;position:sticky;top:96px}\nbody.bk-checkout-page .chk-form-title{font-size:20px;font-weight:900;color:#0F172A;margin:0 0 18px}\nbody.bk-checkout-page #ecoCheckoutForm{display:grid;grid-template-columns:1fr 1fr;gap:14px}\nbody.bk-checkout-page .chk-input-group{margin:0;min-width:0}\nbody.bk-checkout-page .chk-input-group label{display:block;font-size:13px;font-weight:700;color:#334155;margin:0 0 6px}\nbody.bk-checkout-page .chk-input-group input,body.bk-checkout-page #ecoPromoCode,body.bk-checkout-page #ecoAffiliateCode{width:100%;height:52px;min-height:52px;border:1.5px solid #E2E8F0!important;border-radius:12px!important;padding:0 14px;font-size:16px;box-sizing:border-box;outline:none;box-shadow:none!important}\nbody.bk-checkout-page .chk-input-group input:focus{border-color:#0D6E4C!important;box-shadow:0 0 0 4px rgba(13,110,76,.12)!important}\nbody.bk-checkout-page #ecoCheckoutForm .chk-input-group:nth-child(3){grid-column:1/-1}\nbody.bk-checkout-page #ecoCheckoutForm .chk-btn{grid-column:1/-1}\nbody.bk-checkout-page .chk-btn{min-height:56px!important;height:56px;border-radius:12px!important;font-size:16px;font-weight:800;box-shadow:none!important;width:100%}\nbody.bk-checkout-page .chk-btn-sec{min-height:50px;border-radius:12px;box-shadow:none!important;width:100%;margin-top:10px}\nbody.bk-checkout-page .chk-item-row{display:flex;gap:12px;align-items:center;padding-bottom:16px;border-bottom:1px dashed #E2E8F0}\nbody.bk-checkout-page .chk-item-img{width:72px;height:72px;flex:0 0 72px;border-radius:12px;object-fit:cover}\nbody.bk-checkout-page .chk-item-info{flex:1;min-width:0}\nbody.bk-checkout-page .chk-item-title{font-weight:700;line-height:1.4}\nbody.bk-checkout-page .chk-item-price{font-weight:900;color:#0D6E4C;font-size:18px;margin-top:4px}\nbody.bk-checkout-page .cross-sell-box{margin:16px 0}\nbody.bk-checkout-page .chk-breakdown:empty,body.bk-checkout-page .bk-passed-info-bar:empty{display:none!important}\nbody.bk-checkout-page .chk-total-row{display:flex;justify-content:space-between;align-items:center;padding-top:16px;border-top:1px dashed #E2E8F0;margin-top:16px}\nbody.bk-checkout-page .chk-total-val{font-size:24px;font-weight:900;color:#0D6E4C}\nbody.bk-checkout-page .chk-step-centered{max-width:760px;margin:0 auto;width:100%}\nbody.bk-checkout-page .pay-methods{display:grid!important;grid-template-columns:repeat(3,1fr);gap:14px;margin:0 0 18px}\nbody.bk-checkout-page .pay-option{display:flex!important;flex-direction:column;align-items:center;gap:10px;padding:20px 12px;border:1.5px solid #E2E8F0!important;border-radius:16px;background:#fff;cursor:pointer;box-shadow:none!important;position:relative;font-weight:800}\nbody.bk-checkout-page .pay-option img{height:44px;width:auto;max-width:100%;object-fit:contain}\nbody.bk-checkout-page .pay-option.selected{border-color:#0D6E4C!important;background:#F0FDF4}\nbody.bk-checkout-page .pay-option.selected:after{content:\"✓\";position:absolute;top:8px;right:8px;width:22px;height:22px;border-radius:50%;background:#0D6E4C;color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center}\nbody.bk-checkout-page .gw-instruction,body.bk-checkout-page .eco-timer-box{background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:20px;box-shadow:none;margin:0 0 16px}\nbody.bk-checkout-page #gwAccountNo{font-size:22px;font-weight:900;letter-spacing:.5px}\nbody.bk-checkout-page #gwAmountDisplay{font-size:28px;font-weight:900;color:#0D6E4C}\nbody.bk-checkout-page #gwTrxId{width:100%;height:56px;min-height:56px;border:1.5px solid #E2E8F0!important;border-radius:12px!important;padding:0 14px;font-size:17px;box-sizing:border-box;outline:none;box-shadow:none!important;text-transform:uppercase}\nbody.bk-checkout-page #gwTrxId:focus{border-color:#0D6E4C!important;box-shadow:0 0 0 4px rgba(13,110,76,.12)!important}\n.bk-copy-num-btn{margin-left:10px;height:38px;min-height:38px;padding:0 14px;border:1px solid #0D6E4C;border-radius:999px;background:#fff;color:#0D6E4C;font-weight:800;cursor:pointer}\n.bk-ck-progress{position:relative}\n.bk-ck-progress li{position:relative}\n.bk-ck-progress li:not(:last-child):after{content:\"\";position:absolute;top:17px;left:calc(50% + 24px);right:calc(-50% + 24px);height:2px;background:#E2E8F0}\n.bk-ck-progress li.done:not(:last-child):after{background:#0D6E4C}\n.bk-ck-progress li.done .bk-ck-num{background:#0D6E4C;color:#fff;border-color:#0D6E4C}\n@media(max-width:900px){\n body.bk-checkout-page #bkCheckoutPage{padding:14px 12px 32px}\n body.bk-checkout-page .chk-split{grid-template-columns:1fr!important;gap:16px!important}\n body.bk-checkout-page .chk-left{grid-column:1;order:-1;position:static;padding:18px}\n body.bk-checkout-page .chk-right{grid-column:1;padding:18px}\n body.bk-checkout-page #ecoCheckoutForm{grid-template-columns:1fr}\n body.bk-checkout-page #ecoCheckoutForm .chk-btn{position:sticky;bottom:calc(10px + env(safe-area-inset-bottom));z-index:50}\n body.bk-checkout-page .pay-methods{grid-template-columns:repeat(3,1fr);gap:8px}\n body.bk-checkout-page .pay-option{padding:14px 6px;font-size:13px}\n body.bk-checkout-page .pay-option img{height:34px}\n}\n\n/* 6 Receipt slip professional + A4 print */\n#receiptCard.eco-receipt{max-width:820px;margin:0 auto;background:#fff;border:1px solid #E2E8F0;border-radius:16px;padding:32px;box-shadow:none;position:relative;overflow:hidden;text-align:left;box-sizing:border-box}\n#receiptCard .eco-receipt-header{text-align:center;border-bottom:2px solid #0D6E4C;padding-bottom:16px;margin-bottom:18px}\n#receiptCard .eco-receipt-header h2{font-size:30px;font-weight:900;color:#0F172A;margin:0;letter-spacing:.5px}\n#receiptCard .eco-receipt-header h2 span{color:#0D6E4C}\n.bk-rcpt-invoice{font-size:13px;font-weight:900;letter-spacing:4px;color:#64748B;margin-top:6px}\n#receiptCard .eco-receipt-row{display:flex;justify-content:space-between;gap:16px;padding:7px 0;font-size:15px;border-bottom:1px dashed #E2E8F0}\n#receiptCard .eco-receipt-row .lbl{color:#64748B;font-weight:600}\n#receiptCard .eco-receipt-row .val{font-weight:700;color:#0F172A;text-align:right;word-break:break-word}\n#receiptCard .eco-receipt-item{margin-top:18px;border:1px solid #E2E8F0;border-radius:12px;padding:16px}\n#rcptBreakdown{margin-top:14px;font-size:15px}\n#rcptBreakdown .bk-rcpt-line{display:flex;justify-content:space-between;padding:6px 0;color:#334155}\n#rcptBreakdown .bk-rcpt-grand{border-top:2px solid #0F172A;margin-top:8px;padding-top:12px;font-size:20px;font-weight:900;color:#0F172A}\n.bk-rcpt-footer{text-align:center;margin-top:22px;padding-top:16px;border-top:1px dashed #E2E8F0;color:#64748B;font-size:13px;line-height:1.7}\n.bk-rcpt-actions{display:flex;flex-wrap:wrap;gap:10px;max-width:820px;margin:16px auto 0}\n.bk-rcpt-actions .chk-btn,.bk-rcpt-actions .chk-btn-sec{flex:1 1 180px;margin:0!important}\n@page{size:A4;margin:12mm}\n@media print{\n body.bk-print-receipt *{visibility:hidden!important}\n body.bk-print-receipt #receiptCard,body.bk-print-receipt #receiptCard *{visibility:visible!important}\n body.bk-print-receipt #receiptCard{position:absolute;left:0;top:0;width:100%;max-width:none;border:0;border-radius:0;padding:0;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}\n body.bk-print-receipt #receiptCard .eco-receipt-row,body.bk-print-receipt #rcptBreakdown .bk-rcpt-line{page-break-inside:avoid}\n .bk-rcpt-actions{display:none!important}\n}\n\n/* 8 No empty space audit */\n.related-posts-bottom{margin-top:28px;margin-bottom:0}\n.related-posts-bottom.bk-loaded #advanced-related-posts,.bk-cat-section.bk-loaded{min-height:0!important}\n.bk-cat-section{margin-top:26px;margin-bottom:0}\n.author-bio-box,.community-join-wrapper,.comments-section-area{margin-top:20px;margin-bottom:0}\n.site-footer{margin-top:32px}\n.bk-empty-hide{display:none!important}\n.single-post-flex{align-items:start}\n",/*CSS:bk-v6-checkout*/"\n/* ===== Buykori v6 (2026-12-28) ONLY checkout/payment + mobile search ===== */\n/* --- Mobile search bar responsive (user exception) --- */\n@media(max-width:767px){\n .bk-header-inner{gap:8px!important;padding-left:12px!important;padding-right:12px!important;box-sizing:border-box}\n .bk-hdr-left,.bk-hdr-right{flex:0 0 auto!important;min-width:0}\n .bk-brand-name{font-size:17px!important}\n .bk-mob-search-drawer{display:block!important;position:relative!important;width:100%!important;box-sizing:border-box;padding:8px 12px 10px!important;background:#fff!important;z-index:900}\n .bk-mob-search-drawer form{display:flex!important;align-items:center!important;width:100%!important;height:46px!important;min-height:46px;box-sizing:border-box;border:1.5px solid #E2E8F0!important;border-radius:999px!important;background:#fff;padding:0 4px 0 14px!important;gap:8px!important;margin:0!important}\n .bk-mob-search-drawer form:focus-within{border-color:#0D6E4C!important;box-shadow:0 0 0 4px rgba(13,110,76,.12)}\n .bk-mob-search-drawer .bk-ms-icon{flex:0 0 auto;color:#64748B;font-size:14px}\n .bk-mob-search-drawer input{flex:1 1 auto!important;min-width:0!important;width:auto!important;border:0!important;outline:none!important;box-shadow:none!important;font-size:16px!important;height:100%!important;background:transparent!important;padding:0!important;margin:0!important}\n .bk-mob-search-drawer .bk-ms-submit{flex:0 0 auto!important;height:38px!important;min-height:38px;padding:0 16px!important;border:0;border-radius:999px!important;background:#0D6E4C!important;color:#fff!important;font-weight:800;font-size:14px;cursor:pointer}\n .bk-mob-search-drawer .bk-btn-sq{display:none!important}\n #mobileSearchBox .bk-smart-panel{left:12px!important;right:12px!important;top:calc(100% + 2px)!important;width:auto!important;max-width:none!important}\n .bk-catbar{position:relative;z-index:100}\n}\n@media(max-width:360px){.bk-mob-search-drawer .bk-ms-submit{padding:0 12px!important;font-size:13px}.bk-brand-sub{display:none!important}}\n\n/* --- Checkout page shell SSLCommerz style --- */\nbody.bk-checkout-page{background:#F1F5F9!important}\nbody.bk-checkout-page #bkCheckoutPage{max-width:1180px!important;margin:0 auto!important;padding:20px 24px 48px!important;width:100%!important;box-sizing:border-box}\nbody.bk-checkout-page .bk-ck-head{display:flex!important;flex-wrap:wrap;align-items:center;gap:10px 14px;background:#fff;border:1px solid #E2E8F0;border-radius:18px;padding:16px 20px;margin:0 0 14px!important;box-shadow:none!important}\nbody.bk-checkout-page .bk6-wordmark{font-size:24px;font-weight:900;color:#0F172A;letter-spacing:.3px;margin-right:auto}\nbody.bk-checkout-page .bk6-wordmark span{color:#0D6E4C}\nbody.bk-checkout-page .bk-ck-back{display:inline-flex;align-items:center;gap:6px;color:#0D6E4C!important;font-weight:800;text-decoration:none;font-size:14px;min-height:44px}\nbody.bk-checkout-page .bk-ck-title{font-size:22px!important;font-weight:900;color:#0F172A;margin:0!important}\nbody.bk-checkout-page .bk-ck-secure{display:inline-flex;align-items:center;gap:6px;color:#475569;font-size:13px;font-weight:700}\nbody.bk-checkout-page .bk6-payable{display:inline-flex;align-items:center;gap:8px;background:#F0FDF4;border:1px solid #BBF7D0;color:#065F46;border-radius:999px;padding:8px 16px;font-weight:800;font-size:14px;white-space:nowrap}\nbody.bk-checkout-page .bk6-payable b{font-size:17px}\nbody.bk-checkout-page .bk-ck-fomo{margin-left:0!important}\n/* Progress: 4 equal segment columns, never squeezed */\nbody.bk-checkout-page .bk-ck-progress{display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:8px;list-style:none;margin:0 0 14px!important;padding:16px 20px!important;background:#fff;border:1px solid #E2E8F0;border-radius:18px;box-sizing:border-box}\nbody.bk-checkout-page .bk-ck-progress li{display:flex!important;flex-direction:column;align-items:center;gap:7px;min-width:0;text-align:center;position:relative;padding-top:10px}\nbody.bk-checkout-page .bk-ck-progress li:before{content:\"\";position:absolute;top:0;left:4px;right:4px;height:5px;border-radius:99px;background:#E2E8F0}\nbody.bk-checkout-page .bk-ck-progress li.active:before,body.bk-checkout-page .bk-ck-progress li.done:before{background:#0D6E4C}\nbody.bk-checkout-page .bk-ck-progress li:after{display:none!important}\nbody.bk-checkout-page .bk-ck-num{width:32px;height:32px;flex:0 0 32px;border-radius:50%;border:2px solid #CBD5E1;background:#fff;color:#64748B;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:14px}\nbody.bk-checkout-page .bk-ck-progress li.active .bk-ck-num{background:#0D6E4C;border-color:#0D6E4C;color:#fff}\nbody.bk-checkout-page .bk-ck-progress li.done .bk-ck-num{background:#0D6E4C;border-color:#0D6E4C;color:#fff}\nbody.bk-checkout-page .bk-ck-lbl{font-size:13px;font-weight:700;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\nbody.bk-checkout-page .bk-ck-progress li.active .bk-ck-lbl{color:#0F172A;font-weight:900}\n/* Main card */\nbody.bk-checkout-page #tepCheckoutOverlay.bk-checkout-static{position:static!important;display:block!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;background:transparent!important;overflow:visible!important;box-shadow:none!important;padding:0!important;margin:0!important}\nbody.bk-checkout-page #ecoCheckoutWrap{width:100%!important;max-width:1180px!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;background:#fff!important;border:1px solid #E2E8F0!important;border-radius:18px!important;box-shadow:none!important;padding:28px!important;margin:0 auto!important;box-sizing:border-box}\nbody.bk-checkout-page .chk-header{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:0 0 18px!important;margin:0 0 20px!important;border-bottom:1px solid #F1F5F9;height:auto!important;min-height:0!important}\nbody.bk-checkout-page #chkStepTitle{font-size:20px!important;font-weight:900;color:#0F172A;margin:0!important;display:flex;align-items:center;gap:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\nbody.bk-checkout-page .chk-close{flex:0 0 auto;min-height:44px;border:1px solid #E2E8F0!important;border-radius:10px!important;background:#fff!important;padding:0 14px;font-weight:700;cursor:pointer;box-shadow:none!important}\nbody.bk-checkout-page .chk-step{display:none;height:auto!important;min-height:0!important;max-height:none!important;padding:0!important;overflow:visible!important}\nbody.bk-checkout-page .chk-step.active{display:block!important}\n/* Step1 grid: kill old widths/heights */\nbody.bk-checkout-page .chk-split{display:grid!important;grid-template-columns:1.25fr .85fr!important;gap:28px!important;align-items:start!important;height:auto!important;min-height:0!important;max-height:none!important;width:100%!important}\nbody.bk-checkout-page .chk-right{grid-column:1!important;width:100%!important;max-width:none!important;height:auto!important;min-height:0!important;max-height:none!important;align-self:start!important;background:#fff!important;border:0!important;border-radius:0!important;padding:0!important;margin:0!important;box-shadow:none!important;overflow:visible!important}\nbody.bk-checkout-page .chk-left{grid-column:2!important;width:100%!important;max-width:none!important;height:auto!important;min-height:0!important;max-height:none!important;align-self:start!important;background:#F8FAFC!important;border:1px solid #E2E8F0!important;border-radius:16px!important;padding:20px!important;margin:0!important;box-shadow:none!important;position:sticky!important;top:24px;overflow:visible!important;box-sizing:border-box}\nbody.bk-checkout-page .chk-form-title{font-size:18px!important;font-weight:900;margin:0 0 16px!important;color:#0F172A}\nbody.bk-checkout-page #ecoCheckoutForm{display:grid!important;grid-template-columns:1fr 1fr!important;gap:16px!important;align-content:start!important;height:auto!important;width:100%!important;margin:0!important}\nbody.bk-checkout-page .chk-input-group{margin:0!important;width:100%!important;max-width:none!important;min-width:0!important;height:auto!important}\nbody.bk-checkout-page .chk-input-group label{display:block!important;font-size:14px!important;font-weight:700!important;color:#334155;margin:0 0 7px!important}\nbody.bk-checkout-page .chk-input-group input{width:100%!important;max-width:none!important;height:54px!important;min-height:54px!important;border:1.5px solid #E2E8F0!important;border-radius:12px!important;padding:0 14px!important;font-size:16px!important;box-sizing:border-box!important;outline:none!important;box-shadow:none!important;background:#fff!important;margin:0!important}\nbody.bk-checkout-page .chk-input-group input:focus{border-color:#0D6E4C!important;box-shadow:0 0 0 4px rgba(13,110,76,.12)!important}\nbody.bk-checkout-page .chk-input-group input.bk6-invalid{border-color:#DC2626!important;box-shadow:0 0 0 4px rgba(220,38,38,.10)!important}\nbody.bk-checkout-page .bk6-field-error{display:none;color:#DC2626;font-size:13px;font-weight:600;margin-top:6px}\nbody.bk-checkout-page .bk6-field-error.show{display:block}\nbody.bk-checkout-page #ecoCheckoutForm .chk-input-group:nth-child(3){grid-column:1/-1!important}\nbody.bk-checkout-page #ecoCheckoutForm .chk-btn{grid-column:1/-1!important}\nbody.bk-checkout-page .chk-btn{width:100%!important;height:56px!important;min-height:56px!important;border:0!important;border-radius:12px!important;background:#0D6E4C!important;color:#fff!important;font-size:16px!important;font-weight:900!important;cursor:pointer;box-shadow:none!important;margin:0!important;display:flex!important;align-items:center;justify-content:center;gap:8px}\nbody.bk-checkout-page .chk-btn:disabled{opacity:.55;cursor:not-allowed}\nbody.bk-checkout-page .chk-btn-sec{width:100%!important;min-height:50px!important;border:1px solid #E2E8F0!important;border-radius:12px!important;background:#fff!important;color:#334155!important;font-weight:800;cursor:pointer;box-shadow:none!important;margin-top:10px!important}\n/* Summary */\nbody.bk-checkout-page .chk-item-row{display:flex!important;gap:12px;align-items:flex-start!important;padding:0 0 16px!important;border-bottom:1px dashed #E2E8F0;width:100%!important;box-sizing:border-box}\nbody.bk-checkout-page .chk-item-img{width:64px!important;height:64px!important;flex:0 0 64px!important;border-radius:10px!important;object-fit:cover;background:#fff}\nbody.bk-checkout-page .chk-item-info{flex:1 1 auto!important;min-width:0!important}\nbody.bk-checkout-page .chk-item-title{font-weight:800!important;line-height:1.4!important;color:#0F172A;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal!important}\nbody.bk-checkout-page .chk-item-price{font-weight:900!important;color:#0D6E4C!important;font-size:18px!important;margin-top:4px}\nbody.bk-checkout-page .chk-qty-wrap{display:flex!important;align-items:center;flex:0 0 auto;border:1px solid #E2E8F0;border-radius:10px;overflow:hidden;background:#fff}\nbody.bk-checkout-page .chk-qty-btn{width:36px!important;height:40px!important;min-height:40px;border:0;background:#fff;font-size:17px;cursor:pointer}\nbody.bk-checkout-page .chk-qty-input{width:40px!important;height:40px!important;border:0!important;text-align:center;font-weight:800;font-size:15px;padding:0!important}\nbody.bk-checkout-page .chk-left.bk6-loading .chk-item-row,body.bk-checkout-page .chk-left.bk6-loading .chk-total-row{opacity:.45}\nbody.bk-checkout-page .bk6-item-error{display:none;background:#FEF2F2;border:1px solid #FECACA;color:#991B1B;border-radius:12px;padding:14px;margin:14px 0;font-size:14px;line-height:1.6}\nbody.bk-checkout-page .bk6-item-error.show{display:block}\nbody.bk-checkout-page .bk6-item-error button{margin-top:10px;height:44px;padding:0 18px;border:0;border-radius:10px;background:#DC2626;color:#fff;font-weight:800;cursor:pointer}\nbody.bk-checkout-page .cross-sell-box{margin:16px 0!important;width:100%!important;box-sizing:border-box}\nbody.bk-checkout-page .chk-breakdown{width:100%!important}\nbody.bk-checkout-page .chk-total-row{display:flex!important;justify-content:space-between;align-items:center;padding-top:16px!important;border-top:1px dashed #E2E8F0;margin-top:16px!important}\nbody.bk-checkout-page .chk-total-val{font-size:24px!important;font-weight:900!important;color:#0D6E4C!important}\nbody.bk-checkout-page .eco-promo-wrap{display:none;gap:8px;margin-top:10px}\nbody.bk-checkout-page .eco-promo-wrap.show{display:flex!important}\nbody.bk-checkout-page .eco-promo-wrap input{flex:1;min-width:0;height:48px;border:1.5px solid #E2E8F0;border-radius:10px;padding:0 12px;font-size:15px;box-sizing:border-box}\nbody.bk-checkout-page .eco-promo-wrap button{flex:0 0 auto;height:48px;padding:0 18px;border:0;border-radius:10px;background:#0F172A;color:#fff;font-weight:800;cursor:pointer}\n/* Step2 SSLCommerz method list */\nbody.bk-checkout-page .chk-step-centered{max-width:none!important;width:100%!important;margin:0!important}\nbody.bk-checkout-page .bk6-pay-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:28px;align-items:start;width:100%}\nbody.bk-checkout-page .pay-methods{display:flex!important;flex-direction:column!important;gap:12px!important;margin:0!important;width:100%!important}\nbody.bk-checkout-page .pay-option{display:flex!important;flex-direction:row!important;align-items:center!important;gap:14px!important;width:100%!important;min-height:76px!important;height:auto!important;padding:14px 16px!important;border:1.5px solid #E2E8F0!important;border-radius:14px!important;background:#fff!important;cursor:pointer;box-shadow:none!important;box-sizing:border-box;text-align:left!important}\nbody.bk-checkout-page .pay-option img{width:44px!important;height:44px!important;flex:0 0 44px!important;object-fit:contain!important}\nbody.bk-checkout-page .bk-pay-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}\nbody.bk-checkout-page .bk-pay-name{font-size:17px;font-weight:900;color:#0F172A}\nbody.bk-checkout-page .bk-pay-sub{font-size:13px;color:#64748B;font-weight:600}\nbody.bk-checkout-page .bk-pay-radio{width:24px;height:24px;flex:0 0 24px;border-radius:50%;border:2px solid #CBD5E1;display:flex;align-items:center;justify-content:center;color:transparent;font-size:12px}\nbody.bk-checkout-page .pay-option.selected{border-color:#0D6E4C!important;background:#F0FDF4!important}\nbody.bk-checkout-page .pay-option.selected:after{display:none!important}\nbody.bk-checkout-page .pay-option.selected .bk-pay-radio{background:#0D6E4C;border-color:#0D6E4C;color:#fff}\nbody.bk-checkout-page .bk6-pay-summary{background:#F8FAFC;border:1px solid #E2E8F0;border-radius:16px;padding:20px;position:sticky;top:24px;box-sizing:border-box}\nbody.bk-checkout-page .bk6-pay-amount{font-size:32px;font-weight:900;color:#0F172A;margin:6px 0}\nbody.bk-checkout-page .bk6-pay-title{color:#475569;font-size:14px;line-height:1.5;margin-bottom:16px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\nbody.bk-checkout-page .bk6-trust{display:flex;align-items:center;gap:8px;color:#475569;font-size:13px;font-weight:700;margin-top:14px}\n/* Step3 gateway panel */\nbody.bk-checkout-page #chkStep3 .bk6-panel{max-width:560px;margin:0 auto;width:100%}\nbody.bk-checkout-page .bk6-brand-band{border-radius:16px 16px 0 0;padding:20px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px;background:#E2136E}\nbody.bk-checkout-page .bk6-brand-band.bk6-nagad{background:#F6921E}\nbody.bk-checkout-page .bk6-brand-band.bk6-binance{background:#F0B90B;color:#111}\nbody.bk-checkout-page .bk6-brand-name{font-size:22px;font-weight:900}\nbody.bk-checkout-page .bk6-brand-amount{font-size:22px;font-weight:900;white-space:nowrap}\nbody.bk-checkout-page .bk6-panel-body{border:1px solid #E2E8F0;border-top:0;border-radius:0 0 16px 16px;padding:20px;background:#fff}\nbody.bk-checkout-page .eco-timer-box{background:#FFFBEB!important;border:1px solid #FDE68A!important;border-radius:12px!important;padding:12px 16px!important;margin:0 0 16px!important;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:none!important}\nbody.bk-checkout-page .eco-timer-display{display:flex;align-items:center;gap:4px;font-weight:900;font-size:20px}\nbody.bk-checkout-page .bk6-steps{list-style:none;margin:0 0 16px;padding:0;display:flex;flex-direction:column;gap:10px}\nbody.bk-checkout-page .bk6-steps li{display:flex;gap:10px;align-items:flex-start;color:#334155;font-size:14px;line-height:1.55}\nbody.bk-checkout-page .bk6-steps b{width:24px;height:24px;flex:0 0 24px;border-radius:50%;background:#0D6E4C;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px}\nbody.bk-checkout-page .gw-instruction{background:transparent!important;border:0!important;padding:0!important;margin:0!important;box-shadow:none!important}\nbody.bk-checkout-page .gw-copy-box{display:flex!important;align-items:center;justify-content:space-between;gap:12px;background:#F8FAFC;border:1px dashed #CBD5E1;border-radius:12px;padding:14px 16px;margin:0 0 12px!important;width:100%;box-sizing:border-box}\nbody.bk-checkout-page .gw-copy-box .lbl{font-size:11px;font-weight:800;letter-spacing:.6px;color:#64748B;text-transform:uppercase}\nbody.bk-checkout-page .gw-copy-box .val{font-size:21px!important;font-weight:900;color:#0F172A;word-break:break-all}\nbody.bk-checkout-page .gw-copy-btn{flex:0 0 auto;min-height:44px;padding:0 16px;border:1px solid #0D6E4C!important;border-radius:999px!important;background:#fff!important;color:#0D6E4C!important;font-weight:900;cursor:pointer}\nbody.bk-checkout-page #gwTrxId{width:100%!important;max-width:none!important;height:56px!important;min-height:56px!important;border:1.5px solid #E2E8F0!important;border-radius:12px!important;padding:0 14px!important;font-size:17px!important;font-family:monospace;letter-spacing:1px;text-transform:uppercase;box-sizing:border-box!important;outline:none!important;box-shadow:none!important;margin:8px 0 0!important}\nbody.bk-checkout-page #gwTrxId:focus{border-color:#0D6E4C!important;box-shadow:0 0 0 4px rgba(13,110,76,.12)!important}\nbody.bk-checkout-page #gwSubmitBtn{margin-top:16px!important}\n/* Step4 polish only */\nbody.bk-checkout-page #chkStep4 .bk-rcpt-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}\n/* Mobile checkout */\n@media(max-width:900px){\n body.bk-checkout-page #bkCheckoutPage{padding:12px 12px 40px!important}\n body.bk-checkout-page .bk-ck-head{padding:14px 16px}\n body.bk-checkout-page .bk-ck-title{font-size:19px!important}\n body.bk-checkout-page .bk6-wordmark{font-size:20px}\n body.bk-checkout-page .bk-ck-progress{padding:12px 10px!important;gap:4px}\n body.bk-checkout-page .bk-ck-lbl{font-size:11px}\n body.bk-checkout-page .bk-ck-num{width:28px;height:28px;flex-basis:28px;font-size:13px}\n body.bk-checkout-page #ecoCheckoutWrap{padding:18px 16px!important;border-radius:16px!important}\n body.bk-checkout-page .chk-split{grid-template-columns:1fr!important;gap:20px!important}\n body.bk-checkout-page .chk-left{grid-column:1!important;order:-1;position:static!important;padding:16px!important}\n body.bk-checkout-page .chk-right{grid-column:1!important}\n body.bk-checkout-page .bk6-pay-grid{grid-template-columns:1fr;gap:16px}\n body.bk-checkout-page .bk6-pay-summary{position:static}\n body.bk-checkout-page #ecoCheckoutForm .chk-btn{position:sticky;bottom:calc(10px + env(safe-area-inset-bottom));z-index:60}\n}\n@media(max-width:640px){\n body.bk-checkout-page #ecoCheckoutForm{grid-template-columns:1fr!important}\n body.bk-checkout-page .bk-ck-secure{display:none}\n body.bk-checkout-page .pay-option{min-height:72px!important;padding:12px 14px!important}\n body.bk-checkout-page .gw-copy-box .val{font-size:18px!important}\n body.bk-checkout-page .bk6-brand-name,body.bk-checkout-page .bk6-brand-amount{font-size:19px}\n}\n",/*CSS:bk-v7-checkout*/"\n/* ===== Buykori v7 ONLY order page premium fix ===== */\n/* Top excess space kill: checkout has own SSLCommerz top bar */\nbody.bk-checkout-page{padding-top:0!important;margin-top:0!important;background:#F1F5F9!important}\nbody.bk-checkout-page .bk-header,body.bk-checkout-page header,body.bk-checkout-page .bk-catbar,\nbody.bk-checkout-page .bk-mob-search-drawer,body.bk-checkout-page .bk-topbar{display:none!important}\nbody.bk-checkout-page .main-wrapper,body.bk-checkout-page main{margin:0!important;padding:0!important}\nbody.bk-checkout-page #bkCheckoutPage{padding-top:18px!important;margin-top:0!important}\n/* Premium polish */\nbody.bk-checkout-page #ecoCheckoutWrap{transition:box-shadow .25s ease}\nbody.bk-checkout-page .chk-left .bk7-delivery{display:flex;gap:8px;align-items:center;background:#F0FDF4;border:1px solid #BBF7D0;color:#166534;border-radius:12px;padding:10px 12px;font-size:13.5px;font-weight:700;margin:12px 0}\nbody.bk-checkout-page .bk7-trust{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin-top:14px;padding-top:12px;border-top:1px dashed #E2E8F0;color:#64748B;font-size:12.5px;font-weight:700}\nbody.bk-checkout-page .bk7-trust img{height:22px;width:auto;object-fit:contain}\nbody.bk-checkout-page .bk7-error{background:#FEF2F2;border:1px solid #FECACA;color:#991B1B;border-radius:12px;padding:14px;font-size:14px;line-height:1.6;margin:12px 0}\nbody.bk-checkout-page .bk7-error button{margin-top:10px;background:#0D6E4C;color:#fff;border:0;border-radius:10px;padding:11px 18px;font-weight:800;cursor:pointer;min-height:44px}\nbody.bk-checkout-page .chk-bd-row{display:flex;justify-content:space-between;gap:12px;padding:5px 0;font-size:14.5px}\nbody.bk-checkout-page .chk-item-title{white-space:normal!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\nbody.bk-checkout-page button,body.bk-checkout-page .pay-option,body.bk-checkout-page .cs-item{transition:border-color .18s ease,background .18s ease,transform .18s ease}\nbody.bk-checkout-page button:active{transform:scale(.985)}\nbody.bk-checkout-page input:focus,body.bk-checkout-page select:focus{border-color:#0D6E4C!important;box-shadow:0 0 0 4px rgba(13,110,76,.13)!important;outline:none!important}\nbody.bk-checkout-page .main-wrapper>*:not(#bkCheckoutPage),body.bk-checkout-page main>*:not(#bkCheckoutPage){display:none!important}\nbody.bk-checkout-page .mfb-wrap,body.bk-checkout-page [class*='mobile-footer'],body.bk-checkout-page .sticky-buy-bar{display:none!important}\n@media(max-width:900px){body.bk-checkout-page #bkCheckoutPage{padding-top:12px!important}}\n"];for(var i=0;i<css.length;i++){var s=document.createElement("style");s.textContent=css[i];document.head.appendChild(s);}})();
/* External libraries originally in Blogger head (defer/async preserved as dynamic load) */
(function(){var libs=[["https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",true],["https://cdn.jsdelivr.net/npm/sweetalert2@11",true]];libs.forEach(function(l){var s=document.createElement("script");s.src=l[0];if(l[1])s.defer=true;else s.async=true;document.head.appendChild(s);});})();

/* ===== gtag-config (verbatim) ===== */
    
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-EWGN73KQS1');
      /* Buykori v2: GA library delayed (load+2s or first interaction); gtag stub queues events incl. purchase */
      window.bkBootGA = function () {
        if (window.__bkGaBooted) return; window.__bkGaBooted = true;
        var gs = document.createElement('script'); gs.async = true;
        gs.src = 'https://www.googletagmanager.com/gtag/js?id=G-EWGN73KQS1';
        document.head.appendChild(gs);
      };
      ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
        window.addEventListener(ev, window.bkBootGA, { once: true, passive: true });
      });
      if (document.readyState === 'complete') setTimeout(window.bkBootGA, 2000);
      else window.addEventListener('load', function () { setTimeout(window.bkBootGA, 2000); }, { once: true });
    
    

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
                                  if(!hero || !hero.querySelector('.bk-auto-slide')) return;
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
                                  function start(){ stop(); if(document.hidden || !hero.offsetParent) return; if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; timer = setInterval(function(){ if(document.hidden || !hero.offsetParent){ stop(); return; } go(idx + 1); }, 4000); }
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
                                

/* ----- 404 countdown removed in v2: true 404, no auto-redirect ----- */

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
      var BK_STEP2_SHEET_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';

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
              : ((window.BK_CONFIG && window.BK_CONFIG.ORDER_API_URL) || localStorage.getItem('bk_detected_sheet_url') || window.SCRIPT_URL || window.GOOGLE_SHEET_URL || '');

          if (!targetUrl) return;

          /* Prevent duplicate sheet entries for identical lead in same session */
          var leadKey = 'bk_lead_' + data.phone + '_' + data.product;
          if (sessionStorage.getItem(leadKey)) return;
          sessionStorage.setItem(leadKey, '1');

          var formBody = new URLSearchParams();
          formBody.append('action', 'step2_lead');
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
                  (window.bkEsc ? window.bkEsc(window.bkOrderCustomer.name) : window.bkOrderCustomer.name) + '</strong> (' + (window.bkEsc ? window.bkEsc(window.bkOrderCustomer.phone) : window.bkOrderCustomer.phone) + ')</span>' +
                  '<span>মোট: <strong>' + (window.bkEsc ? window.bkEsc(window.bkOrderCustomer.total) : window.bkOrderCustomer.total) + '</strong></span>';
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
          if (!s2 || !s2.classList.contains('active')) return false; /* validation failed: stay on step 1, no lead */
          syncCustomerData(true); /* lead capture only after validation passes */
          return false;
      };

      /* 2. Collapsible Product Description */
      var COLLAPSED_HEIGHT = 92;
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

      (function () { /* v2: run directly, bkAllBodyScripts already runs after DOM parsed */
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
      })();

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

          if (isDesktop) {
              document.documentElement.style.setProperty('padding-bottom', '0px', 'important');
              document.body.style.setProperty('padding-bottom', '0px', 'important');
          }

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
    window.BK_CONFIG = CONFIG; /* v2: step-2 lead reuses ORDER_API_URL */
    /* v8 state bridge: later blocks live outside this IIFE */
    window.__bkState = {};
    [['chkMainItem',function(){return chkMainItem;},function(v){chkMainItem=v;}],
     ['chkQty',function(){return chkQty;},function(v){chkQty=v;}],
     ['selectedCrossSell',function(){return selectedCrossSell;},function(v){selectedCrossSell=v;}],
     ['cachedCrossSellProducts',function(){return cachedCrossSellProducts;},function(v){cachedCrossSellProducts=v;}],
     ['crossSellDiscount',function(){return crossSellDiscount;},function(v){crossSellDiscount=v;}],
     ['promoDiscount',function(){return promoDiscount;},function(v){promoDiscount=v;}],
     ['appliedPromo',function(){return appliedPromo;},function(v){appliedPromo=v;}],
     ['finalTotal',function(){return finalTotal;},function(v){finalTotal=v;}],
     ['selectedPayMethod',function(){return selectedPayMethod;},function(v){selectedPayMethod=v;}]
    ].forEach(function(d){Object.defineProperty(window.__bkState,d[0],{get:d[1],set:d[2],enumerable:true});});
    window.__bkState.updateCheckoutSummary=function(){return updateCheckoutSummary();};
    window.__bkState.advancedMetaTrack=function(a,b,c){return advancedMetaTrack(a,b,c);};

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
                head.setAttribute('aria-selected', 'false');
                tab.classList.remove('active');
            }
        });
        const activeHead = document.getElementById('head-' + tabName);
        const activeTab = document.getElementById('tab-' + tabName);
        if (activeHead) { activeHead.classList.add('active'); activeHead.setAttribute('aria-selected', 'true'); }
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

                        let img = 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20800%20800%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23ECFDF5%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23FEF3C7%27%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%27b%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230D6E4C%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23B45309%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27800%27%20height%3D%27800%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Cg%20fill%3D%27url%28%23b%29%27%3E%3Cpath%20d%3D%27M285%20300v-38a115%20115%200%200%201%20230%200v38h52a34%2034%200%200%201%2034%2036l-22%20252a46%2046%200%200%201-46%2042H267a46%2046%200%200%201-46-42l-22-252a34%2034%200%200%201%2034-36h52zm46%200h138v-38a69%2069%200%200%200-138%200v38z%27%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%27400%27%20y%3D%27712%27%20font-family%3D%27Arial%2CHelvetica%2Csans-serif%27%20font-size%3D%2764%27%20font-weight%3D%27800%27%20fill%3D%27%230F172A%27%20text-anchor%3D%27middle%27%3EBuykori%3C%2Ftext%3E%3Ctext%20x%3D%27400%27%20y%3D%27758%27%20font-family%3D%27Arial%2CHelvetica%2Csans-serif%27%20font-size%3D%2730%27%20fill%3D%27%2364748B%27%20text-anchor%3D%27middle%27%3Ebuykori.com%3C%2Ftext%3E%3C%2Fsvg%3E';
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
        } else if (selectedPayMethod === 'COD') {
            number = 'COD';
            amount = `৳${finalTotal}`;
            gwTheme = '#16a34a';
            instructionTitle = 'CASH ON DELIVERY';
            document.getElementById('gwInstText').innerHTML = `পণ্য হাতে পেয়ে ডেলিভারি ম্যানকে <b style='color:#16a34a;'>ক্যাশ টাকা</b> দিন। এখন কোনো পেমেন্ট লাগবে না।`;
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
        function feedback() {
            if (!btn) return;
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
        }
        function fallback() {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            try { document.execCommand('copy'); } catch (e) {}
            document.body.removeChild(textarea);
            feedback();
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(feedback).catch(fallback);
        } else fallback();
    };

    window.submitFinalOrder = function (e) {
        e.preventDefault();
        const isCOD = selectedPayMethod === 'COD';
        const trxId = isCOD ? 'COD' : document.getElementById('gwTrxId').value.trim().toUpperCase();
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
            else if (isCOD) isValid = true;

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
                    if (typeof Swal !== 'undefined') {
                        Swal.fire({ icon: 'error', title: 'একাউন্ট ব্লকড!', text: 'অতিরিক্ত ভুল তথ্য দেওয়ার কারণে ৭ দিনের জন্য ব্লক করা হয়েছে।', confirmButtonColor: '#dc2626' })
                            .then(() => window.forceCloseCheckout());
                    } else { alert('একাউন্ট ব্লকড! অতিরিক্ত ভুল তথ্য দেওয়ার কারণে ৭ দিনের জন্য ব্লক করা হয়েছে।'); window.forceCloseCheckout(); }
                } else {
                    if (typeof Swal !== 'undefined') Swal.fire({ icon: 'error', title: 'ভেরিফিকেশন ফেইল্ড!', text: 'আপনার ট্রানজেকশন আইডিটি খুঁজে পাওয়া যায়নি। দয়া করে সঠিক TrxID দিন বা পেমেন্ট সম্পন্ন করুন।', confirmButtonColor: '#0f172a' });
                    else alert('ভেরিফিকেশন ফেইল্ড! আপনার ট্রানজেকশন আইডিটি খুঁজে পাওয়া যায়নি।');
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
        const currentUrl = container.getAttribute('data-current') || window.location.href;
        const norm = window.bkNormUrl || function (u) { return String(u || '').toLowerCase(); };
        const esc = window.bkEsc || function (v) { return String(v == null ? '' : v); };
        container.innerHTML = '';
        let count = 0;
        const seen = {};
        seen[norm(currentUrl)] = 1;
        function renderEntry(entry) {
            const title = entry.title.$t;
            let url = '#';
            entry.link.forEach(link => { if (link.rel === 'alternate') url = link.href; });
            if (seen[norm(url)]) return;
            seen[norm(url)] = 1;
            let img = 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20800%20800%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23ECFDF5%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23FEF3C7%27%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%27b%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230D6E4C%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23B45309%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27800%27%20height%3D%27800%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Cg%20fill%3D%27url%28%23b%29%27%3E%3Cpath%20d%3D%27M285%20300v-38a115%20115%200%200%201%20230%200v38h52a34%2034%200%200%201%2034%2036l-22%20252a46%2046%200%200%201-46%2042H267a46%2046%200%200%201-46-42l-22-252a34%2034%200%200%201%2034-36h52zm46%200h138v-38a69%2069%200%200%200-138%200v38z%27%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%27400%27%20y%3D%27712%27%20font-family%3D%27Arial%2CHelvetica%2Csans-serif%27%20font-size%3D%2764%27%20font-weight%3D%27800%27%20fill%3D%27%230F172A%27%20text-anchor%3D%27middle%27%3EBuykori%3C%2Ftext%3E%3Ctext%20x%3D%27400%27%20y%3D%27758%27%20font-family%3D%27Arial%2CHelvetica%2Csans-serif%27%20font-size%3D%2730%27%20fill%3D%27%2364748B%27%20text-anchor%3D%27middle%27%3Ebuykori.com%3C%2Ftext%3E%3C%2Fsvg%3E';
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
                    const oldPriceHtml = pOld ? `<span class='eco-price-old'>৳${esc(pOld.textContent.trim())}</span>` : "";
                    priceHtml = `<span class='eco-price-new'>৳${esc(pPrice.textContent.trim())}</span> ${oldPriceHtml}`;
                }
            }
            const article = document.createElement('article');
            article.className = 'eco-product-card group';
            article.innerHTML = `
                <a class='eco-img-wrap' href='${esc(url)}'>
                    <img src='${esc(img)}' alt='${esc(title)}' loading='lazy' decoding='async' width='400' height='400'/>
                </a>
                <i class='far fa-heart eco-wishlist' role='button' tabindex='0' aria-label='Add to wishlist' onclick='window.toggleWishlist(this, event)'></i>
                <div class='eco-info'>
                    <a href='${esc(url)}'><h3 class='eco-title'>${esc(title)}</h3></a>
                    <div class='eco-pricing-row'>${priceHtml}</div>
                    <div class='eco-rating-row'>
                        <span class='eco-stars'><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i><i class='fas fa-star'></i></span>
                        ${soldHtml}
                    </div>
                </div>
            `;
            container.appendChild(article);
            count++;
        }
        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            data.feed.entry.forEach(entry => { if (count < 18) renderEntry(entry); });
        }
        function finish() {
            container.setAttribute('data-bk-rel-done', '1');
            if (count === 0) container.innerHTML = '<p style="grid-column: 1/-1; color: var(--text-muted); font-size: 17px;">এই ক্যাটাগরিতে আরও কোনো প্রোডাক্ট নেই।</p>';
            window.updateWishlistCount();
            if (window.bkBindImageSkeletons) window.bkBindImageSkeletons(container);
        }
        if (count < 4 && window.fetch) {
            /* Fill from recent (summary feed: price not needed for fill cards) */
            fetch('/feeds/posts/summary?alt=json&max-results=8', { credentials: 'same-origin' })
                .then(r => r.ok ? r.json() : null)
                .then(d => {
                    const entries = (d && d.feed && d.feed.entry) || [];
                    entries.forEach(entry => { if (count < 4) renderEntry(entry); });
                    finish();
                })
                .catch(finish);
        } else finish();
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
                    let img = 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20800%20800%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23ECFDF5%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23FEF3C7%27%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%27b%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230D6E4C%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23B45309%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27800%27%20height%3D%27800%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Cg%20fill%3D%27url%28%23b%29%27%3E%3Cpath%20d%3D%27M285%20300v-38a115%20115%200%200%201%20230%200v38h52a34%2034%200%200%201%2034%2036l-22%20252a46%2046%200%200%201-46%2042H267a46%2046%200%200%201-46-42l-22-252a34%2034%200%200%201%2034-36h52zm46%200h138v-38a69%2069%200%200%200-138%200v38z%27%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%27400%27%20y%3D%27712%27%20font-family%3D%27Arial%2CHelvetica%2Csans-serif%27%20font-size%3D%2764%27%20font-weight%3D%27800%27%20fill%3D%27%230F172A%27%20text-anchor%3D%27middle%27%3EBuykori%3C%2Ftext%3E%3Ctext%20x%3D%27400%27%20y%3D%27758%27%20font-family%3D%27Arial%2CHelvetica%2Csans-serif%27%20font-size%3D%2730%27%20fill%3D%27%2364748B%27%20text-anchor%3D%27middle%27%3Ebuykori.com%3C%2Ftext%3E%3C%2Fsvg%3E';
                    if (entry.media$thumbnail) {
                        const thumbUrl = entry.media$thumbnail.url;
                        img = thumbUrl.includes('youtube.com')
                            ? thumbUrl.replace('default.jpg', 'hqdefault.jpg')
                            : thumbUrl.replace(/\/(s|w|h)[0-9]+[^\/]*\//g, '/w400-h400-c/').replace(/=(s|w|h)[0-9]+.*/g, '=w400-h400-c');
                    }
                    const escT = window.bkEsc ? window.bkEsc(title) : title;
                    const escU = window.bkEsc ? window.bkEsc(url) : url;
                    const escI = window.bkEsc ? window.bkEsc(img) : img;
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
                            <a class='eco-img-wrap' href='${escU}'><img src='${escI}' alt='${escT}' loading='lazy' decoding='async' width='400' height='400'/></a>
                            <i class='far fa-heart eco-wishlist' role='button' tabindex='0' aria-label='Add to wishlist' onclick='window.toggleWishlist(this, event)'></i>
                            <div class='eco-info'>
                                <a href='${escU}'><h3 class='eco-title'>${escT}</h3></a>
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
                if (window.bkBindImageSkeletons) window.bkBindImageSkeletons(container);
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
                    thumbsHtml += `<img src="${images[i].src}" alt="Product thumbnail" loading="lazy" decoding="async" width="100" height="100" class="p-thumb ${i === 0 ? 'active-thumb' : ''}" onclick="window.changeEcoMainImage(this)"/>`;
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
                    schemaJson.offers.priceValidUntil = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
                    schemaJson.offers.itemCondition = 'https://schema.org/NewCondition';
                    schemaJson.offers.seller = { '@id': window.location.origin + '/#organization' };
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
                    buttonsHtml += `<button class="size-btn ${isActive ? 'active' : ''}" data-name="${optName}" data-price="${optPrice}" data-old="${optOldPrice}" aria-pressed="${isActive ? 'true' : 'false'}" onclick="window.selectDynamicVariant(this, '${labelText}')"><span class="bk-var-name">${optName}</span><span class="bk-var-price">৳${optPrice}</span><span class="bk-var-check"><i class="fas fa-check"></i></span></button>`;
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
            const pTitle = (window.bkEsc ? window.bkEsc(decodeURIComponent(params.get('pt'))) : decodeURIComponent(params.get('pt')));
            const pPriceRaw = parseFloat(decodeURIComponent(params.get('pp')));
            const pPrice = isNaN(pPriceRaw) ? 0 : pPriceRaw;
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
                                <img id="main-product-image" src="${pImg}" style="width:100%; height:100%; object-fit:contain; border-radius:8px;" alt="${pTitle}"/>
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


/* ===== Buykori v2 JS block (2026-12-28) — Teplive updates ported =====
   Namespaced bk-v2 / window.bk*; no collision with existing globals. */
(function () {
  'use strict';
  window.bkEsc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  window.bkNormUrl = function (u) {
    try {
      var a = document.createElement('a'); a.href = u || '';
      return (a.hostname.replace(/^www\./, '') + a.pathname.replace(/\/+$/, '')).toLowerCase();
    } catch (e) { return String(u || '').toLowerCase(); }
  };
  function bkToast(msg) {
    var t = document.getElementById('ecoToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2200);
  }
  window.bkCopyLink = function (btn) {
    var url = window.location.href.split('#')[0];
    function done() {
      bkToast('লিঙ্ক কপি হয়েছে ✓');
      if (btn) { var o = btn.innerHTML; btn.innerHTML = '<i class="fas fa-check"></i> কপি হয়েছে'; setTimeout(function () { btn.innerHTML = o; }, 2000); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(function () { window.prompt('লিঙ্ক কপি করুন:', url); });
    } else {
      var ta = document.createElement('textarea');
      ta.value = url; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { window.prompt('লিঙ্ক কপি করুন:', url); }
      document.body.removeChild(ta);
    }
  };

  /* --- Skeleton image binder: wrap.img-loaded on load/error (fixes perpetual shimmer) --- */
  window.bkBindImageSkeletons = function (root) {
    var scope = root || document;
    var imgs = scope.querySelectorAll('.eco-img-wrap img, .main-image-container img, .p-thumb');
    imgs.forEach(function (img) {
      var wrap = img.closest('.eco-img-wrap, .main-image-container') || img;
      if (wrap.classList.contains('img-loaded')) return;
      function mark() { wrap.classList.add('img-loaded'); if (img.classList) img.classList.add('img-loaded'); }
      if (img.complete && img.naturalWidth > 0) mark();
      else { img.addEventListener('load', mark, { once: true }); img.addEventListener('error', mark, { once: true }); }
    });
  };
  window.bkBindImageSkeletons(document);
  var bkMoTimer = null;
  if (window.MutationObserver) {
    new MutationObserver(function () {
      clearTimeout(bkMoTimer);
      bkMoTimer = setTimeout(function () { window.bkBindImageSkeletons(document); }, 120);
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* --- Card price skeleton: clear when initBuykori fills, hard cap 3.5s --- */
  (function () {
    var started = Date.now();
    var iv = setInterval(function () {
      document.querySelectorAll('.eco-price-new.bk-price-skel').forEach(function (el) {
        if ((el.textContent || '').replace(/[৳\s,]/g, '') !== '0' && (el.textContent || '').trim() !== '') el.classList.remove('bk-price-skel');
      });
      if (Date.now() - started > 3500 || !document.querySelector('.bk-price-skel')) {
        document.querySelectorAll('.bk-price-skel').forEach(function (el) { el.classList.remove('bk-price-skel'); });
        clearInterval(iv);
      }
    }, 250);
  })();

  /* --- Feed card builder (eco-card markup, escaped titles) --- */
  function bkEntryUrl(e) {
    var links = e.link || [];
    for (var i = 0; i < links.length; i++) if (links[i].rel === 'alternate') return links[i].href;
    return '#';
  }
  function bkEntryThumb(e) {
    if (e.media$thumbnail && e.media$thumbnail.url) {
      var u = e.media$thumbnail.url;
      return u.indexOf('youtube.com') !== -1 ? u.replace('default.jpg', 'hqdefault.jpg')
        : u.replace(/\/(s|w|h)[0-9]+[^\/.]*\//g, '/w400-h400-c/').replace(/=(s|w|h)[0-9]+.*/g, '=w400-h400-c');
    }
    return 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20800%20800%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23ECFDF5%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23FEF3C7%27%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%27b%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230D6E4C%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23B45309%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27800%27%20height%3D%27800%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Cg%20fill%3D%27url%28%23b%29%27%3E%3Cpath%20d%3D%27M285%20300v-38a115%20115%200%200%201%20230%200v38h52a34%2034%200%200%201%2034%2036l-22%20252a46%2046%200%200%201-46%2042H267a46%2046%200%200%201-46-42l-22-252a34%2034%200%200%201%2034-36h52zm46%200h138v-38a69%2069%200%200%200-138%200v38z%27%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%27400%27%20y%3D%27712%27%20font-family%3D%27Arial%2CHelvetica%2Csans-serif%27%20font-size%3D%2764%27%20font-weight%3D%27800%27%20fill%3D%27%230F172A%27%20text-anchor%3D%27middle%27%3EBuykori%3C%2Ftext%3E%3Ctext%20x%3D%27400%27%20y%3D%27758%27%20font-family%3D%27Arial%2CHelvetica%2Csans-serif%27%20font-size%3D%2730%27%20fill%3D%27%2364748B%27%20text-anchor%3D%27middle%27%3Ebuykori.com%3C%2Ftext%3E%3C%2Fsvg%3E';
  }
  function bkEntryPrice(e) {
    var html = (e.content && e.content.$t) || (e.summary && e.summary.$t) || '';
    if (!html) return null;
    var d = document.createElement('div'); d.innerHTML = html;
    var p = d.querySelector('.p-price'), o = d.querySelector('.p-old-price');
    if (!p || !p.textContent.trim()) return null;
    return { price: p.textContent.trim(), old: o ? o.textContent.trim() : '' };
  }
  window.bkCardHtml = function (e) {
    var title = (e.title && e.title.$t) || '';
    var url = bkEntryUrl(e), img = bkEntryThumb(e), pr = bkEntryPrice(e);
    var priceHtml = pr
      ? '<span class="eco-price-new">৳' + window.bkEsc(pr.price) + '</span>' + (pr.old ? ' <span class="eco-price-old">৳' + window.bkEsc(pr.old) + '</span>' : '')
      : '<span class="eco-price-new"></span>';
    return '<article class="eco-product-card group">' +
      '<a class="eco-img-wrap" href="' + window.bkEsc(url) + '"><img src="' + window.bkEsc(img) + '" alt="' + window.bkEsc(title) + '" loading="lazy" decoding="async" width="400" height="400"/></a>' +
      '<i class="far fa-heart eco-wishlist" role="button" tabindex="0" aria-label="Add to wishlist" onclick="window.toggleWishlist(this, event)"></i>' +
      '<div class="eco-info"><a href="' + window.bkEsc(url) + '"><h3 class="eco-title">' + window.bkEsc(title) + '</h3></a>' +
      '<div class="eco-pricing-row">' + priceHtml + '</div></div></article>';
  };
  function bkAfterFeedRender(container) {
    window.bkBindImageSkeletons(container);
    if (typeof window.updateWishlistCount === 'function') window.updateWishlistCount();
  }

  /* --- Homepage category sections: skeleton -> label feed (max 8, render 4), hide if empty/fail --- */
  document.querySelectorAll('.bk-cat-section[data-bk-cat-label]').forEach(function (section) {
    var label = section.getAttribute('data-bk-cat-label');
    var grid = section.querySelector('.eco-grid-layout');
    if (!grid || !window.fetch) return;
    function load() {
      section.removeAttribute('hidden');
      fetch('/feeds/posts/default/-/' + encodeURIComponent(label) + '?alt=json&max-results=8', { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          var entries = (d && d.feed && d.feed.entry) || [];
          if (!entries.length) { section.setAttribute('hidden', 'hidden'); return; }
          grid.innerHTML = entries.slice(0, 4).map(window.bkCardHtml).join('');
          bkAfterFeedRender(grid);
        })
        .catch(function () { section.setAttribute('hidden', 'hidden'); });
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { io.disconnect(); load(); }
      }, { rootMargin: '900px' });
      io.observe(section);
    } else load();
  });

  /* --- 404 recent products: 8 skeleton cards -> summary feed, hide on fail/empty --- */
  (function () {
    var grid = document.getElementById('bk-404-recent');
    var section = document.getElementById('bk-404-recent-section');
    if (!grid || !window.fetch) return;
    fetch('/feeds/posts/summary?alt=json&max-results=8', { credentials: 'same-origin' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        var entries = (d && d.feed && d.feed.entry) || [];
        if (!entries.length) { if (section) section.style.display = 'none'; return; }
        grid.innerHTML = entries.slice(0, 8).map(window.bkCardHtml).join('');
        bkAfterFeedRender(grid);
      })
      .catch(function () { if (section) section.style.display = 'none'; });
  })();

  /* --- Related skeleton timeout 6s (from first visibility): recent fill, else fallback msg --- */
  (function () {
    var box = document.getElementById('advanced-related-posts');
    if (!box) return;
    function timeoutFill() {
      if (box.getAttribute('data-bk-rel-done') === '1') return;
      if (!box.querySelector('.bk-skel-card')) return;
      if (!window.fetch) { box.innerHTML = '<p style="grid-column:1/-1;color:#64748B;">সম্পর্কিত প্রোডাক্ট লোড করা যায়নি।</p>'; return; }
      fetch('/feeds/posts/summary?alt=json&max-results=8', { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (box.getAttribute('data-bk-rel-done') === '1') return;
          var entries = ((d && d.feed && d.feed.entry) || []).filter(function (e) {
            return window.bkNormUrl(bkEntryUrl(e)) !== window.bkNormUrl(box.getAttribute('data-current') || location.href);
          });
          if (!entries.length) { box.innerHTML = '<p style="grid-column:1/-1;color:#64748B;">সম্পর্কিত প্রোডাক্ট নেই।</p>'; return; }
          box.innerHTML = entries.slice(0, 4).map(window.bkCardHtml).join('');
          box.setAttribute('data-bk-rel-done', '1');
          bkAfterFeedRender(box);
        })
        .catch(function () { box.innerHTML = '<p style="grid-column:1/-1;color:#64748B;">সম্পর্কিত প্রোডাক্ট লোড করা যায়নি।</p>'; });
    }
    if ('IntersectionObserver' in window) {
      var io2 = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { io2.disconnect(); setTimeout(timeoutFill, 6000); }
      }, { rootMargin: '300px' });
      io2.observe(box);
    } else setTimeout(timeoutFill, 6000);
  })();

  /* --- Catbar active state by pathname label --- */
  (function () {
    var path = decodeURIComponent(location.pathname);
    document.querySelectorAll('.bk-cat-pill').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var isActive = (href === '/' && (path === '/' || path === '')) || (href !== '/' && path.indexOf(href) === 0);
      a.classList.toggle('active', !!isActive);
      if (isActive) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  })();

  /* --- Share row hrefs --- */
  (function () {
    var url = encodeURIComponent(location.href.split('#')[0]);
    var title = encodeURIComponent(document.title);
    var map = {
      facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + url,
      whatsapp: 'https://wa.me/?text=' + title + '%20' + url,
      telegram: 'https://t.me/share/url?url=' + url + '&text=' + title
    };
    document.querySelectorAll('[data-bk-share]').forEach(function (a) {
      var k = a.getAttribute('data-bk-share');
      if (map[k]) a.setAttribute('href', map[k]);
    });
  })();

  /* --- ?page=all-products redirect + ?page=track order tracking (WhatsApp, no backend claim) --- */
  (function () {
    var params = new URLSearchParams(location.search);
    var page = params.get('page');
    if (page === 'all-products') {
      var ref = params.get('ref');
      location.replace('/search?max-results=24' + (ref ? '&ref=' + encodeURIComponent(ref) : ''));
      return;
    }
    if (page === 'track') {
      var overlay = document.getElementById('bkTrackOrder');
      if (overlay) {
        overlay.classList.add('bk-open');
        var input = document.getElementById('bkTrackOrderId');
        if (input) setTimeout(function () { input.focus(); }, 60);
      }
    }
    var form = document.getElementById('bkTrackForm');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var oid = (document.getElementById('bkTrackOrderId').value || '').trim();
      var msg = 'Hi Buykori, I want to track my order.' + (oid ? ' Order ID / TrxID: ' + oid : '');
      window.open('https://wa.me/8801721864124?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
    document.querySelectorAll('[data-bk-track-close]').forEach(function (b) {
      b.addEventListener('click', function () {
        var o = document.getElementById('bkTrackOrder');
        if (o) o.classList.remove('bk-open');
      });
    });
  })();

  /* --- Accessibility: aria-expanded sync, Escape closes, keyboard wishlist/tabs --- */
  function bkSyncExpanded(btn, isOpen) { if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false'); }
  document.querySelectorAll('[data-bk-aria-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setTimeout(function () {
        var t = document.getElementById(btn.getAttribute('data-bk-aria-target'));
        var open = t && (t.classList.contains('show') || t.classList.contains('show-mobile') || t.classList.contains('open'));
        bkSyncExpanded(btn, !!open);
      }, 30);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var menu = document.getElementById('mobile-menu');
      var menuContent = document.getElementById('mobile-menu-content');
      if (menuContent) menuContent.classList.remove('open');
      if (menu) setTimeout(function () { menu.classList.remove('show'); }, 50);
      var ms = document.getElementById('mobileSearchBox');
      if (ms) ms.classList.remove('show-mobile');
      document.querySelectorAll('.lang-menu.show').forEach(function (m) { m.classList.remove('show'); });
      var track = document.getElementById('bkTrackOrder');
      if (track) track.classList.remove('bk-open');
      var chk = document.getElementById('tepCheckoutOverlay');
      if (chk && chk.classList.contains('show') && typeof window.closeCheckout === 'function') window.closeCheckout();
      else if (typeof window.closeAllDrawers === 'function') window.closeAllDrawers();
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList) {
      if (e.target.classList.contains('eco-wishlist') || e.target.classList.contains('tab-head')) {
        e.preventDefault(); e.target.click();
      }
    }
  });

  /* --- Body H1 -> H2 in rendered description; table wrap; external rel=noopener --- */
  document.querySelectorAll('#rendered-full-desc h1, #rendered-short-desc h1, .post-body-content h1').forEach(function (h) {
    var h2 = document.createElement('h2');
    for (var i = 0; i < h.attributes.length; i++) h2.setAttribute(h.attributes[i].name, h.attributes[i].value);
    h2.innerHTML = h.innerHTML;
    h.parentNode.replaceChild(h2, h);
  });
  document.querySelectorAll('#rendered-full-desc table, .post-body-content table').forEach(function (tb) {
    if (tb.parentNode && tb.parentNode.classList.contains('bk-table-wrap')) return;
    var wrap = document.createElement('div');
    wrap.className = 'bk-table-wrap';
    tb.parentNode.insertBefore(wrap, tb);
    wrap.appendChild(tb);
  });
  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    var rel = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
    if (rel.indexOf('noopener') === -1) rel.push('noopener');
    if (rel.indexOf('noreferrer') === -1) rel.push('noreferrer');
    a.setAttribute('rel', rel.join(' '));
  });

  /* --- Hover/touch prefetch internal product links, cap 12 --- */
  (function () {
    var done = {}, count = 0;
    function prefetch(a) {
      if (count >= 12 || !a || !a.href) return;
      var u;
      try { u = new URL(a.href, location.href); } catch (e) { return; }
      if (u.origin !== location.origin) return;
      if (u.pathname === location.pathname) return;
      if (u.pathname.indexOf('/search') === 0) return;
      if (u.search.indexOf('page=') !== -1) return;
      var key = u.href.split('#')[0];
      if (done[key]) return;
      done[key] = 1; count++;
      var l = document.createElement('link');
      l.rel = 'prefetch'; l.href = key;
      document.head.appendChild(l);
    }
    document.addEventListener('mouseover', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) prefetch(a); }, { passive: true });
    document.addEventListener('touchstart', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) prefetch(a); }, { passive: true });
  })();

  /* --- Back to top (above mobile bnav; hidden while checkout open) --- */
  (function () {
    var btn = document.getElementById('bkBackToTop');
    if (!btn) return;
    var ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var chk = document.getElementById('tepCheckoutOverlay');
        var chkOpen = chk && chk.classList.contains('show');
        btn.classList.toggle('bk-show', window.scrollY > 600 && !chkOpen);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();
})();


/* ===== Buykori v3 JS block (2026-12-28) — 9 user fixes =====
   Namespaced bk-v3 / window.bk*; overrides keep original names/signatures. */
(function () {
  'use strict';
  var PH = 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20800%20800%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23ECFDF5%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23FEF3C7%27%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%27b%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230D6E4C%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23B45309%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27800%27%20height%3D%27800%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Cg%20fill%3D%27url%28%23b%29%27%3E%3Cpath%20d%3D%27M285%20300v-38a115%20115%200%200%201%20230%200v38h52a34%2034%200%200%201%2034%2036l-22%20252a46%2046%200%200%201-46%2042H267a46%2046%200%200%201-46-42l-22-252a34%2034%200%200%201%2034-36h52zm46%200h138v-38a69%2069%200%200%200-138%200v38z%27%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%27400%27%20y%3D%27712%27%20font-family%3D%27Arial%2CHelvetica%2Csans-serif%27%20font-size%3D%2764%27%20font-weight%3D%27800%27%20fill%3D%27%230F172A%27%20text-anchor%3D%27middle%27%3EBuykori%3C%2Ftext%3E%3Ctext%20x%3D%27400%27%20y%3D%27758%27%20font-family%3D%27Arial%2CHelvetica%2Csans-serif%27%20font-size%3D%2730%27%20fill%3D%27%2364748B%27%20text-anchor%3D%27middle%27%3Ebuykori.com%3C%2Ftext%3E%3C%2Fsvg%3E';
  window.BK_PLACEHOLDER = PH;
  var esc = window.bkEsc || function (s) { return String(s == null ? '' : s); };
  var norm = window.bkNormUrl || function (u) { return String(u || '').toLowerCase(); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- 4 Placeholder: onerror delegated once + mark server placeholders --- */
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    if (img.getAttribute('data-bk-ph') === '1') return;
    img.setAttribute('data-bk-ph', '1');
    img.classList.add('bk-placeholder-img');
    img.removeAttribute('srcset');
    img.src = PH;
  }, true);
  function markPlaceholders(root) {
    (root || document).querySelectorAll('img').forEach(function (img) {
      var s = img.getAttribute('src') || '';
      if (s.indexOf('data:image/svg+xml') === 0 || s.indexOf('data:image/gif;base64') === 0) {
        img.classList.add('bk-placeholder-img');
        if (s.indexOf('data:image/gif') === 0) img.src = PH;
      }
    });
  }

  /* --- 6 Robust price parser (shared: related/404/search/category/hero) --- */
  function bnDigits(s) {
    var map = {'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
    return String(s || '').replace(/[০-৯]/g, function (c) { return map[c]; });
  }
  function cleanPrice(s) {
    var t = bnDigits(s).replace(/৳|Tk\.?|BDT/gi, '').replace(/,/g, '').trim();
    var m = t.match(/\d+(?:\.\d+)?/);
    return m ? m[0] : '';
  }
  window.bkParseEntryPrice = function (e) {
    var html = (e && e.content && e.content.$t) || (e && e.summary && e.summary.$t) || '';
    if (!html) return null;
    var price = '', old = '';
    try {
      var d = document.createElement('div'); d.innerHTML = html;
      var p = d.querySelector('.p-price'), o = d.querySelector('.p-old-price');
      if (p) price = cleanPrice(p.textContent);
      if (o) old = cleanPrice(o.textContent);
      if (!price) {
        var v = d.querySelector('.p-variants span.active[data-price]') || d.querySelector('.p-variants span[data-price]');
        if (v) { price = cleanPrice(v.getAttribute('data-price')); old = old || cleanPrice(v.getAttribute('data-old-price') || ''); }
      }
    } catch (err) {}
    if (!price) {
      var m = html.match(/class=["'][^"']*p-price[^"']*["'][^>]*>([^<]+)</i);
      if (m) price = cleanPrice(m[1]);
      var mo = html.match(/class=["'][^"']*p-old-price[^"']*["'][^>]*>([^<]+)</i);
      if (mo && !old) old = cleanPrice(mo[1]);
    }
    return price ? { price: price, old: old } : null;
  };
  function entryUrl(e) {
    var links = (e && e.link) || [];
    for (var i = 0; i < links.length; i++) if (links[i].rel === 'alternate') return links[i].href;
    return '#';
  }
  function entryImg(e, size) {
    size = size || 400;
    if (e && e.media$thumbnail && e.media$thumbnail.url) {
      var u = e.media$thumbnail.url;
      return u.indexOf('youtube.com') !== -1 ? u.replace('default.jpg', 'hqdefault.jpg')
        : u.replace(/\/(s|w|h)[0-9]+[^\/.]*\//g, '/w' + size + '-h' + size + '-c/').replace(/=(s|w|h)[0-9]+.*/g, '=w' + size + '-h' + size + '-c');
    }
    var html = (e && e.content && e.content.$t) || '';
    var m = html.match(/<img[^>]+src=["']([^"']+)["']/i);
    return m ? m[1] : PH;
  }
  function priceHtml(pr) {
    if (!pr) return '<span class="eco-price-new bk-price-call">দাম জানতে কল করুন</span>';
    return '<span class="eco-price-new">৳' + esc(pr.price) + '</span>' +
      (pr.old && pr.old !== pr.price ? ' <span class="eco-price-old">৳' + esc(pr.old) + '</span>' : '');
  }
  window.bkCardHtml = function (e) {
    var title = (e.title && e.title.$t) || '';
    var url = entryUrl(e), img = entryImg(e, 400), pr = window.bkParseEntryPrice(e);
    var ph = img === PH ? ' class="bk-placeholder-img"' : '';
    return '<article class="eco-product-card group">' +
      '<a class="eco-img-wrap" href="' + esc(url) + '"><img' + ph + ' src="' + esc(img) + '" alt="' + esc(title) + '" loading="lazy" decoding="async" width="400" height="400"/></a>' +
      '<i class="far fa-heart eco-wishlist" role="button" tabindex="0" aria-label="Add to wishlist" onclick="window.toggleWishlist(this, event)"></i>' +
      '<div class="eco-info"><a href="' + esc(url) + '"><h3 class="eco-title">' + esc(title) + '</h3></a>' +
      '<div class="eco-pricing-row">' + priceHtml(pr) + '</div></div></article>';
  };
  function afterRender(container) {
    markPlaceholders(container);
    if (window.bkBindImageSkeletons) window.bkBindImageSkeletons(container);
    if (typeof window.updateWishlistCount === 'function') window.updateWishlistCount();
  }

  /* --- Feed fetch: timeout + retry + JSONP fallback --- */
  function fetchJson(url, timeoutMs) {
    return new Promise(function (resolve, reject) {
      if (!window.fetch) { reject(new Error('no fetch')); return; }
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, timeoutMs || 8000);
      fetch(url, { credentials: 'same-origin', signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(resolve).catch(function (e) { clearTimeout(timer); reject(e); });
    });
  }
  var jsonpSeq = 0;
  function fetchJsonp(url) {
    return new Promise(function (resolve, reject) {
      var cb = 'bkJsonp' + (++jsonpSeq) + '_' + Date.now();
      var script = document.createElement('script');
      var timer = setTimeout(function () { cleanup(); reject(new Error('jsonp timeout')); }, 9000);
      function cleanup() { clearTimeout(timer); try { delete window[cb]; } catch (e) { window[cb] = undefined; } script.remove(); }
      window[cb] = function (data) { cleanup(); resolve(data); };
      script.onerror = function () { cleanup(); reject(new Error('jsonp error')); };
      script.src = url.replace('alt=json', 'alt=json-in-script') + '&callback=' + cb;
      document.body.appendChild(script);
    });
  }
  window.bkFetchFeed = function (label, max) {
    max = max || 8;
    var url = label
      ? '/feeds/posts/default/-/' + encodeURIComponent(label) + '?alt=json&max-results=' + max
      : '/feeds/posts/default?alt=json&max-results=' + max;
    return fetchJson(url, 8000)
      .catch(function () { return fetchJson(url, 8000); })
      .catch(function () { return fetchJsonp(url); })
      .then(function (d) { return (d && d.feed && d.feed.entry) || []; });
  };

  /* --- 5 Latest products (404 + search-empty): homepage section, price, no flip --- */
  function loadLatest(gridId, sectionId) {
    var grid = document.getElementById(gridId);
    if (!grid) return;
    var section = sectionId ? document.getElementById(sectionId) : grid.closest('section');
    window.bkFetchFeed(null, 8).then(function (entries) {
      if (!entries.length) { if (section) section.style.display = 'none'; return; }
      grid.innerHTML = entries.slice(0, 8).map(window.bkCardHtml).join('');
      grid.classList.add('bk-fade-cards');
      afterRender(grid);
    }).catch(function () { if (section) section.style.display = 'none'; });
  }
  loadLatest('bk-404-recent', 'bk-404-recent-section');
  loadLatest('bk-search-latest', 'bk-search-latest-section');

  /* --- 6 Related products: reliable loader, immediate start --- */
  var relLoading = false;
  window.bkLoadRelated = function (force) {
    var box = document.getElementById('advanced-related-posts');
    if (!box || relLoading) return;
    if (box.getAttribute('data-bk-rel-done') === '1' && !force) return;
    relLoading = true;
    var label = (box.getAttribute('data-label') || '').trim();
    var cacheKey = 'bk_rel_' + (label || 'recent');
    if (!force) {
      try {
        var cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
        if (cached && Date.now() - cached.t < 5 * 60 * 1000 && cached.html) {
          box.innerHTML = cached.html;
          box.classList.add('bk-fade-cards');
          afterRender(box);
        }
      } catch (e) {}
    }
    var useLabel = label && label !== 'Sale' && label !== 'Hot' ? label : null;
    window.bkFetchFeed(useLabel, 18).then(function (entries) {
      return renderRelated(entries, useLabel);
    }).catch(function () {
      if (useLabel) {
        return window.bkFetchFeed(null, 18).then(function (entries) { return renderRelated(entries, null); });
      }
      throw new Error('related fail');
    }).then(function () { relLoading = false; })
      .catch(function () {
        relLoading = false;
        if (box.getAttribute('data-bk-rel-done') === '1') return;
        box.innerHTML = '<div class="bk-rel-error">সম্পর্কিত প্রোডাক্ট লোড করা যায়নি।<br/>' +
          '<button type="button" class="bk-rel-retry" onclick="window.bkLoadRelated(true)">আবার চেষ্টা করুন</button></div>';
      });
    function renderRelated(entries, fromLabel) {
      var current = norm(box.getAttribute('data-current') || location.href);
      var seen = {}; seen[current] = 1;
      var picked = [];
      (entries || []).forEach(function (e) {
        var u = norm(entryUrl(e));
        if (seen[u] || picked.length >= 8) return;
        seen[u] = 1; picked.push(e);
      });
      function finish(list) {
        if (!list.length) {
          box.innerHTML = '<div class="bk-rel-error">সম্পর্কিত প্রোডাক্ট নেই।</div>';
          box.setAttribute('data-bk-rel-done', '1');
          return;
        }
        box.innerHTML = list.map(window.bkCardHtml).join('');
        box.classList.add('bk-fade-cards');
        box.setAttribute('data-bk-rel-done', '1');
        afterRender(box);
        try { sessionStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), html: box.innerHTML })); } catch (e) {}
      }
      if (picked.length >= 4 || !fromLabel) { finish(picked); return Promise.resolve(); }
      return window.bkFetchFeed(null, 18).then(function (recent) {
        (recent || []).forEach(function (e) {
          var u = norm(entryUrl(e));
          if (seen[u] || picked.length >= 8) return;
          seen[u] = 1; picked.push(e);
        });
        finish(picked);
      }).catch(function () { finish(picked); });
    }
  };
  /* Keep original callback name: old observer JSONP may still call it. */
  window.processAdvancedRelated = function (data) {
    var box = document.getElementById('advanced-related-posts');
    if (!box || box.getAttribute('data-bk-rel-done') === '1' || relLoading) return;
    var entries = (data && data.feed && data.feed.entry) || [];
    if (!entries.length) { window.bkLoadRelated(true); return; }
    relLoading = true;
    var current = norm(box.getAttribute('data-current') || location.href);
    var seen = {}; seen[current] = 1;
    var picked = entries.filter(function (e) {
      var u = norm(entryUrl(e));
      if (seen[u] || pickedCount() >= 8) return false;
      seen[u] = 1; return true;
      function pickedCount() { return Object.keys(seen).length - 1; }
    });
    box.innerHTML = picked.map(window.bkCardHtml).join('');
    box.classList.add('bk-fade-cards');
    box.setAttribute('data-bk-rel-done', '1');
    afterRender(box);
    relLoading = false;
    if (picked.length < 4) { box.removeAttribute('data-bk-rel-done'); window.bkLoadRelated(true); }
  };
  (function () {
    var box = document.getElementById('advanced-related-posts');
    if (!box) return;
    window.bkLoadRelated(false);
    setTimeout(function () {
      if (box.getAttribute('data-bk-rel-done') !== '1' && !relLoading) window.bkLoadRelated(true);
    }, 1200);
  })();

  /* --- 3 Gallery smooth crossfade (override, same names/signatures) --- */
  var fadeToken = 0, autoTimer = null, autoPaused = false;
  function ensureNextLayer() {
    var wrap = document.querySelector('.main-image-container');
    var main = document.getElementById('main-product-image');
    if (!wrap || !main) return null;
    var next = document.getElementById('bk-main-img-next');
    if (!next) {
      next = document.createElement('img');
      next.id = 'bk-main-img-next';
      next.alt = main.alt || 'Product image';
      next.decoding = 'async';
      wrap.appendChild(next);
    }
    return next;
  }
  window.changeEcoMainImage = function (thumbElement, userClicked) {
    if (userClicked === undefined) userClicked = true;
    var main = document.getElementById('main-product-image');
    if (!main || !thumbElement) return;
    document.querySelectorAll('.p-thumb').forEach(function (t) { t.classList.remove('active-thumb'); });
    thumbElement.classList.add('active-thumb');
    var src = thumbElement.getAttribute('data-full') || thumbElement.src;
    if (norm(main.src) === norm(src)) { if (userClicked) window.startEcoAutoSlide(); return; }
    var next = ensureNextLayer();
    if (!next || reduced) { main.src = src; markPlaceholders(main.parentNode); if (userClicked) window.startEcoAutoSlide(); return; }
    var token = ++fadeToken;
    var pre = new Image();
    pre.onload = function () {
      if (token !== fadeToken) return;
      next.src = src;
      next.classList.toggle('bk-placeholder-img', src.indexOf('data:image/svg') === 0);
      requestAnimationFrame(function () {
        if (token !== fadeToken) return;
        next.classList.add('bk-fade-in');
        setTimeout(function () {
          if (token !== fadeToken) return;
          main.src = src;
          main.classList.toggle('bk-placeholder-img', src.indexOf('data:image/svg') === 0);
          next.classList.remove('bk-fade-in');
        }, 950);
      });
    };
    pre.onerror = function () { if (token === fadeToken) { main.src = PH; main.classList.add('bk-placeholder-img'); } };
    pre.src = src;
    if (userClicked) window.startEcoAutoSlide();
  };
  window.startEcoAutoSlide = function () {
    if (autoTimer) clearInterval(autoTimer);
    if (reduced) return;
    autoTimer = setInterval(function () {
      if (autoPaused || document.hidden) return;
      var thumbs = document.querySelectorAll('.p-thumb');
      if (thumbs.length < 2) return;
      var active = document.querySelector('.p-thumb.active-thumb');
      var idx = 0;
      thumbs.forEach(function (t, i) { if (t === active) idx = i; });
      window.changeEcoMainImage(thumbs[(idx + 1) % thumbs.length], false);
    }, 3500);
  };
  (function () {
    var wrap = document.querySelector('.main-image-container');
    if (!wrap) return;
    ensureNextLayer();
    markPlaceholders(wrap);
    ['mouseenter', 'touchstart', 'focusin'].forEach(function (ev) {
      wrap.addEventListener(ev, function () { autoPaused = true; }, { passive: true });
    });
    ['mouseleave', 'touchend', 'focusout'].forEach(function (ev) {
      wrap.addEventListener(ev, function () { autoPaused = false; }, { passive: true });
    });
    if (document.querySelectorAll('.p-thumb').length > 1) window.startEcoAutoSlide();
  })();

  /* --- 7 Hero v3: latest product slides, static fallback, crossfade --- */
  (function () {
    var hero = document.getElementById('bkAutoHero');
    var slidesBox = document.getElementById('bkHeroSlides');
    if (!hero || !slidesBox) return;
    var dotsBox = document.getElementById('bkHeroDots');
    var idx = 0, timer = null, paused = false, total = 0;
    function go(n) {
      if (!total) return;
      idx = (n + total) % total;
      slidesBox.querySelectorAll('.bk-hero-slide').forEach(function (s, i) { s.classList.toggle('active', i === idx); });
      if (dotsBox) dotsBox.querySelectorAll('.bk-hero-dot-v3').forEach(function (d, i) { d.classList.toggle('active', i === idx); });
    }
    function start() {
      stop();
      if (reduced || total < 2) return;
      timer = setInterval(function () { if (!paused && !document.hidden) go(idx + 1); }, 4500);
    }
    function stop() { if (timer) clearInterval(timer); }
    function renderSlides(htmlList) {
      slidesBox.innerHTML = htmlList.join('');
      total = htmlList.length;
      var skel = document.getElementById('bkHeroSkel');
      if (skel) skel.remove();
      if (dotsBox) {
        dotsBox.innerHTML = htmlList.map(function (_, i) {
          return '<button type="button" class="bk-hero-dot-v3' + (i === 0 ? ' active' : '') + '" data-idx="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>';
        }).join('');
        dotsBox.querySelectorAll('.bk-hero-dot-v3').forEach(function (d) {
          d.addEventListener('click', function () { go(parseInt(d.getAttribute('data-idx'), 10)); start(); });
        });
      }
      go(0); start();
      afterRender(slidesBox);
    }
    function staticSlides() {
      var cats = [
        { t: 'ডিজিটাল প্রোডাক্ট', d: 'সাবস্ক্রিপশন, কোর্স ও প্রিমিয়াম টুলস', u: '/search/label/Digital' },
        { t: 'গ্যাজেট ও টেক', d: 'সেরা দামে গ্যাজেট কিনুন', u: '/search/label/Gadgets' },
        { t: 'ফ্যাশন ও পোশাক', d: 'নতুন কালেকশন দেখুন', u: '/search/label/Fashion' }
      ];
      renderSlides(cats.map(function (c, i) {
        return '<a class="bk-hero-slide bk-hero-g' + i + (i === 0 ? ' active' : '') + '" href="' + c.u + '">' +
          '<span class="bk-hero-copy"><span class="bk-hero-kicker">Buykori</span>' +
          '<span class="bk-hero-title">' + esc(c.t) + '</span>' +
          '<span class="bk-hero-price" style="display:block;font-size:16px;color:#475569">' + esc(c.d) + '</span>' +
          '<span class="bk-hero-cta">এখনই দেখুন</span></span>' +
          '<img class="bk-hero-img bk-placeholder-img" src="' + PH + '" alt="Buykori"/></a>';
      }));
    }
    window.bkFetchFeed(null, 5).then(function (entries) {
      if (!entries.length) { staticSlides(); return; }
      renderSlides(entries.slice(0, 5).map(function (e, i) {
        var title = (e.title && e.title.$t) || '';
        var pr = window.bkParseEntryPrice(e);
        var img = entryImg(e, 640);
        return '<a class="bk-hero-slide bk-hero-g' + (i % 5) + (i === 0 ? ' active' : '') + '" href="' + esc(entryUrl(e)) + '">' +
          '<span class="bk-hero-copy"><span class="bk-hero-kicker">সর্বশেষ প্রোডাক্ট</span>' +
          '<span class="bk-hero-title">' + esc(title) + '</span>' +
          (pr ? '<span class="bk-hero-price">৳' + esc(pr.price) + '</span>' + (pr.old && pr.old !== pr.price ? '<span class="bk-hero-old">৳' + esc(pr.old) + '</span>' : '') : '') +
          '<br/><span class="bk-hero-cta">এখনই কিনুন</span></span>' +
          '<img class="bk-hero-img' + (img === PH ? ' bk-placeholder-img' : '') + '" src="' + esc(img) + '" alt="' + esc(title) + '" ' + (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async"/></a>';
      }));
    }).catch(staticSlides);
    var prev = hero.querySelector('.bk-hero-prev-v3'), next = hero.querySelector('.bk-hero-next-v3');
    if (prev) prev.addEventListener('click', function () { go(idx - 1); start(); });
    if (next) next.addEventListener('click', function () { go(idx + 1); start(); });
    var startX = 0;
    hero.addEventListener('mouseenter', function () { paused = true; });
    hero.addEventListener('mouseleave', function () { paused = false; });
    hero.addEventListener('touchstart', function (e) { paused = true; startX = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      var diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) go(diff > 0 ? idx + 1 : idx - 1);
      paused = false; start();
    }, { passive: true });
  })();

  /* --- 8 Search suggest chips + search page count/sort --- */
  (function () {
    var chips = [
      ['ডিজিটাল', '/search/label/Digital'], ['গ্যাজেট', '/search/label/Gadgets'],
      ['ফ্যাশন', '/search/label/Fashion'], ['বিউটি', '/search/label/Beauty'],
      ['সব প্রোডাক্ট', '/search?max-results=24']
    ];
    document.querySelectorAll('.bk-pc-search, .bk-mob-search-drawer').forEach(function (wrap) {
      var form = wrap.querySelector('form');
      var input = wrap.querySelector('input[name="q"]');
      if (!form || !input || wrap.querySelector('.bk-search-suggest')) return;
      var box = document.createElement('div');
      box.className = 'bk-search-suggest';
      box.innerHTML = '<div class="bk-ss-title">জনপ্রিয় সার্চ</div><div class="bk-ss-chips">' +
        chips.map(function (c) { return '<a class="bk-ss-chip" href="' + c[1] + '">' + esc(c[0]) + '</a>'; }).join('') + '</div>';
      wrap.appendChild(box);
      input.addEventListener('focus', function () { box.classList.add('bk-open'); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.classList.remove('bk-open'); });
      document.addEventListener('click', function (e) {
        if (!wrap.contains(e.target)) box.classList.remove('bk-open');
      });
    });
    var grid = document.getElementById('bkSearchGrid');
    var countEl = document.getElementById('bkSearchCount');
    var sortEl = document.getElementById('bkSortSelect');
    if (grid && countEl) {
      var n = grid.querySelectorAll('.eco-product-card').length;
      countEl.textContent = n ? n + 'টি প্রোডাক্ট পাওয়া গেছে' : 'কোনো প্রোডাক্ট পাওয়া যায়নি';
    }
    if (grid && sortEl) {
      var original = Array.prototype.slice.call(grid.querySelectorAll('.eco-product-card'));
      function cardPrice(card) {
        var el = card.querySelector('.eco-price-new');
        var v = el ? cleanPrice(el.textContent) : '';
        return v ? parseFloat(v) : Infinity;
      }
      sortEl.addEventListener('change', function () {
        var cards = original.slice();
        if (sortEl.value === 'price-asc') cards.sort(function (a, b) { return cardPrice(a) - cardPrice(b); });
        else if (sortEl.value === 'price-desc') cards.sort(function (a, b) { return cardPrice(b) - cardPrice(a); });
        else if (sortEl.value === 'name') cards.sort(function (a, b) {
          var ta = (a.querySelector('.eco-title') || {}).textContent || '';
          var tb = (b.querySelector('.eco-title') || {}).textContent || '';
          return ta.localeCompare(tb);
        });
        cards.forEach(function (c) { grid.appendChild(c); });
      });
    }
  })();

  markPlaceholders(document);
})();


/* ===== Buykori v4 JS block (2026-12-28) — user fixes, dedicated checkout page ===== */
(function () {
  'use strict';
  var esc = window.bkEsc || function (s) { return String(s == null ? '' : s); };
  var norm = window.bkNormUrl || function (u) { return String(u || '').toLowerCase(); };
  var PH = window.BK_PLACEHOLDER || '';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params = new URLSearchParams(location.search);
  var isCheckoutPage = params.get('page') === 'checkout' || params.has('c') || params.has('p');
  function bnNum(s) {
    var map = {'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
    var t = String(s == null ? '' : s).replace(/[০-৯]/g, function (c) { return map[c]; })
      .replace(/৳|Tk\.?|BDT/gi, '').replace(/,/g, '').trim();
    var m = t.match(/\d+(?:\.\d+)?/);
    return m ? parseFloat(m[0]) : 0;
  }
  function bnDigits(n) {
    var map = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
    return String(n).replace(/\d/g, function (d) { return map[+d]; });
  }

  /* --- 2 Unified card everywhere (homepage জনপ্রিয় style) --- */
  window.bkCardHTML = function (e) {
    var title = (e && e.title && e.title.$t) || '';
    var url = '#', links = (e && e.link) || [];
    for (var i = 0; i < links.length; i++) if (links[i].rel === 'alternate') url = links[i].href;
    var img = PH;
    if (e && e.media$thumbnail && e.media$thumbnail.url) {
      var u = e.media$thumbnail.url;
      img = u.indexOf('youtube.com') !== -1 ? u.replace('default.jpg', 'hqdefault.jpg')
        : u.replace(/\/(s|w|h)[0-9]+[^\/.]*\//g, '/w400-h400-c/').replace(/=(s|w|h)[0-9]+.*/g, '=w400-h400-c');
    } else if (e && e.content && e.content.$t) {
      var m = e.content.$t.match(/<img[^>]+src=["']([^"']+)["']/i);
      if (m) img = m[1];
    }
    var pr = window.bkParseEntryPrice ? window.bkParseEntryPrice(e) : null;
    var priceHtml = pr
      ? '<span class="eco-price-new">৳' + esc(pr.price) + '</span>' + (pr.old && pr.old !== pr.price ? ' <span class="eco-price-old">৳' + esc(pr.old) + '</span>' : '')
      : '<span class="eco-price-new bk-price-call">দাম জানতে কল করুন</span>';
    return '<article class="eco-product-card group">' +
      '<a class="eco-img-wrap" href="' + esc(url) + '"><img' + (img === PH ? ' class="bk-placeholder-img"' : '') +
      ' src="' + esc(img) + '" alt="' + esc(title) + '" loading="lazy" decoding="async" width="400" height="400"/></a>' +
      '<i class="far fa-heart eco-wishlist" role="button" tabindex="0" aria-label="Add to wishlist" onclick="window.toggleWishlist(this, event)"></i>' +
      '<div class="eco-info"><a href="' + esc(url) + '"><h3 class="eco-title">' + esc(title) + '</h3></a>' +
      '<div class="eco-pricing-row">' + priceHtml + '</div>' +
      '<div class="eco-rating-row"><span class="eco-stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></span>' +
      '<span class="eco-sold-count" style="display:none;"></span></div></div></article>';
  };
  window.bkCardHtml = window.bkCardHTML;
  function afterCards(container) {
    if (window.bkBindImageSkeletons) window.bkBindImageSkeletons(container);
    if (typeof window.updateWishlistCount === 'function') window.updateWishlistCount();
  }
  /* Category sections: reliable reload with unified card (gadget/text fix) */
  if (!isCheckoutPage) document.querySelectorAll('.bk-cat-section[data-bk-cat-label]').forEach(function (section) {
    var label = section.getAttribute('data-bk-cat-label');
    var grid = section.querySelector('.eco-grid-layout');
    if (!grid || !window.bkFetchFeed) return;
    var done = false;
    function load() {
      if (done) return; done = true;
      window.bkFetchFeed(label, 8).then(function (entries) {
        if (!entries.length) { section.setAttribute('hidden', 'hidden'); return; }
        section.removeAttribute('hidden');
        grid.innerHTML = entries.slice(0, 4).map(window.bkCardHTML).join('');
        grid.classList.add('bk-fade-cards');
        afterCards(grid);
      }).catch(function () { section.setAttribute('hidden', 'hidden'); });
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { io.disconnect(); load(); }
      }, { rootMargin: '900px' });
      io.observe(section);
      setTimeout(load, 4000);
    } else load();
  });

  /* --- 1 Hero plain stock slides, small arrows --- */
  (function () {
    var hero = document.getElementById('bkAutoHero');
    if (!hero || isCheckoutPage) return;
    var slides = hero.querySelectorAll('.bk-hero-slide-v4');
    var dotsBox = document.getElementById('bkHeroDotsV4');
    if (!slides.length) return;
    var idx = 0, timer = null, paused = false;
    if (dotsBox) {
      dotsBox.innerHTML = Array.prototype.map.call(slides, function (_, i) {
        return '<button type="button" class="bk-hero-dot-v4' + (i === 0 ? ' active' : '') + '" data-idx="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>';
      }).join('');
      dotsBox.querySelectorAll('.bk-hero-dot-v4').forEach(function (d) {
        d.addEventListener('click', function () { go(parseInt(d.getAttribute('data-idx'), 10)); start(); });
      });
    }
    function go(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('active', i === idx); });
      if (dotsBox) dotsBox.querySelectorAll('.bk-hero-dot-v4').forEach(function (d, i) { d.classList.toggle('active', i === idx); });
    }
    function start() {
      stop();
      if (reduced || slides.length < 2) return;
      timer = setInterval(function () { if (!paused && !document.hidden) go(idx + 1); }, 4000);
    }
    function stop() { if (timer) clearInterval(timer); }
    var prev = hero.querySelector('.bk-hero-prev-v4'), next = hero.querySelector('.bk-hero-next-v4');
    if (prev) prev.addEventListener('click', function () { go(idx - 1); start(); });
    if (next) next.addEventListener('click', function () { go(idx + 1); start(); });
    var startX = 0;
    hero.addEventListener('mouseenter', function () { paused = true; });
    hero.addEventListener('mouseleave', function () { paused = false; });
    hero.addEventListener('touchstart', function (e) { paused = true; startX = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      var diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) go(diff > 0 ? idx + 1 : idx - 1);
      paused = false; start();
    }, { passive: true });
    go(0); start();
  })();

  /* --- 3 Variant buttons: name + price + check (existing + future renders) --- */
  function enhanceVariantButtons(root) {
    (root || document).querySelectorAll('.size-btn').forEach(function (btn) {
      if (btn.querySelector('.bk-var-name')) return;
      var name = btn.getAttribute('data-name') || btn.textContent.trim();
      var price = btn.getAttribute('data-price') || '';
      btn.innerHTML = '<span class="bk-var-name">' + esc(name) + '</span>' +
        (price ? '<span class="bk-var-price">৳' + esc(price) + '</span>' : '') +
        '<span class="bk-var-check"><i class="fas fa-check"></i></span>';
      btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
    });
  }
  enhanceVariantButtons(document);
  var origSelectVariant = window.selectDynamicVariant;
  if (typeof origSelectVariant === 'function') {
    window.selectDynamicVariant = function (btn, labelPrefix) {
      origSelectVariant(btn, labelPrefix);
      if (btn && btn.parentElement) btn.parentElement.querySelectorAll('.size-btn').forEach(function (b) {
        b.setAttribute('aria-pressed', b.classList.contains('active') ? 'true' : 'false');
      });
    };
  }

  /* --- 4 Share: X removed (safety sweep) --- */
  document.querySelectorAll('[data-bk-share="x"]').forEach(function (a) { a.remove(); });

  /* --- 7 Cross-sell offer: fetch all, render 12, retry/cache --- */
  function csCountEl() {
    var box = document.querySelector('.cross-sell-box');
    var container = document.getElementById('crossSellContainer');
    if (!box || !container) return null;
    var el = document.getElementById('bkCsCount');
    if (!el) {
      el = document.createElement('div');
      el.id = 'bkCsCount'; el.className = 'bk-cs-count';
      box.insertBefore(el, container);
    }
    return el;
  }
  function renderCrossSellUIV4() {
    var container = document.getElementById('crossSellContainer');
    if (!container) return;
    var countEl = csCountEl();
    if (!window.__bkState.cachedCrossSellProducts.length) {
      container.innerHTML = '<div class="bk-cs-error">কোনো অফার প্রোডাক্ট পাওয়া যায়নি।</div>';
      if (countEl) countEl.textContent = '';
      return;
    }
    if (countEl) countEl.textContent = bnDigits(window.__bkState.cachedCrossSellProducts.length) + 'টি অফার প্রোডাক্ট — প্রতিটিতে ৳৫০ ছাড়';
    container.innerHTML = window.__bkState.cachedCrossSellProducts.map(function (p) {
      var sel = window.__bkState.selectedCrossSell.some(function (item) { return item.id === p.id; });
      return '<div class="cs-item' + (sel ? ' selected' : '') + '" data-cs-id="' + esc(p.id) + '" role="button" tabindex="0" aria-pressed="' + (sel ? 'true' : 'false') + '">' +
        '<img src="' + esc(p.img) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async" width="56" height="56"/>' +
        '<div class="cs-item-info"><div class="cs-item-title">' + esc(p.title) + '</div>' +
        '<div class="cs-item-price">৳' + esc(p.price) + '<span class="cs-off-badge">৳৫০ ছাড়</span></div></div>' +
        '<div class="cs-check"><i class="fas fa-check"></i></div></div>';
    }).join('');
  }
  window.toggleCrossSellItem = function (id, title, price) {
    var i = window.__bkState.selectedCrossSell.findIndex(function (p) { return p.id === id; });
    if (i > -1) window.__bkState.selectedCrossSell.splice(i, 1);
    else window.__bkState.selectedCrossSell.push({ id: id, title: title, price: price });
    window.__bkState.crossSellDiscount = window.__bkState.selectedCrossSell.length * 50;
    renderCrossSellUIV4();
    window.__bkState.updateCheckoutSummary();
  };
  (function () {
    var container = document.getElementById('crossSellContainer');
    if (!container) return;
    container.addEventListener('click', function (e) {
      var item = e.target.closest ? e.target.closest('.cs-item[data-cs-id]') : null;
      if (!item) return;
      var p = window.__bkState.cachedCrossSellProducts.filter(function (x) { return x.id === item.getAttribute('data-cs-id'); })[0];
      if (p) window.toggleCrossSellItem(p.id, p.title, p.price);
    });
    container.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var item = e.target.closest ? e.target.closest('.cs-item[data-cs-id]') : null;
      if (!item) return;
      e.preventDefault();
      var p = window.__bkState.cachedCrossSellProducts.filter(function (x) { return x.id === item.getAttribute('data-cs-id'); })[0];
      if (p) window.toggleCrossSellItem(p.id, p.title, p.price);
    });
  })();
  window.bkRenderCrossSellV4 = function (force) {
    var container = document.getElementById('crossSellContainer');
    if (!container) return;
    var header = document.querySelector('.cs-header');
    if (header) header.classList.add('open');
    container.classList.add('show');
    function applyAll(all) {
      var curUrl = norm((window.__bkState.chkMainItem && window.__bkState.chkMainItem.url) || '');
      var curTitle = String((window.__bkState.chkMainItem && window.__bkState.chkMainItem.title) || '').split(' - ')[0].trim().toLowerCase();
      var seen = {}, list = [];
      (all || []).forEach(function (p) {
        if (!p || !(p.price > 0)) return;
        if (curUrl && norm(p.url) === curUrl) return;
        if (curTitle && String(p.title).trim().toLowerCase() === curTitle) return;
        var key = norm(p.url) || String(p.title).toLowerCase();
        if (seen[key]) return;
        seen[key] = 1; list.push(p);
      });
      window.__bkState.cachedCrossSellProducts = list.slice(0, 12);
      renderCrossSellUIV4();
    }
    if (!force) {
      try {
        var cached = JSON.parse(sessionStorage.getItem('bk_crosssell_v4') || 'null');
        if (cached && Date.now() - cached.t < 5 * 60 * 1000 && cached.items && cached.items.length) {
          applyAll(cached.items); return;
        }
      } catch (e) {}
    }
    container.innerHTML = '<div class="bk-cs-skel-row bk-skel"></div><div class="bk-cs-skel-row bk-skel"></div>' +
      '<div class="bk-cs-skel-row bk-skel"></div><div class="bk-cs-skel-row bk-skel"></div>';
    var countEl = csCountEl();
    if (countEl) countEl.textContent = 'অফার প্রোডাক্ট লোড হচ্ছে...';
    if (!window.bkFetchFeed) {
      container.innerHTML = '<div class="bk-cs-error">লোড করা যায়নি। <button type="button" class="bk-rel-retry" onclick="window.bkRenderCrossSellV4(true)">আবার চেষ্টা করুন</button></div>';
      return;
    }
    window.bkFetchFeed(null, 50).then(function (entries) {
      var items = [];
      (entries || []).forEach(function (e, idx) {
        var title = (e.title && e.title.$t) || '';
        var pr = window.bkParseEntryPrice ? window.bkParseEntryPrice(e) : null;
        var price = pr ? bnNum(pr.price) : 0;
        if (!title || !(price > 0)) return;
        var url = '#', links = e.link || [];
        for (var i = 0; i < links.length; i++) if (links[i].rel === 'alternate') url = links[i].href;
        var img = PH;
        if (e.media$thumbnail && e.media$thumbnail.url) {
          img = e.media$thumbnail.url.replace(/\/(s|w|h)[0-9]+[^\/.]*\//g, '/w150-h150-c/').replace(/=(s|w|h)[0-9]+.*/g, '=w150-h150-c');
        }
        items.push({ id: 'cs_' + idx + '_' + Math.abs(title.split('').reduce(function (a, c) { return a + c.charCodeAt(0); }, 0)), title: title, price: price, img: img, url: url });
      });
      try { sessionStorage.setItem('bk_crosssell_v4', JSON.stringify({ t: Date.now(), items: items })); } catch (e) {}
      applyAll(items);
    }).catch(function () {
      container.innerHTML = '<div class="bk-cs-error">অফার প্রোডাক্ট লোড করা যায়নি।<br/>' +
        '<button type="button" class="bk-rel-retry" onclick="window.bkRenderCrossSellV4(true)">আবার চেষ্টা করুন</button></div>';
      if (countEl) countEl.textContent = '';
    });
  };

  /* --- 6 Dedicated checkout PAGE (no popup), per-product parameter --- */
  function blockedAccount() {
    var expiration = localStorage.getItem('trx_block_expiration');
    if (expiration && Date.now() < parseInt(expiration, 10)) {
      if (typeof Swal !== 'undefined') {
        Swal.fire({ icon: 'error', title: 'একাউন্ট ব্লকড', text: 'অতিরিক্ত ভুল তথ্য দেওয়ার কারণে ৭ দিনের জন্য ব্লক করা হয়েছে।' });
      } else if (typeof window.showErrorAlert === 'function') window.showErrorAlert('একাউন্ট ব্লকড।');
      return true;
    }
    return false;
  }
  function cartBundle(cart) {
    if (cart.length === 1) {
      return { qty: parseInt(cart[0].qty, 10) || 1,
        item: { title: cart[0].title, price: bnNum(cart[0].price), img: cart[0].img || PH, isCart: true, url: cart[0].url || '' } };
    }
    var total = 0, titles = [];
    cart.forEach(function (item) {
      total += bnNum(item.price) * (parseInt(item.qty, 10) || 1);
      titles.push((item.qty || 1) + 'x ' + item.title);
    });
    return { qty: 1, item: { title: '(Bundle) ' + titles.join(' + '), price: total, img: (cart[0] && cart[0].img) || PH, isCart: true, url: '' } };
  }
  window.openCheckout = function (isDirectBuy) {
    if (isCheckoutPage) return;
    if (blockedAccount()) return;
    var ref = params.get('r') || params.get('ref') || params.get('reffer');
    var refPart = ref ? '&r=' + encodeURIComponent(ref) : '';
    if (isDirectBuy) {
      var titleEl = document.querySelector('.product-title-eco');
      var priceEl = document.querySelector('.new-p');
      var imgEl = document.getElementById('main-product-image');
      var qtyEl = document.getElementById('qty');
      if (!titleEl || !priceEl) return;
      var variant = window.selectedVariantName || '';
      var title = titleEl.innerText.trim() + (variant ? ' - ' + variant : '');
      var qty = Math.max(1, Math.min(99, parseInt(qtyEl ? qtyEl.value : '1', 10) || 1));
      var isVirtual = params.has('pt') && params.has('pp');
      var productPath = isVirtual ? 'virtual' : location.pathname;
      var item = { title: title, price: bnNum(priceEl.innerText), img: imgEl ? imgEl.src : PH,
        variant: variant, qty: qty, url: productPath, isCart: false, ts: Date.now() };
      try { sessionStorage.setItem('bk_checkout_item', JSON.stringify(item)); } catch (e) {}
      var shortPath = isVirtual ? 'virtual' : productPath.replace(/^\//, '').replace(/\.html$/, '');
      var varBtns = document.querySelectorAll('#rendered-size-options .size-btn');
      var varIdx = -1;
      for (var vi = 0; vi < varBtns.length; vi++) { if (varBtns[vi].classList.contains('active')) varIdx = vi; }
      location.href = '/?c=' + shortPath +
        (varBtns.length ? '&v=' + Math.max(0, varIdx) : '') +
        (qty > 1 ? '&q=' + qty : '') + refPart;
    } else {
      var cart = [];
      try { cart = JSON.parse(localStorage.getItem('teplive_cart')) || []; } catch (e) {}
      if (!cart.length) {
        if (typeof window.showErrorAlert === 'function') window.showErrorAlert('চেকআউট করার জন্য কার্টে প্রোডাক্ট যুক্ত করুন।');
        return;
      }
      var bundle = cartBundle(cart);
      try {
        sessionStorage.setItem('bk_checkout_item', JSON.stringify({
          title: bundle.item.title, price: bundle.item.price, img: bundle.item.img,
          qty: bundle.qty, url: '', isCart: true, cartItems: cart, ts: Date.now()
        }));
      } catch (e) {}
      if (typeof window.closeAllDrawers === 'function') window.closeAllDrawers();
      location.href = '/?c=cart' + refPart;
    }
  };
  window.closeCheckout = function () {
    var step4 = document.getElementById('chkStep4');
    if (step4 && step4.classList.contains('active')) { location.href = '/'; return; }
    if (params.has('p')) {
      var pBack = params.get('p');
      if (pBack === '' || pBack === '1') { location.href = location.pathname; return; }
      if (pBack && pBack.toLowerCase() !== 'cart') {
        location.href = '/' + pBack.replace(/^\//, '').replace(/\.html$/, '') + '.html'; return;
      }
    }
    var product = params.get('product');
    var cBack = params.get('c');
    if (!product && cBack && cBack !== 'cart' && cBack !== 'virtual') product = '/' + cBack.replace(/^\//, '').replace(/\.html$/, '') + '.html';
    if (product && product !== 'virtual' && product.charAt(0) === '/') { location.href = product; return; }
    if (document.referrer && norm(document.referrer).indexOf(norm(location.origin)) === 0) { history.back(); return; }
    location.href = '/';
  };
  window.forceCloseCheckout = function () {
    var fomo = document.getElementById('fomoPopupOverlay');
    if (fomo) fomo.classList.remove('show');
    if (isCheckoutPage) { location.href = '/'; return; }
    var overlay = document.getElementById('tepCheckoutOverlay');
    if (overlay) overlay.classList.remove('show');
    document.body.style.overflow = 'auto';
  };

  function checkoutSkeletonHtml() {
    return '<div class="bk-ck-skel" id="bkCkSkel"><div>' +
      '<div class="bk-skel" style="height:28px;width:55%;margin-bottom:16px"></div>' +
      '<div class="bk-skel" style="height:52px;margin-bottom:12px"></div>' +
      '<div class="bk-skel" style="height:52px;margin-bottom:12px"></div>' +
      '<div class="bk-skel" style="height:52px;margin-bottom:12px"></div>' +
      '<div class="bk-skel" style="height:54px"></div></div><div>' +
      '<div class="bk-skel" style="height:84px;margin-bottom:12px"></div>' +
      '<div class="bk-skel" style="height:180px;margin-bottom:12px"></div>' +
      '<div class="bk-skel" style="height:54px"></div></div></div>';
  }
  function setupCheckoutItem(item, qty) {
    if (!item || !(bnNum(item.price) > 0)) {
      var nb0 = document.getElementById('chkNextBtn');
      if (nb0) { nb0.disabled = true; nb0.innerHTML = 'প্রোডাক্ট লোড হচ্ছে...'; }
      var left0 = document.querySelector('.chk-left');
      if (left0) left0.classList.add('bk6-loading');
      return;
    }
    window.__bkState.chkMainItem = item;
    window.__bkState.chkQty = Math.max(1, Math.min(99, parseInt(qty, 10) || 1));
    window.__bkState.selectedCrossSell = [];
    window.__bkState.crossSellDiscount = 0;
    window.__bkState.promoDiscount = 0;
    window.__bkState.appliedPromo = '';
    var promoInp = document.getElementById('ecoPromoCode');
    if (promoInp) promoInp.value = '';
    var pBadge = document.getElementById('promoBadge');
    if (pBadge) pBadge.style.display = 'none';
    var imgEl = document.getElementById('chkMainImg');
    if (imgEl) imgEl.src = item.img || PH;
    var titleEl = document.getElementById('chkMainTitle');
    if (titleEl) titleEl.innerText = item.title;
    var priceEl = document.getElementById('chkMainPrice');
    if (priceEl) priceEl.innerText = '৳' + item.price;
    var qtyInput = document.getElementById('chkQtyInput');
    if (qtyInput) qtyInput.value = window.__bkState.chkQty;
    var qtyWrap = document.querySelector('.chk-qty-wrap');
    if (qtyWrap) qtyWrap.style.display = 'flex';
    try {
      var savedUser = JSON.parse(localStorage.getItem('teplive_user_info') || 'null');
      if (savedUser) {
        if (savedUser.name) document.getElementById('chkName').value = savedUser.name;
        if (savedUser.phone) document.getElementById('chkPhone').value = savedUser.phone;
        if (savedUser.email) document.getElementById('chkEmail').value = savedUser.email;
      }
    } catch (e) {}
    if (typeof window.populateAffiliateField === 'function') window.populateAffiliateField();
    window.bkRenderCrossSellV4(false);
    window.__bkState.updateCheckoutSummary();
    var leftOk = document.querySelector('.chk-left');
    if (leftOk) leftOk.classList.remove('bk6-loading');
    var errOk = document.getElementById('bk6ItemError');
    if (errOk) errOk.classList.remove('show');
    var nbOk = document.getElementById('chkNextBtn');
    if (nbOk) { nbOk.disabled = false; nbOk.innerHTML = 'পরবর্তী ধাপ <i class="fas fa-arrow-right"></i>'; }
    if (typeof window.goToStep1 === 'function') window.goToStep1();
    if (typeof window.__bkState.advancedMetaTrack === 'function') {
      window.__bkState.advancedMetaTrack('InitiateCheckout', { content_name: item.title, value: window.__bkState.finalTotal, currency: 'BDT' });
    }
  }
  function fetchProductItem(productPath, variant, qty) {
    return fetch(productPath, { credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var titleEl = doc.querySelector('.product-title-eco') || doc.querySelector('h1');
        var ogTitle = doc.querySelector('meta[property="og:title"]');
        var title = titleEl ? titleEl.textContent.trim() : (ogTitle ? ogTitle.getAttribute('content') : '');
        var price = 0;
        if (variant) {
          var spans = doc.querySelectorAll('.p-variants span');
          if (variant.charAt(0) === '#') {
            var vIdx = parseInt(variant.slice(1), 10);
            if (spans[vIdx]) { price = bnNum(spans[vIdx].getAttribute('data-price')); variant = spans[vIdx].textContent.trim(); }
          } else {
            for (var i = 0; i < spans.length; i++) {
              if (spans[i].textContent.trim() === variant) { price = bnNum(spans[i].getAttribute('data-price')); break; }
            }
          }
        }
        if (!price) {
          var pp = doc.querySelector('.p-price');
          if (pp) price = bnNum(pp.textContent);
        }
        if (!price) {
          var np = doc.querySelector('.new-p');
          if (np) price = bnNum(np.textContent);
        }
        var imgEl = doc.getElementById('main-product-image');
        var ogImg = doc.querySelector('meta[property="og:image"]');
        var img = (imgEl && imgEl.getAttribute('src')) || (ogImg && ogImg.getAttribute('content')) || PH;
        if (!title || !(price > 0)) throw new Error('product parse fail');
        return { item: { title: title + (variant ? ' - ' + variant : ''), price: price, img: img,
          isCart: false, url: productPath, variant: variant || '' }, qty: qty };
      });
  }
  function initCheckoutPage() {
    document.body.classList.add('bk-checkout-page');
    document.title = 'অর্ডার করুন | Buykori';
    var robots = document.createElement('meta');
    robots.name = 'robots'; robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    var main = document.querySelector('.main-wrapper') || document.querySelector('main') || document.body;
    var overlay = document.getElementById('tepCheckoutOverlay');
    if (!overlay) return;
    var product = params.get('product');
    var cParam = params.get('c');
    var pParam = params.get('p');
    if (!product && params.has('p')) {
      if (pParam === '' || pParam === '1') product = location.pathname;
      else if (pParam && pParam.toLowerCase() !== 'cart') {
        product = '/' + pParam.replace(/^https?:\/\/[^/]+/, '').replace(/^\//, '').replace(/\.html$/, '') + '.html';
      }
    }
    if (!product && cParam && cParam !== 'cart') {
      product = cParam === 'virtual' ? 'virtual' : '/' + cParam.replace(/^\//, '').replace(/\.html$/, '') + '.html';
    }
    if (params.get('page') === 'checkout' && product && product !== 'virtual') {
      try { history.replaceState(null, '', '/?c=' + product.replace(/^\//, '').replace(/\.html$/, '')); } catch (e) {}
    }
    var backHref = (product && product !== 'virtual' && product.charAt(0) === '/') ? product : '/';
    var page = document.createElement('div');
    page.id = 'bkCheckoutPage';
    page.innerHTML =
      '<div class="bk-ck-head"><a class="bk-ck-back" href="' + esc(backHref) + '"><i class="fas fa-arrow-left"></i> ফিরে যান</a>' +
      '<h1 class="bk-ck-title">অর্ডার করুন</h1>' +
      '<span class="bk-ck-secure"><i class="fas fa-lock"></i> নিরাপদ চেকআউট</span>' +
      '<span class="bk-ck-fomo" id="bkCkFomo"><i class="fas fa-gift"></i> ৳৫০০+ অর্ডারে ৳৫০ ছাড় · <span id="bkCkFomoTime">১৫:০০</span></span></div>' +
      '<ol class="bk-ck-progress" id="bkCkProgress">' +
      '<li class="active"><span class="bk-ck-num">১</span><span class="bk-ck-lbl">তথ্য</span></li>' +
      '<li><span class="bk-ck-num">২</span><span class="bk-ck-lbl">পেমেন্ট মেথড</span></li>' +
      '<li><span class="bk-ck-num">৩</span><span class="bk-ck-lbl">পেমেন্ট</span></li>' +
      '<li><span class="bk-ck-num">৪</span><span class="bk-ck-lbl">সম্পন্ন</span></li></ol>' +
      '<div id="bkCkBody"></div>';
    main.appendChild(page);
    var bodyBox = page.querySelector('#bkCkBody');
    overlay.classList.remove('show');
    overlay.classList.add('bk-checkout-static');
    bodyBox.appendChild(overlay);
    document.body.style.overflow = 'auto';
    var nbInit = document.getElementById('chkNextBtn');
    if (nbInit) { nbInit.disabled = true; nbInit.innerHTML = 'প্রোডাক্ট লোড হচ্ছে...'; }
    var leftInit = document.querySelector('.chk-left');
    if (leftInit) leftInit.classList.add('bk6-loading');
    /* Progress indicator follows step changes */
    function syncProgress() {
      var step = 1;
      [1, 2, 3, 4].forEach(function (n) {
        var el = document.getElementById('chkStep' + n);
        if (el && el.classList.contains('active')) step = n;
      });
      page.querySelectorAll('#bkCkProgress li').forEach(function (li, i) {
        li.classList.toggle('active', i === step - 1);
        li.classList.toggle('done', i < step - 1);
      });
    }
    if ('MutationObserver' in window) {
      var mo = new MutationObserver(syncProgress);
      [1, 2, 3, 4].forEach(function (n) {
        var el = document.getElementById('chkStep' + n);
        if (el) mo.observe(el, { attributes: true, attributeFilter: ['class'] });
      });
    }
    syncProgress();
    /* FOMO timer/discount inside page */
    (function () {
      var end = parseInt(localStorage.getItem('tep_fomo_end') || '0', 10);
      if (!end || end < Date.now()) {
        end = Date.now() + 15 * 60 * 1000;
        try { localStorage.setItem('tep_fomo_end', String(end)); } catch (e) {}
      }
      var timeEl = document.getElementById('bkCkFomoTime');
      var banner = document.getElementById('bkCkFomo');
      function tick() {
        var left = end - Date.now();
        if (left <= 0) {
          if (banner) banner.style.display = 'none';
          if (window.__bkState.chkMainItem) window.__bkState.updateCheckoutSummary();
          return;
        }
        var m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
        if (timeEl) timeEl.textContent = bnDigits((m < 10 ? '0' : '') + m) + ':' + bnDigits((s < 10 ? '0' : '') + s);
        setTimeout(tick, 1000);
      }
      tick();
    })();
    function emptyState(msg) {
      overlay.style.display = 'none';
      var empty = document.createElement('div');
      empty.className = 'bk-ck-empty';
      empty.innerHTML = '<h2>অর্ডার করার মতো প্রোডাক্ট নেই</h2><p>' + esc(msg) + '</p>' +
        '<a href="/search?max-results=24">সব প্রোডাক্ট দেখুন</a>';
      bodyBox.appendChild(empty);
    }
    if (blockedAccount()) { emptyState('আপনার একাউন্ট সাময়িকভাবে ব্লক করা হয়েছে।'); return; }
    var sessionItem = null;
    try { sessionItem = JSON.parse(sessionStorage.getItem('bk_checkout_item') || 'null'); } catch (e) {}
    if (params.get('cart') === '1' || cParam === 'cart' || (params.get('p') || '').toLowerCase() === 'cart') {
      var cart = [];
      try { cart = JSON.parse(localStorage.getItem('teplive_cart')) || []; } catch (e) {}
      if (!cart.length && sessionItem && sessionItem.cartItems) cart = sessionItem.cartItems;
      if (!cart.length) { emptyState('আপনার কার্ট খালি। প্রোডাক্ট যোগ করে আবার চেষ্টা করুন।'); return; }
      var bundle = cartBundle(cart);
      setupCheckoutItem(bundle.item, bundle.qty);
      return;
    }
    if (product) {
      var variant = params.get('variant') || (params.has('v') ? '#' + params.get('v') : '');
      var qty = Math.max(1, Math.min(99, parseInt(params.get('q') || params.get('qty') || '1', 10) || 1));
      if (sessionItem && sessionItem.price > 0 &&
          (function (a, b) { a = String(a || '').replace(/\/$/, ''); b = String(b || '').replace(/\/$/, '');
            return a === b || (a && b && (a.slice(-b.length) === b || b.slice(-a.length) === a)); })(sessionItem.url, product) &&
          (!variant || variant.charAt(0) === '#' || sessionItem.variant === variant) &&
          Date.now() - (sessionItem.ts || 0) < 2 * 60 * 60 * 1000) {
        setupCheckoutItem({ title: sessionItem.title, price: bnNum(sessionItem.price),
          img: sessionItem.img || PH, isCart: false, url: product, variant: sessionItem.variant || '' }, qty);
        return;
      }
      if (product === 'virtual' || product.charAt(0) !== '/' || product.indexOf('//') === 0) {
        emptyState('প্রোডাক্টের তথ্য পাওয়া যায়নি। প্রোডাক্ট পেজ থেকে আবার Buy Now করুন।');
        return;
      }
      overlay.style.display = 'none';
      bodyBox.insertAdjacentHTML('afterbegin', checkoutSkeletonHtml());
      (function attemptFetch(n) {
        fetchProductItem(product, variant, qty).then(function (res) {
          var skel = document.getElementById('bkCkSkel');
          if (skel) skel.remove();
          overlay.style.display = '';
          setupCheckoutItem(res.item, res.qty);
        }).catch(function () {
          if (n < 2) { setTimeout(function () { attemptFetch(n + 1); }, 700); return; }
          var skel = document.getElementById('bkCkSkel');
          if (skel) skel.remove();
          overlay.style.display = '';
          var leftErr = document.querySelector('.chk-left');
          if (leftErr) {
            leftErr.classList.remove('bk6-loading');
            var eb = document.getElementById('bk6ItemError');
            if (!eb) {
              eb = document.createElement('div');
              eb.id = 'bk6ItemError'; eb.className = 'bk6-item-error';
              eb.innerHTML = 'প্রোডাক্টের তথ্য লোড করা যায়নি। আবার চেষ্টা করুন অথবা প্রোডাক্ট পেজ থেকে Buy Now করুন।<br/>' +
                '<button type="button" onclick="location.reload()">আবার চেষ্টা করুন</button>';
              leftErr.appendChild(eb);
            }
            eb.classList.add('show');
          }
          var nbErr = document.getElementById('chkNextBtn');
          if (nbErr) { nbErr.disabled = true; nbErr.innerHTML = 'প্রোডাক্ট লোড হয়নি'; }
        });
      })(1);
      return;
    }
    emptyState('প্রোডাক্ট পেজ থেকে Buy Now করলে এখানে অর্ডার করা যাবে।');
  }
  if (isCheckoutPage) initCheckoutPage();
})();


/* ===== Buykori v5 JS block (2026-12-28) — smart search, variant dropdown, A4 receipt ===== */
(function () {
  'use strict';
  var esc5 = window.bkEsc || function (s) { return String(s == null ? '' : s); };
  var PH5 = window.BK_PLACEHOLDER || '';
  var params5 = new URLSearchParams(location.search);

  /* --- 2 Smart search suggestions (PC + mobile shared) --- */
  var BK_CATS = [
    ['digital', 'ডিজিটাল', '/search/label/Digital'], ['gadget', 'গ্যাজেট ও টেক', '/search/label/Gadgets'],
    ['electronics', 'ইলেকট্রনিক্স', '/search/label/Electronics'], ['fashion', 'ফ্যাশন ও পোশাক', '/search/label/Fashion'],
    ['beauty', 'বিউটি ও কসমেটিকস', '/search/label/Beauty'], ['health', 'স্বাস্থ্য ও মেডিকেল', '/search/label/Health'],
    ['book', 'বই ও স্টেশনারি', '/search/label/Books']
  ];
  function bkSmartPrice(e) {
    var html = (e.content && e.content.$t) || (e.summary && e.summary.$t) || '';
    if (!html) return '';
    var d = document.createElement('div'); d.innerHTML = html;
    var p = d.querySelector('.p-price');
    if (p && p.textContent.trim()) return p.textContent.trim();
    var v = d.querySelector('.p-variants span[data-price]');
    return v ? v.getAttribute('data-price') : '';
  }
  function bkSmartFetch(term) {
    var key = 'bk_smart_' + term.toLowerCase();
    try {
      var cached = sessionStorage.getItem(key);
      if (cached) return Promise.resolve(JSON.parse(cached));
    } catch (e) {}
    var url = '/feeds/posts/default?alt=json&q=' + encodeURIComponent(term) + '&max-results=6';
    function once() {
      var ctrl = ('AbortController' in window) ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;
      return fetch(url, { credentials: 'same-origin', signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { if (timer) clearTimeout(timer); if (!r.ok) throw new Error('http'); return r.json(); })
        .then(function (d) { return (d && d.feed && d.feed.entry) || []; });
    }
    return once().catch(once).then(function (entries) {
      var slim = entries.map(function (e) {
        var url2 = '#';
        (e.link || []).forEach(function (l) { if (l.rel === 'alternate') url2 = l.href; });
        var img = PH5;
        if (e.media$thumbnail) img = e.media$thumbnail.url.replace(/\/(s|w|h)[0-9]+[^\/]*\//g, '/w200-h200-c/');
        return { title: (e.title && e.title.$t) || '', url: url2, img: img, price: bkSmartPrice(e) };
      });
      try { sessionStorage.setItem(key, JSON.stringify(slim)); } catch (e) {}
      return slim;
    });
  }
  window.bkSmartSearch = function (input) {
    if (!input || input.getAttribute('data-bk-smart')) return;
    input.setAttribute('data-bk-smart', '1');
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-expanded', 'false');
    var host = input.closest('.bk-pc-search') || input.closest('#mobileSearchBox') || input.form;
    if (!host) return;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    var panel = document.createElement('div');
    panel.className = 'bk-smart-panel';
    panel.setAttribute('role', 'listbox');
    host.appendChild(panel);
    var timer = null, activeIdx = -1, rows = [];
    function close() { panel.classList.remove('open'); input.setAttribute('aria-expanded', 'false'); activeIdx = -1; }
    function open(html) {
      panel.innerHTML = html;
      panel.classList.add('open');
      input.setAttribute('aria-expanded', 'true');
      rows = Array.prototype.slice.call(panel.querySelectorAll('.bk-smart-row'));
      activeIdx = -1;
    }
    function popularHtml() {
      return '<div class="bk-smart-chips">' + BK_CATS.map(function (c) {
        return '<a href="' + c[2] + '">' + esc5(c[1]) + '</a>';
      }).join('') + '<a href="/search?max-results=24">সব প্রোডাক্ট</a></div>';
    }
    function render(term, items) {
      var cat = BK_CATS.filter(function (c) {
        return c[0].indexOf(term.toLowerCase()) > -1 || c[1].indexOf(term) > -1;
      })[0];
      var html = '';
      if (cat) html += '<a class="bk-smart-row" role="option" href="' + cat[2] + '"><img src="' + esc5(PH5) + '" alt=""/><span class="bk-smart-info"><span class="bk-smart-title">' + esc5(cat[1]) + '</span><div class="bk-smart-cat">ক্যাটাগরি দেখুন</div></span></a>';
      html += items.map(function (it) {
        return '<a class="bk-smart-row" role="option" href="' + esc5(it.url) + '">' +
          '<img src="' + esc5(it.img) + '" alt="" loading="lazy"/>' +
          '<span class="bk-smart-info"><span class="bk-smart-title">' + esc5(it.title) + '</span>' +
          (it.price ? '<div class="bk-smart-price">৳' + esc5(it.price) + '</div>' : '') + '</span></a>';
      }).join('');
      if (!items.length && !cat) html += '<div style="padding:14px;color:#64748B;font-size:14px">কোনো প্রোডাক্ট পাওয়া যায়নি। জনপ্রিয় ক্যাটাগরি:</div>' + popularHtml();
      html += '<a class="bk-smart-foot" href="/search?q=' + encodeURIComponent(term) + '">সব ফলাফল দেখুন</a>';
      open(html);
    }
    input.addEventListener('input', function () {
      var term = input.value.trim();
      clearTimeout(timer);
      if (term.length < 2) { close(); return; }
      timer = setTimeout(function () {
        open('<div class="bk-smart-skel"><div class="bk-skel" style="width:48px;height:48px"></div><div style="flex:1"><div class="bk-skel" style="height:14px;margin-bottom:8px"></div><div class="bk-skel" style="height:14px;width:40%"></div></div></div>');
        bkSmartFetch(term).then(function (items) {
          if (input.value.trim() === term) render(term, items);
        }).catch(function () { if (input.value.trim() === term) render(term, []); });
      }, 250);
    });
    input.addEventListener('focus', function () {
      if (input.value.trim().length < 2) open(popularHtml());
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { close(); return; }
      if (!rows.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        activeIdx = e.key === 'ArrowDown'
          ? Math.min(rows.length - 1, activeIdx + 1)
          : Math.max(0, activeIdx - 1);
        rows.forEach(function (r, i) { r.classList.toggle('active', i === activeIdx); });
      } else if (e.key === 'Enter' && activeIdx >= 0) {
        e.preventDefault();
        location.href = rows[activeIdx].href;
      }
    });
    document.addEventListener('click', function (e) {
      if (!host.contains(e.target)) close();
    });
  };
  document.querySelectorAll('.bk-pc-search input[name="q"], #mobileSearchBox input[name="q"]')
    .forEach(function (inp) { window.bkSmartSearch(inp); });
  var mobBtn = document.querySelector('.bk-mob-search-btn');
  if (mobBtn) mobBtn.addEventListener('click', function () {
    var box = document.getElementById('mobileSearchBox');
    var inp = box ? box.querySelector('input[name="q"]') : null;
    if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (inp) setTimeout(function () { inp.focus(); }, 250);
  });

  /* --- 4 Variant Choose Option dropdown --- */
  function buildVariantDropdown() {
    var container = document.getElementById('dynamic-variants-container');
    var grid = document.getElementById('rendered-size-options');
    if (!container || !grid) return;
    var btns = Array.prototype.slice.call(grid.querySelectorAll('.size-btn'));
    if (!btns.length) return;
    var old = container.querySelector('.bk-variant-wrap');
    var sig = btns.map(function (b) { return b.getAttribute('data-name'); }).join('|');
    if (old && old.getAttribute('data-sig') === sig) { syncVariantBar(); return; }
    if (old) old.remove();
    grid.classList.add('bk-variant-hidden');
    var wrap = document.createElement('div');
    wrap.className = 'bk-variant-wrap';
    wrap.setAttribute('data-sig', sig);
    var labelEl = document.getElementById('selected-variant-label');
    var labelText = 'Choose option';
    if (labelEl && labelEl.textContent.indexOf(':') > -1) labelText = labelEl.textContent.split(':')[0].trim() || labelText;
    wrap.innerHTML =
      '<button type="button" class="bk-variant-bar" aria-haspopup="listbox" aria-expanded="false">' +
      '<span class="bk-vb-label">' + esc5(labelText) + '</span>' +
      '<span class="bk-vb-name"></span><span class="bk-vb-price"></span>' +
      (btns.length > 1 ? '<i class="fas fa-chevron-down bk-vb-chev"></i>' : '') + '</button>' +
      '<div class="bk-variant-panel" role="listbox">' +
      btns.map(function (b, i) {
        var name = b.getAttribute('data-name') || '';
        var price = b.getAttribute('data-price') || '';
        return '<button type="button" class="bk-variant-row" role="option" data-idx="' + i + '">' +
          '<span class="bk-vr-name">' + esc5(name) + '</span>' +
          '<span class="bk-vr-price">৳' + esc5(price) + '</span>' +
          '<span class="bk-vr-check"><i class="fas fa-check"></i></span></button>';
      }).join('') + '</div>';
    container.appendChild(wrap);
    var bar = wrap.querySelector('.bk-variant-bar');
    bar.addEventListener('click', function () {
      if (btns.length < 2) return;
      var openNow = wrap.classList.toggle('open');
      bar.setAttribute('aria-expanded', openNow ? 'true' : 'false');
    });
    wrap.querySelectorAll('.bk-variant-row').forEach(function (row) {
      row.addEventListener('click', function () {
        var idx = parseInt(row.getAttribute('data-idx'), 10);
        var target = grid.querySelectorAll('.size-btn')[idx];
        if (target) target.click();
        wrap.classList.remove('open');
        bar.setAttribute('aria-expanded', 'false');
        setTimeout(syncVariantBar, 30);
      });
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove('open');
        bar.setAttribute('aria-expanded', 'false');
      }
    });
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { wrap.classList.remove('open'); bar.focus(); }
    });
    syncVariantBar();
  }
  function syncVariantBar() {
    var wrap = document.querySelector('.bk-variant-wrap');
    var grid = document.getElementById('rendered-size-options');
    if (!wrap || !grid) return;
    var btns = Array.prototype.slice.call(grid.querySelectorAll('.size-btn'));
    var active = btns.filter(function (b) { return b.classList.contains('active'); })[0] || btns[0];
    if (!active) return;
    var nameEl = wrap.querySelector('.bk-vb-name');
    var priceEl = wrap.querySelector('.bk-vb-price');
    var bar = wrap.querySelector('.bk-variant-bar');
    if (nameEl) nameEl.textContent = active.getAttribute('data-name') || '';
    if (priceEl) priceEl.textContent = '৳' + (active.getAttribute('data-price') || '');
    if (bar) bar.classList.add('has-selected');
    wrap.querySelectorAll('.bk-variant-row').forEach(function (row, i) {
      row.classList.toggle('selected', btns[i] === active);
      row.setAttribute('aria-selected', btns[i] === active ? 'true' : 'false');
    });
  }
  var varGrid = document.getElementById('rendered-size-options');
  if (varGrid) {
    buildVariantDropdown();
    if ('MutationObserver' in window) {
      new MutationObserver(function () { buildVariantDropdown(); })
        .observe(varGrid, { childList: true });
    }
    var tries = 0;
    var varTimer = setInterval(function () {
      buildVariantDropdown();
      if (++tries > 20 || document.querySelector('.bk-variant-wrap')) clearInterval(varTimer);
    }, 300);
  }

  /* --- 5/6 Checkout extras: copy number, receipt populate, A4 print --- */
  window.bkPrintReceipt = function () {
    document.body.classList.add('bk-print-receipt');
    setTimeout(function () {
      window.print();
      setTimeout(function () { document.body.classList.remove('bk-print-receipt'); }, 500);
    }, 50);
  };
  var acct = document.getElementById('gwAccountNo');
  if (acct && !document.getElementById('bkCopyNumBtn')) {
    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.id = 'bkCopyNumBtn';
    copyBtn.className = 'bk-copy-num-btn';
    copyBtn.innerHTML = '<i class="fas fa-copy"></i> কপি করুন';
    copyBtn.addEventListener('click', function () {
      var num = (acct.textContent || '').replace(/[^\d+]/g, '');
      function done() { copyBtn.innerHTML = '<i class="fas fa-check"></i> কপি হয়েছে'; }
      if (navigator.clipboard) navigator.clipboard.writeText(num).then(done).catch(done);
      else done();
    });
    acct.parentNode.insertBefore(copyBtn, acct.nextSibling);
  }
  function populateReceiptExtra() {
    var step4 = document.getElementById('chkStep4');
    if (!step4 || !step4.classList.contains('active')) return;
    function set(id, val) { var el = document.getElementById(id); if (el && val) el.textContent = val; }
    var phone = document.getElementById('chkPhone');
    var email = document.getElementById('chkEmail');
    set('rcptPhone', phone ? phone.value : '');
    set('rcptEmail', email ? email.value : '');
    var gw = document.querySelector('.pay-option.selected span');
    set('rcptPayMethod', gw ? gw.textContent.trim() : '');
    var trx = document.getElementById('gwTrxId');
    set('rcptTrx', trx ? trx.value : '');
    var bd = document.getElementById('rcptBreakdown');
    var src = document.getElementById('chkBreakdown');
    if (bd && src && src.textContent.trim() && !bd.getAttribute('data-done')) {
      bd.setAttribute('data-done', '1');
      var lines = src.innerText.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      bd.innerHTML = lines.map(function (line) {
        var parts = line.split(/[:：]\s*/);
        if (parts.length > 1) return '<div class="bk-rcpt-line"><span>' + esc5(parts[0]) + '</span><span>' + esc5(parts.slice(1).join(': ')) + '</span></div>';
        return '<div class="bk-rcpt-line"><span>' + esc5(line) + '</span></div>';
      }).join('');
      var total = document.getElementById('rcptTotal');
      if (total && total.textContent.trim()) {
        bd.innerHTML += '<div class="bk-rcpt-line bk-rcpt-grand"><span>Grand Total</span><span>' + esc5(total.textContent.trim()) + '</span></div>';
      }
    }
  }
  var step4El = document.getElementById('chkStep4');
  if (step4El && 'MutationObserver' in window) {
    new MutationObserver(populateReceiptExtra)
      .observe(step4El, { attributes: true, attributeFilter: ['class'] });
  }
  populateReceiptExtra();

  /* --- 7 Short affiliate param &r= --- */
  var refShort = params5.get('r') || params5.get('ref') || params5.get('reffer');
  if (refShort) {
    try {
      localStorage.setItem('teplive_referral', JSON.stringify({
        code: refShort.trim().toUpperCase(), expiry: Date.now() + 7 * 24 * 60 * 60 * 1000
      }));
    } catch (e) {}
    if (typeof window.populateAffiliateField === 'function') window.populateAffiliateField();
  }

  /* --- 8 No empty space: collapse reserves after load, hide empty blocks --- */
  function collapseLoaded() {
    var rel = document.getElementById('advanced-related-posts');
    if (rel && rel.querySelector('.eco-product-card')) {
      var sec = rel.closest('.related-posts-bottom');
      if (sec) sec.classList.add('bk-loaded');
    }
    document.querySelectorAll('.bk-cat-section').forEach(function (sec) {
      if (sec.querySelector('.eco-product-card')) sec.classList.add('bk-loaded');
    });
    document.querySelectorAll('.author-bio-box,.community-join-wrapper').forEach(function (el) {
      if (!el.textContent.trim()) el.classList.add('bk-empty-hide');
    });
  }
  collapseLoaded();
  setTimeout(collapseLoaded, 1500);
  setTimeout(collapseLoaded, 4000);
  if ('MutationObserver' in window) {
    var relEl = document.getElementById('advanced-related-posts');
    if (relEl) new MutationObserver(collapseLoaded).observe(relEl, { childList: true });
  }
})();


/* ===== Buykori v6 JS — ONLY checkout/payment redesign + mobile search exception ===== */
(function () {
  'use strict';
  var params6 = new URLSearchParams(location.search);
  var isCk6 = document.body.classList.contains('bk-checkout-page') ||
    params6.has('c') || params6.get('page') === 'checkout';
  if (!isCk6) return;
  function $(id) { return document.getElementById(id); }
  function bn6(n) { return String(n).replace(/\d/g, function (d) { return '০১২৩৪৫৬৭৮৯'[d]; }); }
  /* Top card: wordmark + payable pill */
  var head = document.querySelector('.bk-ck-head');
  if (head && !head.querySelector('.bk6-wordmark')) {
    var wm = document.createElement('span');
    wm.className = 'bk6-wordmark'; wm.innerHTML = 'BUYKORI<span>.COM</span>';
    head.insertBefore(wm, head.firstChild);
    var pill = document.createElement('span');
    pill.className = 'bk6-payable';
    pill.innerHTML = 'পরিশোধযোগ্য <b id="bk6PayableAmt">৳0</b>';
    head.appendChild(pill);
  }
  function syncPayable() {
    var t = $('chkGrandTotal'), p = $('bk6PayableAmt');
    if (t && p) p.textContent = t.textContent.trim() || '৳0';
    var amt = $('bk6PayAmount');
    if (t && amt) amt.textContent = t.textContent.trim() || '৳0';
    var ttl = $('bk6PayTitle'), mt = $('chkMainTitle');
    if (ttl && mt) ttl.textContent = mt.textContent.trim();
  }
  /* Step2: SSLCommerz list + pay summary layout */
  var step2 = $('chkStep2');
  if (step2 && !step2.querySelector('.bk6-pay-grid')) {
    var methods = step2.querySelector('.pay-methods');
    var proceed = null, back = null;
    step2.querySelectorAll('button').forEach(function (b) {
      if ((b.getAttribute('onclick') || '').indexOf('goToStep3') > -1) proceed = b;
      if ((b.getAttribute('onclick') || '').indexOf('goToStep1') > -1) back = b;
    });
    if (methods) {
      var grid = document.createElement('div'); grid.className = 'bk6-pay-grid';
      var left = document.createElement('div');
      var aside = document.createElement('aside'); aside.className = 'bk6-pay-summary';
      aside.innerHTML = '<div style="font-size:13px;font-weight:800;color:#64748B">পরিশোধযোগ্য পরিমাণ</div>' +
        '<div class="bk6-pay-amount" id="bk6PayAmount">৳0</div>' +
        '<div class="bk6-pay-title" id="bk6PayTitle"></div>';
      methods.parentNode.insertBefore(grid, methods);
      left.appendChild(methods);
      if (back) left.appendChild(back);
      if (proceed) { proceed.innerHTML = 'Proceed to Pay <i class="fas fa-lock"></i>'; aside.appendChild(proceed); }
      var trust = document.createElement('div');
      trust.className = 'bk6-trust';
      trust.innerHTML = '<i class="fas fa-lock"></i> নিরাপদ পেমেন্ট · সাপোর্ট: WhatsApp';
      aside.appendChild(trust);
      grid.appendChild(left); grid.appendChild(aside);
    }
  }
  /* Step3: gateway brand band + numbered instructions */
  var step3 = $('chkStep3');
  if (step3 && !step3.querySelector('.bk6-panel')) {
    var panel = document.createElement('div'); panel.className = 'bk6-panel';
    var band = document.createElement('div'); band.className = 'bk6-brand-band'; band.id = 'bk6BrandBand';
    band.innerHTML = '<span class="bk6-brand-name" id="bk6BrandName">bKash</span>' +
      '<span class="bk6-brand-amount" id="bk6BrandAmount"></span>';
    var pbody = document.createElement('div'); pbody.className = 'bk6-panel-body';
    var steps = document.createElement('ol'); steps.className = 'bk6-steps';
    steps.innerHTML = '<li><b>১</b><span>আপনার পেমেন্ট অ্যাপ খুলুন</span></li>' +
      '<li><b>২</b><span>নিচের নম্বরে ঠিক পরিমাণ টাকা Send Money করুন</span></li>' +
      '<li><b>৩</b><span>পেমেন্টের TrxID নিচে বসিয়ে Verify করুন</span></li>';
    while (step3.firstChild) pbody.appendChild(step3.firstChild);
    var timer = pbody.querySelector('.eco-timer-box');
    if (timer && timer.nextSibling) pbody.insertBefore(steps, timer.nextSibling);
    else pbody.insertBefore(steps, pbody.firstChild);
    panel.appendChild(band); panel.appendChild(pbody);
    step3.appendChild(panel);
  }
  function syncBrand() {
    var band = $('bk6BrandBand'); if (!band) return;
    var m = (typeof window.__bkState.selectedPayMethod !== 'undefined' && window.__bkState.selectedPayMethod) || 'bKash';
    band.className = 'bk6-brand-band' + (m === 'Nagad' ? ' bk6-nagad' : m === 'Binance' ? ' bk6-binance' : '');
    var nm = $('bk6BrandName'); if (nm) nm.textContent = m === 'Binance' ? 'Binance Pay' : m;
    var am = $('bk6BrandAmount'), gw = $('gwAmountDisplay');
    if (am && gw) am.textContent = gw.textContent.trim();
  }
  /* Item guard: never proceed with 0/placeholder */
  var origGo2 = window.goToStep2;
  if (typeof origGo2 === 'function' && !origGo2.bk6) {
    var wrapped = function (e) {
      if (!window.__bkState.chkMainItem || !(parseFloat(window.__bkState.chkMainItem.price) > 0)) {
        if (e) e.preventDefault();
        var nb = $('chkNextBtn');
        if (nb) { nb.disabled = true; nb.innerHTML = 'প্রোডাক্ট লোড হচ্ছে...'; }
        return;
      }
      return origGo2(e);
    };
    wrapped.bk6 = true;
    window.goToStep2 = wrapped;
  }
  function syncItemState() {
    var ok = window.__bkState.chkMainItem && parseFloat(window.__bkState.chkMainItem.price) > 0;
    var nb = $('chkNextBtn');
    if (ok && nb && nb.disabled) {
      nb.disabled = false;
      nb.innerHTML = 'পরবর্তী ধাপ <i class="fas fa-arrow-right"></i>';
      var left = document.querySelector('.chk-left');
      if (left) left.classList.remove('bk6-loading');
    }
    syncPayable(); syncBrand();
  }
  /* Inline validation style + focus first error (existing validation kept) */
  var form = $('ecoCheckoutForm');
  if (form) {
    var fields = [['chkName', function (v) { return !!v; }, 'নাম লিখুন'],
      ['chkPhone', function (v) { return /^(?:\+88|88)?(01[3-9]\d{8})$/.test(v); }, 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন'],
      ['chkEmail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, 'সঠিক ইমেইল দিন']];
    fields.forEach(function (f) {
      var inp = $(f[0]); if (!inp) return;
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
  syncItemState();
  if ('MutationObserver' in window) {
    var mo6 = new MutationObserver(syncItemState);
    ['chkGrandTotal', 'chkMainTitle', 'gwAmountDisplay'].forEach(function (id) {
      var el = $(id);
      if (el) mo6.observe(el, { childList: true, characterData: true, subtree: true });
    });
    [1, 2, 3, 4].forEach(function (n) {
      var el = $('chkStep' + n);
      if (el) mo6.observe(el, { attributes: true, attributeFilter: ['class'] });
    });
  }
  setInterval(syncItemState, 1500);
})();


/* ===== Buykori v7 JS — ONLY order page data engine + premium fix ===== */
/*BK7-ENGINE-START*/
(function () {
  'use strict';
  function bnNum7(s) {
    var map = {'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
    var t = String(s == null ? '' : s).replace(/[০-৯]/g, function (c) { return map[c]; })
      .replace(/৳|Tk\.?|BDT/gi, '').replace(/,/g, '').trim();
    var m = t.match(/\d+(?:\.\d+)?/);
    return m ? parseFloat(m[0]) : 0;
  }
  function stripTags(s) {
    return String(s || '').replace(/<[^>]*>/g, ' ')
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  }
  function variantsFromHtml(html) {
    var out = [];
    var block = String(html || '').match(/class=["'][^"']*p-variants[^"']*["'][\s\S]*?(?:<\/div>|<\/p>)/i);
    var scope = block ? block[0] : String(html || '');
    var re = /<span[^>]*data-price=["']([^"']+)["'][^>]*>([\s\S]*?)<\/span>/gi, m;
    while ((m = re.exec(scope)) !== null) {
      var tag = m[0];
      var old = (tag.match(/data-old-price=["']([^"']+)["']/i) || [])[1] || '';
      out.push({ name: stripTags(m[2]), price: bnNum7(m[1]), oldPrice: bnNum7(old) });
    }
    return out;
  }
  function priceFromHtml(html, vIdx) {
    var vars = variantsFromHtml(html);
    if (vars.length && vIdx >= 0 && vars[vIdx] && vars[vIdx].price > 0) return vars[vIdx];
    if (vars.length && vars[0].price > 0 && vIdx < 0) return vars[0];
    var m = String(html || '').match(/class=["'][^"']*p-price[^"']*["'][^>]*>([\s\S]*?)<\//i);
    if (m && bnNum7(m[1]) > 0) return { name: '', price: bnNum7(m[1]), oldPrice: 0 };
    m = String(html || '').match(/"price"\s*:\s*"?([\d,]+(?:\.\d+)?)"?/i);
    if (m && bnNum7(m[1]) > 0) return { name: '', price: bnNum7(m[1]), oldPrice: 0 };
    m = String(html || '').match(/class=["'][^"']*new-p[^"']*["'][^>]*>([\s\S]*?)<\//i);
    if (m && bnNum7(m[1]) > 0) return { name: '', price: bnNum7(m[1]), oldPrice: 0 };
    return null;
  }
  function titleFromHtml(html) {
    var m = String(html || '').match(/property=["']og:title["'][^>]*content=["']([^"']+)["']/i) ||
            String(html || '').match(/content=["']([^"']+)["'][^>]*property=["']og:title["']/i);
    if (m) return stripTags(m[1]).replace(/\s*\|\s*Buykori.*$/i, '').trim();
    m = String(html || '').match(/class=["'][^"']*product-title-eco[^"']*["'][^>]*>([\s\S]*?)<\//i);
    if (m) return stripTags(m[1]);
    m = String(html || '').match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    return m ? stripTags(m[1]) : '';
  }
  function imgFromHtml(html) {
    var m = String(html || '').match(/property=["']og:image["'][^>]*content=["']([^"']+)["']/i) ||
            String(html || '').match(/content=["']([^"']+)["'][^>]*property=["']og:image["']/i);
    if (m) return m[1];
    m = String(html || '').match(/id=["']main-product-image["'][^>]*src=["']([^"']+)["']/i) ||
        String(html || '').match(/src=["']([^"']+)["'][^>]*id=["']main-product-image["']/i);
    if (m && m[1].indexOf('data:') !== 0) return m[1];
    m = String(html || '').match(/<img[^>]+src=["'](https?:[^"']+)["']/i);
    return m ? m[1] : '';
  }
  function slugOf(s) {
    return String(s || '').toLowerCase().replace(/^https?:\/\/[^/]+/, '')
      .replace(/^\//, '').replace(/\.html$/, '').replace(/\/$/, '');
  }
  function sessionToItem(s, c, vIdx, now) {
    if (!s || !(bnNum7(s.price) > 0 || (s.variantPrices && s.variantPrices.length))) return null;
    var slug = slugOf(c), sSlug = slugOf(s.slug || s.url || '');
    var match = slug && sSlug && (sSlug === slug || sSlug.indexOf(slug) !== -1 || slug.indexOf(sSlug) !== -1);
    var fresh = s.ts && ((now || Date.now()) - s.ts < 10 * 60 * 1000);
    if (!match && !fresh) return null;
    var price = bnNum7(s.price), variant = s.variant || '';
    if (s.variantPrices && vIdx >= 0 && s.variantPrices[vIdx]) {
      price = bnNum7(s.variantPrices[vIdx].price || s.variantPrices[vIdx]);
      variant = s.variantPrices[vIdx].name || variant;
    }
    if (!(price > 0)) return null;
    var title = String(s.title || '').trim();
    if (variant && title.indexOf(variant) === -1) title += ' - ' + variant;
    if (!title) return null;
    return { title: title, price: price, oldPrice: bnNum7(s.oldPrice), img: s.img || '',
      variant: variant, isCart: false, url: '/' + slug + '.html', slug: slug };
  }
  function entryToItem(e, slug, vIdx) {
    if (!e) return null;
    var url = '', links = e.link || [];
    for (var i = 0; i < links.length; i++) if (links[i].rel === 'alternate') url = links[i].href || '';
    if (slug && slugOf(url).indexOf(slugOf(slug)) === -1) return null;
    var html = (e.content && e.content.$t) || (e.summary && e.summary.$t) || '';
    var p = priceFromHtml(html, vIdx);
    if (!p || !(p.price > 0)) return null;
    var title = (e.title && e.title.$t) || titleFromHtml(html);
    if (!title) return null;
    if (p.name && title.indexOf(p.name) === -1) title += ' - ' + p.name;
    var img = (e.media$thumbnail && e.media$thumbnail.url) || imgFromHtml(html);
    if (img) img = img.replace(/\/(s|w|h)[0-9]+[^\/.]*\//g, '/w400-h400-c/').replace(/=(s|w|h)[0-9]+.*$/g, '=w400-h400-c');
    return { title: title, price: p.price, oldPrice: p.oldPrice || 0, img: img,
      variant: p.name || '', isCart: false, url: url, slug: slugOf(url) };
  }
  function htmlToItem(html, slug, vIdx) {
    var p = priceFromHtml(html, vIdx);
    var title = titleFromHtml(html);
    if (!p || !(p.price > 0) || !title) return null;
    if (p.name && title.indexOf(p.name) === -1) title += ' - ' + p.name;
    return { title: title, price: p.price, oldPrice: p.oldPrice || 0, img: imgFromHtml(html),
      variant: p.name || '', isCart: false, url: '/' + slugOf(slug) + '.html', slug: slugOf(slug) };
  }
  function breakdownMath(mainPrice, qty, csItems, discount) {
    var subtotal = bnNum7(mainPrice) * Math.max(1, qty || 1);
    (csItems || []).forEach(function (i) { subtotal += bnNum7(i.price); });
    var disc = Math.max(0, bnNum7(discount));
    return { subtotal: subtotal, delivery: 0, discount: disc,
      total: Math.max(0, subtotal - disc) };
  }
  function crossSellFromEntries(entries, currentSlug) {
    var seen = {}, out = [];
    (entries || []).forEach(function (e, idx) {
      var url = '', links = (e && e.link) || [];
      for (var i = 0; i < links.length; i++) if (links[i].rel === 'alternate') url = links[i].href || '';
      var slug = slugOf(url);
      if (!slug || seen[slug]) return;
      if (currentSlug && slug.indexOf(slugOf(currentSlug)) !== -1) return;
      var item = entryToItem(e, slug, -1);
      if (!item || !(item.price > 0)) return;
      seen[slug] = 1;
      out.push({ id: 'cs7_' + idx + '_' + slug.replace(/[^a-z0-9]+/g, '_').slice(-40),
        title: item.title.replace(/ - [^-]+$/, ''), price: item.price, img: item.img, url: url });
    });
    return out.slice(0, 12);
  }
  function raceSources(sources, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var done = false, fails = 0, total = sources.length;
      if (!total) { reject(new Error('no sources')); return; }
      var timer = setTimeout(function () {
        if (!done) { done = true; reject(new Error('engine timeout')); }
      }, timeoutMs || 8000);
      sources.forEach(function (fn) {
        Promise.resolve().then(fn).then(function (v) {
          if (done) return;
          if (v && bnNum7(v.price) > 0) { done = true; clearTimeout(timer); resolve(v); return; }
          if (++fails >= total) { done = true; clearTimeout(timer); reject(new Error('all sources failed')); }
        }).catch(function () {
          if (done) return;
          if (++fails >= total) { done = true; clearTimeout(timer); reject(new Error('all sources failed')); }
        });
      });
    });
  }
  function parsePParam(pVal, pathname) {
    if (pVal === null || pVal === undefined) return null;
    var v = String(pVal).trim();
    if (v === '' || v === '1') return { mode: 'dom', slug: slugOf(pathname) };
    if (v.toLowerCase() === 'cart') return { mode: 'cart', slug: '' };
    return { mode: 'slug', slug: slugOf(v) };
  }
  function domToItem(d, vIdx) {
    if (!d) return null;
    var title = String(d.title || '').trim();
    var price = bnNum7(d.price), oldPrice = bnNum7(d.oldPrice), variant = '';
    var vars = d.variants || [];
    if (vars.length && vIdx >= 0 && vars[vIdx] && bnNum7(vars[vIdx].price) > 0) {
      price = bnNum7(vars[vIdx].price); oldPrice = bnNum7(vars[vIdx].oldPrice) || oldPrice;
      variant = vars[vIdx].name || '';
    } else if (vars.length && !(price > 0) && bnNum7(vars[0].price) > 0) {
      price = bnNum7(vars[0].price); variant = vars[0].name || '';
    }
    if (!title || !(price > 0)) return null;
    if (variant && title.indexOf(variant) === -1) title += ' - ' + variant;
    var slug = slugOf(d.slug || '');
    return { title: title, price: price, oldPrice: oldPrice, img: d.img || '',
      variant: variant, isCart: false, url: slug ? '/' + slug + '.html' : '', slug: slug };
  }
  var api = { bnNum: bnNum7, parsePParam: parsePParam, domToItem: domToItem, variantsFromHtml: variantsFromHtml, priceFromHtml: priceFromHtml,
    titleFromHtml: titleFromHtml, imgFromHtml: imgFromHtml, slugOf: slugOf,
    sessionToItem: sessionToItem, entryToItem: entryToItem, htmlToItem: htmlToItem,
    breakdownMath: breakdownMath, crossSellFromEntries: crossSellFromEntries,
    raceSources: raceSources };
  if (typeof window !== 'undefined') window.bk7 = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
/*BK7-ENGINE-END*/

(function () {
  'use strict';
  var bk7 = window.bk7;
  var params7 = new URLSearchParams(location.search);
  var isCk7 = params7.has('c') || params7.has('p') || params7.get('page') === 'checkout';
  var PH7 = window.BK_PLACEHOLDER || '';
  function $(id) { return document.getElementById(id); }
  function esc7(s) { return window.bkEsc ? window.bkEsc(s) : String(s == null ? '' : s); }

  /* Rich session at Buy Now (variantPrices etc.), short link kept */
  var prevOpen = window.openCheckout;
  window.openCheckout = function (isDirectBuy) {
    if (isCk7) return;
    if (!isDirectBuy) { if (prevOpen) prevOpen(false); return; }
    var titleEl = document.querySelector('.product-title-eco');
    var priceEl = document.querySelector('.new-p');
    if (!titleEl || !priceEl) { if (prevOpen) prevOpen(true); return; }
    var btns = document.querySelectorAll('#rendered-size-options .size-btn');
    var variantPrices = [], varIdx = -1;
    btns.forEach(function (b, i) {
      variantPrices.push({ name: b.getAttribute('data-name') || b.textContent.trim(),
        price: bk7.bnNum(b.getAttribute('data-price')),
        oldPrice: bk7.bnNum(b.getAttribute('data-old')) });
      if (b.classList.contains('active')) varIdx = i;
    });
    var qtyEl = $('qty');
    var qty = Math.max(1, Math.min(99, parseInt(qtyEl ? qtyEl.value : '1', 10) || 1));
    var isVirtual = params7.has('pt') && params7.has('pp');
    var slug = isVirtual ? 'virtual' : bk7.slugOf(location.pathname);
    var oldEl = document.querySelector('.old-p');
    var imgEl = $('main-product-image');
    var item = { title: titleEl.innerText.trim(), price: bk7.bnNum(priceEl.innerText),
      oldPrice: oldEl ? bk7.bnNum(oldEl.innerText) : 0,
      img: imgEl ? imgEl.src : PH7, variant: window.selectedVariantName || '',
      variantIndex: varIdx, variantPrices: variantPrices, qty: qty,
      url: location.pathname, slug: slug, isCart: false, ts: Date.now() };
    try { sessionStorage.setItem('bk_checkout_item', JSON.stringify(item)); } catch (e) {}
    var ref = params7.get('r') || params7.get('ref') || params7.get('reffer');
    var vq = (btns.length ? '&v=' + Math.max(0, varIdx) : '') +
      (qty > 1 ? '&q=' + qty : '') + (ref ? '&r=' + encodeURIComponent(ref) : '');
    location.href = isVirtual ? '/?c=virtual' + vq : location.pathname + '?p=1' + vq;
  };
  if (!isCk7) return;

  document.body.classList.add('bk-checkout-page');
  var cParam = params7.get('c') || '';
  var productParam = params7.get('product') || '';
  var pInfo7 = params7.has('p') ? bk7.parsePParam(params7.get('p'), location.pathname) : null;
  var slug7 = pInfo7 && pInfo7.slug ? pInfo7.slug
    : (cParam && cParam !== 'cart' ? bk7.slugOf(cParam) : bk7.slugOf(productParam));
  var vIdx7 = params7.has('v') ? parseInt(params7.get('v'), 10) : -1;
  if (isNaN(vIdx7)) vIdx7 = -1;
  var qty7 = Math.max(1, Math.min(99, parseInt(params7.get('q') || params7.get('qty') || '1', 10) || 1));
  var isCart7 = cParam === 'cart' || params7.get('cart') === '1' || (pInfo7 && pInfo7.mode === 'cart');
  var setupDone7 = false;

  function renderBreakdown7() {
    if (!window.__bkState.chkMainItem) return;
    var math = bk7.breakdownMath(window.__bkState.chkMainItem.price, window.__bkState.chkQty, window.__bkState.selectedCrossSell,
      Math.max(0, (window.__bkState.chkMainItem.price * window.__bkState.chkQty +
        window.__bkState.selectedCrossSell.reduce(function (a, i) { return a + bk7.bnNum(i.price); }, 0)) - window.__bkState.finalTotal));
    var bd = $('chkBreakdown');
    if (bd) {
      var html = '<div class="chk-bd-row"><span>সাবটোটাল (' + window.__bkState.chkQty + 'x):</span><strong>৳' +
        (window.__bkState.chkMainItem.price * window.__bkState.chkQty) + '</strong></div>';
      window.__bkState.selectedCrossSell.forEach(function (i) {
        html += '<div class="chk-bd-row"><span>+ ' + esc7(i.title) + ':</span><strong>৳' + i.price + '</strong></div>';
      });
      html += '<div class="chk-bd-row"><span>ডেলিভারি:</span><strong style="color:#16A34A">ফ্রি</strong></div>';
      if (math.discount > 0) html += '<div class="chk-bd-row" style="color:#DC2626"><span>মোট ছাড়:</span><strong>-৳' + math.discount + '</strong></div>';
      html += '<div class="chk-bd-row" style="border-top:1px solid #E2E8F0;padding-top:8px;font-weight:900"><span>সর্বমোট:</span><strong>৳' + window.__bkState.finalTotal + '</strong></div>';
      bd.innerHTML = html;
    }
    var pill = $('bk6PayableAmt');
    if (pill) pill.textContent = '৳' + window.__bkState.finalTotal;
  }
  function summaryExtras7() {
    var left = document.querySelector('.chk-left');
    if (!left || $('bk7Delivery')) return;
    var d = document.createElement('div');
    d.id = 'bk7Delivery'; d.className = 'bk7-delivery';
    d.innerHTML = '<i class="fas fa-truck"></i> সারাদেশে ক্যাশ অন ডেলিভারি · অর্ডারের পর কল করে কনফার্ম করা হবে';
    var total = left.querySelector('.chk-total-row');
    if (total) left.insertBefore(d, total); else left.appendChild(d);
    var trust = document.createElement('div');
    trust.className = 'bk7-trust';
    trust.innerHTML = '<i class="fas fa-lock"></i> নিরাপদ পেমেন্ট · bKash · Nagad · Binance Pay';
    left.appendChild(trust);
  }
  function setup7(item, qty) {
    if (!item || !(bk7.bnNum(item.price) > 0)) return false;
    if (setupDone7 && window.__bkState.chkMainItem && window.__bkState.chkMainItem.price === item.price &&
        window.__bkState.chkMainItem.title === item.title) { renderBreakdown7(); return true; }
    window.__bkState.chkMainItem = item;
    window.__bkState.chkQty = Math.max(1, Math.min(99, parseInt(qty, 10) || 1));
    if (!setupDone7) { window.__bkState.selectedCrossSell = []; window.__bkState.crossSellDiscount = 0; window.__bkState.promoDiscount = 0; window.__bkState.appliedPromo = ''; }
    setupDone7 = true;
    var imgEl = $('chkMainImg'); if (imgEl) imgEl.src = item.img || PH7;
    var tEl = $('chkMainTitle'); if (tEl) tEl.innerText = item.title;
    var pEl = $('chkMainPrice');
    if (pEl) pEl.innerHTML = '৳' + item.price +
      (item.oldPrice > item.price ? ' <s style="color:#94A3B8;font-size:13px">৳' + item.oldPrice + '</s>' : '');
    var qInp = $('chkQtyInput'); if (qInp) qInp.value = window.__bkState.chkQty;
    var left = document.querySelector('.chk-left');
    if (left) left.classList.remove('bk6-loading');
    ['bkCkSkel', 'bk6ItemError', 'bk7ItemError'].forEach(function (id) {
      var e = $(id); if (e) e.remove();
    });
    var overlay = $('tepCheckoutOverlay');
    if (overlay) overlay.style.display = '';
    try {
      var saved = JSON.parse(localStorage.getItem('teplive_user_info') || 'null');
      if (saved) {
        if (saved.name && $('chkName')) $('chkName').value = saved.name;
        if (saved.phone && $('chkPhone')) $('chkPhone').value = saved.phone;
        if (saved.email && $('chkEmail')) $('chkEmail').value = saved.email;
      }
    } catch (e) {}
    if (typeof window.populateAffiliateField === 'function') {
      try { window.populateAffiliateField(); } catch (e) {}
    }
    window.__bkState.updateCheckoutSummary();
    renderBreakdown7();
    summaryExtras7();
    var nb = $('chkNextBtn');
    if (nb) { nb.disabled = false; nb.innerHTML = 'পরবর্তী ধাপ <i class="fas fa-arrow-right"></i>'; }
    if (typeof window.__bkState.advancedMetaTrack === 'function') {
      try { window.__bkState.advancedMetaTrack('InitiateCheckout', { content_name: item.title, value: window.__bkState.finalTotal, currency: 'BDT' }); } catch (e) {}
    }
    return true;
  }
  /* Cross-sell parallel, independent of item state */
  function startCrossSell7() {
    if (typeof window.bkRenderCrossSellV4 === 'function') {
      try { window.bkRenderCrossSellV4(false); } catch (e) {}
    }
    setTimeout(function () {
      var box = $('crossSellContainer');
      if (box && !box.querySelector('.cs-item') && typeof window.bkRenderCrossSellV4 === 'function') {
        try { window.bkRenderCrossSellV4(true); } catch (e) {}
      }
    }, 6000);
    setTimeout(function () {
      var box = $('crossSellContainer');
      if (!box || box.querySelector('.cs-item') || !window.bkFetchFeed) return;
      window.bkFetchFeed(null, 50).then(function (entries) {
        var list = bk7.crossSellFromEntries(entries, slug7);
        if (!list.length) return;
        window.__bkState.cachedCrossSellProducts = list;
        box.innerHTML = list.map(function (p) {
          return '<div class="cs-item" data-cs-id="' + esc7(p.id) + '" role="button" tabindex="0">' +
            '<img src="' + esc7(p.img || PH7) + '" alt="' + esc7(p.title) + '" loading="lazy" width="56" height="56"/>' +
            '<div class="cs-item-info"><div class="cs-item-title">' + esc7(p.title) + '</div>' +
            '<div class="cs-item-price">৳' + p.price + '<span class="cs-off-badge">৳৫০ ছাড়</span></div></div>' +
            '<div class="cs-check"><i class="fas fa-check"></i></div></div>';
        }).join('');
        var cnt = $('bkCsCount');
        if (cnt) cnt.textContent = list.length + 'টি অফার প্রোডাক্ট — প্রতিটিতে ৳৫০ ছাড়';
      }).catch(function () {});
    }, 10000);
  }
  startCrossSell7();
  /* Breakdown stays explicit after cross-sell/qty changes */
  var prevToggle = window.toggleCrossSellItem;
  if (typeof prevToggle === 'function') {
    window.toggleCrossSellItem = function (id, title, price) {
      prevToggle(id, title, price);
      renderBreakdown7();
    };
  }
  var prevQty = window.updateCheckoutQty;
  if (typeof prevQty === 'function') {
    window.updateCheckoutQty = function (change) { prevQty(change); renderBreakdown7(); };
  }

  function fetchHtmlItem7() {
    var url = '/' + slug7 + '.html';
    function attempt() {
      var ctrl = ('AbortController' in window) ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 6000) : null;
      return fetch(url, { credentials: 'same-origin', signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { if (timer) clearTimeout(timer); if (!r.ok) throw new Error('http'); return r.text(); })
        .then(function (html) {
          var item = bk7.htmlToItem(html, slug7, vIdx7);
          if (!item) throw new Error('parse');
          return item;
        });
    }
    return attempt().catch(function () { return attempt(); });
  }
  function runEngine7() {
    if (isCart7 || !slug7 || slug7 === 'virtual') {
      setTimeout(function () {
        if (window.__bkState.chkMainItem && window.__bkState.chkMainItem.price > 0) { setup7(window.__bkState.chkMainItem, window.__bkState.chkQty); }
        startCrossSell7();
      }, 300);
      return;
    }
    /* ?p=1 on product page: DOM instant, zero fetch */
    if (pInfo7 && pInfo7.mode === 'dom') {
      var domItem = null;
      try {
        var tEl7 = document.querySelector('.product-title-eco') || document.querySelector('h1');
        var vars7 = [];
        document.querySelectorAll('.p-variants span[data-price]').forEach(function (sp) {
          vars7.push({ name: sp.textContent.trim(), price: sp.getAttribute('data-price'),
            oldPrice: sp.getAttribute('data-old-price') });
        });
        var prEl7 = document.querySelector('.p-price') || document.querySelector('.new-p');
        var oldEl7 = document.querySelector('.p-old-price') || document.querySelector('.old-p');
        var imgEl7 = $('main-product-image');
        var ogImg7 = document.querySelector('meta[property="og:image"]');
        domItem = bk7.domToItem({
          title: tEl7 ? tEl7.textContent.trim() : '',
          variants: vars7,
          price: prEl7 ? prEl7.textContent : 0,
          oldPrice: oldEl7 ? oldEl7.textContent : 0,
          img: (imgEl7 && imgEl7.src && imgEl7.src.indexOf('data:') !== 0) ? imgEl7.src
            : (ogImg7 ? ogImg7.getAttribute('content') : ''),
          slug: slug7
        }, vIdx7);
      } catch (e) {}
      if (domItem) { setup7(domItem, qty7); return; }
    }
    var nb = $('chkNextBtn');
    if (nb && !setupDone7) { nb.disabled = true; nb.innerHTML = 'প্রোডাক্ট লোড হচ্ছে...'; }
    var sources = [
      function () {
        var s = null;
        try { s = JSON.parse(sessionStorage.getItem('bk_checkout_item') || 'null'); } catch (e) {}
        var item = bk7.sessionToItem(s, slug7, vIdx7);
        if (!item) throw new Error('session miss');
        return item;
      },
      function () {
        if (!window.bkFetchFeed) throw new Error('no feed');
        return window.bkFetchFeed(null, 50).then(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            var item = bk7.entryToItem(entries[i], slug7, vIdx7);
            if (item) return item;
          }
          throw new Error('feed miss');
        });
      },
      fetchHtmlItem7
    ];
    bk7.raceSources(sources, 8000).then(function (item) {
      setup7(item, qty7);
    }).catch(function () {
      if (window.__bkState.chkMainItem && window.__bkState.chkMainItem.price > 0) { setup7(window.__bkState.chkMainItem, window.__bkState.chkQty); return; }
      var left = document.querySelector('.chk-left');
      if (left) {
        left.classList.remove('bk6-loading');
        var eb = $('bk7ItemError');
        if (!eb) {
          eb = document.createElement('div');
          eb.id = 'bk7ItemError'; eb.className = 'bk7-error';
          eb.innerHTML = 'প্রোডাক্টের তথ্য লোড করা যায়নি। নেটওয়ার্ক চেক করে আবার চেষ্টা করুন।<br/>' +
            '<button type="button" id="bk7RetryBtn">আবার চেষ্টা করুন</button>';
          left.appendChild(eb);
          var rb = $('bk7RetryBtn');
          if (rb) rb.addEventListener('click', function () { eb.remove(); runEngine7(); startCrossSell7(); });
        }
      }
      var nb2 = $('chkNextBtn');
      if (nb2) { nb2.disabled = true; nb2.innerHTML = 'প্রোডাক্ট লোড হয়নি — আবার চেষ্টা করুন'; }
    });
  }
  window.bk7Retry = runEngine7;
  /* v6 init may already have setup; engine still verifies/fills gaps */
  setTimeout(runEngine7, 60);
  setTimeout(function () {
    if (window.__bkState.chkMainItem && window.__bkState.chkMainItem.price > 0 && !setupDone7) setup7(window.__bkState.chkMainItem, window.__bkState.chkQty);
    if (setupDone7) renderBreakdown7();
  }, 2500);
})();


/* ===== Buykori v9 (2026-12-28) sales + futuristic UX + homepage algorithm ===== */
/*BK9-ENGINE-START*/
(function () {
  'use strict';
  function bn9(s){var m={'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
    var t=String(s==null?'':s).replace(/[০-৯]/g,function(c){return m[c];}).replace(/[^0-9.]/g,'');
    var n=parseFloat(t);return isNaN(n)?0:n;}
  function slug9(u){return String(u||'').replace(/^https?:\/\/[^/]+/,'').replace(/^\//,'')
    .replace(/\.html.*$/,'').replace(/\?.*$/,'').toLowerCase();}
  function emptyAff(){return {views:[],searches:[],cats:{},updated:0};}
  function decayCats(cats,now){var out={};Object.keys(cats||{}).forEach(function(k){
    var c=cats[k],days=Math.max(0,(now-(c.ts||now))/86400000);
    var s=(c.score||0)*Math.pow(0.9,days); if(s>0.05)out[k]={score:s,ts:c.ts||now};});return out;}
  function trackAff(aff,ev,now){
    aff=aff||emptyAff(); now=now||Date.now();
    aff.cats=decayCats(aff.cats,now);
    var w={view:1,click:1.5,search:1,cart:3,wishlist:2.5,buy:4,catview:0.5}[ev.type]||1;
    (ev.labels||[]).forEach(function(l){l=String(l).trim();if(!l)return;
      var c=aff.cats[l]||{score:0,ts:now};c.score+=w;c.ts=now;aff.cats[l]=c;});
    if(ev.slug&&(ev.type==='view'||ev.type==='click'||ev.type==='cart'||ev.type==='buy')){
      aff.views=aff.views.filter(function(v){return v.slug!==ev.slug;});
      aff.views.unshift({slug:ev.slug,title:ev.title||'',price:bn9(ev.price),old:bn9(ev.old),
        img:ev.img||'',labels:ev.labels||[],url:ev.url||('/'+ev.slug+'.html'),ts:now});
      aff.views=aff.views.slice(0,60);}
    if(ev.type==='search'&&ev.term){aff.searches.unshift({term:String(ev.term).toLowerCase(),ts:now});
      aff.searches=aff.searches.slice(0,20);}
    aff.updated=now;return aff;}
  function keywords(t){return String(t||'').toLowerCase().split(/[^a-z0-9\u0980-\u09FF]+/)
    .filter(function(x){return x.length>2;});}
  function scoreProducts(products,aff,now){
    aff=aff||emptyAff();now=now||Date.now();
    var cats=decayCats(aff.cats,now);
    var viewedSlugs={},viewedKw={},prices=[];
    (aff.views||[]).forEach(function(v){viewedSlugs[v.slug]=1;
      keywords(v.title).forEach(function(k){viewedKw[k]=1;});
      if(bn9(v.price)>0)prices.push(bn9(v.price));});
    var avg=prices.length?prices.reduce(function(a,b){return a+b;},0)/prices.length:0;
    var cold=!Object.keys(cats).length&&!(aff.views||[]).length;
    var scored=(products||[]).filter(function(p){return p&&bn9(p.price)>0&&!viewedSlugs[p.slug];})
    .map(function(p){
      var s=0,labels=p.labels||[];
      labels.forEach(function(l){if(cats[l])s+=cats[l].score*3;});
      var kwHit=0;keywords(p.title).forEach(function(k){if(viewedKw[k])kwHit++;});
      s+=Math.min(kwHit,4)*2;
      (aff.searches||[]).slice(0,5).forEach(function(q){
        if(String(p.title).toLowerCase().indexOf(q.term)>-1)s+=3;});
      if(avg>0){var ratio=bn9(p.price)/avg;
        if(ratio>=0.5&&ratio<=1.6)s+=1*(1-Math.abs(1-ratio));}
      var disc=(bn9(p.old)>bn9(p.price))?(1-bn9(p.price)/bn9(p.old))*100:0;
      s+=disc/100* (cold?3:1);
      var ageDays=p.published?Math.max(0,(now-p.published)/86400000):30;
      s+=Math.max(0,1-ageDays/30)*(cold?1.5:0.5);
      return {p:p,score:s,disc:disc};});
    scored.sort(function(a,b){return b.score-a.score;});
    /* diversity: max 3 per category in top 12 */
    var out=[],perCat={},rest=[];
    scored.forEach(function(x){var c=(x.p.labels&&x.p.labels[0])||'other';
      if(out.length<12&&(perCat[c]||0)<3){out.push(x);perCat[c]=(perCat[c]||0)+1;}
      else rest.push(x);});
    while(out.length<12&&rest.length)out.push(rest.shift());
    return {items:out.map(function(x){return x.p;}),cold:cold,
      scores:out.map(function(x){return x.score;})};}
  function flashProducts(products,n){
    return (products||[]).filter(function(p){return bn9(p.old)>bn9(p.price)&&bn9(p.price)>0;})
      .map(function(p){return {p:p,d:(1-bn9(p.price)/bn9(p.old))*100};})
      .sort(function(a,b){return b.d-a.d;}).slice(0,n||8).map(function(x){return x.p;});}
  function codPayload(base){var p={};Object.keys(base||{}).forEach(function(k){p[k]=base[k];});
    p.PaymentMethod='COD';p.TrxID='COD';p.Status='Pending COD Confirmation';return p;}
  function isDigitalItem(slug,labels,title){
    if(!slug||slug==='virtual')return true;
    if((labels||[]).some(function(l){return /digital/i.test(l);}))return true;
    return false;}
  var api={bn9:bn9,slug9:slug9,emptyAff:emptyAff,decayCats:decayCats,trackAff:trackAff,
    scoreProducts:scoreProducts,flashProducts:flashProducts,codPayload:codPayload,
    isDigitalItem:isDigitalItem};
  if(typeof window!=='undefined')window.bk9=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();
/*BK9-ENGINE-END*/

(function () {
  'use strict';
  var bk9=window.bk9, params9=new URLSearchParams(location.search);
  var isCk9=params9.has('c')||params9.has('p')||params9.get('page')==='checkout';
  var esc9=window.bkEsc||function(s){return String(s==null?'':s);};
  function $(id){return document.getElementById(id);}
  /* ---- affinity storage ---- */
  function loadAff(){try{return JSON.parse(localStorage.getItem('bk_affinity_v1')||'null')||bk9.emptyAff();}
    catch(e){return bk9.emptyAff();}}
  function saveAff(a){try{localStorage.setItem('bk_affinity_v1',JSON.stringify(a));}catch(e){}}
  function track(ev){saveAff(bk9.trackAff(loadAff(),ev,Date.now()));}
  window.bk9Track=track;
  function pageLabels(){var out=[];
    document.querySelectorAll('a[href*="/search/label/"]').forEach(function(a){
      if(a.closest('.bk-catbar,header,nav,footer,.bk9-sec'))return;
      var m=(a.getAttribute('href')||'').match(/\/search\/label\/([^/?#]+)/);
      var t=m?decodeURIComponent(m[1]):a.textContent.trim();
      if(t&&t.length<40&&out.indexOf(t)<0)out.push(t);});
    return out.slice(0,4);}
  /* product view */
  var titleEl=document.querySelector('.product-title-eco');
  if(titleEl&&!isCk9){
    var imgEl=$('main-product-image'),priceEl=document.querySelector('.new-p')||document.querySelector('.p-price');
    var oldEl=document.querySelector('.old-p')||document.querySelector('.p-old-price');
    track({type:'view',slug:bk9.slug9(location.pathname),title:titleEl.textContent.trim(),
      price:priceEl?priceEl.textContent:0,old:oldEl?oldEl.textContent:0,
      img:imgEl?imgEl.src:'',labels:pageLabels(),url:location.pathname});
  }
  if(params9.get('q'))track({type:'search',term:params9.get('q'),labels:[]});
  /* card click + quick view delegation */
  document.addEventListener('click',function(e){
    var qv=e.target.closest?e.target.closest('[data-bk9-qv]'):null;
    if(qv){e.preventDefault();openQuickView(qv.getAttribute('data-bk9-qv'));return;}
    var card=e.target.closest?e.target.closest('.eco-product-card'):null;
    if(card){var a=card.querySelector('a[href]'),t=card.querySelector('.eco-title');
      var sec=card.closest('[data-bk-cat-label]');
      if(a)track({type:'click',slug:bk9.slug9(a.getAttribute('href')),
        title:t?t.textContent.trim():'',labels:sec?[sec.getAttribute('data-bk-cat-label')]:[],
        url:a.getAttribute('href')});}
  });
  ['addToCart','toggleWishlist','openCheckout'].forEach(function(fn){
    var orig=window[fn];if(typeof orig!=='function'||orig.bk9)return;
    var wrapped=function(){try{track({type:fn==='openCheckout'?'buy':fn==='addToCart'?'cart':'wishlist',
      slug:bk9.slug9(location.pathname),title:titleEl?titleEl.textContent.trim():'',
      labels:pageLabels(),url:location.pathname});}catch(e){}
      return orig.apply(this,arguments);};
    wrapped.bk9=true;window[fn]=wrapped;});
  /* ---- CSS ---- */
  var st=document.createElement('style');st.textContent=
   '.bk9-sec{max-width:1280px;margin:18px auto;padding:0 14px}'+
   '.bk9-sec h2{font-size:20px;font-weight:900;margin:0 0 12px;display:flex;gap:8px;align-items:center}'+
   '.bk9-rail{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}'+
   '@media(max-width:900px){.bk9-rail{grid-template-columns:repeat(3,1fr)}}'+
   '@media(max-width:640px){.bk9-rail{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}'+
   '.bk9-rail>*{flex:0 0 46%;scroll-snap-align:start}}'+
   '.bk9-flash{background:linear-gradient(90deg,#DC2626,#F97316);color:#fff;border-radius:14px;padding:12px 16px;'+
   'display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}'+
   '.bk9-flash b{font-size:18px}.bk9-timer{font-family:monospace;font-weight:900;font-size:18px;'+
   'background:rgba(0,0,0,.25);padding:4px 12px;border-radius:999px}'+
   '.bk9-qv-btn{position:absolute;right:8px;bottom:8px;z-index:3;background:rgba(15,23,42,.85);color:#fff;'+
   'border:0;border-radius:999px;padding:6px 12px;font-size:12px;font-weight:800;cursor:pointer}'+
   '.eco-product-card{position:relative}'+
   '.bk9-modal{position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:9999;display:none;'+
   'align-items:center;justify-content:center;padding:16px}'+
   '.bk9-modal.show{display:flex}.bk9-modal-card{background:#fff;border-radius:18px;max-width:760px;width:100%;'+
   'display:grid;grid-template-columns:1fr 1fr;overflow:hidden;max-height:92vh}'+
   '@media(max-width:640px){.bk9-modal-card{grid-template-columns:1fr}}'+
   '.bk9-modal-card img{width:100%;height:100%;object-fit:cover;min-height:240px}'+
   '.bk9-modal-body{padding:20px}.bk9-modal-body h3{margin:0 0 10px;font-size:19px}'+
   '.bk9-price{font-size:24px;font-weight:900;color:#16A34A}.bk9-old{color:#94A3B8;text-decoration:line-through;margin-left:8px}'+
   '.bk9-actions{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap}'+
   '.bk9-btn{flex:1;text-align:center;padding:13px;border-radius:12px;font-weight:900;text-decoration:none;cursor:pointer;border:0}'+
   '.bk9-buy{background:#16A34A;color:#fff}.bk9-details{background:#F1F5F9;color:#0F172A}'+
   '.bk9-close{position:absolute;top:10px;right:12px;background:#fff;border:0;border-radius:50%;width:36px;height:36px;font-size:18px;cursor:pointer;z-index:2}'+
   '.bk9-recent-card{background:#fff;border:1px solid #E2E8F0;border-radius:14px;overflow:hidden}'+
   '.bk9-recent-card img{width:100%;aspect-ratio:1;object-fit:cover}'+
   '.bk9-recent-body{padding:10px}.bk9-recent-title{font-size:13px;font-weight:700;height:34px;overflow:hidden}'+
   '@media(prefers-reduced-motion:no-preference){.bk9-sec{animation:bk9fade .5s ease both}'+
   '@keyframes bk9fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}}';
  document.head.appendChild(st);
  /* ---- quick view ---- */
  var qvData={};
  function openQuickView(key){
    var p=qvData[key];if(!p)return;
    var m=$('bk9Modal');
    if(!m){m=document.createElement('div');m.id='bk9Modal';m.className='bk9-modal';
      m.innerHTML='<div class="bk9-modal-card" style="position:relative"><button class="bk9-close" aria-label="Close">×</button>'+
      '<img id="bk9QvImg" alt=""/><div class="bk9-modal-body"><h3 id="bk9QvTitle"></h3>'+
      '<div><span class="bk9-price" id="bk9QvPrice"></span><span class="bk9-old" id="bk9QvOld"></span></div>'+
      '<div class="bk9-actions"><a class="bk9-btn bk9-buy" id="bk9QvBuy">এখনই কিনুন</a>'+
      '<a class="bk9-btn bk9-details" id="bk9QvDetails">বিস্তারিত দেখুন</a></div></div></div>';
      document.body.appendChild(m);
      m.addEventListener('click',function(e){if(e.target===m||e.target.closest('.bk9-close'))m.classList.remove('show');});
      document.addEventListener('keydown',function(e){if(e.key==='Escape')m.classList.remove('show');});}
    $('bk9QvImg').src=p.img||'';$('bk9QvTitle').textContent=p.title;
    $('bk9QvPrice').textContent='৳'+p.price;
    $('bk9QvOld').textContent=p.old>p.price?'৳'+p.old:'';
    $('bk9QvBuy').href='/'+p.slug+'.html?p=1&v=0';
    $('bk9QvDetails').href=p.url;
    m.classList.add('show');
    track({type:'click',slug:p.slug,title:p.title,price:p.price,old:p.old,img:p.img,labels:p.labels,url:p.url});
  }
  window.bk9QuickView=openQuickView;
  function addQuickButtons(scope,products){
    (products||[]).forEach(function(p){qvData[p.slug]=p;});
    scope.querySelectorAll('.eco-product-card').forEach(function(card){
      if(card.querySelector('[data-bk9-qv]'))return;
      var a=card.querySelector('a[href]');if(!a)return;
      var slug=bk9.slug9(a.getAttribute('href'));
      if(!qvData[slug]){var t=card.querySelector('.eco-title'),im=card.querySelector('img'),
        pr=card.querySelector('.eco-price-new');
        qvData[slug]={slug:slug,title:t?t.textContent.trim():'',img:im?im.src:'',
          price:bk9.bn9(pr?pr.textContent:0),old:0,labels:[],url:a.getAttribute('href')};}
      var b=document.createElement('button');b.type='button';b.className='bk9-qv-btn';
      b.setAttribute('data-bk9-qv',slug);b.textContent='Quick View';
      card.appendChild(b);});
  }
  /* ---- homepage algorithm ---- */
  function entryToProduct(e){
    var url='#',links=e.link||[];
    for(var i=0;i<links.length;i++)if(links[i].rel==='alternate')url=links[i].href;
    var pr=window.bkParseEntryPrice?window.bkParseEntryPrice(e):null;
    var img='';if(e.media$thumbnail&&e.media$thumbnail.url)
      img=e.media$thumbnail.url.replace(/\/(s|w|h)[0-9]+[^\/]*\//g,'/w400-h400-c/');
    var labels=(e.category||[]).map(function(c){return c.term;}).filter(Boolean);
    return {entry:e,title:(e.title&&e.title.$t)||'',url:url,slug:bk9.slug9(url),
      price:pr?bk9.bn9(pr.price):0,old:pr?bk9.bn9(pr.old):0,img:img,labels:labels,
      published:e.published?Date.parse(e.published.$t):0};}
  function cardHtml(p){return window.bkCardHTML?window.bkCardHTML(p.entry):
    '<article class="eco-product-card"><a href="'+esc9(p.url)+'"><h3 class="eco-title">'+esc9(p.title)+'</h3></a></article>';}
  function skeleton(n){var h='';for(var i=0;i<n;i++)h+='<div class="bk-skel" style="aspect-ratio:.78;border-radius:14px"></div>';return h;}
  var hero=$('bkAutoHero');
  var isHome=hero&&(location.pathname==='/'||location.pathname==='/index.html');
  if(isHome&&!isCk9){
    var aff=loadAff();
    var wrap=document.createElement('div');wrap.id='bk9Home';
    wrap.innerHTML=
     '<section class="bk9-sec" id="bk9FlashSec"><div class="bk9-flash"><b>⚡ ফ্ল্যাশ ডিল</b>'+
     '<span>আজকের সেরা ডিসকাউন্ট</span><span class="bk9-timer" id="bk9FlashTimer">--:--:--</span></div>'+
     '<div class="bk9-rail" id="bk9FlashRail">'+skeleton(4)+'</div></section>'+
     '<section class="bk9-sec" id="bk9ForYouSec"><h2 id="bk9ForYouTitle">আপনার জন্য বাছাই করা</h2>'+
     '<div class="bk9-rail" id="bk9ForYouRail">'+skeleton(4)+'</div></section>'+
     '<section class="bk9-sec" id="bk9RecentSec" style="display:none"><h2>সম্প্রতি দেখেছেন</h2>'+
     '<div class="bk9-rail" id="bk9RecentRail"></div></section>';
    hero.parentNode.insertBefore(wrap,hero.nextSibling);
    /* flash countdown to midnight */
    (function tick(){var now=new Date(),end=new Date(now);end.setHours(23,59,59,999);
      var d=Math.max(0,end-now),h=Math.floor(d/3600000),m=Math.floor(d%3600000/60000),s=Math.floor(d%60000/1000);
      var el=$('bk9FlashTimer');if(el)el.textContent=[h,m,s].map(function(x){return String(x).padStart(2,'0');}).join(':');
      setTimeout(tick,1000);})();
    /* recently viewed */
    if((aff.views||[]).length>=2){
      $('bk9RecentSec').style.display='';
      $('bk9RecentRail').innerHTML=aff.views.slice(0,8).map(function(v){
        qvData[v.slug]=v;
        return '<div class="bk9-recent-card"><a href="'+esc9(v.url)+'"><img src="'+esc9(v.img)+'" alt="'+esc9(v.title)+'" loading="lazy"/></a>'+
        '<div class="bk9-recent-body"><div class="bk9-recent-title">'+esc9(v.title)+'</div>'+
        '<div class="bk9-price" style="font-size:16px">৳'+v.price+'</div>'+
        '<a class="bk9-btn bk9-buy" style="display:block;padding:9px;margin-top:8px" href="/'+v.slug+'.html?p=1&v=0">এখনই কিনুন</a></div></div>';}).join('');
    }
    /* reorder category sections by affinity */
    var cats=bk9.decayCats(aff.cats,Date.now());
    var secs=[].slice.call(document.querySelectorAll('.bk-cat-section[data-bk-cat-label]'));
    if(secs.length&&Object.keys(cats).length){
      var parent=secs[0].parentNode;
      secs.sort(function(a,b){
        var sa=(cats[a.getAttribute('data-bk-cat-label')]||{}).score||0;
        var sb=(cats[b.getAttribute('data-bk-cat-label')]||{}).score||0;return sb-sa;});
      secs.forEach(function(s){parent.appendChild(s);});
    }
    if(window.bkFetchFeed)window.bkFetchFeed(null,50).then(function(entries){
      var products=entries.map(entryToProduct).filter(function(p){return p.price>0;});
      var res=bk9.scoreProducts(products,aff,Date.now());
      if(res.cold)$('bk9ForYouTitle').textContent='জনপ্রিয় ও সেরা অফার';
      $('bk9ForYouRail').innerHTML=res.items.map(cardHtml).join('');
      addQuickButtons($('bk9ForYouRail'),res.items);
      var flash=bk9.flashProducts(products,8);
      if(flash.length){$('bk9FlashRail').innerHTML=flash.map(cardHtml).join('');
        addQuickButtons($('bk9FlashRail'),flash);}
      else $('bk9FlashSec').style.display='none';
      if(window.bkBindImageSkeletons)window.bkBindImageSkeletons(wrap);
    }).catch(function(){$('bk9FlashSec').style.display='none';$('bk9ForYouSec').style.display='none';});
  }
  /* quick view buttons on existing cards */
  setTimeout(function(){addQuickButtons(document,[]);},1500);
  /* ---- COD ---- */
  if(isCk9){
    var methods=document.querySelector('.pay-methods');
    var slugCk=bk9.slug9(params9.get('c')||location.pathname);
    var digital=bk9.isDigitalItem(slugCk,pageLabels(),'');
    if(methods&&!digital&&!methods.querySelector('[data-bk9-cod]')){
      var row=document.createElement('label');row.className='pay-option';
      row.setAttribute('data-bk9-cod','1');
      row.setAttribute('onclick',"selectGateway('COD', this)");
      row.innerHTML='<span style="font-size:26px">💵</span><span><b>ক্যাশ অন ডেলিভারি</b><br/>'+
        '<small>পণ্য হাতে পেয়ে টাকা দিন</small></span>';
      methods.appendChild(row);
    }
    var origGo3=window.goToStep3;
    if(typeof origGo3==='function'&&!origGo3.bk9){
      var wrappedGo3=function(){origGo3.apply(this,arguments);
        var isCOD=window.__bkState&&window.__bkState.selectedPayMethod==='COD';
        var trx=$('gwTrxId');
        if(trx){var wrapEl=trx.closest('div');if(wrapEl)wrapEl.style.display=isCOD?'none':'';}
        document.querySelectorAll('.gw-copy-box').forEach(function(b){b.style.display=isCOD?'none':'';});
        document.querySelectorAll('.bk6-steps,.eco-timer-box,.gw-instruction,.eco-gw-steps').forEach(function(b){b.style.display=isCOD?'none':'';});
        var btnText=$('btnText');if(btnText)btnText.textContent=isCOD?'Confirm Order':'Verify Payment';
        var band=$('bk6BrandName');if(band&&isCOD)band.textContent='Cash on Delivery';
        var summary=$('bk9CodSummary');
        if(isCOD&&!summary){summary=document.createElement('div');summary.id='bk9CodSummary';
          summary.style.cssText='background:#F0FDF4;border:1px solid #BBF7D0;border-radius:12px;padding:14px;margin:12px 0;font-weight:700';
          var step3=$('chkStep3');if(step3)step3.querySelector('.bk6-panel-body,.eco-gateway-box,div').appendChild(summary);}
        if(summary){summary.style.display=isCOD?'':'none';
          if(isCOD){var nm=$('chkName'),ph=$('chkPhone');
            summary.innerHTML='✅ অর্ডার কনফার্ম করুন — পণ্য হাতে পেয়ে <b>'+
            esc9(($('gwAmountDisplay')||{}).textContent||'')+'</b> টাকা দিন।<br/>'+
            esc9(nm?nm.value:'')+' · '+esc9(ph?ph.value:'');}}
      };
      wrappedGo3.bk9=true;window.goToStep3=wrappedGo3;
    }
  }
})();

}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",bkAllBodyScripts);}else{bkAllBodyScripts();}
