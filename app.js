/* ==========================================================================
   CAZZY Interactive Storefront Logic
   - All Phone Cases & AirPods Cases carry an automatic 20% discount
   - Multi-product styled photos are separated into individual single products
   - Every image from the imported CAZZY catalog (cazzy-01 .. cazzy-50) is featured
   ========================================================================== */

const PHONE_MODELS = [
  'iPhone 16 Pro Max',
  'iPhone 16 Pro',
  'iPhone 15 Pro Max',
  'iPhone 15 Pro',
  'iPhone 14 Pro'
];

const AIRPODS_MODELS = ['AirPods Pro (2nd Gen)', 'AirPods Pro (1st Gen)', 'AirPods 4'];
const WALLET_MODELS = ['MagSafe Magnetic Fit (3 Cards)', 'Slim Pocket Edition'];

const PRODUCTS = [
  // ==================== PHONE CASES (20% OFF ALL CASE MODELS) ====================
  {
    id: 'denim-mirror-case',
    title: 'Côte d’Azur Denim Mirror Case',
    subtitle: 'Distressed blue denim, saddle-leather pocket, hinged gold vanity mirror & star studs.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 98,
    price: 78,
    discountPercent: 20,
    badge: '20% Off · Signature Hero',
    image: './images/catalog/cazzy-23.jpg',
    swatches: ['#34506E', '#7C4D30', '#C5A467'],
    description:
      'Cut from vintage-washed blue denim with contrast saddle-stitching, recessed metallic star studs, a pebbled saddle-brown leather pocket with hinged champagne-gold mirror, and detachable enamel charms.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'denim-star-solo-case',
    title: 'Riviera Denim Metallic-Star Phone Case',
    subtitle: 'Washed blue denim with silver star rivets, puffy leather star & KM charms.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 92,
    price: 74,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-21.jpg',
    swatches: ['#3E5E82', '#1C1C1E', '#C5A467'],
    description:
      'Textured medium-wash denim finished with metallic star embellishments, black bumper trim, knotted wrist loop, puffy stitched star charm, and initial tags.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'sage-houndstooth-phone',
    title: 'Botanical Sage Houndstooth Phone Case',
    subtitle: 'Woven sage-check textile with sculpted gold rosette emblem & EM pom-pom strap.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 88,
    price: 70,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Phone Case Only',
    image: './images/catalog/cazzy-19.jpg',
    swatches: ['#6B7355', '#4E563B', '#C5A467'],
    description:
      'Woven Parisian houndstooth phone case topped with a sculpted champagne-gold rosette stud, brown leather loop, faux-fur pom-pom, and clover initial charms.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'ivory-saddle-phone',
    title: 'Warm Ivory Leather Phone Case',
    subtitle: 'Cream pebbled leather with gold camera bezel, saddle strap & AS coffee charms.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 90,
    price: 72,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Phone Case Only',
    image: './images/catalog/cazzy-35.jpg',
    swatches: ['#FAF7F2', '#7C4D30', '#C5A467'],
    description:
      'Sun-drenched warm ivory leather case featuring a champagne-gold raised camera rim, detachable saddle-brown wrist lanyard, star tag, and espresso cup enamel charm.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'bordeaux-bezel-phone',
    title: 'Bordeaux Pebbled Gold-Bezel Phone Case',
    subtitle: 'Deep wine pebbled calfskin with champagne-gold frame & EM cherry wrist strap.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 92,
    price: 74,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Phone Case Only',
    image: './images/catalog/cazzy-40.jpg',
    swatches: ['#582329', '#C5A467', '#EFECE6'],
    description:
      'Rich burgundy pebbled leather case with embossed CAZZY signature, champagne-gold camera bezel, matching wrist strap, and enamel cherry & initial charms.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'crimson-heart-wrist-phone',
    title: 'Crimson Plush-Heart Phone Case',
    subtitle: 'Textured cherry-red case with sculpted bouclé heart & burgundy charm strap.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 86,
    price: 69,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-16.jpg',
    swatches: ['#8A1C26', '#C5A467', '#F2E8E5'],
    description:
      'Tactile crimson case accented with a plush bouclé heart emblem, gold dual-clasp wrist loop, and delicate hanging cherry & initial charms.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'crimson-top-handle-phone',
    title: 'Crimson Top-Handle Heart Phone Case',
    subtitle: 'Dual-handle handbag-style crimson case with bouclé heart & woven CAZZY label.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 95,
    price: 76,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Top-Handle Phone Case Only',
    image: './images/catalog/cazzy-30.jpg',
    swatches: ['#8A1C26', '#C5A467', '#FAF7F2'],
    description:
      'Carry your phone like a miniature evening clutch. Features a rigid arched leather top handle with gold hardware, lower wrist lanyard, plush heart, and cherry charms.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'plum-polkadot-phone',
    title: 'Plum Polka-Dot Clear Phone Case',
    subtitle: 'Clear MagSafe frame with plum polka-dot card back & plush mushroom charm.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 80,
    price: 64,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Polka-Dot Phone Case Only',
    image: './images/catalog/cazzy-30.jpg',
    swatches: ['#592E3A', '#B889B3', '#C48A5A'],
    description:
      'Crystal-clear protective case backed with a plum-and-lilac polka-dot finish, caramel leather wrist cord, and playful plush mushroom & cherry charms.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'starlight-clear-phone',
    title: 'Étoile Starlight Clear Phone Case',
    subtitle: 'Porcelain star-print MagSafe case with white puffy leather star & MN charms.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 88,
    price: 70,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Starlight Phone Case Only',
    image: './images/catalog/cazzy-27.jpg',
    swatches: ['#F6F4EF', '#C5A467', '#436B74'],
    description:
      'Playful Parisian minimalism in crisp porcelain dotted with metallic stars, anchored by a detachable white wrist cord, knotted ball, and puffy stitched star charm.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'camel-corduroy-phone',
    title: 'Camel Corduroy Plush-Heart Phone Case',
    subtitle: 'Warm ribbed corduroy with burgundy heart appliqué, pom-pom & EN charms.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 85,
    price: 68,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-25.jpg',
    swatches: ['#A86E44', '#581D24', '#C5A467'],
    description:
      'Cozy caramel ribbed corduroy paired with a deep wine plush heart, tan leather wrist loop, fluffy pom-pom, and champagne-gold initial charms.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'camel-corduroy-paired-phone',
    title: 'Camel Corduroy Heart Case (Saddle Pairing)',
    subtitle: 'Ribbed camel corduroy case styled with saddle-stitching & gold initial charms.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 85,
    price: 68,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Corduroy Phone Case Only',
    image: './images/catalog/cazzy-46.jpg',
    swatches: ['#A86E44', '#581D24', '#7C4D30'],
    description:
      'Individual camel corduroy plush-heart phone case photographed alongside our saddle cardholder—add the phone case separately here.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'bordeaux-tweed-bow-phone',
    title: 'Bordeaux Tweed & Gold Bow Phone Case',
    subtitle: 'Bouclé check tweed with sculpted gold ribbon bow, plush bear & EM charms.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 90,
    price: 72,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-26.jpg',
    swatches: ['#5A2229', '#EADFD5', '#C5A467'],
    description:
      'Chanel-inspired bordeaux and ivory woven bouclé tweed accented with a metallic champagne-gold bow, cream teddy bear charm, and burgundy leather wrist loop.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'bordeaux-tweed-marble-phone',
    title: 'Bordeaux Tweed Bow Case (Marble Edit)',
    subtitle: 'Woven burgundy tweed phone case with bear & EM charms (shown with matching wallet).',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 90,
    price: 72,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Tweed Phone Case Only',
    image: './images/catalog/cazzy-43.jpg',
    swatches: ['#5A2229', '#EADFD5', '#C5A467'],
    description:
      'Separate single-item listing for the Bordeaux Tweed & Gold Bow Phone Case featured in our travertine marble flatlay.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'cognac-suede-horse-phone',
    title: 'Cognac Suede Equestrian Phone Case',
    subtitle: 'Velvety cognac suede with gold horse emblem, pom-pom & SA coffee charms.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 92,
    price: 74,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-22.jpg',
    swatches: ['#8C5630', '#C5A467', '#5E3B23'],
    description:
      'Buttery saddle-cognac suede topped with a miniature golden equestrian crest, matching saddle wrist strap, pom-pom, and espresso cup charm.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'dachshund-patchwork-phone',
    title: 'Dachshund Patchwork Leather Phone Case',
    subtitle: 'Colorblock wood & espresso leather with embroidered dachshund & plush charm.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 90,
    price: 72,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-18.jpg',
    swatches: ['#633D29', '#C7B8A5', '#8A1C26'],
    description:
      'Collector patchwork leather phone case featuring a striped-sweater dachshund embroidery, chocolate wrist strap, and winter plush charm.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'brown-plaid-flower-phone',
    title: 'Espresso Plaid Puff-Flower Phone Case',
    subtitle: 'Chocolate check textile with polka-dot puff flower & matching scrunchie strap.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 84,
    price: 67,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-20.jpg',
    swatches: ['#4B3527', '#D6CFC7', '#C5A467'],
    description:
      'Cozy autumn check case crowned with a dimensional polka-dot flower cushion, detachable pleated scrunchie wrist strap, and AKE gold charms.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'slate-gingham-flower-phone',
    title: 'Slate Gingham Puff-Flower Phone Case',
    subtitle: 'Dusty-blue gingham check with puffed center flower & scrunchie wrist strap.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 84,
    price: 67,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Gingham Phone Case Only',
    image: './images/catalog/cazzy-42.jpg',
    swatches: ['#4F707A', '#FAF7F2', '#C5A467'],
    description:
      'Crisp slate-blue and cream gingham phone case featuring a puffed gingham blossom, matching scrunchie wrist band, and SM smiley charms.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'olive-quilted-bear-phone',
    title: 'Olive Quilted Teddy-Bear Phone Case',
    subtitle: 'Diamond-quilted moss nylon with cognac camera frame, embroidered bear & pom-pom.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 88,
    price: 70,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Quilted Phone Case Only',
    image: './images/catalog/cazzy-39.jpg',
    swatches: ['#636947', '#8C5630', '#C5A467'],
    description:
      'Plush diamond-quilted olive case trimmed with a cognac bezel, embroidered scarf teddy bear, saddle wrist loop, and oversized pom-pom.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'midnight-navy-phone',
    title: 'Midnight Navy Calfskin Phone Case',
    subtitle: 'Smooth deep-indigo calfskin with brushed metallic bezel & braided EB strap.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 92,
    price: 74,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Navy Phone Case Only',
    image: './images/catalog/cazzy-32.jpg',
    swatches: ['#1F334D', '#B9A88F', '#8F5027'],
    description:
      'Architectural midnight-navy leather case with brushed champagne-silver camera surround and hand-braided monogram strap.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'noir-pebbled-phone',
    title: 'Noir Pebbled Calfskin Phone Case',
    subtitle: 'Full-grain charcoal pebbled leather with knotted paracord & compass strap.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 90,
    price: 72,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Noir Phone Case Only',
    image: './images/catalog/cazzy-31.jpg',
    swatches: ['#1F1E1E', '#62686D', '#A7A9AC'],
    description:
      'Supple black pebbled calfskin engineered for tactile grip, finished with tonal CAZZY debossing and a braided paracord compass strap.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'forest-matte-phone',
    title: 'Atelier Forest Matte Phone Case',
    subtitle: 'Deep botanical green matte case with brushed metal frame & CM alpine strap.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 88,
    price: 70,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Forest Phone Case Only',
    image: './images/catalog/cazzy-34.jpg',
    swatches: ['#29403A', '#6F706D', '#B6B4AE'],
    description:
      'Velvety matte forest casing with raised brushed-aluminum camera protection and woven alpine cord charm strap.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'espresso-pebbled-phone',
    title: 'Espresso Pebbled Calfskin Phone Case',
    subtitle: 'Rich dark-roast pebbled leather with tonal wrist loop & AT lightning charms.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 88,
    price: 70,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Espresso Phone Case Only',
    image: './images/catalog/cazzy-33.jpg',
    swatches: ['#3A2C25', '#1B1B1D', '#5B504A'],
    description:
      'Deep espresso pebbled leather case accented with matte gunmetal hardware and tonal leather charm strap.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'vintage-romance-phone',
    title: 'Vintage “Romance” Postcard Phone Case',
    subtitle: 'Sepia Parisian postcard & botanical stamp artwork on warm cream frame.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 82,
    price: 66,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-01.jpg',
    swatches: ['#E6D8C5', '#6E4C3E', '#2A221E'],
    description:
      'Editorial illustration inspired by vintage European love letters and archival botanicals, framed in protective ivory bumper edges.',
    deviceOptions: PHONE_MODELS
  },
  {
    id: 'botanical-meadow-phone',
    title: 'Botanical Meadow Floral Phone Case',
    subtitle: 'Pressed wildflower & sage herbarium print crafted to pair with washed denim.',
    category: 'phone',
    categoryLabel: 'Phone Cases',
    originalPrice: 82,
    price: 66,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-03.jpg',
    swatches: ['#EAE3D2', '#6B7C59', '#34506E'],
    description:
      'Delicate countryside botanical illustration in muted olive, cream, and indigo tones—effortless next to sun-faded denim.',
    deviceOptions: PHONE_MODELS
  },

  // ==================== AIRPODS CASES (20% OFF ALL CASE MODELS) ====================
  {
    id: 'denim-star-airpods',
    title: 'Riviera Washed Denim Star AirPods Case',
    subtitle: 'Distressed blue denim shell with metallic star rivets & turquoise beaded charm strap.',
    category: 'airpods',
    categoryLabel: 'AirPods Cases',
    originalPrice: 68,
    price: 54,
    discountPercent: 20,
    badge: '20% Off · Signature Denim',
    image: './images/catalog/cazzy-15.jpg',
    swatches: ['#3E5E82', '#4D8E9B', '#C5A467'],
    description:
      'Crafted from distressed indigo denim with contrast cream stitching, tiny silver stars, woven CAZZY side tab, and a coastal turquoise beaded charm chain.',
    deviceOptions: AIRPODS_MODELS
  },
  {
    id: 'dachshund-denim-airpods',
    title: 'Dachshund Embroidered Denim AirPods Pouch',
    subtitle: 'Deep indigo denim snap pouch with embroidered dachshund & playful beaded strap.',
    category: 'airpods',
    categoryLabel: 'AirPods Cases',
    originalPrice: 70,
    price: 56,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · Denim AirPods Pouch Only',
    image: './images/catalog/cazzy-24.jpg',
    swatches: ['#1F314D', '#9B462D', '#E8C547'],
    description:
      'Mini flap AirPods pouch in dark raw denim embroidered with our signature festive dachshund motif, finished with a colorful beaded bear & star strap.',
    deviceOptions: AIRPODS_MODELS
  },
  {
    id: 'sage-gingham-airpods',
    title: 'Sage Gingham & Gold Rosette AirPods Case',
    subtitle: 'Woven sage-check shell with gold rose stud, pom-pom & saddle leather wrist strap.',
    category: 'airpods',
    categoryLabel: 'AirPods Cases',
    originalPrice: 65,
    price: 52,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-14.jpg',
    swatches: ['#6B7355', '#8C5630', '#C5A467'],
    description:
      'Tailored sage-and-cream check AirPods case featuring a miniature champagne-gold rosette, caramel leather wrist strap, pom-pom, and coffee cup charm.',
    deviceOptions: AIRPODS_MODELS
  },
  {
    id: 'camel-corduroy-airpods',
    title: 'Camel Corduroy Plush-Heart AirPods Case',
    subtitle: 'Soft caramel corduroy shell with wine plush heart, pom-pom & ME charms.',
    category: 'airpods',
    categoryLabel: 'AirPods Cases',
    originalPrice: 62,
    price: 50,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-09.jpg',
    swatches: ['#A86E44', '#581D24', '#C5A467'],
    description:
      'Tactile ribbed camel corduroy AirPods case topped with a deep bordeaux plush heart, leather wrist loop, fluffy pom-pom, and gold bell charm.',
    deviceOptions: AIRPODS_MODELS
  },
  {
    id: 'bordeaux-tweed-airpods',
    title: 'Bordeaux Tweed & Gold Bow AirPods Case',
    subtitle: 'Woven bouclé AirPods shell with metallic gold bow, plush bear & cherry charms.',
    category: 'airpods',
    categoryLabel: 'AirPods Cases',
    originalPrice: 65,
    price: 52,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-10.jpg',
    swatches: ['#5A2229', '#EADFD5', '#C5A467'],
    description:
      'Miniature couture tweed AirPods case finished with a sculpted champagne-gold bow, cream teddy bear charm, cherry tag, and bordeaux strap.',
    deviceOptions: AIRPODS_MODELS
  },
  {
    id: 'gingham-crimson-airpods',
    title: 'Gingham & Cherry Lacquer AirPods Case',
    subtitle: 'Gloss bordeaux AirPods shell with gingham cap, pastry charm & woven ribbon.',
    category: 'airpods',
    categoryLabel: 'AirPods Cases',
    originalPrice: 62,
    price: 50,
    discountPercent: 20,
    badge: '20% Off',
    pieceNote: 'Single Piece · AirPods Case Only',
    image: './images/catalog/cazzy-48.jpg',
    swatches: ['#7D1B24', '#F3D7D9', '#C5A467'],
    description:
      'High-gloss bordeaux AirPods shell crowned with a blush gingham lid, woven ribbon label, and miniature cupcake enamel charm.',
    deviceOptions: AIRPODS_MODELS
  },
  {
    id: 'corduroy-mushroom-airpods',
    title: 'Colorblock Corduroy Mushroom AirPods Pouch',
    subtitle: 'Camel & olive patchwork corduroy pouch with mushroom embroidery & ES beaded strap.',
    category: 'airpods',
    categoryLabel: 'AirPods Cases',
    originalPrice: 66,
    price: 53,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-29.jpg',
    swatches: ['#A86E44', '#55613E', '#C5A467'],
    description:
      'Two-tone sage and caramel corduroy mini pouch featuring an embroidered woodland mushroom, golden clover charm, and earthy stone-beaded strap.',
    deviceOptions: AIRPODS_MODELS
  },
  {
    id: 'midnight-navy-airpods',
    title: 'Midnight Navy Leather AirPods Case',
    subtitle: 'Smooth navy calfskin shell with brushed carabiner clasp & braided EB charm cord.',
    category: 'airpods',
    categoryLabel: 'AirPods Cases',
    originalPrice: 64,
    price: 51,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-12.jpg',
    swatches: ['#1F334D', '#8F969C', '#B9A88F'],
    description:
      'Sleek midnight-navy calfskin AirPods protector equipped with a heavy-duty brushed oval carabiner and hand-braided monogram charm loop.',
    deviceOptions: AIRPODS_MODELS
  },
  {
    id: 'forest-matte-airpods',
    title: 'Atelier Forest Matte AirPods Case',
    subtitle: 'Botanical green matte shell with brushed carabiner & alpine CM charm cord.',
    category: 'airpods',
    categoryLabel: 'AirPods Cases',
    originalPrice: 64,
    price: 51,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-13.jpg',
    swatches: ['#29403A', '#8F969C', '#4D5552'],
    description:
      'Matte forest-green protective AirPods shell accented with knotted paracord, mountain emblem, and brushed silver initial beads.',
    deviceOptions: AIRPODS_MODELS
  },
  {
    id: 'obsidian-pebbled-airpods',
    title: 'Obsidian Pebbled Leather AirPods Case',
    subtitle: 'Grained black leather shell with gunmetal clip, paracord & compass charm.',
    category: 'airpods',
    categoryLabel: 'AirPods Cases',
    originalPrice: 64,
    price: 51,
    discountPercent: 20,
    badge: '20% Off',
    image: './images/catalog/cazzy-17.jpg',
    swatches: ['#1B1B1D', '#525558', '#A7A9AC'],
    description:
      'Full-grain black pebbled leather AirPods shell complete with matte gunmetal clasp, braided paracord strap, and compass charm.',
    deviceOptions: AIRPODS_MODELS
  },

  // ==================== WALLETS & CARDHOLDERS (SEPARATED INDIVIDUAL ITEMS) ====================
  {
    id: 'saddle-mirror-cardholder',
    title: 'Saddle Leather Vanity Mirror Cardholder',
    subtitle: 'Full-grain saddle MagSafe wallet with hinged brushed gold mirror & EM cherry charms.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 85,
    badge: 'Mirror Edition',
    image: './images/catalog/cazzy-05.jpg',
    swatches: ['#8C5630', '#C5A467', '#8A1C26'],
    description:
      'Signature saddle-brown pebbled leather MagSafe cardholder integrating a precision-hinged champagne-gold vanity mirror and clip-on cherry & initial charm ring.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'atelier-saddle-cardholder',
    title: 'Atelier Saddle-Brown MagSafe Cardholder',
    subtitle: 'Smooth vegetable-tanned saddle leather wallet with gold foil CAZZY stamp.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 75,
    badge: 'Bestseller',
    pieceNote: 'Single Piece · Cardholder Only',
    image: './images/catalog/cazzy-35.jpg',
    swatches: ['#7C4D30', '#C5A467'],
    description:
      'Architectural 3-card MagSafe wallet in burnished saddle-brown leather, photographed alongside our ivory phone case—available here individually.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'cream-pebbled-cardholder',
    title: 'Warm Cream Pebbled MagSafe Cardholder',
    subtitle: 'Soft ivory pebbled leather 3-card wallet with champagne-gold CAZZY stamp.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 75,
    badge: 'Signature Shade',
    pieceNote: 'Single Piece · Cream Cardholder Only',
    image: './images/catalog/cazzy-40.jpg',
    swatches: ['#EFECE6', '#C5A467'],
    description:
      'Supple warm-cream pebbled leather cardholder that snaps onto any MagSafe case or slides effortlessly into an evening clutch.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'bordeaux-pebbled-cardholder',
    title: 'Bordeaux Pebbled Leather Cardholder',
    subtitle: 'Deep wine grained leather cardholder with crisp gold-foil CAZZY monogram.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 75,
    badge: 'Bordeaux Edit',
    pieceNote: 'Single Piece · Bordeaux Cardholder Only',
    image: './images/catalog/cazzy-04.jpg',
    swatches: ['#582329', '#C5A467'],
    description:
      'Rich bordeaux pebbled leather cardholder featured in our courtyard lifestyle look—listed separately as a single everyday-carry piece.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'bordeaux-ring-cardholder',
    title: 'Bordeaux MagSafe Ring-Stand Cardholder',
    subtitle: 'Fine-grain bordeaux wallet with integrated circular MagSafe alignment ring.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 78,
    badge: 'Ring Edition',
    pieceNote: 'Single Piece · Bordeaux Ring Wallet Only',
    image: './images/catalog/cazzy-06.jpg',
    swatches: ['#582329', '#C5A467'],
    description:
      'Sculpted bordeaux calfskin MagSafe cardholder featuring precision raised ring stitching for reinforced magnetic lock.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'ivory-ring-cardholder',
    title: 'Warm Ivory MagSafe Ring-Stand Cardholder',
    subtitle: 'Porcelain-ivory fine-grain wallet with integrated circular MagSafe stitching.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 78,
    badge: 'Ring Edition',
    pieceNote: 'Single Piece · Ivory Ring Wallet Only',
    image: './images/catalog/cazzy-06.jpg',
    swatches: ['#EFECE6', '#C5A467'],
    description:
      'Warm cream-ivory MagSafe ring cardholder from our travertine still-life duo, offered separately for light monochrome carry.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'olive-pebbled-cardholder',
    title: 'Olive Pebbled Leather MagSafe Cardholder',
    subtitle: 'Earthy olive-green grained leather wallet with tonal embossed CAZZY logo.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 72,
    badge: 'Botanical Shade',
    pieceNote: 'Single Piece · Olive Cardholder Only',
    image: './images/catalog/cazzy-36.jpg',
    swatches: ['#55613E', '#C5A467'],
    description:
      'Matte olive pebbled cardholder paired in our Parisian market still life—available individually to complement sage and camel cases.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'teal-slate-cardholder',
    title: 'Sea-Teal Smooth Leather Cardholder',
    subtitle: 'Dusty teal-slate leather MagSafe wallet with tonal debossed CAZZY emblem.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 72,
    badge: 'Riviera Shade',
    pieceNote: 'Single Piece · Teal Cardholder Only',
    image: './images/catalog/cazzy-27.jpg',
    swatches: ['#436B74', '#34506E'],
    description:
      'Smooth sea-teal leather cardholder photographed alongside our Étoile Starlight & Denim Star cases—sold individually.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'cognac-thumb-cardholder',
    title: 'Cognac Saddle Thumb-Slot Cardholder',
    subtitle: 'Burnished cognac leather wallet with center thumb-slide cutout & gold stamp.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 76,
    badge: 'Heritage Cut',
    pieceNote: 'Single Piece · Cognac Cardholder Only',
    image: './images/catalog/cazzy-32.jpg',
    swatches: ['#8F5027', '#C5A467'],
    description:
      'Heritage-cut saddle cognac wallet featuring an easy-access center thumb aperture and contrast perimeter stitching.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'slate-grey-cardholder',
    title: 'Slate-Grey Smooth MagSafe Cardholder',
    subtitle: 'Cool architectural slate-grey calfskin cardholder with tonal CAZZY mark.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 72,
    badge: 'Monochrome',
    pieceNote: 'Single Piece · Slate Cardholder Only',
    image: './images/catalog/cazzy-31.jpg',
    swatches: ['#62686D', '#1F1E1E'],
    description:
      'Clean matte slate-grey leather MagSafe cardholder separated from our Noir & Slate carry composition.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'pewter-pebbled-cardholder',
    title: 'Pewter Pebbled MagSafe Cardholder',
    subtitle: 'Warm stone-pewter grained leather wallet with tonal debossed signature.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 72,
    badge: 'Atelier Shade',
    pieceNote: 'Single Piece · Pewter Cardholder Only',
    image: './images/catalog/cazzy-34.jpg',
    swatches: ['#6F706D', '#29403A'],
    description:
      'Full-grain pewter pebbled cardholder that pairs effortlessly with Forest Matte or Denim cases.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'obsidian-matte-cardholder',
    title: 'Matte Obsidian MagSafe Cardholder',
    subtitle: 'Deep matte-black smooth leather 3-card wallet with tonal CAZZY stamp.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 74,
    badge: 'Core Essential',
    pieceNote: 'Single Piece · Obsidian Cardholder Only',
    image: './images/catalog/cazzy-33.jpg',
    swatches: ['#1B1B1D', '#3A2C25'],
    description:
      'Minimalist jet-black calfskin cardholder photographed beside our Espresso case—available as a single item.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'obsidian-stitch-cardholder',
    title: 'Obsidian Stitch-Trim Pocket Cardholder',
    subtitle: 'Top-stitched black grained leather wallet with stepped front card slot.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 76,
    badge: 'Tailored Slot',
    pieceNote: 'Single Piece · Black Stitch Wallet Only',
    image: './images/catalog/cazzy-08.jpg',
    swatches: ['#1B1B1D', '#8F969C'],
    description:
      'Architectural pocket cardholder in black grained leather with contrast grey top-pocket edge from our three-wallet slate study.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'navy-stitch-cardholder',
    title: 'Midnight Navy Stitch-Trim Cardholder',
    subtitle: 'Deep navy grained leather cardholder with stepped quick-access front pocket.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 76,
    badge: 'Tailored Slot',
    pieceNote: 'Single Piece · Navy Stitch Wallet Only',
    image: './images/catalog/cazzy-08.jpg',
    swatches: ['#1F334D', '#8F969C'],
    description:
      'Tailored midnight-navy leather cardholder featuring fine perimeter stitching and stepped quick-draw slot.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'forest-stitch-cardholder',
    title: 'Forest Green Stitch-Trim Cardholder',
    subtitle: 'Botanical deep-green grained leather wallet with architectural card pocket.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 76,
    badge: 'Tailored Slot',
    pieceNote: 'Single Piece · Forest Stitch Wallet Only',
    image: './images/catalog/cazzy-08.jpg',
    swatches: ['#29403A', '#8F969C'],
    description:
      'Rich forest-green grained leather cardholder from our walnut & slate trio—sold separately here.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'olive-twin-cardholder',
    title: 'Olive Slim Leather Cardholder',
    subtitle: 'Supple olive-moss smooth leather cardholder from our Quilted Bear edit.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 70,
    badge: 'Slim Carry',
    pieceNote: 'Single Piece · Olive Slim Wallet Only',
    image: './images/catalog/cazzy-39.jpg',
    swatches: ['#636947', '#8C5630'],
    description:
      'Ultra-thin olive leather cardholder engineered to sit flush on quilted and matte cases.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'slate-smooth-cardholder',
    title: 'Dusty-Blue Smooth MagSafe Cardholder',
    subtitle: 'Cool dusty-teal calfskin cardholder paired in our Slate Gingham edit.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 72,
    badge: 'Gingham Match',
    pieceNote: 'Single Piece · Dusty-Blue Wallet Only',
    image: './images/catalog/cazzy-42.jpg',
    swatches: ['#4F707A', '#FAF7F2'],
    description:
      'Smooth dusty-teal cardholder crafted to match our Slate Gingham Puff-Flower Phone Case.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'bordeaux-smooth-cardholder',
    title: 'Bordeaux Smooth Saddle-Trim Cardholder',
    subtitle: 'Structured wine-burgundy leather cardholder with stepped top card pocket.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 74,
    badge: 'Tweed Match',
    pieceNote: 'Single Piece · Bordeaux Wallet Only',
    image: './images/catalog/cazzy-43.jpg',
    swatches: ['#5A2229', '#C5A467'],
    description:
      'Structured wine-burgundy cardholder featured in our Bordeaux Tweed marble flatlay—sold individually.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'burnished-saddle-cardholder',
    title: 'Burnished Saddle MagSafe Cardholder',
    subtitle: 'Warm cognac-saddle leather cardholder from our Camel Corduroy pairing.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 74,
    badge: 'Corduroy Match',
    pieceNote: 'Single Piece · Saddle Wallet Only',
    image: './images/catalog/cazzy-46.jpg',
    swatches: ['#8C5630', '#A86E44'],
    description:
      'Warm saddle-cognac MagSafe wallet photographed alongside our Camel Corduroy Plush-Heart Case.',
    deviceOptions: WALLET_MODELS
  },
  {
    id: 'palette-pebbled-cardholder',
    title: 'Signature Pebbled MagSafe Cardholder (5 Shades)',
    subtitle: 'Choose from Bordeaux, Olive, Saddle Brown, Teal Slate, or Warm Ivory.',
    category: 'wallet',
    categoryLabel: 'Cardholders',
    price: 75,
    badge: '5 Colorways',
    image: './images/catalog/cazzy-11.jpg',
    swatches: ['#582329', '#55613E', '#8C5630', '#436B74', '#EFECE6'],
    description:
      'Our iconic 3-card pebbled leather MagSafe wallet with gold-foil CAZZY emblem—select your preferred colorway in the fit menu.',
    deviceOptions: [
      'Bordeaux Pebbled (3 Cards)',
      'Olive Pebbled (3 Cards)',
      'Saddle Brown Pebbled (3 Cards)',
      'Teal Slate Pebbled (3 Cards)',
      'Warm Ivory Pebbled (3 Cards)'
    ]
  }
];

const CRAFT_PILLARS = [
  {
    id: 'denim-leather',
    title: 'Denim & Leather Textures',
    tag: 'Signature Materials',
    image: './images/catalog/cazzy-23.jpg',
    zoomMirror: false,
    captionLabel: 'Material Study 01',
    captionTitle: 'Washed Blue Denim & Full-Grain Saddle Leather',
    text: 'Sun-faded indigo denim meets supple, vegetable-tanned saddle leather with contrast topstitching that softens into a rich patina over time.'
  },
  {
    id: 'gold-mirror',
    title: 'Built-in Gold Mirror',
    tag: 'Concealed Vanity',
    image: './images/catalog/cazzy-05.jpg',
    zoomMirror: false,
    captionLabel: 'Signature Detail 02',
    captionTitle: 'Hinged Champagne-Gold Compact Mirror',
    text: 'Precision-recessed into our saddle-leather pocket sits a distortion-free mini vanity mirror framed in brushed champagne gold for effortless touch-ups.'
  },
  {
    id: 'gold-hardware',
    title: 'Matching Gold Hardware',
    tag: '18K Champagne Finish',
    image: './images/catalog/cazzy-35.jpg',
    zoomMirror: false,
    captionLabel: 'Hardware Finish 03',
    captionTitle: 'Custom-Cast Bezels, Clasps & Gold Foil Stamps',
    text: 'Every raised camera ring, swivel clasp, D-ring, and embossed CAZZY monogram shares the exact same warm satin champagne-gold finish.'
  },
  {
    id: 'star-charms',
    title: 'Detachable Star & Chain Charms',
    tag: 'Mix & Match',
    image: './images/catalog/cazzy-15.jpg',
    zoomMirror: false,
    captionLabel: 'Modular Styling 04',
    captionTitle: 'Metallic Star Studs & Hanging Chain Charms',
    text: 'Clip on monogram initials, metallic stars, or delicate beaded & golden chain charms—and swap them freely between your Phone Case and AirPods Case.'
  }
];

const LOOKBOOK_ITEMS = [
  {
    image: './images/catalog/cazzy-38.jpg',
    kicker: 'Lookbook 01 · Atelier Capsule',
    title: 'The Full Wardrobe of Daily Carry'
  },
  {
    image: './images/catalog/cazzy-02.jpg',
    kicker: 'Lookbook 02 · Library Edit',
    title: 'Cream Leather Twin Silhouettes'
  },
  {
    image: './images/catalog/cazzy-07.jpg',
    kicker: 'Lookbook 03 · Riviera Sun',
    title: 'Denim Stars by the Poolside'
  },
  {
    image: './images/catalog/cazzy-45.jpg',
    kicker: 'Lookbook 04 · Market Morning',
    title: 'Botanical Houndstooth Trio'
  },
  {
    image: './images/catalog/cazzy-47.jpg',
    kicker: 'Lookbook 05 · Macro Detail',
    title: 'Denim, Saddle & Gold Mirror'
  },
  {
    image: './images/catalog/cazzy-49.jpg',
    kicker: 'Lookbook 06 · Denim & Teal',
    title: 'Starlight & Dachshund Charms'
  },
  {
    image: './images/catalog/cazzy-41.jpg',
    kicker: 'Lookbook 07 · Autumn Corduroy',
    title: 'Woodland Mushroom Mini Pouch'
  },
  {
    image: './images/catalog/cazzy-37.jpg',
    kicker: 'Lookbook 08 · Courtyard Moss',
    title: 'Bordeaux Heart & Mary Janes'
  },
  {
    image: './images/catalog/cazzy-50.jpg',
    kicker: 'Lookbook 09 · Café Terrace',
    title: 'Bordeaux Carry & Travel Tumbler'
  },
  {
    image: './images/catalog/cazzy-44.jpg',
    kicker: 'Lookbook 10 · Campaign Muse',
    title: 'Golden Hour Rosette & Chain'
  },
  {
    image: './images/catalog/cazzy-48.jpg',
    kicker: 'Lookbook 11 · Travertine Edit',
    title: 'Crimson Heart & Polka-Dot Study'
  },
  {
    image: './images/catalog/cazzy-01.jpg',
    kicker: 'Lookbook 12 · Evening Library',
    title: 'Vintage Romance Postcard Case'
  }
];

const state = {
  activeCategory: 'all',
  bag: [
    {
      productId: 'denim-mirror-case',
      variant: 'iPhone 16 Pro',
      initials: 'C.Z',
      qty: 1
    }
  ],
  modalProductId: null
};

// DOM References
const productsGrid = document.getElementById('productsGrid');
const lookbookGrid = document.getElementById('lookbookGrid');
const filterPills = document.querySelectorAll('.filter-pill');
const trioTriggers = document.querySelectorAll('[data-filter-jump]');
const craftPillarList = document.getElementById('craftPillarList');
const craftVisualFrame = document.getElementById('craftVisualFrame');
const craftVisualImg = document.getElementById('craftVisualImg');
const craftCaptionLabel = document.getElementById('craftCaptionLabel');
const craftCaptionTitle = document.getElementById('craftCaptionTitle');

const bagDrawer = document.getElementById('bagDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const openBagBtn = document.getElementById('openBagBtn');
const closeBagBtn = document.getElementById('closeBagBtn');
const bagItemsContainer = document.getElementById('bagItemsContainer');
const bagCountBadge = document.getElementById('bagCountBadge');
const bagSubtotalEl = document.getElementById('bagSubtotal');
const bagDiscountRow = document.getElementById('bagDiscountRow');
const bagDiscountEl = document.getElementById('bagDiscount');
const bagTotalEl = document.getElementById('bagTotal');
const bagPromoBanner = document.getElementById('bagPromoBanner');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutNotice = document.getElementById('checkoutNotice');

const productModalBackdrop = document.getElementById('productModalBackdrop');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalImg = document.getElementById('modalImg');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalDesc = document.getElementById('modalDesc');
const modalDeviceSelect = document.getElementById('modalDeviceSelect');
const modalInitialsInput = document.getElementById('modalInitialsInput');
const modalAddBtn = document.getElementById('modalAddBtn');

const newsletterForm = document.getElementById('newsletterForm');
const newsletterEmail = document.getElementById('newsletterEmail');
const newsletterStatus = document.getElementById('newsletterStatus');

const siteHeader = document.getElementById('siteHeader');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

// Populate Filter Counts
function updateFilterCounts() {
  document.getElementById('countAll').textContent = PRODUCTS.length;
  document.getElementById('countPhone').textContent = PRODUCTS.filter((p) => p.category === 'phone').length;
  document.getElementById('countAirpods').textContent = PRODUCTS.filter((p) => p.category === 'airpods').length;
  document.getElementById('countWallet').textContent = PRODUCTS.filter((p) => p.category === 'wallet').length;
}

// Render Product Grid
function renderProducts() {
  const filtered =
    state.activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === state.activeCategory);

  productsGrid.innerHTML = filtered
    .map((product) => {
      const hasDiscount = Boolean(product.discountPercent && product.originalPrice);
      return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card__media">
          <img src="${product.image}" alt="${product.title}" loading="lazy" />
          <span class="product-card__badge ${hasDiscount ? 'product-card__badge--discount' : ''}">
            ${product.badge}
          </span>
          <button type="button" class="product-card__quick-view" data-quick-view="${product.id}">
            Inspect Piece
          </button>
        </div>
        <div class="product-card__body">
          <div class="product-card__meta-row">
            <span class="product-card__category">${product.categoryLabel}</span>
            <div class="product-card__swatches" aria-label="Colorways">
              ${product.swatches
                .map((hex) => `<span class="swatch" style="background-color:${hex}"></span>`)
                .join('')}
            </div>
          </div>
          ${product.pieceNote ? `<span class="product-card__piece-tag">${product.pieceNote}</span>` : ''}
          <h3 class="product-card__title">${product.title}</h3>
          <p class="product-card__subtitle">${product.subtitle}</p>
          <div class="product-card__footer">
            <div class="product-card__price">
              $${product.price}
              ${
                hasDiscount
                  ? `<span class="product-card__compare">$${product.originalPrice}</span><span class="product-card__discount-pill">−20%</span>`
                  : ''
              }
            </div>
            <button type="button" class="quick-add-btn" data-quick-add="${product.id}">
              Quick Add
            </button>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

// Render Lookbook Gallery
function renderLookbook() {
  lookbookGrid.innerHTML = LOOKBOOK_ITEMS.map(
    (tile) => `
      <article class="lookbook-tile">
        <img src="${tile.image}" alt="${tile.title}" loading="lazy" />
        <div class="lookbook-tile__overlay">
          <div class="lookbook-tile__kicker">${tile.kicker}</div>
          <h3 class="lookbook-tile__title">${tile.title}</h3>
        </div>
      </article>
    `
  ).join('');
}

// Render Craftsmanship Pillars
function renderCraftPillars(activeIndex = 0) {
  craftPillarList.innerHTML = CRAFT_PILLARS.map(
    (pillar, idx) => `
      <button
        type="button"
        class="craft-pillar ${idx === activeIndex ? 'is-active' : ''}"
        data-craft-index="${idx}"
      >
        <span class="craft-pillar__index">0${idx + 1}</span>
        <div>
          <h3 class="craft-pillar__title">${pillar.title}</h3>
          <p class="craft-pillar__text">${pillar.text}</p>
        </div>
        <span class="craft-pillar__tag">${pillar.tag}</span>
      </button>
    `
  ).join('');

  const active = CRAFT_PILLARS[activeIndex];
  craftVisualImg.src = active.image;
  craftVisualImg.alt = active.captionTitle;
  craftCaptionLabel.textContent = active.captionLabel;
  craftCaptionTitle.textContent = active.captionTitle;
  craftVisualFrame.classList.toggle('is-zoom-mirror', Boolean(active.zoomMirror));
}

// Bag Calculations & Rendering
function computeBagTotals() {
  let subtotal = 0;
  let totalItems = 0;
  const categories = new Set();

  state.bag.forEach((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.productId);
    if (!product) return;
    subtotal += product.price * entry.qty;
    totalItems += entry.qty;
    categories.add(product.category);
  });

  const hasCompleteTrio =
    categories.has('phone') && categories.has('airpods') && categories.has('wallet');
  const discount = hasCompleteTrio ? Math.round(subtotal * 0.15) : 0;
  const total = subtotal - discount;

  return { subtotal, discount, total, totalItems, hasCompleteTrio };
}

function renderBag() {
  const { subtotal, discount, total, totalItems, hasCompleteTrio } = computeBagTotals();

  bagCountBadge.textContent = totalItems;

  if (hasCompleteTrio) {
    bagPromoBanner.textContent =
      '20% Case Discount + 15% CAZZY Trio Privilege Applied! Complimentary charm engraving included.';
  } else {
    bagPromoBanner.textContent =
      '20% case discount applied. Pair a Phone Case, AirPods Case & Cardholder to unlock an extra 15% Set Privilege.';
  }

  if (state.bag.length === 0) {
    bagItemsContainer.innerHTML = `
      <div class="bag-empty">
        <p>Your CAZZY carry bag is currently empty.</p>
        <button type="button" class="btn-outline-gold" id="emptyBagExplore">Explore Single Pieces</button>
      </div>
    `;
    const exploreBtn = document.getElementById('emptyBagExplore');
    if (exploreBtn) {
      exploreBtn.addEventListener('click', () => {
        closeBag();
        document.getElementById('complete-the-set').scrollIntoView({ behavior: 'smooth' });
      });
    }
  } else {
    bagItemsContainer.innerHTML = state.bag
      .map((entry, idx) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return '';
        return `
          <div class="bag-item">
            <img class="bag-item__img" src="${product.image}" alt="${product.title}" />
            <div>
              <h4 class="bag-item__title">${product.title}</h4>
              <p class="bag-item__meta">
                ${entry.variant}${entry.initials ? ` · Charm: ${entry.initials}` : ''}
              </p>
              <div class="bag-item__row">
                <div class="qty-control">
                  <button type="button" data-qty-delta="-1" data-bag-idx="${idx}" aria-label="Decrease quantity">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-qty-delta="1" data-bag-idx="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <span>$${product.price * entry.qty}</span>
              </div>
              <button type="button" class="bag-remove" data-remove-idx="${idx}">Remove</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  bagSubtotalEl.textContent = `$${subtotal}`;
  bagDiscountRow.style.display = discount > 0 ? 'flex' : 'none';
  bagDiscountEl.textContent = `−$${discount}`;
  bagTotalEl.textContent = `$${total}`;
}

function addToBag(productId, variant, initials = '') {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const chosenVariant = variant || product.deviceOptions[0];
  const cleanInitials = initials.trim().toUpperCase().slice(0, 4);

  const existing = state.bag.find(
    (item) =>
      item.productId === productId &&
      item.variant === chosenVariant &&
      item.initials === cleanInitials
  );

  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      productId,
      variant: chosenVariant,
      initials: cleanInitials,
      qty: 1
    });
  }

  renderBag();
}

function openBag() {
  checkoutNotice.textContent = '';
  bagDrawer.classList.add('is-open');
  drawerBackdrop.classList.add('is-open');
  bagDrawer.setAttribute('aria-hidden', 'false');
}

function closeBag() {
  bagDrawer.classList.remove('is-open');
  drawerBackdrop.classList.remove('is-open');
  bagDrawer.setAttribute('aria-hidden', 'true');
}

// Product Quick-View Modal
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.modalProductId = productId;
  modalImg.src = product.image;
  modalImg.alt = product.title;
  modalCategory.textContent = product.pieceNote
    ? `${product.categoryLabel} · ${product.pieceNote}`
    : product.categoryLabel;
  modalTitle.textContent = product.title;
  modalPrice.textContent = product.discountPercent
    ? `$${product.price} (Was $${product.originalPrice} · 20% Off Case Model)`
    : `$${product.price}`;
  modalDesc.textContent = product.description;

  modalDeviceSelect.innerHTML = product.deviceOptions
    .map((opt) => `<option value="${opt}">${opt}</option>`)
    .join('');
  modalInitialsInput.value = '';

  productModalBackdrop.classList.add('is-open');
  productModalBackdrop.setAttribute('aria-hidden', 'false');
}

function closeProductModal() {
  productModalBackdrop.classList.remove('is-open');
  productModalBackdrop.setAttribute('aria-hidden', 'true');
  state.modalProductId = null;
}

// Category Selection Helper
function setCategory(category) {
  state.activeCategory = category;
  filterPills.forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.category === category);
  });
  renderProducts();
}

// Event Listeners
filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    setCategory(pill.dataset.category);
  });
});

trioTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    const cat = trigger.dataset.filterJump;
    setCategory(cat);
    document.getElementById('complete-the-set').scrollIntoView({ behavior: 'smooth' });
  });
});

craftPillarList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-craft-index]');
  if (!btn) return;
  renderCraftPillars(Number(btn.dataset.craftIndex));
});

productsGrid.addEventListener('click', (e) => {
  const quickAdd = e.target.closest('[data-quick-add]');
  if (quickAdd) {
    const id = quickAdd.dataset.quickAdd;
    addToBag(id);
    quickAdd.textContent = 'Added ✓';
    quickAdd.classList.add('is-added');
    setTimeout(() => {
      quickAdd.textContent = 'Quick Add';
      quickAdd.classList.remove('is-added');
    }, 1100);
    openBag();
    return;
  }

  const quickView = e.target.closest('[data-quick-view]');
  if (quickView) {
    openProductModal(quickView.dataset.quickView);
  }
});

bagItemsContainer.addEventListener('click', (e) => {
  const qtyBtn = e.target.closest('[data-qty-delta]');
  if (qtyBtn) {
    const idx = Number(qtyBtn.dataset.bagIdx);
    const delta = Number(qtyBtn.dataset.qtyDelta);
    state.bag[idx].qty += delta;
    if (state.bag[idx].qty <= 0) {
      state.bag.splice(idx, 1);
    }
    renderBag();
    return;
  }

  const removeBtn = e.target.closest('[data-remove-idx]');
  if (removeBtn) {
    const idx = Number(removeBtn.dataset.removeIdx);
    state.bag.splice(idx, 1);
    renderBag();
  }
});

openBagBtn.addEventListener('click', openBag);
closeBagBtn.addEventListener('click', closeBag);
drawerBackdrop.addEventListener('click', closeBag);

checkoutBtn.addEventListener('click', () => {
  if (state.bag.length === 0) {
    checkoutNotice.textContent = 'Add at least one CAZZY piece before checking out.';
    return;
  }
  checkoutNotice.textContent =
    'Atelier order reserved — 20% case savings & complimentary charm engraving included.';
});

closeModalBtn.addEventListener('click', closeProductModal);
productModalBackdrop.addEventListener('click', (e) => {
  if (e.target === productModalBackdrop) {
    closeProductModal();
  }
});

modalAddBtn.addEventListener('click', () => {
  if (!state.modalProductId) return;
  addToBag(state.modalProductId, modalDeviceSelect.value, modalInitialsInput.value);
  closeProductModal();
  openBag();
});

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = newsletterEmail.value.trim();
  if (!val) return;
  newsletterStatus.textContent = `Welcome to the CAZZY Club, ${val}. Your atelier welcome code: CAZZY10.`;
  newsletterEmail.value = '';
});

window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
});

mobileMenuBtn.addEventListener('click', () => {
  mobileNav.classList.toggle('is-open');
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('is-open');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeBag();
    closeProductModal();
  }
});

// Initialize
updateFilterCounts();
renderCraftPillars(0);
renderProducts();
renderLookbook();
renderBag();
