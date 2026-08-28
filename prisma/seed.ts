import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed for NovaLuxe Commerce...');

  // Clean existing tables in reverse dependency order
  await prisma.message.deleteMany({});
  await prisma.conversation.deleteMany({});
  await prisma.recoveryAttempt.deleteMany({});
  await prisma.event.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.cartItem.deleteMany({});
  await prisma.cart.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.customer.deleteMany({});

  console.log('🧹 Cleaned existing records.');

  // 1. Seed Products (26 realistic products across 6 categories)
  const productsData = [
    // --- ELECTRONICS ---
    {
      id: 'prod_elec_001',
      name: 'AeroSound Pro Wireless ANC Headphones',
      description: 'Studio-grade active noise-cancelling headphones featuring 40mm beryllium drivers, spatial audio tracking, ultra-soft memory foam earcups, and up to 45 hours of battery life.',
      price: 349.99,
      discountPrice: 299.99,
      category: 'Electronics',
      brand: 'AeroSound',
      sku: 'AERO-NC-001',
      stock: 35,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.9,
      reviewCount: 148,
      tags: JSON.stringify(['audio', 'anc', 'wireless', 'bluetooth', 'premium']),
      specifications: JSON.stringify({
        'Driver Size': '40mm Beryllium',
        'Battery Life': '45 hours with ANC',
        'Connectivity': 'Bluetooth 5.3 + 3.5mm Aux',
        'Noise Cancellation': 'Hybrid Adaptive ANC (Up to -42dB)',
        'Weight': '255g'
      }),
      availability: true,
      isFeatured: true,
      isPopular: true,
    },
    {
      id: 'prod_elec_002',
      name: 'UltraVision 4K OLED Gaming Monitor 32"',
      description: 'Stunning 32-inch 4K Quantum OLED display with 240Hz refresh rate, 0.03ms response time, and 99.5% DCI-P3 color gamut for unmatched clarity and precision.',
      price: 899.99,
      discountPrice: 799.99,
      category: 'Electronics',
      brand: 'VisionTech',
      sku: 'VT-OLED-32',
      stock: 12,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.8,
      reviewCount: 89,
      tags: JSON.stringify(['monitor', '4k', 'oled', 'gaming', '240hz']),
      specifications: JSON.stringify({
        'Panel': 'Quantum OLED',
        'Resolution': '3840 x 2160',
        'Refresh Rate': '240Hz',
        'Response Time': '0.03ms GtG',
        'HDR': 'DisplayHDR True Black 400'
      }),
      availability: true,
      isFeatured: true,
      isPopular: false,
    },
    {
      id: 'prod_elec_003',
      name: 'OmniStream Mechanical Ergonomic Keyboard',
      description: 'Hot-swappable mechanical keyboard featuring lubed linear switches, gasket mount design, customizable RGB per key, and wireless multi-device pairing.',
      price: 189.99,
      discountPrice: null,
      category: 'Electronics',
      brand: 'OmniKey',
      sku: 'OMNI-MK-75',
      stock: 50,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.7,
      reviewCount: 64,
      tags: JSON.stringify(['keyboard', 'mechanical', 'rgb', 'wireless', 'workstation']),
      specifications: JSON.stringify({
        'Layout': '75% Compact',
        'Switches': 'Gateron Pro Yellow (Hot-swap)',
        'Battery': '4000mAh (200 hours)',
        'Keycaps': 'Double-shot PBT Cherry profile'
      }),
      availability: true,
      isFeatured: false,
      isPopular: true,
    },
    {
      id: 'prod_elec_004',
      name: 'Zenith Master Precision Ergonomic Mouse',
      description: 'Ultra-accurate wireless productivity mouse with electromagnetic scroll wheel, 8000 DPI Darkfield sensor, and seamless flow control between 3 computers.',
      price: 99.99,
      discountPrice: 84.99,
      category: 'Electronics',
      brand: 'Zenith',
      sku: 'ZEN-MS-800',
      stock: 40,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.9,
      reviewCount: 210,
      tags: JSON.stringify(['mouse', 'wireless', 'ergonomic', 'productivity']),
      specifications: JSON.stringify({
        'Sensor': 'Darkfield Laser 8000 DPI',
        'Battery': '70 days on full charge',
        'Weight': '141g'
      }),
      availability: true,
      isFeatured: false,
      isPopular: true,
    },

    // --- GADGETS ---
    {
      id: 'prod_gadg_001',
      name: 'Apex Horizon Titan Smartwatch 49mm',
      description: 'Aerospace-grade titanium GPS smartwatch with sapphire crystal glass, 100m water resistance, dual-frequency GNSS, ECG & blood oxygen monitor, and 7-day battery life.',
      price: 799.00,
      discountPrice: 729.00,
      category: 'Gadgets',
      brand: 'Apex Gear',
      sku: 'APEX-TITAN-49',
      stock: 18,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.9,
      reviewCount: 312,
      tags: JSON.stringify(['smartwatch', 'titanium', 'fitness', 'gps', 'wearable']),
      specifications: JSON.stringify({
        'Case Material': 'Grade 5 Titanium',
        'Display': '1.96" Always-On OLED (3000 nits)',
        'Water Resistance': '100m / 10 ATM',
        'Sensors': 'ECG, SpO2, Skin Temp, Dual GNSS'
      }),
      availability: true,
      isFeatured: true,
      isPopular: true,
    },
    {
      id: 'prod_gadg_002',
      name: 'VoltMag 3-in-1 Fast Wireless Charging Station',
      description: 'Foldable magnetic charging dock for iPhone, Apple Watch, and AirPods with 15W Qi2 certified fast charging and sleek aluminum finish.',
      price: 89.99,
      discountPrice: 69.99,
      category: 'Gadgets',
      brand: 'VoltMag',
      sku: 'VM-3IN1-SLV',
      stock: 85,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1622445262464-84b1456045b6?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.6,
      reviewCount: 92,
      tags: JSON.stringify(['charging', 'magsafe', 'wireless', 'travel', 'accessories']),
      specifications: JSON.stringify({
        'Output': 'Phone 15W + Watch 5W + Buds 5W',
        'Material': 'Anodized Aluminum Alloy',
        'Foldable': 'Yes, 180-degree compact'
      }),
      availability: true,
      isFeatured: false,
      isPopular: true,
    },
    {
      id: 'prod_gadg_003',
      name: 'DroneAir 4K Pocket Cinematic Drone',
      description: 'Sub-249g ultra-lightweight folding drone with 3-axis gimbal, 4K/60fps HDR video, omnidirectional obstacle sensing, and 34-minute flight time.',
      price: 499.00,
      discountPrice: 449.00,
      category: 'Gadgets',
      brand: 'SkyMotion',
      sku: 'SM-DRONE-4K',
      stock: 22,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.8,
      reviewCount: 75,
      tags: JSON.stringify(['drone', 'camera', '4k', 'aerial', 'travel']),
      specifications: JSON.stringify({
        'Weight': '249g (No FAA registration needed)',
        'Video': '4K HDR at 60fps',
        'Transmission Range': '10 km (1080p live stream)',
        'Max Flight Time': '34 minutes'
      }),
      availability: true,
      isFeatured: true,
      isPopular: false,
    },
    {
      id: 'prod_gadg_004',
      name: 'Lumina Smart Atmosphere Light Bar Set',
      description: 'Dual smart LED light bars with sound synchronization, 16 million colors, voice control compatibility, and desktop ambient mounting.',
      price: 79.99,
      discountPrice: 59.99,
      category: 'Gadgets',
      brand: 'Lumina',
      sku: 'LUM-BAR-RGB',
      stock: 60,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.5,
      reviewCount: 110,
      tags: JSON.stringify(['lighting', 'smart-home', 'rgb', 'gaming-setup']),
      specifications: JSON.stringify({
        'Colors': '16 Million RGBIC',
        'Control': 'App + Alexa / Google Home',
        'Modes': 'Music Sync, Screen Mirror, Schedule'
      }),
      availability: true,
      isFeatured: false,
      isPopular: false,
    },

    // --- FASHION ---
    {
      id: 'prod_fash_001',
      name: 'Vanguard Italian Full-Grain Leather Weekender Bag',
      description: 'Handcrafted from vegetable-tanned Italian leather with antique brass hardware, waterproof nylon lining, and dedicated shoe compartment.',
      price: 320.00,
      discountPrice: 275.00,
      category: 'Fashion',
      brand: 'Vanguard Florence',
      sku: 'VAN-LEA-WKD',
      stock: 25,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.9,
      reviewCount: 88,
      tags: JSON.stringify(['leather', 'bag', 'travel', 'luxury', 'handcrafted']),
      specifications: JSON.stringify({
        'Material': 'Full-Grain Tuscan Cowhide',
        'Dimensions': '52 x 28 x 26 cm',
        'Capacity': '42 Liters',
        'Hardware': 'Solid Brass'
      }),
      availability: true,
      isFeatured: true,
      isPopular: true,
    },
    {
      id: 'prod_fash_002',
      name: 'Merino Wool Minimalist Crewneck Sweater',
      description: '100% extrafine 19.5-micron Australian Merino wool sweater. Ultra-breathable, odor-resistant, temperature-regulating, and exceptionally soft against skin.',
      price: 135.00,
      discountPrice: null,
      category: 'Fashion',
      brand: 'Nordic Weave',
      sku: 'NW-MERINO-CRW',
      stock: 45,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.8,
      reviewCount: 142,
      tags: JSON.stringify(['apparel', 'wool', 'sweater', 'minimalist', 'sustainable']),
      specifications: JSON.stringify({
        'Fabric': '100% Extrafine Merino Wool',
        'Origin': 'Australia / Spun in Italy',
        'Fit': 'Tailored Regular Fit'
      }),
      availability: true,
      isFeatured: false,
      isPopular: true,
    },
    {
      id: 'prod_fash_003',
      name: 'Solaris Polarized Titanium Sunglasses',
      description: 'Featherlight Japanese beta-titanium frame with Category 3 polarized nylon lenses and anti-reflective inner coating.',
      price: 210.00,
      discountPrice: 179.00,
      category: 'Fashion',
      brand: 'Solaris Eyewear',
      sku: 'SOL-TITAN-SUN',
      stock: 30,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.7,
      reviewCount: 95,
      tags: JSON.stringify(['sunglasses', 'titanium', 'polarized', 'eyewear']),
      specifications: JSON.stringify({
        'Frame': 'Japanese Beta-Titanium (14g)',
        'Lenses': 'Polarized UV400 Hydrophobic',
        'Hinges': 'Custom 5-barrel German hinges'
      }),
      availability: true,
      isFeatured: false,
      isPopular: false,
    },
    {
      id: 'prod_fash_004',
      name: 'Kobe Heavyweight French Terry Hoodie 480gsm',
      description: 'Oversized luxury hoodie constructed from 480gsm custom-knit loopback organic French terry cotton with double-layer hood.',
      price: 110.00,
      discountPrice: 89.00,
      category: 'Fashion',
      brand: 'Kobe Atelier',
      sku: 'KB-HDY-480',
      stock: 70,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.9,
      reviewCount: 240,
      tags: JSON.stringify(['hoodie', 'streetwear', 'cotton', 'heavyweight']),
      specifications: JSON.stringify({
        'Weight': '480 GSM (Heavyweight)',
        'Material': '100% Organic Combed Cotton',
        'Origin': 'Made in Portugal'
      }),
      availability: true,
      isFeatured: false,
      isPopular: true,
    },

    // --- HOME & LIVING ---
    {
      id: 'prod_home_001',
      name: 'Artisan Precision Thermal Barista Espresso Machine',
      description: 'Dual-boiler commercial grade espresso machine with PID temperature control, stainless steel rotary pump, and volumetric shot timers for the ultimate home coffee bar.',
      price: 1299.00,
      discountPrice: 1149.00,
      category: 'Home',
      brand: 'AromaCraft',
      sku: 'AC-BARISTA-PRO',
      stock: 8,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 5.0,
      reviewCount: 68,
      tags: JSON.stringify(['coffee', 'espresso', 'kitchen', 'appliance', 'luxury']),
      specifications: JSON.stringify({
        'Boilers': 'Dual Stainless Steel 2.5L + 1.2L',
        'Pump': 'Commercial Rotary 9-Bar',
        'PID Temperature': 'Digital ±0.5°C Precision',
        'Portafilter': '58mm Brass with Walnut Handle'
      }),
      availability: true,
      isFeatured: true,
      isPopular: true,
    },
    {
      id: 'prod_home_002',
      name: 'Kyoto Ultrasonic Ceramic Aroma Diffuser',
      description: 'Sculpted matte ceramic essential oil diffuser with ambient warm lighting, silent ultrasonic atomization, and 12-hour continuous misting.',
      price: 65.00,
      discountPrice: 49.99,
      category: 'Home',
      brand: 'ZenHome',
      sku: 'ZH-DIFF-CER',
      stock: 55,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.7,
      reviewCount: 180,
      tags: JSON.stringify(['aromatherapy', 'diffuser', 'wellness', 'decor']),
      specifications: JSON.stringify({
        'Coverage': 'Up to 500 sq ft',
        'Capacity': '300ml Water Tank',
        'Timer': '1h / 3h / 6h / Continuous'
      }),
      availability: true,
      isFeatured: false,
      isPopular: true,
    },
    {
      id: 'prod_home_003',
      name: 'Nordic Oak & Steel Floating Desk Shelf',
      description: 'Solid European white oak dual-monitor riser stand with powder-coated aluminum shelves and integrated cable management channels.',
      price: 149.00,
      discountPrice: null,
      category: 'Home',
      brand: 'Nordic Desk',
      sku: 'ND-SHELF-OAK',
      stock: 35,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.8,
      reviewCount: 52,
      tags: JSON.stringify(['desk', 'wood', 'organizer', 'workspace', 'home-office']),
      specifications: JSON.stringify({
        'Wood': 'FSC-Certified European Oak',
        'Load Capacity': '45 kg',
        'Dimensions': '115 x 23 x 11 cm'
      }),
      availability: true,
      isFeatured: false,
      isPopular: false,
    },
    {
      id: 'prod_home_004',
      name: 'PureAir HEPA Smart Air Purifier 600',
      description: 'Medical-grade H13 True HEPA filtration capturing 99.97% of airborne particles, PM2.5 real-time laser sensor, and whisper-quiet night mode.',
      price: 249.99,
      discountPrice: 219.99,
      category: 'Home',
      brand: 'PureAir',
      sku: 'PA-HEPA-600',
      stock: 28,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.9,
      reviewCount: 130,
      tags: JSON.stringify(['air-purifier', 'hepa', 'smart-home', 'health']),
      specifications: JSON.stringify({
        'CADR': '400 m³/h (up to 850 sq ft)',
        'Filter': 'H13 HEPA + Activated Carbon',
        'Noise Level': '19 dB to 48 dB'
      }),
      availability: true,
      isFeatured: false,
      isPopular: false,
    },

    // --- BEAUTY & WELLNESS ---
    {
      id: 'prod_beau_001',
      name: 'GlowMatrix Red Light Therapy LED Face Mask',
      description: 'Medical-grade 7-wavelength LED light therapy device targeting fine lines, collagen production, and skin radiance with 240 professional LEDs.',
      price: 289.00,
      discountPrice: 239.00,
      category: 'Beauty',
      brand: 'DermaLuxe',
      sku: 'DL-LED-MASK',
      stock: 40,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.8,
      reviewCount: 95,
      tags: JSON.stringify(['skincare', 'led-therapy', 'beauty-tech', 'anti-aging']),
      specifications: JSON.stringify({
        'Wavelengths': 'Red (630nm), Near-Infrared (830nm), Blue (415nm)',
        'LED Count': '240 High-Irradiance Diodes',
        'Session': '10-minute auto timer'
      }),
      availability: true,
      isFeatured: true,
      isPopular: true,
    },
    {
      id: 'prod_beau_002',
      name: 'Botanical Radiance Vitamin C Serum 30ml',
      description: 'Potent 20% L-Ascorbic Acid formula stabilized with Ferulic Acid and Vitamin E for profound brightening and antioxidant defense.',
      price: 58.00,
      discountPrice: null,
      category: 'Beauty',
      brand: 'Flora Botanica',
      sku: 'FB-SERUM-VITC',
      stock: 120,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1608248597359-07b98d249f33?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.9,
      reviewCount: 420,
      tags: JSON.stringify(['serum', 'vitamin-c', 'skincare', 'clean-beauty']),
      specifications: JSON.stringify({
        'Volume': '30ml / 1.0 fl oz',
        'Actives': '20% Pure Vitamin C + 1% Ferulic Acid + Hyaluronic Acid',
        'Cruelty Free': 'Yes, Leaping Bunny Certified'
      }),
      availability: true,
      isFeatured: false,
      isPopular: true,
    },
    {
      id: 'prod_beau_003',
      name: 'Santal & Cedarwood Eau de Parfum 50ml',
      description: 'Rich artisanal fragrance blending creamy Australian sandalwood, Atlas cedar, cardamom, ambergris, and violet leaf.',
      price: 145.00,
      discountPrice: 125.00,
      category: 'Beauty',
      brand: 'Maison Noire',
      sku: 'MN-EDP-SANTAL',
      stock: 45,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.9,
      reviewCount: 165,
      tags: JSON.stringify(['perfume', 'fragrance', 'sandalwood', 'luxury']),
      specifications: JSON.stringify({
        'Concentration': 'Eau de Parfum (22% Extrait)',
        'Top Notes': 'Cardamom, Papyrus, Violet Leaf',
        'Heart Notes': 'Iris, Cedarwood, Leather',
        'Base Notes': 'Australian Sandalwood, Amber'
      }),
      availability: true,
      isFeatured: false,
      isPopular: true,
    },

    // --- ACCESSORIES ---
    {
      id: 'prod_acc_001',
      name: 'Titanium Modular Key Organizer & Multitool',
      description: 'Ultra-compact Grade 5 titanium key organizer with integrated bottle opener, pry bar, and magnetic quick-release carabiner.',
      price: 48.00,
      discountPrice: 38.00,
      category: 'Accessories',
      brand: 'OrbitCraft',
      sku: 'OC-KEY-TITAN',
      stock: 90,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.7,
      reviewCount: 88,
      tags: JSON.stringify(['edc', 'titanium', 'keys', 'multitool', 'accessories']),
      specifications: JSON.stringify({
        'Capacity': '2 to 8 Keys',
        'Material': 'Grade 5 Titanium',
        'Weight': '28g'
      }),
      availability: true,
      isFeatured: false,
      isPopular: false,
    },
    {
      id: 'prod_acc_002',
      name: 'Nomad RFID-Blocking Slim Leather Cardholder',
      description: 'Slimline bi-fold wallet made from Horween vegetable tanned leather with quick-draw thumb slot and RFID shielding foil.',
      price: 55.00,
      discountPrice: 44.00,
      category: 'Accessories',
      brand: 'Nomad Leather',
      sku: 'NL-CARD-HOR',
      stock: 110,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.8,
      reviewCount: 215,
      tags: JSON.stringify(['wallet', 'leather', 'rfid', 'minimalist', 'accessories']),
      specifications: JSON.stringify({
        'Leather': 'Horween Chromexcel',
        'Capacity': 'Up to 8 Cards + Cash fold',
        'Profile': '0.6 cm Thickness'
      }),
      availability: true,
      isFeatured: false,
      isPopular: true,
    },
    {
      id: 'prod_acc_003',
      name: 'HydroShield Insulated Stainless Steel Tumbler 750ml',
      description: 'Double-wall vacuum insulated flask keeping liquids cold for 24 hours or hot for 12 hours with spill-proof magnetic slider lid.',
      price: 36.00,
      discountPrice: null,
      category: 'Accessories',
      brand: 'HydroShield',
      sku: 'HS-TUMB-750',
      stock: 150,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.9,
      reviewCount: 380,
      tags: JSON.stringify(['tumbler', 'water-bottle', 'insulated', 'everyday']),
      specifications: JSON.stringify({
        'Capacity': '750 ml (25 fl oz)',
        'Steel': '18/8 Food Grade Stainless Steel',
        'Insulation': 'TempLock Double Wall Vacuum'
      }),
      availability: true,
      isFeatured: false,
      isPopular: false,
    },
    {
      id: 'prod_acc_004',
      name: 'Apex Kevlar Shield Laptop Sleeve 14-16"',
      description: 'Shock-absorbing laptop case made from ballistic Kevlar weave with waterproof YKK AquaGuard zipper and plush microfiber interior.',
      price: 68.00,
      discountPrice: 54.00,
      category: 'Accessories',
      brand: 'Apex Gear',
      sku: 'APEX-SLV-16',
      stock: 65,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
      ]),
      rating: 4.8,
      reviewCount: 77,
      tags: JSON.stringify(['laptop-case', 'accessories', 'protective', 'travel']),
      specifications: JSON.stringify({
        'Fit': 'Laptops up to 16" (MacBook Pro 16 compatible)',
        'Material': '1000D Ballistic Nylon + EVA Foam bumper',
        'Zipper': 'YKK AquaGuard Waterproof'
      }),
      availability: true,
      isFeatured: false,
      isPopular: false,
    }
  ];

  for (const product of productsData) {
    await prisma.product.create({ data: product });
  }
  console.log(`✅ Seeded ${productsData.length} products.`);

  // 2. Seed Realistic Customers
  const customer1 = await prisma.customer.create({
    data: {
      id: 'cust_sarah_jenkins',
      name: 'Sarah Jenkins',
      email: 'sarah.jenkins@example.com',
      phone: '+1 (555) 234-8901',
    },
  });

  const customer2 = await prisma.customer.create({
    data: {
      id: 'cust_marcus_vance',
      name: 'Marcus Vance',
      email: 'marcus.vance@techcorp.io',
      phone: '+1 (555) 876-5432',
    },
  });

  const customer3 = await prisma.customer.create({
    data: {
      id: 'cust_elena_rostova',
      name: 'Elena Rostova',
      email: 'elena.rostova@designstudio.org',
      phone: '+1 (555) 345-6789',
    },
  });

  const customer4 = await prisma.customer.create({
    data: {
      id: 'cust_david_chen',
      name: 'David Chen',
      email: 'david.chen@innovate.co',
      phone: '+1 (555) 901-2345',
    },
  });

  const customer5 = await prisma.customer.create({
    data: {
      id: 'cust_amara_patel',
      name: 'Amara Patel',
      email: 'amara.patel@gmail.com',
      phone: '+1 (555) 432-1098',
    },
  });

  console.log('✅ Seeded 5 test customers.');

  // =========================================================================
  // SCENARIO 1: Active Cart (Customer browsing right now)
  // =========================================================================
  const cart1 = await prisma.cart.create({
    data: {
      id: 'cart_active_001',
      customerId: customer1.id,
      sessionId: 'sess_live_user_101',
      status: 'ACTIVE',
      subtotal: 338.99,
      discount: 0,
      tax: 27.12,
      shipping: 0, // Free shipping (> $100)
      total: 366.11,
      lastActivityAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
      items: {
        create: [
          {
            productId: 'prod_elec_001', // AeroSound Headphones
            quantity: 1,
            unitPrice: 299.99,
          },
          {
            productId: 'prod_acc_001', // Titanium Key Organizer
            quantity: 1,
            unitPrice: 38.00,
          }
        ]
      }
    }
  });

  await prisma.event.createMany({
    data: [
      {
        customerId: customer1.id,
        sessionId: 'sess_live_user_101',
        cartId: cart1.id,
        type: 'SESSION_STARTED',
        metadata: JSON.stringify({ referrer: 'google_search', device: 'desktop_chrome' }),
        createdAt: new Date(Date.now() - 15 * 60 * 1000),
      },
      {
        customerId: customer1.id,
        sessionId: 'sess_live_user_101',
        cartId: cart1.id,
        type: 'PRODUCT_VIEWED',
        metadata: JSON.stringify({ productId: 'prod_elec_001', productName: 'AeroSound Pro Wireless ANC Headphones' }),
        createdAt: new Date(Date.now() - 10 * 60 * 1000),
      },
      {
        customerId: customer1.id,
        sessionId: 'sess_live_user_101',
        cartId: cart1.id,
        type: 'PRODUCT_ADDED_TO_CART',
        metadata: JSON.stringify({ productId: 'prod_elec_001', quantity: 1, price: 299.99 }),
        createdAt: new Date(Date.now() - 8 * 60 * 1000),
      },
      {
        customerId: customer1.id,
        sessionId: 'sess_live_user_101',
        cartId: cart1.id,
        type: 'PRODUCT_ADDED_TO_CART',
        metadata: JSON.stringify({ productId: 'prod_acc_001', quantity: 1, price: 38.00 }),
        createdAt: new Date(Date.now() - 5 * 60 * 1000),
      },
    ]
  });

  // =========================================================================
  // SCENARIO 2: Abandoned Cart (Customer entered details, left at step 2)
  // =========================================================================
  const cart2 = await prisma.cart.create({
    data: {
      id: 'cart_abandoned_002',
      customerId: customer2.id,
      sessionId: 'sess_marcus_vance_202',
      status: 'ABANDONED',
      subtotal: 189.99,
      discount: 0,
      tax: 15.20,
      shipping: 0,
      total: 205.19,
      lastActivityAt: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
      abandonedAt: new Date(Date.now() - 15 * 60 * 1000),
      items: {
        create: [
          {
            productId: 'prod_elec_003', // Mechanical Keyboard
            quantity: 1,
            unitPrice: 189.99,
          }
        ]
      }
    }
  });

  await prisma.event.createMany({
    data: [
      {
        customerId: customer2.id,
        sessionId: 'sess_marcus_vance_202',
        cartId: cart2.id,
        type: 'CART_VIEWED',
        metadata: JSON.stringify({ total: 205.19, itemsCount: 1 }),
        createdAt: new Date(Date.now() - 50 * 60 * 1000),
      },
      {
        customerId: customer2.id,
        sessionId: 'sess_marcus_vance_202',
        cartId: cart2.id,
        type: 'CHECKOUT_STARTED',
        metadata: JSON.stringify({ cartId: cart2.id }),
        createdAt: new Date(Date.now() - 48 * 60 * 1000),
      },
      {
        customerId: customer2.id,
        sessionId: 'sess_marcus_vance_202',
        cartId: cart2.id,
        type: 'CUSTOMER_INFORMATION_ENTERED',
        metadata: JSON.stringify({ email: customer2.email, name: customer2.name, phone: customer2.phone }),
        createdAt: new Date(Date.now() - 45 * 60 * 1000),
      },
      {
        customerId: customer2.id,
        sessionId: 'sess_marcus_vance_202',
        cartId: cart2.id,
        type: 'CART_ABANDONED',
        metadata: JSON.stringify({ reason: 'inactivity_timeout', durationMinutes: 30 }),
        createdAt: new Date(Date.now() - 15 * 60 * 1000),
      }
    ]
  });

  // =========================================================================
  // SCENARIO 3: High-Value Abandoned Cart (Espresso Machine + Smartwatch)
  // =========================================================================
  const cart3 = await prisma.cart.create({
    data: {
      id: 'cart_highvalue_003',
      customerId: customer3.id,
      sessionId: 'sess_elena_highval_303',
      status: 'ABANDONED',
      subtotal: 1878.00,
      discount: 0,
      tax: 150.24,
      shipping: 0,
      total: 2028.24,
      lastActivityAt: new Date(Date.now() - 90 * 60 * 1000), // 90 mins ago
      abandonedAt: new Date(Date.now() - 60 * 60 * 1000),
      items: {
        create: [
          {
            productId: 'prod_home_001', // Artisan Espresso Machine ($1149)
            quantity: 1,
            unitPrice: 1149.00,
          },
          {
            productId: 'prod_gadg_001', // Apex Titan Smartwatch ($729)
            quantity: 1,
            unitPrice: 729.00,
          }
        ]
      }
    }
  });

  await prisma.event.createMany({
    data: [
      {
        customerId: customer3.id,
        sessionId: 'sess_elena_highval_303',
        cartId: cart3.id,
        type: 'CHECKOUT_STARTED',
        metadata: JSON.stringify({ cartValue: 2028.24 }),
        createdAt: new Date(Date.now() - 95 * 60 * 1000),
      },
      {
        customerId: customer3.id,
        sessionId: 'sess_elena_highval_303',
        cartId: cart3.id,
        type: 'PAYMENT_STARTED',
        metadata: JSON.stringify({ paymentMethod: 'CARD' }),
        createdAt: new Date(Date.now() - 90 * 60 * 1000),
      },
      {
        customerId: customer3.id,
        sessionId: 'sess_elena_highval_303',
        cartId: cart3.id,
        type: 'CART_ABANDONED',
        metadata: JSON.stringify({ reason: 'payment_step_exited', cartValue: 2028.24 }),
        createdAt: new Date(Date.now() - 60 * 60 * 1000),
      }
    ]
  });

  // =========================================================================
  // SCENARIO 4: Recovered Cart (With full Recovery Attempt & Conversation)
  // =========================================================================
  const cart4 = await prisma.cart.create({
    data: {
      id: 'cart_recovered_004',
      customerId: customer4.id,
      sessionId: 'sess_david_chen_404',
      status: 'RECOVERED',
      subtotal: 514.00,
      discount: 51.40, // 10% recovery incentive
      couponCode: 'RECOVER10',
      tax: 37.01,
      shipping: 0,
      total: 499.61,
      lastActivityAt: new Date(Date.now() - 10 * 60 * 1000),
      abandonedAt: new Date(Date.now() - 180 * 60 * 1000),
      recoveredAt: new Date(Date.now() - 15 * 60 * 1000),
      items: {
        create: [
          {
            productId: 'prod_fash_001', // Vanguard Leather Weekender ($275)
            quantity: 1,
            unitPrice: 275.00,
          },
          {
            productId: 'prod_beau_001', // Red Light LED Mask ($239)
            quantity: 1,
            unitPrice: 239.00,
          }
        ]
      }
    }
  });

  const recoveryAttempt1 = await prisma.recoveryAttempt.create({
    data: {
      id: 'rec_attempt_404',
      cartId: cart4.id,
      customerId: customer4.id,
      channel: 'VOICE',
      status: 'RECOVERED',
      outcome: 'RECOVERED',
      notes: 'Customer had question about leather waterproofing. Provided care details and 10% coupon code RECOVER10.',
      incentiveOffered: '10% discount: RECOVER10',
      startedAt: new Date(Date.now() - 30 * 60 * 1000),
      completedAt: new Date(Date.now() - 15 * 60 * 1000),
      metadata: JSON.stringify({ callDurationSeconds: 142, agentId: 'nova_ai_voice_v1' }),
    }
  });

  const conversation1 = await prisma.conversation.create({
    data: {
      id: 'conv_david_404',
      customerId: customer4.id,
      cartId: cart4.id,
      recoveryAttemptId: recoveryAttempt1.id,
      channel: 'VOICE',
      status: 'COMPLETED',
      summary: 'Assisted with leather specifications and provided RECOVER10 code.',
      messages: {
        create: [
          {
            role: 'AI_AGENT',
            content: 'Hello David! I noticed you were looking at the Vanguard Italian Leather Weekender on NovaLuxe. Did you have any questions before completing your order?',
            createdAt: new Date(Date.now() - 28 * 60 * 1000),
          },
          {
            role: 'CUSTOMER',
            content: 'Hi! Yes, I was wondering if the Tuscan leather is water-resistant for frequent air travel in rainy weather.',
            createdAt: new Date(Date.now() - 25 * 60 * 1000),
          },
          {
            role: 'AI_AGENT',
            content: 'Great question! The Tuscan leather is pre-treated with organic vegetable wax for weather resistance, and the inner lining is heavy-duty waterproof nylon. To help you try it today, I can apply a 10% promo code: RECOVER10.',
            createdAt: new Date(Date.now() - 22 * 60 * 1000),
          },
          {
            role: 'CUSTOMER',
            content: 'That sounds perfect. I am heading back to my cart right now to finish checkout. Thank you!',
            createdAt: new Date(Date.now() - 18 * 60 * 1000),
          }
        ]
      }
    }
  });

  // =========================================================================
  // SCENARIO 5: Converted Cart & Completed Order
  // =========================================================================
  const cart5 = await prisma.cart.create({
    data: {
      id: 'cart_converted_005',
      customerId: customer5.id,
      sessionId: 'sess_amara_order_505',
      status: 'CONVERTED',
      subtotal: 393.99,
      discount: 20.00,
      couponCode: 'WELCOME20',
      tax: 29.92,
      shipping: 0,
      total: 403.91,
      lastActivityAt: new Date(Date.now() - 120 * 60 * 1000),
      items: {
        create: [
          {
            productId: 'prod_fash_002', // Merino Wool Sweater ($135)
            quantity: 1,
            unitPrice: 135.00,
          },
          {
            productId: 'prod_beau_003', // Santal Parfum ($125)
            quantity: 1,
            unitPrice: 125.00,
          },
          {
            productId: 'prod_fash_004', // Kobe Hoodie ($89)
            quantity: 1,
            unitPrice: 89.00,
          },
          {
            productId: 'prod_acc_002', // Nomad Cardholder ($44)
            quantity: 1,
            unitPrice: 44.00,
          }
        ]
      }
    }
  });

  const order1 = await prisma.order.create({
    data: {
      id: 'ord_novaluxe_1001',
      orderNumber: 'NL-2026-8894',
      customerId: customer5.id,
      cartId: cart5.id,
      status: 'PROCESSING',
      subtotal: 393.99,
      discount: 20.00,
      tax: 29.92,
      shipping: 0,
      total: 403.91,
      paymentMethod: 'CARD',
      paymentStatus: 'PAID',
      customerName: customer5.name,
      customerEmail: customer5.email,
      customerPhone: customer5.phone,
      shippingAddress: JSON.stringify({
        street: '742 Evergreen Terrace',
        city: 'Seattle',
        state: 'WA',
        postalCode: '98101',
        country: 'United States'
      }),
      items: {
        create: [
          {
            productId: 'prod_fash_002',
            productName: 'Merino Wool Minimalist Crewneck Sweater',
            quantity: 1,
            unitPrice: 135.00,
            totalPrice: 135.00,
          },
          {
            productId: 'prod_beau_003',
            productName: 'Santal & Cedarwood Eau de Parfum 50ml',
            quantity: 1,
            unitPrice: 125.00,
            totalPrice: 125.00,
          },
          {
            productId: 'prod_fash_004',
            productName: 'Kobe Heavyweight French Terry Hoodie 480gsm',
            quantity: 1,
            unitPrice: 89.00,
            totalPrice: 89.00,
          },
          {
            productId: 'prod_acc_002',
            productName: 'Nomad RFID-Blocking Slim Leather Cardholder',
            quantity: 1,
            unitPrice: 44.00,
            totalPrice: 44.00,
          }
        ]
      }
    }
  });

  await prisma.event.create({
    data: {
      customerId: customer5.id,
      sessionId: 'sess_amara_order_505',
      cartId: cart5.id,
      type: 'ORDER_CREATED',
      metadata: JSON.stringify({ orderId: order1.id, orderNumber: order1.orderNumber, total: 403.91 }),
      createdAt: new Date(Date.now() - 118 * 60 * 1000),
    }
  });

  console.log('✅ Seeded 5 comprehensive scenarios with active, abandoned, recovered, and converted carts.');
  console.log('✨ Seed complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
