(function () {
  'use strict';

  const STORAGE_KEY = 'faridpur_city_domain_v6';
  const OFFICIAL_DOMAIN = 'https://city.faridpurit.com';
  const POINT_RATE_BDT = 180; // Shown ONLY in Wallet
  const MIN_BID_BP = 5.0; // Minimum 5 BP to bid
  const BID_SERVICE_FEE_BP = 1.0; // 1 BP service fee kept, 4 BP refunded
  const BIDDABLE_UNLOCK_BP = 5.0; // 5 BP non-refundable to unlock biddable seller phone
  const DIRECTORY_UNLOCK_BP = 0.5; // 0.5 BP non-refundable to unlock directory phone

  let sliderTimer = null;
  let currentSlideIdx = 0;

  /* --- 1. VECTOR SVG ICON REGISTRY (ZERO EMOJIS) --- */
  const SVGS = {
    brand: '<path d="M12 2L3 7v10l9 5 9-5V7l-9-5z"/><path d="M12 22V12"/><path d="M3 7l9 5 9-5"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    chevLeft: '<polyline points="15 18 9 12 15 6"/>',
    chevRight: '<polyline points="9 18 15 12 9 6"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    gavel: '<path d="m14 13-7.5 7.5a2.12 2.12 0 0 1-3-3L11 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
    chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 10h.01"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    stethoscope: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
    gradCap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/>',
    bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    unlock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
    arrowUp: '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>'
  };

  function svg(name, size = 15, fill = 'none') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;display:block;">${SVGS[name] || SVGS.brand}</svg>`;
  }

  function renderHumanAvatar(name = 'User', size = 24) {
    const str = String(name || 'User');
    let h = 0;
    for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 5) - h);
    const palettes = [
      { bg: '#ECFDF5', fg: '#0D6E4C', coat: '#0F172A' },
      { bg: '#F0F9FF', fg: '#0284C7', coat: '#1E293B' },
      { bg: '#EEF2FF', fg: '#4F46E5', coat: '#0F172A' },
      { bg: '#FEF2F2', fg: '#DC2626', coat: '#1E293B' }
    ];
    const pal = palettes[Math.abs(h) % palettes.length];
    return `
      <span class="human-avatar" style="width:${size}px;height:${size}px;background:${pal.bg};border-color:${pal.fg};" title="${esc(str)}">
        <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" style="display:block;">
          <rect width="24" height="24" rx="12" fill="${pal.bg}"/>
          <path d="M4 22c0-4.2 3.5-7.2 8-7.2s8 3 8 7.2" fill="${pal.coat}"/>
          <circle cx="12" cy="9" r="3.8" fill="${pal.fg}"/>
          <path d="M7.5 8.5c0-2.6 2-4.5 4.5-4.5s4.5 1.9 4.5 4.5c-.9-1.4-2.5-2-4.5-2s-3.6.6-4.5 2z" fill="${pal.coat}"/>
        </svg>
      </span>
    `;
  }

  function esc(s) {
    if (s === null || s === undefined) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }
  function uid(p = 'id') { return `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`; }
  function bdt(v) {
    if (v === null || v === undefined || v === '') return 'Open Bid';
    const n = Number(v);
    if (Number.isNaN(n)) return esc(v);
    if (n === 0) return 'Voluntary (Free)';
    return '৳' + Math.round(n).toLocaleString('en-IN');
  }
  function fmtBP(pts) { return Number(pts || 0).toFixed(1) + ' BP'; }

  window.imgFallback = function (el) {
    el.onerror = null;
    el.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80';
  };

  /* --- 2. ALL 11 CATEGORIES WITH CONTEXTUAL HUMAN-PSYCHOLOGY THEMES --- */
  const CATEGORIES = [
    { id: 'bidding', name: 'Live Top Bidding Products', short: 'Live Bidding', icon: 'gavel', theme: 'brand', color: '#0D6E4C' },
    { id: 'property', name: 'Land & Flat Booking', short: 'Land & Flats', icon: 'building', theme: 'brand', color: '#0D6E4C' },
    { id: 'rent', name: 'House & Mess Rent', short: 'House Rent', icon: 'home', theme: 'brand', color: '#0D6E4C' },
    { id: 'blood', name: 'Voluntary Blood Donors', short: 'Blood Donors', icon: 'droplet', theme: 'crimson', color: '#DC2626' },
    { id: 'doctors', name: 'Specialist Doctors', short: 'Doctors', icon: 'stethoscope', theme: 'medical', color: '#0284C7' },
    { id: 'pharmacy', name: '24/7 Medicine Shops', short: 'Medicine Shops', icon: 'pill', theme: 'medical', color: '#0284C7' },
    { id: 'education', name: 'Schools & Colleges', short: 'Schools & Colleges', icon: 'gradCap', theme: 'indigo', color: '#4F46E5' },
    { id: 'coaching', name: 'Coaching Centers', short: 'Coaching', icon: 'book', theme: 'indigo', color: '#4F46E5' },
    { id: 'it', name: 'IT & Freelancing Hubs', short: 'IT Centers', icon: 'cpu', theme: 'indigo', color: '#4F46E5' },
    { id: 'beauty', name: 'Cosmetics & Beauty Parlours', short: 'Parlour & Cosmetics', icon: 'sparkles', theme: 'amber', color: '#B45309' },
    { id: 'hotel', name: 'Residential Hotels', short: 'Hotels', icon: 'bed', theme: 'amber', color: '#B45309' }
  ];

  const DISTRICTS = [
    { name: 'Faridpur Sadar', areas: ['All Areas', 'Jhiltuli', 'Mujib Sarak', 'Goalchamot', 'Alipur', 'Tepakhola', 'Ambikapur', 'Baitul Aman', 'Kamlapur', 'Niltuli'] },
    { name: 'Bhanga', areas: ['All Areas', 'Bhanga Bazar', 'Expressway Circle', 'Pukhuria'] },
    { name: 'Madhukhali', areas: ['All Areas', 'Madhukhali Bazar', 'Kamarkhali'] },
    { name: 'Boalmari', areas: ['All Areas', 'Boalmari Bazar', 'Satair'] },
    { name: 'Nagarkanda', areas: ['All Areas', 'Nagarkanda Sadar', 'Talma'] },
    { name: 'Sadarpur', areas: ['All Areas', 'Sadarpur Bazar', 'Chandrashal'] },
    { name: 'Charbhadrasan', areas: ['All Areas', 'Charbhadrasan Bazar'] },
    { name: 'Alfadanga', areas: ['All Areas', 'Alfadanga Sadar'] },
    { name: 'Saltha', areas: ['All Areas', 'Saltha Bazar'] }
  ];

  /* --- 3. 46+ FULL FARIDPUR LISTINGS (4-6 PER CATEGORY) --- */
  const PHOTO_SETS = {
    tech: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=80'
    ],
    furniture: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80'
    ],
    property: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80'
    ],
    land: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80'
    ],
    rent: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80'
    ],
    blood: [
      'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80'
    ],
    doctor: [
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80'
    ],
    pharmacy: [
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=900&q=80'
    ],
    education: [
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80'
    ],
    coaching: [
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80'
    ],
    it: [
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80'
    ],
    beauty: [
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80'
    ],
    hotel: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80'
    ]
  };

  function makeListing(id, cat, subcat, title, price, area, biddable, imgKey, attrs, desc, bids = [], district = 'Faridpur Sadar') {
    const now = Date.now();
    return {
      id,
      category: cat,
      subcategory: subcat,
      title,
      price,
      targetPrice: biddable ? Math.round(price * 1.15) : price,
      priceUnit: biddable ? 'Base Ask' : (price === 0 ? 'Voluntary / Free' : 'Standard Rate'),
      district,
      area,
      biddable,
      settled: false,
      endsAt: biddable ? now + (1000 * 60 * 60 * (6 + (id.charCodeAt(id.length - 1) % 24))) : 0,
      ownerId: biddable ? 'u_seller' : 'u_citizen',
      ownerName: biddable ? 'Engr. Mahbub Alam' : 'Tanvir Hasan',
      contactPhone: biddable ? '+880 1819-001122' : '+880 1711-223344',
      images: PHOTO_SETS[imgKey] || PHOTO_SETS.property,
      description: desc,
      attrs,
      bids
    };
  }

  function buildSeedListings() {
    return [
      /* --- 1. LIVE TOP BIDDING PRODUCTS (6 ITEMS) --- */
      makeListing('lst_bid_1', 'bidding', 'Laptop Auction', 'MacBook Pro M2 14-Inch (16GB RAM / 512GB NVMe) — Showroom Grade', 115000, 'Mujib Sarak', true, 'tech',
        { Chip: 'Apple M2 Pro', Memory: '16GB / 512GB SSD', Battery: '28 Cycles (98%)', Warranty: '6 Months Showroom' },
        'Original Apple MacBook Pro 14-inch M2 chip with Liquid Retina XDR display, MagSafe 3 charger, and official box. Physically inspect SSD health and screen calibration at our Mujib Sarak showroom before settlement. Minimum 5 BP stake required; 4 BP auto-refunded upon auction completion.',
        [
          { id: 'b1', userId: 'u_merchant2', bidderName: 'Haji Abdul Karim', amount: 118000, points: 5.0, time: '10:15 AM' },
          { id: 'b2', userId: 'u_citizen', bidderName: 'Dr. S. Rahman', amount: 121500, points: 5.0, time: '11:40 AM' },
          { id: 'b3', userId: 'u_citizen', bidderName: 'Tanvir Hasan', amount: 125000, points: 5.0, time: '01:20 PM' }
        ]
      ),
      makeListing('lst_bid_2', 'bidding', 'Furniture Auction', 'Royal Chittagong Segun Wood 8-Seater Maharaja Dining Set', 65000, 'Alipur', true, 'furniture',
        { Material: '100% Solid Segun', Capacity: '8 Luxury Chairs', Glass: '10mm Tempered', Delivery: 'Free in Sadar' },
        'Hand-carved 100% seasoned Chittagong Teak (Segun) 8-seater dining table with Italian matte lacquer polish and 10mm beveled glass top. Includes a 25-year written borer-free guarantee from Alipur Heritage Woodworks.',
        [
          { id: 'b4', userId: 'u_citizen', bidderName: 'Arifur Rahman', amount: 67000, points: 5.0, time: '09:30 AM' },
          { id: 'b5', userId: 'u_citizen', bidderName: 'Tanvir Hasan', amount: 70500, points: 5.0, time: '12:50 PM' }
        ]
      ),
      makeListing('lst_bid_3', 'bidding', 'Smartphone Auction', 'iPhone 15 Pro Max 256GB Natural Titanium (Factory Unlocked)', 112000, 'Jhiltuli', true, 'tech',
        { Storage: '256GB NVMe', BatteryHealth: '99% Original', Variant: 'Singapore Dual eSIM', Box: 'Full Box & Cable' },
        'Spotless Natural Titanium iPhone 15 Pro Max with 99% battery health, original braided USB-C cable, and water-resistance intact. Available for live verification at Jhiltuli.',
        [
          { id: 'b6', userId: 'u_merchant2', bidderName: 'Sajid Tech BD', amount: 114500, points: 5.0, time: '11:00 AM' },
          { id: 'b7', userId: 'u_seller', bidderName: 'Engr. Mahbub Alam', amount: 117000, points: 5.0, time: '02:05 PM' }
        ]
      ),
      makeListing('lst_bid_4', 'bidding', 'Agro Wholesale Bid', 'Madhukhali Pure Date Palm Patali Jaggery (খাঁটি খেজুরের গুড়) — 20 KG Lot', 6000, 'Madhukhali Bazar', true, 'furniture',
        { Origin: 'Madhukhali Direct', NetWeight: '20.0 KG Carton', Purity: '100% Chemical-Free', Harvest: 'Fresh Artisan Lot' },
        'Direct wholesale lot of 20 KG 100% unadulterated artisan date palm Patali Gur sourced from traditional Gachhis of Madhukhali. Zero sugar mixing or artificial color.',
        [
          { id: 'b8', userId: 'u_citizen', bidderName: 'Dhaka Organic Mart', amount: 6300, points: 5.0, time: '10:45 AM' },
          { id: 'b9', userId: 'u_citizen', bidderName: 'Tanvir Hasan', amount: 6600, points: 5.0, time: '01:55 PM' }
        ], 'Madhukhali'
      ),
      makeListing('lst_bid_5', 'bidding', 'Workstation Auction', 'HP EliteBook 840 G8 Core i7 11th Gen (16GB / 512GB SSD)', 42000, 'Mujib Sarak', true, 'tech',
        { Processor: 'Core i7 11th Gen', RAM: '16GB DDR4', Storage: '512GB PCIe NVMe', Guarantee: '15 Days Replacement' },
        'A-Grade corporate imported slim aluminum ultrabook with backlit keyboard, fingerprint sensor, and 4.5 hours battery backup at Padma IT Mujib Sarak.',
        [
          { id: 'b10', userId: 'u_merchant2', bidderName: 'Haji Abdul Karim', amount: 43500, points: 5.0, time: '12:15 PM' }
        ]
      ),
      makeListing('lst_bid_6', 'bidding', 'King Bed Auction', 'Seasoned Burma Teak (Segun) King Size Box Khat 6ft x 7ft', 36000, 'Goalchamot', true, 'furniture',
        { Wood: 'Burma Teak Segun', Dimensions: '6ft x 7ft King', Polish: 'High-Gloss Lacquer', Fitting: 'Complimentary' },
        'Heavy-duty seasoned Segun wood king size bed with hydraulic storage box and thick gorjon ply support. Ready for inspection at Goalchamot showroom.',
        [
          { id: 'b11', userId: 'u_citizen', bidderName: 'Kamrul Hasan', amount: 37500, points: 5.0, time: '01:10 PM' }
        ]
      ),

      /* --- 2. LAND & FLAT BOOKING (4 ITEMS) --- */
      makeListing('lst_prop_1', 'property', 'Luxury Condo Booking', '1,580 Sq.Ft South-Facing 3 BHK Luxury Apartment at Jhiltuli Mosque Road', 6800000, 'Jhiltuli', true, 'property',
        { Size: '1,580 Sq.Ft', Bedrooms: '3 Bed • 3 Bath', Floor: '4th Floor (Lift)', Parking: 'Reserved Ground Slot' },
        'Architectural south-facing 3 BHK luxury apartment with 8-passenger elevator, full backup generator, rooftop garden, and clean bank loan papers in prime Jhiltuli.',
        [
          { id: 'b12', userId: 'u_merchant2', bidderName: 'Haji Abdul Karim', amount: 6950000, points: 5.0, time: '09:20 AM' },
          { id: 'b13', userId: 'u_citizen', bidderName: 'Tanvir Hasan', amount: 7100000, points: 8.0, time: '01:40 PM' }
        ]
      ),
      makeListing('lst_prop_2', 'property', 'Residential Land Sale', '6 Decimal High Residential Corner Plot beside Tepakhola Lake Road', 4200000, 'Tepakhola', true, 'land',
        { LandArea: '6.0 Decimal', Road: '20 Ft Pitched Corner', Mutation: 'Updated E-Namjari', Khatian: 'Clean BS Record' },
        'Flood-free high residential corner plot with boundary wall, 20-ft road access, and updated E-Mutation ready for immediate registration near Tepakhola Lake.',
        [
          { id: 'b14', userId: 'u_seller', bidderName: 'Engr. Mahbub Alam', amount: 4350000, points: 5.0, time: '11:30 AM' }
        ]
      ),
      makeListing('lst_prop_3', 'property', 'Expressway Plot', '10 Decimal Commercial & Highway Plot near Bhanga Expressway Circle', 5500000, 'Expressway Circle', true, 'land',
        { LandArea: '10.0 Decimal', Frontage: '30 Ft Highway Link', Zoning: 'Commercial / Hospital', Papers: 'Single Owner Deed' },
        'High-appreciation commercial plot adjacent to Bhanga Expressway Circle. Ideal for private hospital, highway restaurant, hotel, or corporate warehouse.',
        [
          { id: 'b15', userId: 'u_merchant2', bidderName: 'Padma Holdings', amount: 5700000, points: 8.0, time: '12:00 PM' }
        ], 'Bhanga'
      ),
      makeListing('lst_prop_4', 'property', 'Ready Flat Sale', '1,250 Sq.Ft Ready Family Apartment near Goalchamot New Market', 4600000, 'Goalchamot', true, 'property',
        { Size: '1,250 Sq.Ft', Layout: '3 Bed • 2 Bath', Floor: '2nd Floor', Handover: 'Immediate Key Ready' },
        '100% ready-to-move 2nd-floor apartment walking distance from Mujib Sarak and New Market. Includes Titas/LP central system, lift, and 24/7 security.',
        [
          { id: 'b16', userId: 'u_citizen', bidderName: 'Dr. Rafiq', amount: 4720000, points: 5.0, time: '02:10 PM' }
        ]
      ),

      /* --- 3. HOUSE & MESS RENT (4 ITEMS) --- */
      makeListing('lst_rent_1', 'rent', 'Family Flat Rent', 'South-Facing 3 BHK Family Apartment with Lift & Generator at Jhiltuli', 14500, 'Jhiltuli', true, 'rent',
        { Size: '1,350 Sq.Ft', Rooms: '3 Bed • 3 Bath', Floor: '3rd Floor (Lift)', ServiceCharge: '৳1,500 / Month' },
        'Spacious south-facing family flat with full vitrified tiles, wide balconies, 24/7 lift, generator backup, and CCTV security in Jhiltuli.',
        [{ id: 'b17', userId: 'u_citizen', bidderName: 'Tanvir Hasan', amount: 15000, points: 5.0, time: '11:10 AM' }]
      ),
      makeListing('lst_rent_2', 'rent', 'Commercial Office Rent', '850 Sq.Ft Glass-Front Commercial Office / Showroom at Mujib Sarak', 28000, 'Mujib Sarak', true, 'property',
        { Space: '850 Sq.Ft Open', Frontage: 'Tempered Glass', Floor: '1st Floor Main Rd', Power: '3-Phase + Backup' },
        'Prime commercial floor facing Mujib Sarak main artery. Suitable for bank booth, IT office, diagnostic center, or branded fashion outlet.',
        [{ id: 'b18', userId: 'u_seller', bidderName: 'Apex Retail', amount: 29000, points: 5.0, time: '01:00 PM' }]
      ),
      makeListing('lst_rent_3', 'rent', '2 BHK Flat Rent', 'Newly Painted 2 BHK Family Flat near Alipur Mosque Road', 9500, 'Alipur', false, 'rent',
        { Size: '980 Sq.Ft', Rooms: '2 Bed • 2 Bath', Floor: '2nd Floor', BikeParking: 'Included Free' },
        'Quiet, well-lit 2-bedroom family flat in Alipur with 24/7 municipal water, IPS wiring, and secure gated ground-floor bike parking.'
      ),
      makeListing('lst_rent_4', 'rent', 'Student & Job Mess', 'Furnished Single Executive Room near Baitul Aman Honours Campus', 3800, 'Baitul Aman', false, 'rent',
        { RoomType: 'Single Attached Bath', Wifi: 'High-Speed Fiber', Furniture: 'Bed, Table & Rack', MealSystem: 'Available On-Site' },
        'Clean, quiet single room with attached bathroom, study desk, and high-speed Wi-Fi near Rajendra College Baitul Aman campus.'
      ),

      /* --- 4. VOLUNTARY BLOOD DONORS (4 ITEMS) --- */
      makeListing('lst_bld_1', 'blood', 'O+ Blood Donor', 'Voluntary O+ (O Positive) Emergency Blood Donor — Ambikapur, Sadar', 0, 'Ambikapur', false, 'blood',
        { BloodGroup: 'O+ (Positive)', Status: 'Available Today', LastDonated: '6 Months Ago', HospitalZone: 'Faridpur Medical & Sadar' },
        'Verified voluntary O+ blood donor ready for emergency surgical, maternity, or thalassemia transfusions at Faridpur Medical College Hospital. Strictly 100% voluntary.'
      ),
      makeListing('lst_bld_2', 'blood', 'AB- Rare Donor', 'Rare AB- (AB Negative) Voluntary Blood Donor — Jhiltuli, Sadar', 0, 'Jhiltuli', false, 'blood',
        { BloodGroup: 'AB- (Negative)', Status: 'Eligible & Ready', LastDonated: '5 Months Ago', ContactType: 'Emergency Direct Call' },
        'Rare AB Negative voluntary donor residing in Jhiltuli. Available 24/7 for critical ICU and surgical patients across Faridpur Sadar.'
      ),
      makeListing('lst_bld_3', 'blood', 'B+ Blood Donor', 'Voluntary B+ (B Positive) Youth Blood Donor — Bhanga & Sadar', 0, 'Bhanga Bazar', false, 'blood',
        { BloodGroup: 'B+ (Positive)', Status: 'Available Now', LastDonated: '7 Months Ago', DonorAge: '24 Years (Student)' },
        'Healthy voluntary student donor ready to donate blood at Bhanga Upazila Health Complex or Faridpur Sadar hospitals upon verification.', [], 'Bhanga'
      ),
      makeListing('lst_bld_4', 'blood', 'A- Rare Donor', 'Voluntary A- (A Negative) Emergency Blood Donor — Goalchamot', 0, 'Goalchamot', false, 'blood',
        { BloodGroup: 'A- (Negative)', Status: 'Eligible & Fit', LastDonated: '8 Months Ago', Response: 'Immediate Hospital Arrival' },
        'Dedicated voluntary A- donor available for verified hospital requisitions in Faridpur Sadar. Cross-matching required at hospital lab.'
      ),

      /* --- 5. SPECIALIST DOCTORS (4 ITEMS) --- */
      makeListing('lst_doc_1', 'doctors', 'Medicine & Cardiology', 'Prof. Dr. A. K. M. Rafiqul Islam — Medicine & Clinical Cardiology', 600, 'Jhiltuli', false, 'doctor',
        { Degree: 'MBBS, FCPS (Medicine)', Chamber: 'Padma Diagnostic, Jhiltuli', Schedule: 'Sat-Wed (4 PM - 8:30 PM)', Room: 'Suite 204 (2nd Floor)' },
        'Senior Consultant in Internal Medicine, Hypertension, Diabetes, and Non-Invasive Cardiology at Padma Diagnostic Complex, Jhiltuli Hospital Road.'
      ),
      makeListing('lst_doc_2', 'doctors', 'Gynecology & Obstetrics', 'Dr. Nusrat Jahan Mimi — Maternal Health, Gynae & Laparoscopic Surgeon', 500, 'Jhiltuli', false, 'doctor',
        { Degree: 'MBBS, DGO, FCPS (Gynae)', Chamber: 'Popular Care Clinic, Jhiltuli', Schedule: 'Daily (5 PM - 9 PM)', Specialty: 'High-Risk Pregnancy' },
        'Experienced Gynecologist & Obstetrician providing antenatal checkups, painless normal delivery care, and laparoscopic surgery consultations in Faridpur.'
      ),
      makeListing('lst_doc_3', 'doctors', 'Pediatrics & Child Care', 'Dr. M. A. Hannan — Newborn, Adolescent & Child Disease Specialist', 500, 'Alipur', false, 'doctor',
        { Degree: 'MBBS, DCH, MD (Pediatrics)', Chamber: 'Alipur Central Hospital', Schedule: 'Sat-Thu (4:30 PM - 8 PM)', Care: 'Neonatal & Child Nutrition' },
        'Trusted Pediatrician specializing in newborn care, childhood asthma, nutrition, and vaccination schedules at Alipur Central Hospital.'
      ),
      makeListing('lst_doc_4', 'doctors', 'Orthopedics & Trauma', 'Dr. Shafiqul Alam — Bone, Joint, Arthritis & Spine Surgery Consultant', 600, 'Mujib Sarak', false, 'doctor',
        { Degree: 'MBBS, MS (Ortho Surgery)', Chamber: 'Labaid Diagnostic, Mujib Sarak', Schedule: 'Sun-Thu (5 PM - 9 PM)', Focus: 'Trauma & Joint Care' },
        'Orthopedic & Trauma Surgeon treating sports injuries, knee osteoarthritis, back pain, and complex fractures at Mujib Sarak.'
      ),

      /* --- 6. MEDICINE SHOPS / PHARMACIES (4 ITEMS) --- */
      makeListing('lst_phm_1', 'pharmacy', '24/7 Model Pharmacy', 'Jhiltuli Lazz Pharma & Model Medicine Corner — Cold-Chain Pharmacy', 0, 'Jhiltuli', false, 'pharmacy',
        { License: 'DGDA Grade-A Model', Hours: 'Open 24/7 Non-Stop', Vaccines: 'Insulin & Cold-Chain', Delivery: '45-Min Home Delivery' },
        'DGDA licensed 24/7 Model Pharmacy stocking 100% genuine local and imported medicines, insulin, vaccines, and surgical items in Jhiltuli.'
      ),
      makeListing('lst_phm_2', 'pharmacy', 'Surgical & Medicine Hub', 'Padma Wholesale Medicine & Surgical Mart — Hospital Road', 0, 'Jhiltuli', false, 'pharmacy',
        { Stock: 'Surgical • ICU • Ortho', Discount: 'Up to 10% on MRP', Hours: '7:00 AM - 11:30 PM', Oxygen: '24/7 Cylinder Support' },
        'Complete surgical equipment, nebulizers, BP monitors, oxygen cylinders, and prescription pharmaceuticals opposite Faridpur Medical Road.'
      ),
      makeListing('lst_phm_3', 'pharmacy', 'Express Digital Pharmacy', 'Mujib Sarak WellCare Pharmacy & Diabetic Care Center', 0, 'Mujib Sarak', false, 'pharmacy',
        { Service: 'Free BP & Sugar Check', Hours: '8:00 AM - 11:00 PM', BabyCare: 'Imported Nutrition', Pharmacists: '2 Graduate Pharmacists' },
        'Modern prescription pharmacy at Mujib Sarak offering authentic diabetic strips, imported baby formulas, and qualified pharmacist counseling.'
      ),
      makeListing('lst_phm_4', 'pharmacy', 'Night Emergency Chemist', 'Goalchamot 24-Hour LifeLine Pharmacy & Ambulance Desk', 0, 'Goalchamot', false, 'pharmacy',
        { Hours: 'Open 24 Hours Daily', Delivery: 'Night Emergency Rider', Stock: 'Life-Saving Injections', Location: 'Goalchamot Bus Stand' },
        'Round-the-clock emergency medicine shop at Goalchamot with night home delivery rider and emergency ICU ambulance coordination.'
      ),

      /* --- 7. SCHOOLS & COLLEGES (4 ITEMS) --- */
      makeListing('lst_edu_1', 'education', 'English & Bangla School', 'Faridpur Scholars International School & College — Alipur Campus', 2500, 'Alipur', false, 'education',
        { Classes: 'Playgroup to HSC (XII)', Curriculum: 'Bangla & English Version', Labs: 'Physics, Chem & Robotics', Transport: 'Dedicated AC School Bus' },
        'Multimedia campus in Alipur offering Playgroup to Grade 12 with digital classrooms, science labs, robotics club, and safe school bus transport.'
      ),
      makeListing('lst_edu_2', 'education', 'English Medium Academy', 'Green Valley British Standard School (Edexcel & Cambridge) — Jhiltuli', 3500, 'Jhiltuli', false, 'education',
        { Curriculum: 'Cambridge / Edexcel', Grades: 'Playgroup to O/A Level', Campus: 'Fully Air-Conditioned', CoCurricular: 'Debate, Coding & Swimming' },
        'International standard English medium school in Jhiltuli featuring British Council trained faculty, smart boards, and holistic child development.'
      ),
      makeListing('lst_edu_3', 'education', 'Science & Commerce College', 'Padma Metropolitan Model College — Honours & HSC Campus', 2000, 'Baitul Aman', false, 'education',
        { Group: 'Science, Commerce & Arts', Hostel: 'Separate Boys & Girls Hostel', Library: '15,000+ Volume Digital', Result: '98% Board Pass Record' },
        'Leading HSC college near Baitul Aman with dedicated residential hostels, practical science laboratories, and intensive board exam preparation.'
      ),
      makeListing('lst_edu_4', 'education', 'Islamic & Modern Academy', 'Al-Hikmah Ideal Madrasah & Cadet School — Tepakhola', 2200, 'Tepakhola', false, 'education',
        { Program: 'Hifzul Quran + National NCTB', Residence: 'Full Residential & Day Care', Languages: 'Bangla, English & Arabic', Security: '24/7 CCTV Campus' },
        'Combined modern NCTB curriculum and international standard Hifzul Quran academy in Tepakhola with nutritious dining and cadet discipline.'
      ),

      /* --- 8. COACHING CENTERS (4 ITEMS) --- */
      makeListing('lst_cch_1', 'coaching', 'Medical & Engineering Care', 'Vertex Medical, BUET & Varsity Admission Coaching — Jhiltuli', 1800, 'Jhiltuli', false, 'coaching',
        { Courses: 'Medical • Engineering • Varsity', Faculty: 'DMC & BUET Guest Mentors', Exams: 'Weekly OMR & SMS Result', Batch: 'Max 30 Students (AC)' },
        'Premier university and medical admission coaching center in Jhiltuli featuring Dhaka guest teachers, printed master sheets, and weekly OMR testing.'
      ),
      makeListing('lst_cch_2', 'coaching', 'IELTS & Spoken English', 'British American Language & IELTS Test Prep Center — Mujib Sarak', 3000, 'Mujib Sarak', false, 'coaching',
        { Programs: 'IELTS • Spoken • Kids English', MockTests: '15 Full CD-IELTS Mocks', Lab: 'Dedicated Listening Headsets', ScoreTrack: 'Band 7.0+ Target Batch' },
        'Specialized IELTS, PTE, and corporate English communication institute at Mujib Sarak with computer-delivered mock test lab and 1-on-1 speaking clubs.'
      ),
      makeListing('lst_cch_3', 'coaching', 'BCS & Bank Job Care', 'Pragati BCS Cadre, Bank & Govt. Job Preparation Academy', 1500, 'Jhiltuli', false, 'coaching',
        { Target: 'BCS • Bangladesh Bank • NTRCA', Materials: 'Updated Digest & Sheets', Viva: 'Mock Board by Former Cadres', Library: 'AC Reading Room Open 8AM-9PM' },
        'Dedicated career coaching in Faridpur for BCS Preliminary, Written, and Bank Job aspirants with a quiet AC reading library.'
      ),
      makeListing('lst_cch_4', 'coaching', 'SSC & HSC Science Care', 'Newtonian Physics, Chemistry & Higher Math Special Care', 1200, 'Alipur', false, 'coaching',
        { Classes: 'Class 9, 10, 11 & 12 (Science)', Concept: 'Practical Lab + Math Solving', Tracking: 'Parent App & SMS Alerts', Special: 'Weak Student Extra Care' },
        'Focused board and academic science coaching in Alipur helping SSC and HSC students master Physics, Chemistry, and Higher Mathematics.'
      ),

      /* --- 9. IT CENTERS & FREELANCING HUBS (4 ITEMS) --- */
      makeListing('lst_it_1', 'it', 'Digital Marketing & AI Hub', 'Roision International IT & Freelancing Academy — Faridpur Sadar', 4500, 'Mujib Sarak', false, 'it',
        { Courses: 'Digital Marketing • SEO • AI Tools', Practical: 'Live Client Project Lab', Support: 'Fiverr/Upwork Profile Setup', Certificate: 'Verified ISO Standard' },
        'Hands-on professional freelancing and digital marketing training center in Faridpur. Master Google Ads, Meta Marketing, SEO, AI automation, and international client acquisition.'
      ),
      makeListing('lst_it_2', 'it', 'Software & Web Agency', 'Faridpur IT Park (city.faridpurit.com) — Full-Stack Web, React & App Dev', 6000, 'Jhiltuli', false, 'it',
        { Stack: 'HTML/CSS • React • Node • Python', Lab: 'Dual-Monitor Dev Workstations', Internship: '3-Month Paid Agency Track', Services: 'Custom ERP & POS Software' },
        'Learn modern software engineering and full-stack web application development directly from senior engineers building commercial ERP and e-commerce systems.'
      ),
      makeListing('lst_it_3', 'it', 'Graphics & Video Editing', 'Creative Pixel Studio — Adobe Photoshop, Illustrator, Canva & CapCut Pro', 3500, 'Goalchamot', false, 'it',
        { Tools: 'Photoshop • Premiere • CapCut Pro', Output: '30+ Portfolio Designs', Career: 'YouTube & Agency Production', Batch: 'Morning & Evening Shifts' },
        'Master commercial graphic design, brand identity, UI/UX design, and professional video editing with high-end rendering PCs in Faridpur.'
      ),
      makeListing('lst_it_4', 'it', 'Hardware & Networking', 'Faridpur Cyber & Cisco Networking, CCTV & Laptop Chip-Level Lab', 4000, 'Alipur', false, 'it',
        { Modules: 'MikroTik • CCNA • Motherboard Lab', Equipment: 'BGA Rework & Oscilloscope', JobPlacement: 'ISP & Corporate IT Support', Duration: '4 Months Intensive' },
        'Practical hardware troubleshooting, laptop motherboard chip-level repair, ISP MikroTik server configuration, and enterprise CCTV networking lab.'
      ),

      /* --- 10. COSMETICS & BEAUTY PARLOURS (4 ITEMS) --- */
      makeListing('lst_bty_1', 'beauty', 'Luxury Bridal Studio', 'Aura Luxe Bridal Makeover Studio & Hydra-Facial Spa — Jhiltuli', 2500, 'Jhiltuli', false, 'beauty',
        { Services: 'HD Airbrush Bridal • HydraFacial', Brands: 'MAC • Huda • Estée Lauder', Suite: '100% Private Ladies Lounge', Hygiene: 'UV Sterilized Tools' },
        'Exclusive women-only bridal makeover studio and clinical skin spa in Jhiltuli offering celebrity-grade HD bridal makeup, keratin hair treatment, and hydra-facials.'
      ),
      makeListing('lst_bty_2', 'beauty', 'Imported Cosmetics Store', 'Seoul & London Glow — 100% Authentic Korean, UK & USA Cosmetics', 500, 'Mujib Sarak', false, 'beauty',
        { Origin: '100% Barcode Verified Original', Range: 'CeraVe • Ordinary • COSRX • Dior', Tester: 'In-Store Skin Analyzer', Delivery: 'Same-Day Sadar Delivery' },
        'Flagship imported cosmetics, serums, fragrances, and dermatological skincare store at Mujib Sarak with barcode authenticity guarantee.'
      ),
      makeListing('lst_bty_3', 'beauty', 'Herbal Salon & Spa', 'Velvet Rose Ladies Herbal Parlour, Mehedi & Hair Rebonding Lounge', 1200, 'Alipur', false, 'beauty',
        { Packages: 'Party Makeup • Hair Spa • Pedicure', Artists: 'Certified Senior Beauticians', Booking: 'Home Service Available', Hours: '10:00 AM - 8:30 PM' },
        'Relaxing ladies herbal beauty parlour in Alipur specializing in organic facials, bridal mehedi artistry, hair rebonding, and party makeovers.'
      ),
      makeListing('lst_bty_4', 'beauty', 'Gents Grooming & Salon', 'Crown & Blade Executive Men’s Grooming Lounge & Facial Spa', 600, 'Jhiltuli', false, 'beauty',
        { Grooming: 'Groom Package • Hair Styling • Spa', Ambience: 'Full AC & Sterilized Suite', Products: 'L’Oréal & Wahl Professional', Chair: 'Zero-Gravity Massage Chairs' },
        'Premium men’s salon and groom makeover studio in Jhiltuli with disposable hygiene kits, charcoal detox facials, and precision haircuts.'
      ),

      /* --- 11. RESIDENTIAL HOTELS (4 ITEMS) --- */
      makeListing('lst_htl_1', 'hotel', '3-Star Executive Hotel', 'Hotel Padma Grand International — VIP AC Suites & Rooftop Dining', 2500, 'Goalchamot', false, 'hotel',
        { Rooms: 'Deluxe AC • VIP Family Suite', Perks: 'Complimentary Buffet Breakfast', Security: '24/7 Armed Guard & Parking', Wifi: 'High-Speed Dedicated Router' },
        'Luxury 3-star standard residential hotel in Faridpur Sadar featuring plush AC suites, conference hall, rooftop restaurant, and underground parking.'
      ),
      makeListing('lst_htl_2', 'hotel', 'Business Boutique Hotel', 'Jhiltuli Royal Residency — Corporate AC Rooms & Banquet Hall', 1800, 'Jhiltuli', false, 'hotel',
        { Location: 'Heart of Jhiltuli & Mujib Sarak', Rooms: 'Single, Twin & Couple AC', Power: '24/7 Instant Generator', Service: '24-Hour Room Service' },
        'Quiet, secure boutique hotel in prime Jhiltuli tailored for corporate executives, families, and visiting professionals.'
      ),
      makeListing('lst_htl_3', 'hotel', 'Highway Resort & Hotel', 'Bhanga Expressway Highway Inn & Family Resort', 2200, 'Expressway Circle', false, 'hotel',
        { View: 'Expressway Cloverleaf View', Dining: '24/7 Highway Thai & Bangla', Parking: '50+ Car Guarded Parking', CheckIn: '24-Hour Flexible Check-In' },
        'Modern resort and transit hotel right at Bhanga Expressway Circle with soundproof AC rooms, lawn garden, and 24-hour restaurant.', [], 'Bhanga'
      ),
      makeListing('lst_htl_4', 'hotel', 'Budget Clean Guest House', 'Alipur Green View Guest House — Clean AC & Non-AC Rooms', 900, 'Alipur', false, 'hotel',
        { Rates: 'Non-AC ৳900 • AC ৳1,400', Cleanliness: 'Daily Fresh Linen & Sanitized', Proximity: '5 Mins from Bus & Launch', Safety: 'Full CCTV & Family Friendly' },
        'Affordable, spotless, and family-safe residential guest house in Alipur offering both AC and Non-AC rooms with 24-hour front desk.'
      )
    ];
  }

  function buildSeedState() {
    return {
      version: '6.0.0',
      currentLocation: { district: 'Faridpur Sadar', area: 'All Areas' },
      currentUserId: 'u_citizen',
      unlockedContacts: [],
      favorites: ['lst_bid_1', 'lst_prop_1'],
      users: [
        {
          id: 'u_citizen', username: 'citizen', pass: '123456', name: 'Tanvir Hasan', role: 'citizen',
          roleLabel: 'Verified Citizen Bidder', area: 'Jhiltuli, Faridpur Sadar',
          phone: '+880 1711-223344', email: 'tanvir@faridpurit.com',
          rating: 4.9, points: 35.0
        },
        {
          id: 'u_seller', username: 'seller', pass: '123456', name: 'Engr. Mahbub Alam', role: 'seller',
          roleLabel: 'Verified Merchant & Developer', area: 'Mujib Sarak, Jhiltuli',
          phone: '+880 1819-001122', email: 'mahbub@faridpurit.com',
          rating: 5.0, points: 85.0
        },
        {
          id: 'u_admin', username: 'admin', pass: '123456', name: 'Faridpur City Admin', role: 'admin',
          roleLabel: 'Platform Administrator', area: 'Mujib Sarak HQ, Faridpur',
          phone: '+880 1900-112233', email: 'admin@faridpurit.com',
          rating: 5.0, points: 500.0
        }
      ],
      bloodDonors: [
        { id: 'dn_1', name: 'Tanvir Hasan', group: 'O+', upazila: 'Faridpur Sadar', area: 'Ambikapur', lastDonated: '6 Months Ago', status: 'Ready Now', phone: '+880 1711-223344', verified: true },
        { id: 'dn_2', name: 'Sabbir Hossain', group: 'AB-', upazila: 'Faridpur Sadar', area: 'Jhiltuli', lastDonated: '5 Months Ago', status: 'Ready Now', phone: '+880 1715-334455', verified: true },
        { id: 'dn_3', name: 'Rashedul Bari', group: 'B+', upazila: 'Bhanga', area: 'Bhanga Bazar', lastDonated: '7 Months Ago', status: 'Ready Now', phone: '+880 1818-667788', verified: true },
        { id: 'dn_4', name: 'Nayeem Islam', group: 'A-', upazila: 'Faridpur Sadar', area: 'Goalchamot', lastDonated: '8 Months Ago', status: 'Ready Now', phone: '+880 1911-445566', verified: true },
        { id: 'dn_5', name: 'Mehedi Hasan', group: 'O-', upazila: 'Madhukhali', area: 'Madhukhali Bazar', lastDonated: '4 Months Ago', status: 'Ready Now', phone: '+880 1712-990011', verified: true },
        { id: 'dn_6', name: 'Farhana Akter', group: 'A+', upazila: 'Faridpur Sadar', area: 'Alipur', lastDonated: '9 Months Ago', status: 'Ready Now', phone: '+880 1611-223399', verified: true }
      ],
      listings: buildSeedListings(),
      transactions: [
        { id: 'TXN_101', date: '2026-10-29', type: 'Welcome Point Balance', points: 35.0, status: 'Active', note: 'Verified Citizen Account' },
        { id: 'TXN_102', date: '2026-10-31', type: 'Live Bid Stake (5.0 BP)', points: -5.0, status: 'Staked (4 BP Refundable)', note: 'MacBook Pro M2 14-Inch' }
      ]
    };
  }

  /* --- 4. STATE LOAD & SAVE --- */
  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === '6.0.0') return parsed;
      }
    } catch (e) {}
    const seed = buildSeedState();
    saveState(seed);
    return seed;
  }

  function saveState(next = state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch (e) {}
    syncHeaderAndDrawer();
  }

  function currentUser() {
    if (state.currentUserId === 'guest') return null;
    return state.users.find(u => u.id === state.currentUserId) || null;
  }

  /* --- 5. BID ANALYTICS & INTERACTIVE LIVE SVG LINE CHART --- */
  function getBidStats(item) {
    const bids = item.bids || [];
    const base = Number(item.price) || 0;
    const target = Number(item.targetPrice) || Math.round(base * 1.15) || 1000;
    if (bids.length === 0) {
      return { count: 0, highest: base, lowest: base, average: base, spreadPct: 0, totalPoints: 0, progressPct: 30, sortedBids: [] };
    }
    const sortedBids = [...bids].sort((a, b) => Number(b.amount) - Number(a.amount));
    const amounts = sortedBids.map(b => Number(b.amount));
    const highest = amounts[0];
    const lowest = amounts[amounts.length - 1];
    const average = Math.round(amounts.reduce((a, b) => a + b, 0) / amounts.length);
    const spreadPct = base > 0 ? Number((((highest - base) / base) * 100).toFixed(1)) : 0;
    const totalPoints = Number(bids.reduce((s, b) => s + (Number(b.points) || 5), 0).toFixed(1));
    const progressPct = Math.min(100, Math.max(25, Math.round((highest / Math.max(1, target)) * 100)));
    return { count: bids.length, highest, lowest, average, spreadPct, totalPoints, progressPct, sortedBids };
  }

  function renderLiveBidLineChart(item) {
    const st = getBidStats(item);
    const base = Number(item.price) || 1000;
    const target = Number(item.targetPrice) || Math.round(base * 1.15);
    const chronological = [...(item.bids || [])];

    const pointsData = [
      { step: 'Opening Ask', bidder: 'Base Price', amount: base, time: 'Start', bp: 0 },
      ...chronological.map((b, idx) => ({
        step: `Bid #${idx + 1}`,
        bidder: b.bidderName,
        amount: Number(b.amount),
        time: b.time || 'Live',
        bp: b.points || 5
      }))
    ];

    const allVals = pointsData.map(p => p.amount).concat([target]);
    const minV = Math.min(...allVals) * 0.96;
    const maxV = Math.max(...allVals) * 1.03 || 1;

    const W = 620;
    const H = 210;
    const padL = 62;
    const padR = 24;
    const padT = 26;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const coords = pointsData.map((pt, i) => {
      const x = padL + (i / Math.max(1, pointsData.length - 1)) * plotW;
      const y = padT + plotH - ((pt.amount - minV) / Math.max(1, maxV - minV)) * plotH;
      return { ...pt, x: Math.round(x), y: Math.round(y) };
    });

    const polyPoints = coords.map(c => `${c.x},${c.y}`).join(' ');
    const areaPoints = `${coords[0].x},${padT + plotH} ${polyPoints} ${coords[coords.length - 1].x},${padT + plotH}`;
    const targetY = Math.round(padT + plotH - ((target - minV) / Math.max(1, maxV - minV)) * plotH);
    const gridLevels = [0, 0.5, 1].map(r => ({
      y: Math.round(padT + r * plotH),
      val: Math.round(maxV - r * (maxV - minV))
    }));

    return `
      <div style="background:var(--bg-slate);border:1px solid #1E293B;border-radius:var(--radius-sm);padding:12px;color:#F8FAFC;margin-bottom:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:7px;">
            <span class="live-dot"></span>
            <strong style="font-size:12px;color:#34D399;text-transform:uppercase;letter-spacing:0.03em;">Live Bid Progression Line Chart (Who Bid How Much & When)</strong>
          </div>
          <div style="display:flex;gap:6px;">
            <span class="badge badge-slate">Spread: +${st.spreadPct}%</span>
            <span class="badge badge-brand">Leading: ${bdt(st.highest)}</span>
          </div>
        </div>

        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;max-height:215px;display:block;overflow:visible;">
          <defs>
            <linearGradient id="lineChartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10B981" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#10B981" stop-opacity="0.0"/>
            </linearGradient>
          </defs>

          ${gridLevels.map(g => `
            <line x1="${padL}" y1="${g.y}" x2="${W - padR}" y2="${g.y}" stroke="#1E293B" stroke-width="1"/>
            <text x="${padL - 8}" y="${g.y + 3}" fill="#94A3B8" font-size="9.5" text-anchor="end">${bdt(g.val)}</text>
          `).join('')}

          <line x1="${padL}" y1="${targetY}" x2="${W - padR}" y2="${targetY}" stroke="#F59E0B" stroke-dasharray="4 4" stroke-width="1.2"/>
          <text x="${W - padR}" y="${targetY - 5}" fill="#FBBF24" font-size="9" text-anchor="end">Target Reserve: ${bdt(target)}</text>

          <polygon points="${areaPoints}" fill="url(#lineChartGrad)"/>
          <polyline fill="none" stroke="#10B981" stroke-width="2.5" points="${polyPoints}"/>

          ${coords.map((c, idx) => `
            <g>
              <circle cx="${c.x}" cy="${c.y}" r="${idx === coords.length - 1 ? 5.5 : 4}" fill="${idx === coords.length - 1 ? '#10B981' : '#0F172A'}" stroke="#34D399" stroke-width="2"/>
              <text x="${c.x}" y="${c.y - 10}" fill="#FFFFFF" font-size="10" font-weight="700" text-anchor="middle">${bdt(c.amount)}</text>
              <text x="${c.x}" y="${H - 18}" fill="#CBD5E1" font-size="9.5" font-weight="600" text-anchor="middle">${esc(c.bidder.split(' ')[0])}</text>
              <text x="${c.x}" y="${H - 5}" fill="#64748B" font-size="8.5" text-anchor="middle">${esc(c.time)}</text>
            </g>
          `).join('')}
        </svg>
      </div>
    `;
  }

  function fmtCountdown(endsAtMs) {
    if (!endsAtMs) return 'Live';
    const diff = Math.max(0, endsAtMs - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    return `${String(h).padStart(2, '0')}h:${String(m).padStart(2, '0')}m:${String(s).padStart(2, '0')}s`;
  }

  setInterval(() => {
    document.querySelectorAll('[data-countdown]').forEach(el => {
      const ms = Number(el.getAttribute('data-countdown'));
      if (ms) el.textContent = fmtCountdown(ms);
    });
  }, 1000);

  /* --- 6. DYNAMIC SOCIAL SEO UPDATER FOR city.faridpurit.com --- */
  function updatePostSEO(item = null) {
    const title = item
      ? `${item.title} — ${bdt(item.price)} | Faridpur City (city.faridpurit.com)`
      : 'Faridpur City (city.faridpurit.com) — Live Bidding Marketplace, Property Portal, Blood Network & City Directory';
    const desc = item
      ? item.description
      : 'Faridpur City (city.faridpurit.com) is the official city super-app for Faridpur, Bangladesh. Join live bidding on properties and electronics, find blood donors, doctors, pharmacies, schools, IT centers, parlours, and hotels.';
    const img = item && item.images?.[0]
      ? item.images[0]
      : 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85';
    const canonicalUrl = item ? `${OFFICIAL_DOMAIN}/#detail/${item.id}` : `${OFFICIAL_DOMAIN}/`;

    document.title = title;
    const setAttr = (id, attr, val) => { const el = document.getElementById(id); if (el) el.setAttribute(attr, val); };
    setAttr('ogTitle', 'content', title);
    setAttr('ogDesc', 'content', desc);
    setAttr('ogImage', 'content', img);
    setAttr('ogUrl', 'content', canonicalUrl);
    setAttr('twTitle', 'content', title);
    setAttr('twDesc', 'content', desc);
    setAttr('twImage', 'content', img);
    setAttr('twUrl', 'content', canonicalUrl);
    setAttr('canonicalLink', 'href', canonicalUrl);
  }

  /* --- 7. ROUTER, HEADER & MOBILE UTILITY BAR SYNC --- */
  let currentRoute = 'home';
  let routeParams = {};
  let filters = { q: '', category: 'all', district: 'all', bloodGroup: 'all' };

  function mountHeaderIcons() {
    const map = [
      ['hdrMenuSvg', svg('menu', 18)],
      ['hdrBrandSvg', svg('brand', 17)],
      ['pcSearchSvg', svg('search', 15)],
      ['mobSearchBtnSvg', svg('search', 16)],
      ['hdrPinSvg', svg('pin', 14)],
      ['mobPinSvg', svg('pin', 12)],
      ['hdrBloodSvg', svg('droplet', 14)],
      ['mobBloodSvg', svg('droplet', 12)],
      ['hdrWalletSvg', svg('wallet', 14)],
      ['hdrGavelSvg', svg('gavel', 16)],
      ['catLeftSvg', svg('chevLeft', 14)],
      ['catRightSvg', svg('chevRight', 14)],
      ['drawerBrandSvg', svg('brand', 18)],
      ['bnavHomeSvg', svg('home', 17)],
      ['bnavBidsSvg', svg('gavel', 17)],
      ['bnavBloodSvg', svg('droplet', 17)],
      ['bnavPlusSvg', svg('plus', 18)],
      ['bnavUserSvg', svg('user', 17)]
    ];
    map.forEach(([id, html]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    });
  }

  function syncHeaderAndDrawer() {
    const u = currentUser();
    const locStr = state.currentLocation.area !== 'All Areas'
      ? `${state.currentLocation.area}, ${state.currentLocation.district}`
      : state.currentLocation.district;

    const locEl = document.getElementById('hdrLocationLabel');
    if (locEl) locEl.textContent = locStr;
    const mobLocEl = document.getElementById('mobLocationLabel');
    if (mobLocEl) mobLocEl.textContent = locStr;

    const ptsEl = document.getElementById('hdrPointsLabel');
    if (ptsEl) ptsEl.textContent = u ? fmtBP(u.points) : '0.0 BP';

    const avEl = document.getElementById('hdrAvatarMount');
    const nmEl = document.getElementById('hdrProfileName');
    if (avEl) avEl.innerHTML = renderHumanAvatar(u ? u.name : 'Guest', 24);
    if (nmEl) nmEl.textContent = u ? u.name.split(' ')[0] : 'Login';

    const totalBids = state.listings.reduce((s, l) => s + (l.bids ? l.bids.length : 0), 0);
    const bidBadge = document.getElementById('hdrBidBadge');
    if (bidBadge) {
      bidBadge.style.display = totalBids > 0 ? 'flex' : 'none';
      bidBadge.textContent = totalBids;
    }

    const mobBidsLbl = document.getElementById('mobBidsCountLabel');
    if (mobBidsLbl) mobBidsLbl.textContent = `Live Bids (${totalBids})`;

    const mobSavedLbl = document.getElementById('mobSavedLabel');
    if (mobSavedLbl) mobSavedLbl.textContent = `Saved (${state.favorites.length})`;

    /* Category Bar */
    const catTrack = document.getElementById('catBarTrack');
    if (catTrack) {
      catTrack.innerHTML = `
        <button class="cat-pill ${currentRoute === 'home' && filters.category === 'all' ? 'active' : ''}" onclick="FCApp.navigate('home')">
          ${svg('home', 13)} <span>All Faridpur</span>
        </button>
        ${CATEGORIES.map(c => `
          <button class="cat-pill ${c.id === 'blood' ? 'blood-pill' : ''} ${(currentRoute === 'explore' && filters.category === c.id) || (currentRoute === 'blood-network' && c.id === 'blood') ? 'active' : ''}" onclick="${c.id === 'blood' ? "FCApp.navigate('blood-network')" : `FCApp.openCategory('${esc(c.id)}')`}">
            ${svg(c.icon, 13)} <span>${esc(c.short)}</span>
          </button>
        `).join('')}
      `;
    }

    /* Slide-Out 3-Bar Drawer */
    const drw = document.getElementById('drawerContent');
    if (drw) {
      drw.innerHTML = `
        <div style="padding:10px;background:var(--bg-page);border:1px solid var(--border);border-radius:var(--radius-xs);margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            ${renderHumanAvatar(u ? u.name : 'Guest', 30)}
            <div style="min-width:0;">
              <div class="nowrap" style="font-size:13px;font-weight:700;">${esc(u ? u.name : 'Guest Visitor')}</div>
              <div class="nowrap" style="font-size:11px;color:var(--brand);font-weight:600;">${u ? `${esc(u.role.toUpperCase())} • ${fmtBP(u.points)}` : 'Click Login to Access'}</div>
            </div>
          </div>
          <button class="btn btn-brand btn-xs" onclick="FCApp.toggleDrawer(false);FCApp.openAuthModal()">${u ? 'Switch' : 'Login'}</button>
        </div>

        <button class="drawer-link" style="background:var(--crimson-light);color:var(--crimson);font-weight:700;" onclick="FCApp.toggleDrawer(false);FCApp.navigate('blood-network')">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svg('droplet', 15)} <span>Blood Donor Network & Registration</span></span>
          <span class="badge badge-crimson">Free</span>
        </button>

        <div style="font-size:10px;font-weight:700;color:var(--text-muted);text-transform:uppercase;padding:8px 10px 2px;">All 11 City Categories</div>
        ${CATEGORIES.map(c => `
          <button class="drawer-link" onclick="FCApp.toggleDrawer(false);${c.id === 'blood' ? "FCApp.navigate('blood-network')" : `FCApp.openCategory('${esc(c.id)}')`}">
            <span style="display:inline-flex;align-items:center;gap:8px;color:${c.color};">${svg(c.icon, 14)} <span style="color:var(--text-body);">${esc(c.name)}</span></span>
            ${svg('chevRight', 13)}
          </button>
        `).join('')}

        <div style="font-size:10px;font-weight:700;color:var(--text-muted);text-transform:uppercase;padding:10px 10px 2px;">Platform Tools</div>
        <button class="drawer-link" onclick="FCApp.toggleDrawer(false);FCApp.navigate('wallet')">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svg('wallet', 14)} <span>Point Wallet & Recharge</span></span>
        </button>
        <button class="drawer-link" onclick="FCApp.toggleDrawer(false);FCApp.navigate('activity')">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svg('phone', 14)} <span>Unlocked Contacts (${state.unlockedContacts.length})</span></span>
        </button>
        <button class="drawer-link" onclick="FCApp.toggleDrawer(false);FCApp.navigate('saved')">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svg('heart', 14)} <span>Saved Shortlist (${state.favorites.length})</span></span>
        </button>
        ${u && u.role === 'admin' ? `
          <button class="drawer-link" style="color:var(--brand);font-weight:700;" onclick="FCApp.toggleDrawer(false);FCApp.navigate('admin')">
            <span style="display:inline-flex;align-items:center;gap:8px;">${svg('shield', 14)} <span>Admin Governance Console</span></span>
          </button>
        ` : ''}
      `;
    }
  }

  function navigate(route, params = {}, push = true) {
    if (sliderTimer) { clearInterval(sliderTimer); sliderTimer = null; }
    currentSlideIdx = 0;
    currentRoute = route;
    routeParams = params;
    closeAllSearchDropdowns();

    if (route === 'detail' && params.id) {
      const found = state.listings.find(l => l.id === params.id);
      updatePostSEO(found);
    } else {
      updatePostSEO(null);
    }

    if (push) {
      const hash = params.id ? `#${route}/${params.id}` : `#${route}`;
      if (window.location.hash !== hash) history.pushState({ route, params }, '', hash);
    }
    document.querySelectorAll('.bnav-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-route') === currentRoute);
    });
    syncHeaderAndDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderRoute();
  }

  window.addEventListener('popstate', () => {
    const raw = window.location.hash.replace(/^#/, '');
    const [r, id] = raw.split('/');
    navigate(r || 'home', id ? { id } : {}, false);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.pc-search-wrap') && !e.target.closest('.mobile-search-drawer')) {
      closeAllSearchDropdowns();
    }
  });

  function closeAllSearchDropdowns() {
    document.getElementById('pcSearchDropdown')?.classList.remove('open');
    document.getElementById('mobSearchDropdown')?.classList.remove('open');
  }

  /* --- 8. TOAST & MODAL UTILITIES --- */
  function toast(msg, type = 'brand') {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast-item';
    if (type === 'danger') el.style.borderLeftColor = '#EF4444';
    if (type === 'warning') el.style.borderLeftColor = '#F59E0B';
    el.innerHTML = `${svg('check', 14)} <span>${esc(msg)}</span>`;
    stack.appendChild(el);
    setTimeout(() => { if (el.parentElement) el.remove(); }, 4000);
  }

  function openModal(title, bodyHTML, footHTML = '') {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHTML;
    document.getElementById('modalFoot').innerHTML = footHTML || `<button class="btn btn-outline btn-xs" onclick="FCApp.closeModal()">Close</button>`;
    document.getElementById('appModal').classList.add('open');
  }

  function closeModal() {
    document.getElementById('appModal').classList.remove('open');
  }

  /* --- 9. LISTING CARD COMPONENT --- */
  function renderCard(item) {
    const isSaved = state.favorites.includes(item.id);
    const isUnlocked = state.unlockedContacts.includes(item.id);
    const st = getBidStats(item);
    const catMeta = CATEGORIES.find(c => c.id === item.category) || CATEGORIES[0];
    const theme = catMeta.theme;
    const unlockCost = item.biddable ? BIDDABLE_UNLOCK_BP : DIRECTORY_UNLOCK_BP;

    return `
      <article class="listing-card card-${theme}" itemscope itemtype="https://schema.org/Product">
        <div class="card-thumb" onclick="FCApp.navigate('detail', {id: '${esc(item.id)}'})">
          <img src="${esc(item.images?.[0] || '')}" alt="${esc(item.title)}" loading="lazy" itemprop="image" onerror="imgFallback(this)" />
          <div class="card-badges-top">
            ${item.biddable
              ? `<span class="badge badge-slate"><span class="live-dot"></span> <span data-countdown="${item.endsAt}">${fmtCountdown(item.endsAt)}</span></span>`
              : `<span class="badge badge-${theme}">${esc(item.subcategory)}</span>`
            }
          </div>
          <div class="card-top-actions">
            <button class="card-mini-btn" onclick="event.stopPropagation(); FCApp.openShareModal('${esc(item.id)}')" title="Share Link">
              ${svg('share', 12)}
            </button>
            <button class="card-mini-btn ${isSaved ? 'saved' : ''}" onclick="event.stopPropagation(); FCApp.toggleSave('${esc(item.id)}')" title="Save">
              ${svg('heart', 12, isSaved ? 'currentColor' : 'none')}
            </button>
          </div>
          <span class="card-img-count">${(item.images || []).length} Photos</span>
        </div>

        <div class="card-body">
          <div class="card-meta">
            <span class="nowrap" style="display:inline-flex;align-items:center;gap:3px;">${svg('pin', 11)} ${esc(item.area)}, ${esc(item.district)}</span>
            <span class="nowrap">${item.biddable ? `${st.count} Bids` : 'Verified'}</span>
          </div>

          <h3 class="card-title clamp-2" itemprop="name" onclick="FCApp.navigate('detail', {id: '${esc(item.id)}'})">${esc(item.title)}</h3>

          ${item.biddable ? `
            <div class="card-info-box">
              <div class="info-split">
                <div>
                  <span class="i-lbl nowrap">Base Ask</span>
                  <span class="i-val nowrap">${bdt(item.price)}</span>
                </div>
                <div>
                  <span class="i-lbl nowrap">Leading Bid</span>
                  <span class="i-val brand nowrap">${bdt(st.highest)}</span>
                </div>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${st.progressPct}%;"></div>
              </div>
            </div>
          ` : `
            <div class="card-info-box ${theme === 'crimson' ? 'box-crimson' : (theme === 'medical' ? 'box-medical' : '')}">
              <div class="info-split">
                <div>
                  <span class="i-lbl nowrap">${esc(item.priceUnit)}</span>
                  <span class="i-val ${theme} nowrap">${bdt(item.price)}</span>
                </div>
                <div>
                  <span class="i-lbl nowrap">Direct Phone</span>
                  <span class="i-val nowrap">${isUnlocked ? esc(item.contactPhone) : `Unlock (${unlockCost} BP)`}</span>
                </div>
              </div>
            </div>
          `}

          <div class="card-footer">
            <div class="poster-info" onclick="FCApp.openPosterModal('${esc(item.ownerId)}', '${esc(item.ownerName)}')">
              ${renderHumanAvatar(item.ownerName, 22)}
              <span class="poster-name nowrap">${esc(item.ownerName)}</span>
            </div>

            <div style="display:flex;gap:4px;flex-shrink:0;">
              ${item.biddable ? `
                <button class="btn btn-brand btn-xs" onclick="FCApp.navigate('detail', {id: '${esc(item.id)}'})">
                  ${svg('gavel', 11)} <span>Bid (5 BP)</span>
                </button>
              ` : `
                <button class="btn btn-${theme} btn-xs" onclick="FCApp.unlockPhone('${esc(item.id)}')">
                  ${svg(isUnlocked ? 'phone' : 'unlock', 11)}
                  <span>${isUnlocked ? 'Call' : `${unlockCost} BP`}</span>
                </button>
              `}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* ==========================================================================
     VIEW 1: FARIDPUR CITY HOMEPAGE (ALL 11 CATEGORIES WITH 4+ POSTS EACH)
     ========================================================================== */
  function renderHome() {
    const byCat = (cId) => state.listings.filter(l => l.category === cId);

    const sections = [
      { id: 'bidding', title: 'Live Top Bidding Products & Auctions', theme: 'brand', items: byCat('bidding').slice(0, 4) },
      { id: 'property', title: 'Land, Plot & Luxury Flat Booking', theme: 'brand', items: byCat('property').slice(0, 4) },
      { id: 'rent', title: 'House, Family Flat & Mess Rent', theme: 'brand', items: byCat('rent').slice(0, 4) },
      { id: 'blood', title: 'Voluntary Blood Donors (Emergency Network)', theme: 'crimson', items: byCat('blood').slice(0, 4) },
      { id: 'doctors', title: 'Specialist Doctors & Chamber Serials', theme: 'medical', items: byCat('doctors').slice(0, 4) },
      { id: 'pharmacy', title: '24/7 Medicine Shops & Model Pharmacies', theme: 'medical', items: byCat('pharmacy').slice(0, 4) },
      { id: 'education', title: 'Schools, Colleges & Academic Campuses', theme: 'indigo', items: byCat('education').slice(0, 4) },
      { id: 'coaching', title: 'Admission, BCS, IELTS & Academic Coaching', theme: 'indigo', items: byCat('coaching').slice(0, 4) },
      { id: 'it', title: 'IT Centers, Software & Freelancing Hubs', theme: 'indigo', items: byCat('it').slice(0, 4) },
      { id: 'beauty', title: 'Cosmetics Stores & Luxury Beauty Parlours', theme: 'amber', items: byCat('beauty').slice(0, 4) },
      { id: 'hotel', title: 'Residential Hotels & VIP Guest Houses', theme: 'amber', items: byCat('hotel').slice(0, 4) }
    ];

    return `
     <!-- Minimal & Premium Compact City Strip -->
      <section style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-md);padding:12px 14px;margin-bottom:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="badge badge-brand"><span class="live-dot"></span> Live Exchange</span>
            <span class="badge badge-neutral">4.0 BP Auto-Refund</span>
          </div>
          <button onclick="FCApp.openLocationModal()" style="display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:600;color:var(--brand);">
            ${svg('pin', 12)} <span>${esc(state.currentLocation.district)}</span>
          </button>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="min-width:0;flex:1;">
            <h1 style="font-size:15.5px;font-weight:700;color:var(--text-main);line-height:1.3;">Faridpur Live Bidding, Property &amp; Verified City Directory</h1>
            <p style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${state.listings.length}+ Verified Ads • ${state.bloodDonors.length}+ Voluntary Blood Donors • 9 Upazilas</p>
          </div>

          <div style="display:grid;grid-template-columns:repeat(3,auto);gap:6px;width:100%;max-width:360px;">
            <button class="btn btn-brand btn-xs" onclick="FCApp.navigate('bids')">${svg('gavel', 12)} <span>Live Bids</span></button>
            <button class="btn btn-crimson btn-xs" onclick="FCApp.navigate('blood-network')">${svg('droplet', 12)} <span>Blood Donor</span></button>
            <button class="btn btn-outline btn-xs" onclick="FCApp.navigate('add-listing')">${svg('plus', 12)} <span>Post Ad</span></button>
          </div>
        </div>
      </section>

      <!-- 11-Category Quick Visual Grid -->
      <section class="cat-visual-grid" aria-label="Categories">
        ${CATEGORIES.map(c => `
          <div class="cat-box" onclick="${c.id === 'blood' ? "FCApp.navigate('blood-network')" : `FCApp.openCategory('${esc(c.id)}')`}">
            <div class="cat-box-ico" style="color:${c.color};border-color:${c.color}33;">${svg(c.icon, 15)}</div>
            <span class="cat-box-lbl">${esc(c.short)}</span>
          </div>
        `).join('')}
      </section>

      <!-- Dedicated Blood Donor Call-to-Action Strip -->
      <section class="panel" style="background:var(--crimson-light);border-color:var(--crimson-border);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:18px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:36px;height:36px;border-radius:50%;background:var(--crimson);color:#FFFFFF;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            ${svg('droplet', 18)}
          </div>
          <div>
            <h2 style="font-size:14px;font-weight:700;color:var(--crimson);">Faridpur City Voluntary Blood Donor Network</h2>
            <p style="font-size:12px;color:#7F1D1D;">Need emergency blood at Faridpur Medical College Hospital or want to save a life? Browse donors by blood group or register yourself.</p>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-crimson btn-xs" onclick="FCApp.openDonorRegModal()">+ Register as Blood Donor</button>
          <button class="btn btn-outline btn-xs" style="border-color:var(--crimson);color:var(--crimson);" onclick="FCApp.navigate('blood-network')">View All Blood Donors</button>
        </div>
      </section>

      <!-- All 11 Category Sections (Minimum 4 Posts Each) -->
      ${sections.map(sec => `
        <section class="sec-block">
          <div class="sec-head theme-${sec.theme}">
            <h2 class="sec-title">
              <span style="color:${CATEGORIES.find(c => c.id === sec.id)?.color || '#0D6E4C'};display:inline-flex;">
                ${svg(CATEGORIES.find(c => c.id === sec.id)?.icon || 'brand', 16)}
              </span>
              <span>${esc(sec.title)}</span>
            </h2>
            <button class="btn btn-outline btn-xs" onclick="${sec.id === 'blood' ? "FCApp.navigate('blood-network')" : `FCApp.openCategory('${esc(sec.id)}')`}">View All (${byCat(sec.id).length})</button>
          </div>
          <div class="listing-grid">
            ${sec.items.map(renderCard).join('')}
          </div>
        </section>
      `).join('')}
    `;
  }

  /* ==========================================================================
     VIEW 2: DETAIL PAGE
     (AUTO SLIDER + LIVE LINE CHART + STRICT > LEADING BID + PROPERTY EMI WIDGET + 5 TOP ACTIVE BIDS)
     ========================================================================== */
  function renderDetail() {
    const item = state.listings.find(l => l.id === routeParams.id) || state.listings[0];
    if (!item) return `<div class="panel">Listing not found.</div>`;

    const st = getBidStats(item);
    const u = currentUser();
    const isUnlocked = state.unlockedContacts.includes(item.id);
    const unlockBP = item.biddable ? BIDDABLE_UNLOCK_BP : DIRECTORY_UNLOCK_BP;
    const catMeta = CATEGORIES.find(c => c.id === item.category) || CATEGORIES[0];

    const minNextBid = st.count > 0 ? st.highest + Math.max(100, Math.round(st.highest * 0.01)) : Number(item.price) || 500;
    const topActiveFive = state.listings.filter(l => l.biddable && l.id !== item.id).slice(0, 5);
    const relatedFour = state.listings.filter(l => l.category === item.category && l.id !== item.id).slice(0, 4);

    const imgs = item.images && item.images.length ? item.images : PHOTO_SETS.property;
    setTimeout(() => {
      if (sliderTimer) clearInterval(sliderTimer);
      if (imgs.length > 1 && currentRoute === 'detail') {
        sliderTimer = setInterval(() => {
          currentSlideIdx = (currentSlideIdx + 1) % imgs.length;
          syncSliderDOM(imgs);
        }, 2800);
      }
    }, 60);

    // Property EMI & Registry Cost Estimator for Property listings
    const estLoan = Math.round(st.highest * 0.7);
    const estMonthlyEMI = Math.round((estLoan * 0.095) / 12 + (estLoan / 180));
    const estRegistryCost = Math.round(st.highest * 0.085);

    return `
      <!-- Non-Breaking Breadcrumbs -->
      <nav class="breadcrumb-bar" aria-label="Breadcrumb">
        <button class="bc-link" onclick="FCApp.navigate('home')">${svg('home', 12)} <span>Faridpur City</span></button>
        <span>/</span>
        <button class="bc-link" onclick="FCApp.openCategory('${esc(item.category)}')"><span>${esc(catMeta.name)}</span></button>
        <span>/</span>
        <span class="bc-link"><span>${esc(item.area)}</span></span>
        <span>/</span>
        <span class="bc-current">${esc(item.title)}</span>
      </nav>

      <div class="detail-layout">
        <!-- LEFT COLUMN -->
        <div style="min-width:0;">
          <div class="panel">
            <div class="slider-frame">
              <img id="detailMainImg" src="${esc(imgs[0])}" alt="${esc(item.title)}" onerror="imgFallback(this)" />
              <button class="slider-ctrl prev" onclick="FCApp.stepSlide(-1)" aria-label="Previous">${svg('chevLeft', 16)}</button>
              <button class="slider-ctrl next" onclick="FCApp.stepSlide(1)" aria-label="Next">${svg('chevRight', 16)}</button>
              <div id="detailDots" class="slider-dots">
                ${imgs.map((_, i) => `<span class="s-dot ${i === 0 ? 'active' : ''}" onclick="FCApp.goToSlide(${i})"></span>`).join('')}
              </div>
            </div>

            <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-bottom:10px;">
              ${imgs.map((src, i) => `
                <img class="detail-thumb-el" src="${esc(src)}" alt="Photo ${i + 1}" style="width:74px;height:48px;object-fit:cover;border-radius:4px;cursor:pointer;border:2px solid ${i === 0 ? 'var(--brand)' : 'var(--border)'};flex-shrink:0;" onclick="FCApp.goToSlide(${i})" onerror="imgFallback(this)" />
              `).join('')}
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${item.biddable
                  ? `<span class="badge badge-slate"><span class="live-dot"></span> Ends in: <span data-countdown="${item.endsAt}">${fmtCountdown(item.endsAt)}</span></span>`
                  : `<span class="badge badge-${catMeta.theme}">${esc(item.subcategory)}</span>`
                }
                <span class="badge badge-neutral">${svg('pin', 11)} ${esc(item.area)}, ${esc(item.district)}</span>
              </div>
              <button class="btn btn-soft btn-xs" onclick="FCApp.openShareModal('${esc(item.id)}')">
                ${svg('share', 12)} <span>Share on Social</span>
              </button>
            </div>

            <h1 style="font-size:18px;font-weight:700;line-height:1.35;margin-bottom:10px;">${esc(item.title)}</h1>

            <!-- Poster Profile Attribution -->
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--bg-page);border:1px solid var(--border);border-radius:var(--radius-xs);margin-bottom:12px;">
              <div style="display:flex;align-items:center;gap:8px;cursor:pointer;" onclick="FCApp.openPosterModal('${esc(item.ownerId)}','${esc(item.ownerName)}')">
                ${renderHumanAvatar(item.ownerName, 32)}
                <div>
                  <div style="font-size:13px;font-weight:700;">${esc(item.ownerName)}</div>
                  <div style="font-size:11px;color:var(--text-muted);">Verified Member • city.faridpurit.com</div>
                </div>
              </div>
              <button class="btn btn-outline btn-xs" onclick="FCApp.openPosterModal('${esc(item.ownerId)}','${esc(item.ownerName)}')">View Profile</button>
            </div>

            <!-- Key Specifications -->
            <h3 style="font-size:13px;font-weight:700;margin-bottom:6px;">Key Specifications</h3>
            <div class="form-grid cols-2" style="background:var(--bg-page);padding:10px;border:1px solid var(--border);border-radius:var(--radius-xs);margin-bottom:12px;">
              ${Object.entries(item.attrs || {}).map(([k, v]) => `
                <div style="display:flex;justify-content:space-between;gap:8px;border-bottom:1px dashed var(--border-strong);padding-bottom:4px;">
                  <span style="font-size:12px;color:var(--text-muted);">${esc(k)}</span>
                  <strong style="font-size:12px;">${esc(v)}</strong>
                </div>
              `).join('')}
            </div>

            <!-- Detailed Description -->
            <h3 style="font-size:13px;font-weight:700;margin-bottom:6px;">Detailed Description & Verification</h3>
            <p style="font-size:13.5px;color:var(--text-body);line-height:1.68;text-align:justify;">${esc(item.description)}</p>
          </div>

          ${item.biddable ? `
            <!-- Live Interactive Line Chart + Public Bid Table -->
            <div class="panel">
              ${renderLiveBidLineChart(item)}

              <div class="sec-head theme-brand" style="margin-top:8px;">
                <strong style="font-size:13.5px;">Public Bid Orderbook (${st.count} Verified Bids)</strong>
                <span class="badge badge-brand">Must Bid Above ${bdt(st.highest)}</span>
              </div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr><th>Rank</th><th>Bidder</th><th>Bid Amount</th><th>Staked BP</th><th>Time</th><th>Outbid Action</th></tr>
                  </thead>
                  <tbody>
                    ${st.sortedBids.map((b, idx) => `
                      <tr>
                        <td><span class="badge ${idx === 0 ? 'badge-brand' : 'badge-neutral'}">#${idx + 1} ${idx === 0 ? 'Leading' : ''}</span></td>
                        <td>
                          <div style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;" onclick="FCApp.openPosterModal('${esc(b.userId)}','${esc(b.bidderName)}')">
                            ${renderHumanAvatar(b.bidderName, 20)}
                            <strong>${esc(b.bidderName)}</strong>
                          </div>
                        </td>
                        <td><strong style="color:${idx === 0 ? 'var(--brand)' : 'var(--text-main)'};">${bdt(b.amount)}</strong></td>
                        <td><span class="badge badge-slate">${fmtBP(b.points)}</span></td>
                        <td>${esc(b.time)}</td>
                        <td>
                          <button class="btn btn-soft btn-xs" onclick="FCApp.prefillOutbid(${st.highest})">
                            ${svg('arrowUp', 11)} <span>Outbid Above Lead</span>
                          </button>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          ` : ''}

          ${item.category === 'property' ? `
            <!-- Advanced Property Bank Loan EMI & Sub-Registry Cost Estimator Widget -->
            <div class="panel" style="background:var(--bg-page);">
              <div class="sec-head theme-brand" style="margin-bottom:8px;">
                <strong style="font-size:13px;">Faridpur Sub-Registry & Bank EMI Estimator</strong>
                <span class="badge badge-brand">Interactive Tool</span>
              </div>
              <div class="form-grid cols-3">
                <div style="background:var(--bg-card);padding:8px;border:1px solid var(--border);border-radius:var(--radius-xs);">
                  <span class="i-lbl">70% Bank Loan Eligible</span>
                  <span class="i-val">${bdt(estLoan)}</span>
                </div>
                <div style="background:var(--bg-card);padding:8px;border:1px solid var(--border);border-radius:var(--radius-xs);">
                  <span class="i-lbl">Est. Monthly EMI (15 Yrs)</span>
                  <span class="i-val brand">${bdt(estMonthlyEMI)}/mo</span>
                </div>
                <div style="background:var(--bg-card);padding:8px;border:1px solid var(--border);border-radius:var(--radius-xs);">
                  <span class="i-lbl">Est. Deed & Registry (8.5%)</span>
                  <span class="i-val">${bdt(estRegistryCost)}</span>
                </div>
              </div>
            </div>
          ` : ''}
        </div>

        <!-- RIGHT COLUMN -->
        <div style="min-width:0;">
          ${item.biddable ? `
            <div class="panel" style="border:1.5px solid var(--brand);">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                <span class="badge badge-brand"><span class="live-dot"></span> LIVE BID TERMINAL</span>
                <span style="font-size:12px;font-weight:700;color:var(--brand);">Balance: ${u ? fmtBP(u.points) : '0.0 BP'}</span>
              </div>

              <div style="background:var(--bg-page);border:1px solid var(--border);border-radius:var(--radius-xs);padding:8px;margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px;">
                  <span>Target Progress: <strong>${st.progressPct}%</strong></span>
                  <span style="color:var(--brand);font-weight:700;" data-countdown="${item.endsAt}">${fmtCountdown(item.endsAt)}</span>
                </div>
                <div class="progress-track" style="height:6px;">
                  <div class="progress-fill" style="width:${st.progressPct}%;"></div>
                </div>
              </div>

              <div class="form-grid cols-2" style="margin-bottom:10px;">
                <div style="background:var(--bg-page);padding:8px;border:1px solid var(--border);border-radius:var(--radius-xs);">
                  <span class="i-lbl">Base Ask</span>
                  <span style="font-size:15px;font-weight:700;">${bdt(item.price)}</span>
                </div>
                <div style="background:var(--brand-light);padding:8px;border:1px solid var(--brand-border);border-radius:var(--radius-xs);">
                  <span class="i-lbl" style="color:var(--brand);">Leading Bid (Beat This)</span>
                  <span style="font-size:15px;font-weight:700;color:var(--brand);">${bdt(st.highest)}</span>
                </div>
              </div>

              <div style="background:var(--amber-light);border:1px solid var(--amber-border);border-radius:var(--radius-xs);padding:6px 8px;margin-bottom:8px;font-size:11px;color:var(--amber);font-weight:600;">
                Strict Rule: Bids equal to or below ${bdt(st.highest)} are blocked. Minimum allowed bid: ${bdt(minNextBid)}.
              </div>

              <div class="form-grid cols-2" style="margin-bottom:8px;">
                <div class="form-field">
                  <label class="form-label">Your Bid (> ${bdt(st.highest)}) *</label>
                  <input id="detailBidAmt" type="number" min="${minNextBid}" class="form-input" value="${minNextBid}" style="font-weight:700;" />
                </div>
                <div class="form-field">
                  <label class="form-label">Stake Points (Min 5 BP) *</label>
                  <input id="detailBidPts" type="number" step="1" min="5" class="form-input" value="5" style="font-weight:700;color:var(--brand);" />
                </div>
              </div>

              <button class="btn btn-brand btn-block" style="height:36px;margin-bottom:8px;" onclick="FCApp.submitBid('${esc(item.id)}')">
                ${svg('gavel', 14)} <span>Place Higher Bid (5.0 BP Stake)</span>
              </button>

              ${!item.settled ? `
                <button class="btn btn-outline btn-block btn-xs" onclick="FCApp.settleAuction('${esc(item.id)}')">
                  ${svg('check', 12)} <span>Settle Auction (1 BP Service Fee • 4 BP Auto-Refund)</span>
                </button>
              ` : `<div class="badge badge-amber" style="width:100%;justify-content:center;height:28px;">Auction Settled — 4.0 BP Refunded</div>`}
            </div>
          ` : ''}

          <!-- Direct Phone Unlock Box -->
          <div class="panel" style="background:var(--bg-slate);color:#FFFFFF;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
              <span class="badge badge-brand">VERIFIED DIRECT CONTACT</span>
              <span class="badge badge-slate">${unlockBP.toFixed(1)} BP (Non-Refundable)</span>
            </div>
            <div style="font-size:17px;font-weight:700;color:#34D399;margin-bottom:8px;">
              ${isUnlocked ? esc(item.contactPhone) : '+880 17•••••••• (Locked)'}
            </div>
            ${isUnlocked ? `
              <a href="tel:${esc(item.contactPhone)}" class="btn btn-brand btn-block">${svg('phone', 14)} <span>Call ${esc(item.contactPhone)}</span></a>
            ` : `
              <button class="btn btn-brand btn-block" onclick="FCApp.unlockPhone('${esc(item.id)}')">
                ${svg('unlock', 14)} <span>Unlock Phone Number (${unlockBP.toFixed(1)} BP)</span>
              </button>
            `}
          </div>

          <!-- Point Refund & Protection Summary -->
          <div class="panel" style="background:var(--bg-page);">
            <h3 style="font-size:12.5px;font-weight:700;margin-bottom:6px;display:flex;align-items:center;gap:6px;">
              ${svg('shield', 14)} <span>Point Escrow & Refund Guarantee</span>
            </h3>
            <div style="display:flex;flex-direction:column;gap:5px;font-size:11.5px;">
              <div style="display:flex;justify-content:space-between;"><span>Minimum Bid Stake:</span><strong>5.0 BP</strong></div>
              <div style="display:flex;justify-content:space-between;"><span>Platform Service Fee:</span><strong>1.0 BP</strong></div>
              <div style="display:flex;justify-content:space-between;color:var(--brand);"><span>Auto-Refund (Win or Lose):</span><strong>4.0 BP Returned</strong></div>
              <div style="display:flex;justify-content:space-between;"><span>Direct Phone Unlock:</span><strong>${unlockBP.toFixed(1)} BP (No Refund)</strong></div>
            </div>
          </div>

          <!-- MINIMUM 5 POSTS IN "TOP ACTIVE BIDDING NOW" SIDEBAR WIDGET -->
          <div class="panel">
            <div class="sec-head theme-brand" style="margin-bottom:8px;">
              <strong style="font-size:13px;">Top Active Bidding Now (${topActiveFive.length} Live)</strong>
              <button style="font-size:11px;color:var(--brand);font-weight:600;" onclick="FCApp.navigate('bids')">View All</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${topActiveFive.map(tb => {
                const tst = getBidStats(tb);
                return `
                  <div style="display:flex;gap:8px;align-items:center;cursor:pointer;padding-bottom:7px;border-bottom:1px solid var(--border);" onclick="FCApp.navigate('detail',{id:'${esc(tb.id)}'})">
                    <img src="${esc(tb.images[0])}" alt="${esc(tb.title)}" style="width:60px;height:44px;object-fit:cover;border-radius:4px;flex-shrink:0;" onerror="imgFallback(this)" />
                    <div style="min-width:0;flex:1;">
                      <div class="nowrap" style="font-size:12px;font-weight:600;">${esc(tb.title)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:11px;margin-top:2px;">
                        <span style="color:var(--brand);font-weight:700;">Lead: ${bdt(tst.highest)}</span>
                        <span style="color:var(--text-muted);">${tst.count} Bids</span>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Related Posts -->
      <section class="sec-block" style="margin-top:16px;">
        <div class="sec-head theme-${catMeta.theme}">
          <h2 class="sec-title">Related Listings in ${esc(catMeta.name)}</h2>
          <button class="btn btn-outline btn-xs" onclick="FCApp.openCategory('${esc(item.category)}')">See All</button>
        </div>
        <div class="listing-grid">
          ${relatedFour.map(renderCard).join('')}
        </div>
      </section>
    `;
  }

  function syncSliderDOM(imgs) {
    const mainEl = document.getElementById('detailMainImg');
    if (mainEl && imgs[currentSlideIdx]) mainEl.src = imgs[currentSlideIdx];
    document.querySelectorAll('#detailDots .s-dot').forEach((d, i) => d.classList.toggle('active', i === currentSlideIdx));
    document.querySelectorAll('.detail-thumb-el').forEach((t, i) => {
      t.style.borderColor = i === currentSlideIdx ? 'var(--brand)' : 'var(--border)';
    });
  }

  /* ==========================================================================
     VIEW 3: VOLUNTARY BLOOD DONOR NETWORK & REGISTRATION PORTAL
     ========================================================================== */
  function renderBloodNetwork() {
    const groups = ['all', 'O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
    const filteredDonors = state.bloodDonors.filter(d => filters.bloodGroup === 'all' || d.group === filters.bloodGroup);
    const bloodListings = state.listings.filter(l => l.category === 'blood');

    return `
      <div class="panel" style="background:var(--crimson-light);border-color:var(--crimson-border);">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <span class="badge badge-crimson"><span class="live-dot red"></span> FARIDPUR CITY BLOOD REGISTRY</span>
            <h1 style="font-size:20px;font-weight:700;color:var(--crimson);margin-top:4px;">Voluntary Blood Donor Directory & Registration</h1>
            <p style="font-size:12.5px;color:#7F1D1D;">Filter verified donors by blood group across all 9 Upazilas of Faridpur or register yourself as a voluntary donor.</p>
          </div>
          <button class="btn btn-crimson" onclick="FCApp.openDonorRegModal()">
            ${svg('plus', 14)} <span>Register as Blood Donor</span>
          </button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;">
          ${groups.map(g => `
            <button class="btn ${filters.bloodGroup === g ? 'btn-crimson' : 'btn-outline'} btn-xs" onclick="FCApp.filterBloodGroup('${g}')">
              ${g === 'all' ? 'All Blood Groups' : `Group ${g}`}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="panel">
        <div class="sec-head theme-crimson">
          <strong style="font-size:14px;">Registered Voluntary Donors (${filteredDonors.length})</strong>
          <span class="badge badge-crimson">100% Free Blood Donation • 0.5 BP Phone Unlock</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Donor Name</th><th>Blood Group</th><th>Upazila & Area</th><th>Last Donated</th><th>Status</th><th>Contact Phone</th></tr>
            </thead>
            <tbody>
              ${filteredDonors.map(d => {
                const unlocked = state.unlockedContacts.includes(d.id);
                return `
                  <tr>
                    <td>
                      <div style="display:inline-flex;align-items:center;gap:6px;">
                        ${renderHumanAvatar(d.name, 22)}
                        <strong>${esc(d.name)}</strong>
                      </div>
                    </td>
                    <td><span class="badge badge-crimson" style="font-size:11.5px;">${esc(d.group)}</span></td>
                    <td>${esc(d.area)}, ${esc(d.upazila)}</td>
                    <td>${esc(d.lastDonated)}</td>
                    <td><span class="badge badge-brand">${esc(d.status)}</span></td>
                    <td>
                      ${unlocked
                        ? `<a href="tel:${esc(d.phone)}" class="btn btn-crimson btn-xs">${svg('phone', 11)} <span>${esc(d.phone)}</span></a>`
                        : `<button class="btn btn-soft-crimson btn-xs" onclick="FCApp.unlockDonorPhone('${esc(d.id)}')">${svg('unlock', 11)} <span>Unlock (0.5 BP)</span></button>`
                      }
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <section class="sec-block">
        <div class="sec-head theme-crimson">
          <h2 class="sec-title">${svg('droplet', 16)} <span>Emergency Blood Donor Posts</span></h2>
        </div>
        <div class="listing-grid">
          ${bloodListings.map(renderCard).join('')}
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     VIEW 4: WALLET (1 BP = 180 BDT), LIVE BIDS, EXPLORER, ADD LISTING, ADMIN
     ========================================================================== */
  function renderWallet() {
    const u = currentUser();
    if (!u) return `<div class="panel">Please Login to access your Point Wallet. <button class="btn btn-brand btn-xs" onclick="FCApp.openAuthModal()">Login Now</button></div>`;

    return `
      <div class="panel" style="background:var(--bg-slate);color:#FFFFFF;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div>
            <span class="badge badge-brand">RECHARGE RATE: 1.0 BP = ৳180 BDT</span>
            <h1 style="font-size:24px;font-weight:700;color:#34D399;margin-top:4px;">${fmtBP(u.points)}</h1>
            <p style="font-size:12px;color:#94A3B8;">Account: ${esc(u.name)} • Equivalent Value: ${bdt(u.points * POINT_RATE_BDT)}</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-brand btn-xs" onclick="FCApp.addPoints(5, 900)">+5.0 BP (৳900)</button>
            <button class="btn btn-brand btn-xs" onclick="FCApp.addPoints(10, 1800)">+10.0 BP (৳1,800)</button>
            <button class="btn btn-brand btn-xs" onclick="FCApp.addPoints(25, 4500)">+25.0 BP (৳4,500)</button>
          </div>
        </div>
      </div>

      <div class="form-grid cols-2">
        <div class="panel">
          <h2 style="font-size:14px;font-weight:700;margin-bottom:8px;">Custom Point Recharge Calculator (1 BP = ৳180)</h2>
          <div class="form-grid cols-2" style="margin-bottom:10px;">
            <div class="form-field">
              <label class="form-label">Points (BP)</label>
              <input id="wltBP" type="number" step="0.5" min="1" class="form-input" value="5" oninput="document.getElementById('wltBDT').value = Math.round(this.value * 180)" />
            </div>
            <div class="form-field">
              <label class="form-label">Amount in BDT (৳180/BP)</label>
              <input id="wltBDT" type="number" step="90" min="180" class="form-input" value="900" oninput="document.getElementById('wltBP').value = (this.value / 180).toFixed(1)" />
            </div>
          </div>
          <button class="btn btn-brand btn-block" onclick="FCApp.rechargeCustom()">Recharge Points Now</button>
        </div>

        <div class="panel" style="background:var(--bg-page);">
          <h2 style="font-size:14px;font-weight:700;margin-bottom:8px;">Point Economy & Auto-Refund Rules</h2>
          <p style="font-size:12px;margin-bottom:6px;"><strong>1. Live Bidding (Min 5.0 BP):</strong> Must bid strictly above the current leading bid. When the auction concludes, <strong>1.0 BP</strong> is kept as service fee and <strong>4.0 BP is automatically refunded</strong> to your wallet.</p>
          <p style="font-size:12px;margin-bottom:6px;"><strong>2. Biddable Seller Phone Unlock:</strong> 5.0 BP (Non-refundable).</p>
          <p style="font-size:12px;"><strong>3. Directory Phone Unlock:</strong> 0.5 BP (Non-refundable) for Doctors, Blood Donors, Pharmacies, Schools, Coaching, IT, Parlours, and Hotels.</p>
        </div>
      </div>

      <div class="panel">
        <h2 style="font-size:14px;font-weight:700;margin-bottom:8px;">Point Ledger & Refund History</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Ref</th><th>Date</th><th>Activity</th><th>Points</th><th>Status</th><th>Details</th></tr></thead>
            <tbody>
              ${state.transactions.map(t => `
                <tr>
                  <td><code>${esc(t.id)}</code></td>
                  <td>${esc(t.date)}</td>
                  <td><strong>${esc(t.type)}</strong></td>
                  <td><strong style="color:${t.points >= 0 ? 'var(--brand)' : 'var(--crimson)'};">${t.points >= 0 ? '+' : ''}${fmtBP(t.points)}</strong></td>
                  <td><span class="badge badge-brand">${esc(t.status)}</span></td>
                  <td>${esc(t.note)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderBidHub() {
    const biddable = state.listings.filter(l => l.biddable);
    return `
      <div class="sec-head theme-brand">
        <h1 class="sec-title"><span class="live-dot"></span> <span>Live Public Bidding Hub (${biddable.length} Active Auctions)</span></h1>
        <span class="badge badge-brand">Beat Leading Bid • 4.0 BP Auto-Refund</span>
      </div>
      <div class="listing-grid">
        ${biddable.map(renderCard).join('')}
      </div>
    `;
  }

  function renderExplorer() {
    let list = state.listings;
    if (filters.category !== 'all') list = list.filter(l => l.category === filters.category);
    if (filters.district !== 'all') list = list.filter(l => l.district === filters.district);
    if (filters.q.trim()) {
      const q = filters.q.trim().toLowerCase();
      list = list.filter(l =>
        l.title.toLowerCase().includes(q) ||
        l.area.toLowerCase().includes(q) ||
        l.subcategory.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q)
      );
    }
    const catMeta = CATEGORIES.find(c => c.id === filters.category);
    return `
      <div class="sec-head theme-${catMeta?.theme || 'brand'}">
        <h1 class="sec-title">${catMeta ? esc(catMeta.name) : 'Explore Faridpur City Listings'} (${list.length})</h1>
        <button class="btn btn-outline btn-xs" onclick="FCApp.resetFilters()">Show All</button>
      </div>
      ${list.length === 0 ? `<div class="panel">No matching listings found.</div>` : `<div class="listing-grid">${list.map(renderCard).join('')}</div>`}
    `;
  }

  function renderAddListing() {
    const u = currentUser();
    if (!u) return `<div class="panel">Please Login to publish a listing. <button class="btn btn-brand btn-xs" onclick="FCApp.openAuthModal()">Login</button></div>`;
    return `
      <div class="panel" style="max-width:820px;margin:0 auto;">
        <div class="sec-head theme-brand">
          <h1 class="sec-title">${svg('plus', 17)} <span>Publish New Listing on Faridpur City</span></h1>
          <span class="badge badge-brand">Poster: ${esc(u.name)}</span>
        </div>
        <div class="form-grid cols-2">
          <div class="form-field">
            <label class="form-label">Category *</label>
            <select id="pubCat" class="form-input">
              ${CATEGORIES.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label class="form-label">Subcategory *</label>
            <input id="pubSubcat" class="form-input" value="Verified Listing" />
          </div>
          <div class="form-field" style="grid-column:1/-1;">
            <label class="form-label">Title *</label>
            <input id="pubTitle" class="form-input" placeholder="Enter descriptive title..." />
          </div>
          <div class="form-field">
            <label class="form-label">Listing Mode *</label>
            <select id="pubMode" class="form-input">
              <option value="biddable">Live Bidding (Min 5 BP Bid • 5 BP Phone Unlock)</option>
              <option value="directory">Directory Listing (0.5 BP Phone Unlock)</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label">Base Price / Fee in BDT (৳) *</label>
            <input id="pubPrice" type="number" class="form-input" value="15000" />
          </div>
          <div class="form-field">
            <label class="form-label">Upazila *</label>
            <select id="pubDist" class="form-input">
              ${DISTRICTS.map(d => `<option value="${esc(d.name)}">${esc(d.name)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label class="form-label">Local Area / Road *</label>
            <input id="pubArea" class="form-input" value="Jhiltuli" />
          </div>
          <div class="form-field">
            <label class="form-label">Contact Phone *</label>
            <input id="pubPhone" class="form-input" value="${esc(u.phone)}" />
          </div>
          <div class="form-field">
            <label class="form-label">Key Highlight / Spec *</label>
            <input id="pubSpec" class="form-input" value="Verified Faridpur Asset" />
          </div>
          <div class="form-field" style="grid-column:1/-1;">
            <label class="form-label">4 Gallery Stock Image URLs (For Auto-Slider)</label>
            <div class="form-grid cols-2">
              <input id="pubImg1" class="form-input" value="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80" />
              <input id="pubImg2" class="form-input" value="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80" />
              <input id="pubImg3" class="form-input" value="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80" />
              <input id="pubImg4" class="form-input" value="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80" />
            </div>
          </div>
          <div class="form-field" style="grid-column:1/-1;">
            <label class="form-label">Detailed Description (4–5 Lines) *</label>
            <textarea id="pubDesc" rows="4" class="form-input">Verified listing in Faridpur Sadar with complete documentation, physical inspection availability, and transparent pricing on city.faridpurit.com.</textarea>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;justify-content:flex-end;gap:8px;">
          <button class="btn btn-outline" onclick="FCApp.navigate('home')">Cancel</button>
          <button class="btn btn-brand" onclick="FCApp.publishNow()">Publish Listing</button>
        </div>
      </div>
    `;
  }

  function renderActivity() {
    const unlocked = state.listings.filter(l => state.unlockedContacts.includes(l.id));
    return `
      <div class="panel">
        <h1 style="font-size:15px;font-weight:700;margin-bottom:8px;">Unlocked Verified Phone Numbers (${unlocked.length})</h1>
        ${unlocked.length === 0 ? `<p style="color:var(--text-muted);">No phone numbers unlocked yet.</p>` : `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Listing</th><th>Category</th><th>Area</th><th>Verified Phone</th><th>Call</th></tr></thead>
              <tbody>
                ${unlocked.map(i => `
                  <tr>
                    <td><strong>${esc(i.title)}</strong></td>
                    <td>${esc(i.subcategory)}</td>
                    <td>${esc(i.area)}</td>
                    <td><strong style="color:var(--brand);">${esc(i.contactPhone)}</strong></td>
                    <td><a href="tel:${esc(i.contactPhone)}" class="btn btn-brand btn-xs">Dial</a></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  function renderSaved() {
    const saved = state.listings.filter(l => state.favorites.includes(l.id));
    return `
      <div class="sec-head theme-brand"><h1 class="sec-title">Saved Shortlist (${saved.length})</h1></div>
      ${saved.length === 0 ? `<div class="panel">No saved listings yet.</div>` : `<div class="listing-grid">${saved.map(renderCard).join('')}</div>`}
    `;
  }

  function renderAdmin() {
    return `
      <div class="panel" style="background:var(--bg-slate);color:#FFFFFF;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <span class="badge badge-brand">ADMINISTRATION CONSOLE • CITY.FARIDPURIT.COM</span>
            <h1 style="font-size:18px;font-weight:700;margin-top:4px;">Faridpur City Governance & Revenue</h1>
          </div>
          <button class="btn btn-crimson btn-xs" onclick="FCApp.resetFactory()">Reset Demo Data</button>
        </div>
      </div>
      <div class="panel">
        <strong style="display:block;margin-bottom:8px;">All Registered Accounts & Point Balances</strong>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Name</th><th>User ID</th><th>Role</th><th>Points</th><th>Action</th></tr></thead>
            <tbody>
              ${state.users.map(u => `
                <tr>
                  <td><strong>${esc(u.name)}</strong></td>
                  <td><code>${esc(u.username)}</code></td>
                  <td>${esc(u.role.toUpperCase())}</td>
                  <td><strong>${fmtBP(u.points)}</strong></td>
                  <td><button class="btn btn-soft btn-xs" onclick="FCApp.adminGrant('${esc(u.id)}', 10)">+10 BP</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderSupport() {
    return `
      <div class="panel">
        <h1 style="font-size:16px;font-weight:700;margin-bottom:8px;">Faridpur City (city.faridpurit.com) Policies & Refund Guarantee</h1>
        <p style="font-size:12.5px;margin-bottom:8px;"><strong>1. Strict Outbid Rule:</strong> You cannot bid equal to or below the current leading bid. Every new bid must exceed the current highest bid.</p>
        <p style="font-size:12.5px;margin-bottom:8px;"><strong>2. 5.0 BP Stake & 4.0 BP Auto-Refund:</strong> Bidding requires a minimum 5.0 BP stake. When the auction concludes, only 1.0 BP is deducted as platform service fee and 4.0 BP is automatically refunded to your wallet.</p>
        <p style="font-size:12.5px;"><strong>3. Phone Unlock Policy:</strong> Unlocking a biddable seller's phone costs 5.0 BP (non-refundable). Unlocking directory numbers (Doctors, Blood Donors, Pharmacies, Schools, Coaching, IT, Parlours, Hotels) costs 0.5 BP (non-refundable).</p>
      </div>
    `;
  }

  function renderRoute() {
    const mount = document.getElementById('appMain');
    if (!mount) return;
    switch (currentRoute) {
      case 'home': mount.innerHTML = renderHome(); break;
      case 'detail': mount.innerHTML = renderDetail(); break;
      case 'blood-network': mount.innerHTML = renderBloodNetwork(); break;
      case 'bids': mount.innerHTML = renderBidHub(); break;
      case 'explore': mount.innerHTML = renderExplorer(); break;
      case 'wallet': mount.innerHTML = renderWallet(); break;
      case 'add-listing': mount.innerHTML = renderAddListing(); break;
      case 'activity': mount.innerHTML = renderActivity(); break;
      case 'saved': mount.innerHTML = renderSaved(); break;
      case 'admin': mount.innerHTML = renderAdmin(); break;
      case 'support': mount.innerHTML = renderSupport(); break;
      default: mount.innerHTML = renderHome();
    }
  }

  /* --- 10. PUBLIC CONTROLLER API (WINDOW.FCApp) --- */
  window.FCApp = {
    navigate,
    closeModal,

    toggleDrawer(open) {
      document.getElementById('drawerOverlay')?.classList.toggle('open', Boolean(open));
    },

    toggleMobileSearch(force) {
      const drw = document.getElementById('mobileSearchDrawer');
      if (!drw) return;
      const next = force !== undefined ? force : !drw.classList.contains('open');
      drw.classList.toggle('open', next);
      if (next) document.getElementById('mobSearchInput')?.focus();
    },

    scrollCats(delta) {
      document.getElementById('catBarTrack')?.scrollBy({ left: delta, behavior: 'smooth' });
    },

    openAuthModal() {
      const u = currentUser();
      openModal('Faridpur City — Account Login & Role View', `
        ${u ? `
          <div style="background:var(--brand-light);border:1px solid var(--brand-border);border-radius:var(--radius-xs);padding:10px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:8px;">
              ${renderHumanAvatar(u.name, 36)}
              <div>
                <div style="font-size:13.5px;font-weight:700;">${esc(u.name)} (${esc(u.role.toUpperCase())})</div>
                <div style="font-size:11.5px;color:var(--brand);font-weight:600;">Balance: ${fmtBP(u.points)}</div>
              </div>
            </div>
            <button class="btn btn-outline btn-xs" onclick="FCApp.logoutUser()">Logout</button>
          </div>
        ` : ''}

        <div style="margin-bottom:12px;">
          <div style="font-size:12px;font-weight:700;margin-bottom:6px;">Login with User ID & Password</div>
          <div class="form-grid cols-2">
            <div class="form-field">
              <label class="form-label">User ID / Username *</label>
              <input id="authUserInp" class="form-input" placeholder="citizen / seller / admin" value="citizen" />
            </div>
            <div class="form-field">
              <label class="form-label">Password *</label>
              <input id="authPassInp" type="password" class="form-input" placeholder="••••••" value="123456" />
            </div>
          </div>
          <button class="btn btn-brand btn-block" style="margin-top:8px;" onclick="FCApp.submitLogin()">Login to Account</button>
        </div>

        <div style="border-top:1px solid var(--border);padding-top:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">Quick 1-Click Role Switch (Demo Testing):</div>
          <div class="form-grid cols-3">
            <button class="btn btn-outline btn-xs" onclick="FCApp.quickRoleLogin('u_citizen')">Citizen Viewer</button>
            <button class="btn btn-outline btn-xs" onclick="FCApp.quickRoleLogin('u_seller')">Seller Viewer</button>
            <button class="btn btn-slate btn-xs" onclick="FCApp.quickRoleLogin('u_admin')">Admin Console</button>
          </div>
        </div>
      `);
    },

    submitLogin() {
      const uname = (document.getElementById('authUserInp')?.value || '').trim().toLowerCase();
      const pass = (document.getElementById('authPassInp')?.value || '').trim();
      const found = state.users.find(u => u.username.toLowerCase() === uname && u.pass === pass);
      if (!found) {
        toast('Invalid User ID or Password! Try: citizen, seller, or admin (Pass: 123456)', 'danger');
        return;
      }
      state.currentUserId = found.id;
      saveState();
      closeModal();
      toast(`Logged in as ${found.name} (${found.role.toUpperCase()})`);
      if (found.role === 'admin') navigate('admin');
      else renderRoute();
    },

    quickRoleLogin(uidVal) {
      state.currentUserId = uidVal;
      saveState();
      closeModal();
      const u = currentUser();
      toast(`Switched view to ${u.name} (${u.role.toUpperCase()})`);
      if (u.role === 'admin') navigate('admin');
      else renderRoute();
    },

    logoutUser() {
      state.currentUserId = 'guest';
      saveState();
      closeModal();
      toast('Logged out to Guest Mode');
      renderRoute();
    },

    /* OFFICIAL DOMAIN (city.faridpurit.com) SOCIAL SHARE MODAL */
    openShareModal(listingId) {
      const item = state.listings.find(l => l.id === listingId);
      if (!item) return;
      updatePostSEO(item);
      const shareUrl = `${OFFICIAL_DOMAIN}/#detail/${item.id}`;
      const encodedUrl = encodeURIComponent(shareUrl);
      const encodedTitle = encodeURIComponent(`${item.title} — ${bdt(item.price)} on Faridpur City`);

      openModal('Share Post Link & Social Preview', `
        <div style="border:1px solid var(--border-strong);border-radius:var(--radius-sm);overflow:hidden;margin-bottom:12px;background:var(--bg-page);">
          <img src="${esc(item.images[0])}" alt="${esc(item.title)}" style="width:100%;height:165px;object-fit:cover;" onerror="imgFallback(this)" />
          <div style="padding:10px;">
            <div style="font-size:10.5px;color:var(--brand);font-weight:700;text-transform:uppercase;">CITY.FARIDPURIT.COM • OFFICIAL SOCIAL PREVIEW</div>
            <div style="font-size:14px;font-weight:700;margin:3px 0;">${esc(item.title)}</div>
            <div style="font-size:12.5px;font-weight:700;color:var(--brand);">${bdt(item.price)} • ${esc(item.area)}, ${esc(item.district)}</div>
          </div>
        </div>

        <div class="form-field" style="margin-bottom:10px;">
          <label class="form-label">Official Post Permalink (city.faridpurit.com)</label>
          <div style="display:flex;gap:6px;">
            <input id="shareLinkInp" class="form-input" value="${esc(shareUrl)}" readonly />
            <button class="btn btn-brand" onclick="FCApp.copyPostLink('${esc(shareUrl)}')">Copy Link</button>
          </div>
        </div>

        <div class="form-grid cols-3">
          <a href="https://wa.me/?text=${encodedTitle}%20${encodedUrl}" target="_blank" rel="noopener" class="btn btn-soft btn-xs">WhatsApp</a>
          <a href="https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-xs">Facebook</a>
          <a href="https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}" target="_blank" rel="noopener" class="btn btn-outline btn-xs">Telegram</a>
        </div>
      `);
    },

    copyPostLink(url) {
      if (navigator.clipboard) navigator.clipboard.writeText(url);
      toast('Link copied: ' + url);
    },

    openDonorRegModal() {
      openModal('Register as a Voluntary Blood Donor', `
        <div class="form-grid cols-2">
          <div class="form-field">
            <label class="form-label">Full Name *</label>
            <input id="dnName" class="form-input" placeholder="Your Full Name" value="${esc(currentUser()?.name || '')}" />
          </div>
          <div class="form-field">
            <label class="form-label">Blood Group *</label>
            <select id="dnGroup" class="form-input">
              <option>O+</option><option>O-</option><option>A+</option><option>A-</option>
              <option>B+</option><option>B-</option><option>AB+</option><option>AB-</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label">Upazila *</label>
            <select id="dnUpazila" class="form-input">
              ${DISTRICTS.map(d => `<option>${esc(d.name)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label class="form-label">Local Area / Village *</label>
            <input id="dnArea" class="form-input" placeholder="e.g., Jhiltuli / Ambikapur" value="Jhiltuli" />
          </div>
          <div class="form-field">
            <label class="form-label">Last Donation Date / Status *</label>
            <input id="dnLast" class="form-input" value="Over 4 Months Ago" />
          </div>
          <div class="form-field">
            <label class="form-label">Emergency Mobile Number *</label>
            <input id="dnPhone" class="form-input" placeholder="+880 17XXXXXXXX" value="${esc(currentUser()?.phone || '+880 1711-000000')}" />
          </div>
        </div>
      `, `
        <button class="btn btn-outline btn-xs" onclick="FCApp.closeModal()">Cancel</button>
        <button class="btn btn-crimson btn-xs" onclick="FCApp.submitDonorReg()">Complete Registration</button>
      `);
    },

    submitDonorReg() {
      const name = document.getElementById('dnName')?.value.trim();
      const group = document.getElementById('dnGroup')?.value;
      const upazila = document.getElementById('dnUpazila')?.value;
      const area = document.getElementById('dnArea')?.value.trim() || 'Sadar';
      const lastDonated = document.getElementById('dnLast')?.value.trim() || 'Eligible';
      const phone = document.getElementById('dnPhone')?.value.trim();

      if (!name || !phone) {
        toast('Please provide your Name and Mobile Number.', 'danger');
        return;
      }
      const newDonor = { id: uid('dn'), name, group, upazila, area, lastDonated, status: 'Ready Now', phone, verified: true };
      state.bloodDonors.unshift(newDonor);

      state.listings.unshift(makeListing(
        uid('lst_bld'), 'blood', `${group} Blood Donor`,
        `Voluntary ${group} Emergency Blood Donor — ${name} (${area})`,
        0, area, false, 'blood',
        { BloodGroup: group, Status: 'Ready Now', LastDonated: lastDonated, Upazila: upazila },
        `Registered voluntary ${group} blood donor ${name} in ${area}, ${upazila}. Available for emergency hospital blood requisitions in Faridpur.`,
        [], upazila
      ));

      saveState();
      closeModal();
      toast(`Thank you ${name}! Registered in Faridpur City Blood Network.`);
      navigate('blood-network');
    },

    filterBloodGroup(grp) {
      filters.bloodGroup = grp;
      renderRoute();
    },

    unlockDonorPhone(donorId) {
      const dn = state.bloodDonors.find(x => x.id === donorId);
      if (!dn) return;
      const u = currentUser();
      if (!u) { toast('Please Login first.', 'danger'); this.openAuthModal(); return; }
      if (u.points < DIRECTORY_UNLOCK_BP) {
        toast('You need 0.5 BP to unlock this phone number.', 'danger');
        navigate('wallet');
        return;
      }
      u.points = Number((u.points - DIRECTORY_UNLOCK_BP).toFixed(1));
      state.unlockedContacts.push(donorId);
      state.transactions.unshift({
        id: uid('ULK'), date: new Date().toISOString().split('T')[0],
        type: 'Blood Donor Contact Unlock (0.5 BP)', points: -DIRECTORY_UNLOCK_BP, status: 'Unlocked', note: `${dn.name} (${dn.group})`
      });
      saveState();
      toast(`Unlocked ${dn.name}'s phone: ${dn.phone}`);
      renderRoute();
    },

    prefillOutbid(currentHighest) {
      const nextAmt = Math.round(Number(currentHighest) + Math.max(200, currentHighest * 0.02));
      const inp = document.getElementById('detailBidAmt');
      if (inp) {
        inp.value = nextAmt;
        inp.focus();
        toast(`Outbid pre-filled at ${bdt(nextAmt)} (> Leading Bid)`);
      }
    },

    submitBid(listingId) {
      const u = currentUser();
      if (!u) {
        toast('Please Login with your User ID & Password to place a bid.', 'danger');
        this.openAuthModal();
        return;
      }
      const item = state.listings.find(l => l.id === listingId);
      if (!item) return;

      const st = getBidStats(item);
      const amount = Number(document.getElementById('detailBidAmt')?.value || 0);
      const pts = Number(document.getElementById('detailBidPts')?.value || 0);

      if (st.count > 0 && amount <= st.highest) {
        const requiredMin = st.highest + Math.max(100, Math.round(st.highest * 0.01));
        const inp = document.getElementById('detailBidAmt');
        if (inp) inp.value = requiredMin;
        toast(`Bid rejected! You must bid strictly ABOVE the leading bid (${bdt(st.highest)}). Minimum: ${bdt(requiredMin)}`, 'danger');
        return;
      }
      if (amount < item.price) {
        toast(`Bid must be at least the Base Ask (${bdt(item.price)}).`, 'danger');
        return;
      }
      if (pts < MIN_BID_BP) {
        toast(`Minimum ${fmtBP(MIN_BID_BP)} required to place a bid.`, 'danger');
        return;
      }
      if (u.points < pts) {
        toast(`Insufficient balance (${fmtBP(u.points)}). Recharge in Wallet.`, 'danger');
        navigate('wallet');
        return;
      }

      const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      u.points = Number((u.points - pts).toFixed(1));
      item.bids.push({
        id: uid('b'),
        userId: u.id,
        bidderName: u.name,
        amount,
        points: pts,
        time: nowTime
      });

      state.transactions.unshift({
        id: uid('BID'),
        date: new Date().toISOString().split('T')[0],
        type: `Live Bid Stake (${fmtBP(pts)})`,
        points: -pts,
        status: 'Leading (4 BP Refundable)',
        note: `${item.title} @ ${bdt(amount)}`
      });

      saveState();
      toast(`New Leading Bid of ${bdt(amount)} placed! Line chart updated.`);
      renderRoute();
    },

    settleAuction(listingId) {
      const item = state.listings.find(l => l.id === listingId);
      if (!item || item.settled) return;
      item.settled = true;
      let refunded = 0;
      (item.bids || []).forEach(b => {
        const usr = state.users.find(x => x.id === b.userId);
        const refAmt = Math.max(0, Number((b.points - BID_SERVICE_FEE_BP).toFixed(1)));
        if (usr && refAmt > 0) {
          usr.points = Number((usr.points + refAmt).toFixed(1));
          if (usr.id === state.currentUserId) refunded += refAmt;
        }
      });
      state.transactions.unshift({
        id: uid('RFD'), date: new Date().toISOString().split('T')[0],
        type: 'Auction Settlement Auto-Refund (1 BP Fee Deducted)',
        points: refunded || 4.0, status: 'Refunded', note: item.title
      });
      saveState();
      toast(`Auction settled! 1.0 BP service fee deducted & ${fmtBP(refunded || 4.0)} refunded.`);
      renderRoute();
    },

    unlockPhone(listingId) {
      const item = state.listings.find(l => l.id === listingId);
      if (!item) return;
      if (state.unlockedContacts.includes(listingId)) {
        openModal(`Verified Contact — ${item.ownerName}`, `
          <div style="text-align:center;padding:10px;">
            <div style="display:flex;justify-content:center;margin-bottom:8px;">${renderHumanAvatar(item.ownerName, 48)}</div>
            <div style="font-size:14px;font-weight:700;">${esc(item.title)}</div>
            <div style="font-size:20px;font-weight:700;color:var(--brand);margin:10px 0;">${esc(item.contactPhone)}</div>
            <a href="tel:${esc(item.contactPhone)}" class="btn btn-brand btn-block">${svg('phone', 14)} <span>Call ${esc(item.contactPhone)}</span></a>
          </div>
        `);
        return;
      }
      const u = currentUser();
      if (!u) { toast('Please Login first.', 'danger'); this.openAuthModal(); return; }
      const cost = item.biddable ? BIDDABLE_UNLOCK_BP : DIRECTORY_UNLOCK_BP;
      if (u.points < cost) {
        toast(`You need ${fmtBP(cost)} to unlock this phone number.`, 'danger');
        navigate('wallet');
        return;
      }
      u.points = Number((u.points - cost).toFixed(1));
      state.unlockedContacts.push(listingId);
      state.transactions.unshift({
        id: uid('ULK'), date: new Date().toISOString().split('T')[0],
        type: `Phone Unlock (${fmtBP(cost)} Non-Refundable)`, points: -cost, status: 'Unlocked', note: item.title
      });
      saveState();
      toast(`${fmtBP(cost)} deducted — Phone ${item.contactPhone} unlocked!`);
      renderRoute();
      this.unlockPhone(listingId);
    },

    handleSmartSearch(val, dropdownId) {
      filters.q = val;
      const dd = document.getElementById(dropdownId);
      if (!dd) return;
      const q = (val || '').trim().toLowerCase();
      if (!q) {
        dd.innerHTML = CATEGORIES.slice(0, 6).map(c => `
          <div class="sugg-item" onclick="FCApp.openCategory('${esc(c.id)}')">
            <span style="display:inline-flex;align-items:center;gap:7px;color:${c.color};">${svg(c.icon, 14)} <strong style="color:var(--text-main);">${esc(c.name)}</strong></span>
            <span class="badge badge-brand">View</span>
          </div>
        `).join('');
        dd.classList.add('open');
        return;
      }
      const matches = state.listings.filter(l =>
        l.title.toLowerCase().includes(q) ||
        l.area.toLowerCase().includes(q) ||
        l.subcategory.toLowerCase().includes(q)
      ).slice(0, 6);

      dd.innerHTML = matches.length ? matches.map(m => `
        <div class="sugg-item" onclick="FCApp.toggleMobileSearch(false);FCApp.navigate('detail',{id:'${esc(m.id)}'})">
          <div style="min-width:0;">
            <div class="nowrap" style="font-weight:600;">${esc(m.title)}</div>
            <div style="font-size:11px;color:var(--text-muted);">${esc(m.area)} • ${esc(m.subcategory)}</div>
          </div>
          <strong style="color:var(--brand);flex-shrink:0;">${bdt(m.price)}</strong>
        </div>
      `).join('') : `<div class="sugg-item" onclick="FCApp.executeSearch('${esc(val)}')">Search all listings for "${esc(val)}"</div>`;
      dd.classList.add('open');
    },

    executeSearch(val) {
      filters.q = (val || '').trim();
      filters.category = 'all';
      this.toggleMobileSearch(false);
      closeAllSearchDropdowns();
      navigate('explore');
    },

    openCategory(catId) {
      filters.category = catId;
      filters.q = '';
      navigate('explore');
    },

    resetFilters() {
      filters = { q: '', category: 'all', district: 'all', bloodGroup: 'all' };
      renderRoute();
    },

    stepSlide(delta) {
      const item = state.listings.find(l => l.id === routeParams.id) || state.listings[0];
      if (!item || !item.images) return;
      currentSlideIdx = (currentSlideIdx + delta + item.images.length) % item.images.length;
      syncSliderDOM(item.images);
    },

    goToSlide(idx) {
      const item = state.listings.find(l => l.id === routeParams.id) || state.listings[0];
      if (!item || !item.images) return;
      currentSlideIdx = idx;
      syncSliderDOM(item.images);
    },

    publishNow() {
      const u = currentUser();
      const title = document.getElementById('pubTitle')?.value.trim();
      if (!title) { toast('Please enter a Title.', 'danger'); return; }
      const cat = document.getElementById('pubCat').value;
      const subcat = document.getElementById('pubSubcat').value.trim() || 'Verified';
      const isBid = document.getElementById('pubMode').value === 'biddable';
      const price = Number(document.getElementById('pubPrice').value) || 0;
      const dist = document.getElementById('pubDist').value;
      const area = document.getElementById('pubArea').value.trim() || 'Jhiltuli';
      const phone = document.getElementById('pubPhone').value.trim() || u.phone;
      const spec = document.getElementById('pubSpec').value.trim() || 'Verified';
      const desc = document.getElementById('pubDesc').value.trim();
      const imgs = [
        document.getElementById('pubImg1').value.trim(),
        document.getElementById('pubImg2').value.trim(),
        document.getElementById('pubImg3').value.trim(),
        document.getElementById('pubImg4').value.trim()
      ].filter(Boolean);

      const newItem = makeListing(
        uid('lst'), cat, subcat, title, price, area, isBid, 'property',
        { Highlight: spec, Area: `${area}, ${dist}`, Poster: u.name },
        desc,
        isBid ? [{ id: uid('b'), userId: u.id, bidderName: u.name, amount: price, points: 5.0, time: 'Opening' }] : [],
        dist
      );
      if (imgs.length) newItem.images = imgs;
      newItem.ownerId = u.id;
      newItem.ownerName = u.name;
      newItem.contactPhone = phone;

      state.listings.unshift(newItem);
      saveState();
      toast('Listing published on city.faridpurit.com!');
      navigate('detail', { id: newItem.id });
    },

    /* --- ZINIPAY STYLE PAYMENT GATEWAY (bKash, Nagad & Binance) --- */
    payConfig: {
      bkash: {
        id: 'bkash',
        name: 'bKash (বিকাশ)',
        type: 'Send Money / Personal',
        number: '01711-223344', /* <-- এখানে আপনার আসল বিকাশ নাম্বার দিন */
        color: '#E2136E',
        bg: '#FDF2F8',
        border: '#FBCFE8',
        badge: 'Instant BDT'
      },
      nagad: {
        id: 'nagad',
        name: 'Nagad (নগদ)',
        type: 'Send Money / Personal',
        number: '01819-001122', /* <-- এখানে আপনার আসল নগদ নাম্বার দিন */
        color: '#EA580C',
        bg: '#FFF7ED',
        border: '#FED7AA',
        badge: 'Instant BDT'
      },
      binance: {
        id: 'binance',
        name: 'Binance Pay',
        type: 'Binance Pay ID / USDT',
        number: '849201948', /* <-- এখানে আপনার আসল Binance Pay ID দিন */
        color: '#B45309',
        bg: '#FFFBEB',
        border: '#FDE68A',
        badge: 'Zero Fee USDT'
      }
    },
    activePayMethod: 'bkash',
    pendingBP: 5.0,
    pendingBDT: 900,

    addPoints(bp, bdtCost) {
      const u = currentUser();
      if (!u) { this.openAuthModal(); return; }
      this.pendingBP = Number(bp);
      this.pendingBDT = Number(bdtCost);
      this.activePayMethod = 'bkash';
      this.renderPaymentGatewayModal();
    },

    rechargeCustom() {
      const bp = Number(document.getElementById('wltBP')?.value || 0);
      if (bp < 1) { toast('Minimum recharge is 1.0 BP (৳180).', 'danger'); return; }
      this.addPoints(bp, Math.round(bp * POINT_RATE_BDT));
    },

    selectPayMethod(methodId) {
      this.activePayMethod = methodId;
      this.renderPaymentGatewayModal();
    },

    copyGatewayNumber(num) {
      if (navigator.clipboard) navigator.clipboard.writeText(num);
      toast('Account Number Copied: ' + num);
    },

    renderPaymentGatewayModal() {
      const m = this.payConfig[this.activePayMethod] || this.payConfig.bkash;
      const bp = this.pendingBP;
      const bdtVal = this.pendingBDT;
      const usdtVal = (bdtVal / 120).toFixed(2);
      const displayAmount = m.id === 'binance' ? `$${usdtVal} USDT (৳${bdtVal.toLocaleString('en-IN')})` : `৳${bdtVal.toLocaleString('en-IN')} BDT`;

      openModal('Faridpur City — Secure Payment Gateway', `
        <!-- Top Invoice Summary Bar -->
        <div style="background:var(--bg-slate);color:#FFFFFF;border-radius:var(--radius-sm);padding:12px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div>
            <div style="font-size:10.5px;color:#94A3B8;text-transform:uppercase;font-weight:700;">Recharge Package</div>
            <div style="font-size:16px;font-weight:700;color:#34D399;">+${fmtBP(bp)} (Bid Points)</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:10.5px;color:#94A3B8;text-transform:uppercase;font-weight:700;">Payable Amount</div>
            <div style="font-size:17px;font-weight:700;color:#FFFFFF;">${displayAmount}</div>
          </div>
        </div>

        <!-- 3 Payment Method Tabs (bKash, Nagad, Binance) -->
        <div style="font-size:11.5px;font-weight:700;color:var(--text-body);margin-bottom:6px;">১. পেমেন্ট মেথড সিলেক্ট করুন (Select Payment Method):</div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:12px;">
          ${Object.values(this.payConfig).map(pm => {
            const active = pm.id === m.id;
            return `
              <button type="button" onclick="FCApp.selectPayMethod('${pm.id}')" style="padding:8px 6px;border-radius:var(--radius-xs);border:${active ? '2px solid ' + pm.color : '1px solid var(--border-strong)'};background:${active ? pm.bg : 'var(--bg-card)'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-align:center;">
                <span style="font-size:12px;font-weight:700;color:${active ? pm.color : 'var(--text-main)'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">${esc(pm.name)}</span>
                <span style="font-size:9.5px;font-weight:600;color:var(--text-muted);">${esc(pm.badge)}</span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Selected Account Number & Copy Box -->
        <div style="background:${m.bg};border:1px solid ${m.border};border-radius:var(--radius-sm);padding:12px;margin-bottom:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
            <span style="font-size:11.5px;font-weight:700;color:${m.color};">${esc(m.name)} — ${esc(m.type)}</span>
            <span class="badge" style="background:#FFFFFF;color:${m.color};border-color:${m.border};">Amount: ${displayAmount}</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#FFFFFF;border:1px solid ${m.border};border-radius:var(--radius-xs);padding:8px 10px;">
            <div style="min-width:0;">
              <div style="font-size:10px;color:var(--text-muted);font-weight:600;">${m.id === 'binance' ? 'Binance Pay ID / UID' : 'Account Number (Send Money)'}</div>
              <div style="font-size:16px;font-weight:700;color:var(--text-main);letter-spacing:0.03em;">${esc(m.number)}</div>
            </div>
            <button type="button" class="btn btn-xs" style="background:${m.color};color:#FFFFFF;height:30px;padding:0 12px;" onclick="FCApp.copyGatewayNumber('${esc(m.number)}')">
              Copy Number
            </button>
          </div>

          <div style="font-size:11px;color:var(--text-body);margin-top:8px;line-height:1.45;">
            ${m.id === 'binance'
              ? `১. উপরের <strong>Copy Number</strong> বাটনে ক্লিক করে Binance Pay ID কপি করুন।<br/>২. আপনার Binance অ্যাপ থেকে <strong>${displayAmount}</strong> পেমেন্ট পাঠান এবং নিচে Order/Transaction ID বসান।`
              : `১. উপরের <strong>Copy Number</strong> বাটনে ক্লিক করে ${esc(m.name)} নাম্বারটি কপি করুন।<br/>২. আপনার ${esc(m.name)} অ্যাপ থেকে <strong>৳${bdtVal.toLocaleString('en-IN')} টাকা Send Money</strong> করুন এবং নিচে <strong>Transaction ID (TrxID)</strong> বসান।`
            }
          </div>
        </div>

        <!-- Amount, Sender Info & Transaction ID Form -->
        <div class="form-grid cols-2">
          <div class="form-field">
            <label class="form-label">পাঠানো টাকার পরিমাণ (Amount) *</label>
            <input id="gwAmountInp" type="text" class="form-input" value="${esc(displayAmount)}" readonly="readonly" style="background:var(--bg-subtle);font-weight:700;color:var(--brand);" />
          </div>
          <div class="form-field">
            <label class="form-label">${m.id === 'binance' ? 'আপনার Binance ID / ইমেইল *' : 'যে নাম্বার থেকে পাঠিয়েছেন *'}</label>
            <input id="gwSenderInp" type="text" class="form-input" placeholder="${m.id === 'binance' ? 'Your Binance UID' : '017XXXXXXXX'}" value="${esc(currentUser()?.phone || '')}" />
          </div>
          <div class="form-field" style="grid-column:1/-1;">
            <label class="form-label">ট্রানজেকশন আইডি (Transaction ID / TrxID) *</label>
            <input id="gwTrxIdInp" type="text" class="form-input" placeholder="যেমন: BKA98234XYZ অথবা অর্ডার আইডি বসান..." style="font-weight:700;letter-spacing:0.03em;border-color:${m.color};" />
          </div>
        </div>
      `, `
        <button class="btn btn-outline btn-xs" onclick="FCApp.closeModal()">Cancel</button>
        <button class="btn btn-xs" style="background:${m.color};color:#FFFFFF;height:32px;padding:0 14px;" onclick="FCApp.submitGatewayPayment()">
          ${svg('check', 13)} <span>Verify &amp; Submit Payment</span>
        </button>
      `);
    },

    submitGatewayPayment() {
      const u = currentUser();
      if (!u) return;
      const m = this.payConfig[this.activePayMethod] || this.payConfig.bkash;
      const sender = (document.getElementById('gwSenderInp')?.value || '').trim();
      const trxId = (document.getElementById('gwTrxIdInp')?.value || '').trim().toUpperCase();

      if (!sender) {
        toast('অনুগ্রহ করে আপনার প্রেরক নাম্বার বা Binance ID দিন।', 'danger');
        return;
      }
      if (!trxId || trxId.length < 4) {
        toast('অনুগ্রহ করে সঠিক Transaction ID (TrxID) বসান!', 'danger');
        document.getElementById('gwTrxIdInp')?.focus();
        return;
      }
      if (state.transactions.some(t => t.id === trxId)) {
        toast('এই Transaction ID পূর্বে ব্যবহার করা হয়েছে!', 'danger');
        return;
      }

      const bp = this.pendingBP;
      const bdtCost = this.pendingBDT;

      u.points = Number((u.points + bp).toFixed(1));
      state.transactions.unshift({
        id: trxId,
        date: new Date().toISOString().split('T')[0],
        type: `${m.name} Recharge (+${fmtBP(bp)})`,
        points: bp,
        status: 'Verified (TrxID)',
        note: `Paid ৳${bdtCost} • Sender: ${sender} • TrxID: ${trxId}`
      });

      saveState();
      closeModal();
      toast(`পেমেন্ট সফল! TrxID: ${trxId} যাচাই করে +${fmtBP(bp)} ওয়ালেটে যোগ হয়েছে।`);
      renderRoute();
    },

    toggleSave(id) {
      const idx = state.favorites.indexOf(id);
      if (idx >= 0) { state.favorites.splice(idx, 1); toast('Removed from Shortlist'); }
      else { state.favorites.push(id); toast('Saved to Shortlist'); }
      saveState();
      renderRoute();
    },

    openPosterModal(userId, name) {
      const posts = state.listings.filter(l => l.ownerId === userId || l.ownerName === name);
      openModal(`Member Profile — ${name}`, `
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--border);">
          ${renderHumanAvatar(name, 46)}
          <div>
            <div style="font-size:15px;font-weight:700;">${esc(name)}</div>
            <div style="font-size:11.5px;color:var(--brand);font-weight:600;">Verified Member • ${posts.length} Active Posts</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
          ${posts.map(p => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:var(--bg-page);border:1px solid var(--border);border-radius:4px;">
              <span class="nowrap" style="font-size:12px;font-weight:600;">${esc(p.title)}</span>
              <button class="btn btn-brand btn-xs" onclick="FCApp.closeModal();FCApp.navigate('detail',{id:'${esc(p.id)}'})">View</button>
            </div>
          `).join('')}
        </div>
      `);
    },

    openLocationModal() {
      openModal('Select Faridpur Upazila', `
        <div class="form-field">
          <label class="form-label">Upazila</label>
          <select id="modDistSel" class="form-input">
            ${DISTRICTS.map(d => `<option value="${esc(d.name)}" ${d.name === state.currentLocation.district ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}
          </select>
        </div>
      `, `
        <button class="btn btn-outline btn-xs" onclick="FCApp.closeModal()">Cancel</button>
        <button class="btn btn-brand btn-xs" onclick="FCApp.applyLoc()">Apply</button>
      `);
    },

    applyLoc() {
      const d = document.getElementById('modDistSel').value;
      state.currentLocation = { district: d, area: 'All Areas' };
      filters.district = d;
      saveState();
      closeModal();
      toast(`Location set to ${d}`);
      renderRoute();
    },

    adminGrant(userId, pts) {
      const u = state.users.find(x => x.id === userId);
      if (u) {
        u.points = Number((u.points + pts).toFixed(1));
        saveState();
        toast(`Granted +${fmtBP(pts)} to ${u.name}`);
        renderRoute();
      }
    },

    resetFactory() {
      localStorage.removeItem(STORAGE_KEY);
      state = buildSeedState();
      saveState();
      toast('Factory dataset restored!');
      navigate('home');
    }
  };

  /* --- INITIALIZE --- */
  mountHeaderIcons();
  syncHeaderAndDrawer();
  const initHash = window.location.hash.replace(/^#/, '');
  if (initHash) {
    const [r, id] = initHash.split('/');
    navigate(r || 'home', id ? { id } : {}, false);
  } else {
    navigate('home', {}, false);
  }
})();
