// Dish-specific high-resolution food photography for Aanch The Fire.
// An admin-uploaded custom image on a menu item always takes precedence over defaults.

const STUDIO_PHOTOS = {
  masalaDosa: '/images/dishes/masala-dosa.jpg',
  paneerTikka: '/images/dishes/paneer-tikka.jpg',
  shahiPaneer: '/images/dishes/shahi-paneer.jpg',
  dalMakhani: '/images/dishes/dal-makhani.jpg',
  hakkaNoodles: '/images/dishes/hakka-noodles.jpg',
  royalThali: '/images/dishes/royal-thali.jpg',
};

const commons = (filename) =>
  'https://commons.wikimedia.org/wiki/Special:FilePath/' +
  encodeURIComponent(filename) +
  '?width=800';

// Exact dish-level photographs keyed by normalized dish name so every dish on /#/order
// displays an accurate, distinct, high-resolution photograph.
const dishPhotos = {
  // Breakfast & South Indian — Dosas
  'plain dosa': commons('Plain Dosa from North India.jpg'),
  'masala dosa': STUDIO_PHOTOS.masalaDosa,
  'butter masala dosa': commons('Masala dosa 01.jpg'),
  'paneer dosa': commons('PANEER MASALA DOSA - Mini MADRAS 2026-05-03.jpg'),
  'butter paneer dosa': commons('Paneer dosa at Marksmen, Hazratganj, Lucknow (2025-08-02).jpg'),
  'paneer plain dosa': commons('Paneer Dosa- The Hyderabad Bandi style.jpg'),
  'aanch special dosa': commons('PLAIN DOSA - Mini Madras 2026-03-13.jpg'),
  'cheese dosa': commons('Cheese dosa.jpg'),
  'paneer cheese dosa': commons('Special Cheese Dosa.jpg'),
  'mysore plain dosa': commons('Mysore Masala Dosa 2026 01.jpg'),
  'mysore masala dosa': commons('Mysore masala dosa in Mysuru, July 2013.jpg'),
  'mysore paneer masala dosa': commons('Cheese mysore masala dosa.jpg'),

  // Idli & Vada
  'idli sambar': commons('Idli Sambar-Noida-UP-SP004.jpg'),
  'sambhar vada': commons('Aesthetic Medu Vadai.jpg'),
  'vada sambhar': commons('Uzhunnu vada.jpg'),

  // Uttapam
  'uttapam': commons('Uttapam dosa.jpg'),
  'masala uttapam': commons('Mini Uttappam.jpg'),
  'onion uttapam': commons('Onion Uttapam with butter.jpg'),
  'mix uttapam': commons('Mixed Uttapam.jpg'),
  'tomato uttapam': commons('Tomato uttapam.jpg'),
  'paneer veg uttapam': commons('Onion Uttapam.jpg'),

  // Classic Indian Breakfast
  'upma': commons('Rava Upma.jpg'),
  'dhokla': commons('Dhokla 6.jpg'),
  'sprouts': commons('Sprouted Moong Salad.JPG'),
  'poha': commons('Kanda Pohe.jpg'),
  'bread butter': commons('Toast with butter and honeycomb - Auckland, New Zealand.jpg'),

  // Sandwiches
  'sandwich veg': commons('Vegetable Sandwich - Kolkata 2013-09-24 3218.JPG'),
  'veg sandwich': commons('Vegetable Sandwich 2.jpg'),
  'grill sandwich': commons('Grilled Cheese Sandwich on White Bread.jpg'),
  'veg grill sandwich': commons('Grilled Cheese Sandwich on White Bread.jpg'),
  'veg cheese sandwich': commons('Vegetable Sandwich - Kolkata 2013-09-24 3218.JPG'),
  'veg cheese grill sandwich': commons('Grilled cheese sandwich with roasted tomato soup.jpg'),
  'junglee sandwich': commons('Club-sandwich.jpg'),

  // Tandoori & Sizzlers
  'paneer tikka': STUDIO_PHOTOS.paneerTikka,
  'aanch special paneer tikka': commons('Paneer tikka 1.jpg'),
  'paneer achari tikka': commons('Panir Tikka Indian cheese grilled.jpg'),
  'paneer tikka shashlik': commons('Paneer Shashlik Sizzler.jpg'),
  'soya malai chaap': commons('Malaai chaap.jpg'),
  'soya tandoori chaap': commons('Soya Chaap dish.jpg'),
  'vegetable sizzlers': commons('Veg sizzlers.jpg'),
  'chinese sizzlers': commons('Continental Sizzler 2 - Ganeshwaram, Noida - Uttar Pradesh.jpg'),

  // North Indian — Signature Paneer Curries
  'shahi paneer': STUDIO_PHOTOS.shahiPaneer,
  'kadai paneer': commons('Kadai Paneer (15913018051).jpg'),
  'matar paneer': commons('Matar-Paneer.JPG'),
  'khoya paneer': commons('Malai Paneer.jpg'),
  'matar methi malai': commons('Methi Malai Matar.jpg'),
  'paneer bhurji': commons('Paneer Bhurji.jpg'),
  'paneer butter masala': commons('Paneer Butter Masala 3.jpg'),
  'paneer do pyaza': commons('Paneer Do-Pyaza.jpg'),
  'paneer lababdar': commons('Paneer tikka lababdar.JPG'),
  'paneer pasanda': commons('Panner Pasanda.JPG'),
  'paneer makhani': commons('Paneer butter masala with tandoori roti, North India.jpg'),
  'paneer methi malai': commons('Shahi Paneer & Butter Naan.jpg'),
  'paneer khada masala': commons('Kadai paneer with garlic naan.jpg'),
  'handi paneer': commons('Matar Paneer 2.jpg'),
  'aanch special paneer angara': commons('Paneer Capsicum Bhurji.JPG'),

  // North Indian — Dals & Rich Vegetable Curries
  'kaju curry': commons('Kaju curry and Paratha.jpg'),
  'malai kofta': commons('Malai Kofta Curry.jpg'),
  'dal tadka': commons('Dal Tadka-Delhi.jpg'),
  'handi dal tadka': commons('Double Tadka Dal.jpg'),
  'dal makhani': STUDIO_PHOTOS.dalMakhani,
  'handi dal makhani': commons('Dal Makhani along with Naan.jpg'),
  'dal maharani': commons('Dal Makhani 01.jpg'),
  'chana masala': commons('Chana Masala in Paulínia, 2023-10-16.jpg'),
  'soya chaap gravy': commons('Soya Chaap with curry.jpg'),
  'dum aloo': commons('Spicy aloo dum in West Bengal, India.jpg'),
  'kashmiri dum aloo': commons('Dum Aloo Kashmiri.jpg'),
  'mix veg': commons('Mix veg with garlic kulcha.jpg'),
  'handi mix veg': commons('Mix veg.jpg'),
  'sev bhaji': commons('Shev Bhaaji.JPG'),
  'kadai mushroom masala': commons('Mushroom Butter Masala (15914329462).jpg'),
  'matar mushroom': commons('Matar mushroom.jpg'),
  'aloo jeera': commons('Jeera aloo.jpg'),
  'aloo masala': commons('Aloo Gobi Masala - Mohali 2016-08-07 8551.JPG'),
  'navratan curry': commons('Navratan Korma (Mughal Kitchen).JPG'),

  // Handi Biryani
  'handi biryani': commons('Vegetable Biryani IMG 001.jpg'),

  // Chinese — Noodles, Fried Rice & Starters
  'vegetable noodles': commons('Noodles with vegetable dish.jpg'),
  'hakka noodles': STUDIO_PHOTOS.hakkaNoodles,
  'singapuri noodles': commons('Singapore style noodles.jpg'),
  'chilli garlic noodles': commons('Schezwan noodles.jpg'),
  'spring roll': commons('Fried Spring Rolls (54538849838).jpg'),
  'fried rice': commons('Malapascua, Vegetable fried rice, Philippines.jpg'),
  'paneer fried rice': commons('Paneer fried rice...jpg'),
  'crispy honey chilli potato': commons('Honey chilli potato 2.jpg'),
  'chilli potato': commons('Honey Chilli potato.jpg'),
  'chilli paneer dry / gravy': commons('Paneer Chilli, Bengaluru (2026) 02.jpg'),
  'veg manchurian dry / gravy': commons('Veg manchurian Balls.jpg'),
  'crispy corn potato': commons('Crispy chilli baby corn.....jpg'),
  'chinese bhel': commons('Chinese Bhel.jpg'),
  'chilli mushroom': commons('Neutaribokkeum (stir-fried oyster mushrooms).jpg'),

  // Pizza & Continental
  'french fries': commons('Truffle oil french fries (33024792848).jpg'),
  'peri peri fries': commons('Fries (Peri Peri) 2026.jpg'),
  'paneer 65': commons('Tofu Pakora.jpg'),
  'red pasta': commons('Penne on plate with Arrabbiata 2025-02-12 04.jpg'),
  'white pasta': commons('Creamy Cheese White Sauce Pasta.jpg'),
  'mix sauce pasta': commons('White sauce Pasta with garlic bread.jpg'),
  'peanut masala': commons('Peanut Salad.jpg'),
  'crispy corn salt & pepper': commons('Food-Crispy-Baby-Corn.jpg'),
  'margherita pizza': commons('Margherita pizza on plate.jpg'),
  'onion pizza': commons('Spring onion pizza (2555984383).jpg'),
  'onion capsicum pizza': commons('Vegetarian pizza.jpg'),
  'onion capsicum tomato pizza': commons('Indian-style pizza (1).jpg'),
  'vegetable pizza': commons('Vegetarian Pizza.jpg'),
  'cheese burst pizza': commons('Four Cheese - Pizza 500 2023-11-10.jpg'),
  'aanch special pizza': commons('Pizza quattro formaggi at restaurant, Chalk Farm Road, London.jpg'),
  'paneer tikka pizza': commons('Tandoori Paneer Pizza from India.jpg'),
  'farmer pizza': commons('Paneer Pizza 2.jpg'),

  // Soups
  'tomato soup': commons('Tomato soup - Bon Appétit.jpg'),
  'manchow soup': commons('Veg Manchow Soup.jpg'),
  'hot & sour soup': commons('Hot-and-Sour-Soup-Bowl.jpg'),
  'sweet corn soup': commons('Corn cream soup.jpg'),

  // Breads & Rice
  'tandoori roti': commons('Tandoori-roti.jpg'),
  'tandoori butter roti': commons('Tandoori-rotis.jpg'),
  'tawa roti': commons('Chapati-1.jpg'),
  'tawa butter roti': commons('Chapati 1.jpg'),
  'sada naan': commons('Butter Naan Flatbread from North India.jpg'),
  'butter naan': commons('Butter Naan 2.jpg'),
  'lachcha paratha': commons('Lachha Tawa Paratha - The Indismart Hotel - Salt Lake City - Kolkata 2023-08-13 3318.jpg'),
  'missi roti': commons('Missi Roti.jpg'),
  'missi masala roti': commons('Tandoori Missi Roti with malai.JPG'),
  'aloo paratha': commons('Aloo paratha served with daal, curd and achar.jpg'),
  'pyaz paratha': commons('Onion Corriander Paratha.JPG'),
  'paneer paratha': commons('Paratha with Dal & Vegetables.png'),
  'stuffed naan': commons('Paneer Kulcha.jpg'),
  'garlic naan': commons('Garlic Butter Naan Food by Ms Ujwala Kasambe DSCN1136 (3).jpg'),
  'cheese naan': commons('Cheese naan and Garlic naan.jpg'),
  'steam rice': commons('Steamed Basmati Rice.jpg'),
  'jeera rice': commons('Jeera rice.jpg'),
  'veg pulao': commons('Veg Pulao and Boondi Raitha.jpg'),
  'navratan pulao': commons('Kashmiri Pulao (cropped).JPG'),
  'paneer pulao': commons('Kaju Pulao.JPG'),

  // Thalis & Meals
  'deluxe thali': commons('North Indian Vegetarian Thali-MB51.jpg'),
  'aanch special thali': STUDIO_PHOTOS.royalThali,
  'junglee combo — any one': commons('North Indian veg thali.jpg'),
  'combo raita add-on': commons('Boondi Raita.JPG'),
  'pav bhaji': commons('Pav Bhaji from Bangalore.jpg'),
  'extra pav': commons('Pav Bhaji at Home.JPG'),
  'chhole bhature': commons('Chole Bhature 6.jpg'),
  'extra bhature': commons('Chole Bhature 1.jpg'),

  // Beverages & Shakes
  'masala tea': commons('Masala Chai.JPG'),
  'green tea': commons('Green Tea in Turkish Cup and Saucer 04.jpg'),
  'hot coffee': commons('Cappuccino coffee in ceramic cup 02.jpg'),
  'cold coffee': commons('Iced Coffee in Glass - Sunshine Coffee - Laramie Cafe (53838344552).jpg'),
  'lemon iced tea': commons('Iced lemon tea - Rawlab Juice & Tea.jpg'),
  'fresh lime soda': commons('Fresh Lime.JPG'),
  'chhaach': commons('Masala Buttermilk.JPG'),
  'lassi kesaria / masala': commons('Lassi with malai and barfi.jpg'),
  'lassi mango / sweet / salt': commons('Mango Lassi .jpg'),
  'oreo shake': commons('Oreo milkshake - Creperie Doux Sourire 2025-05-03.jpg'),
  'vanilla shake': commons('Five Guys Milkshake.jpg'),
  'chocolate shake': commons('Chocolate Milkshake (51513436940).jpg'),
  'kesar pista shake': commons('Thandai high.jpg'),
  'strawberry shake': commons('Strawberry Milkshake Whipped Cream.jpg'),
  'butterscotch shake': commons('Oreo Thick Shake - Gujarat - SHAILI 018.jpg'),
  'soft drink': commons('Iced lemon tea - Rawlab Juice & Tea.jpg'),
  'mineral water': commons('Fresh Lime.JPG'),

  // Desserts & Sides
  'mango ice cream': commons('Mango gelato (9368461646).jpg'),
  'vanilla ice cream': commons('Vanilla bean ice cream (3086700978).jpg'),
  'pineapple ice cream': commons('Pineapple Dole Whip.jpg'),
  'chocolate ice cream': commons('Vegan Double Chocolate Brownie Chunk Ice Cream (4869832969).jpg'),
  'strawberry ice cream': commons('Strawberry ice cream.jpg'),
  'kesar pista ice cream': commons('Pistachio ice cream with whipped mascarpone and pistachio biscotti.jpg'),
  'butterscotch ice cream': commons('Butterscotch sundae.jpg'),
  'choco chips ice cream': commons('Chocolate ice cream with chocolate chips.jpg'),
  'american nuts ice cream': commons('Fresh fig ice cream with pistachio praline.jpg'),
  'single sundae': commons('Strawberry Ice Cream Sundae (26853326174).jpg'),
  'ice cream single scoop': commons('Creamy Ice cream.jpg'),
  'plain curd': commons('Curd in a traditional Manipuri earthen pot.JPG'),
  'mix veg raita': commons('Cucumber Raita.JPG'),
  'pineapple raita': commons('Pineapple Raita.JPG'),
  'boondi raita': commons('Boondi Raita.JPG'),
  'fruits raita': commons('Cucumber and Tomato Raita.jpg'),
  'gulab jamun (2 pcs)': commons('Two Gulab Jamun in a plate 01.jpg'),
  'gulab jamun with ice cream': commons('Gulab jamun with Vanilla Ice cream.jpg'),
  'green salad': commons('Kachumber Salad.JPG'),
  'cucumber salad': commons('Asian Cucumber Salad.jpg'),
  'masala papad': commons('Masala Papad 2.jpg'),
  'roasted papad': commons('Stack of papadums.jpg'),
  'fried papad': commons('Papad, deep fried.jpg'),
};

// Editorial culinary collections for organizing the /#/order menu cleanly.
const photoGroups = [
  { id: 'dosa', label: 'Dosa Varieties', match: /\bdosa\b/, image: STUDIO_PHOTOS.masalaDosa },
  { id: 'uttapam', label: 'Uttapam Varieties', match: /\buttapam\b/, image: commons('Mixed Uttapam.jpg') },
  { id: 'idli-vada', label: 'Idli & Vada', match: /\bidli\b|\bvada\b/, image: commons('Idli Sambar-Noida-UP-SP004.jpg') },
  { id: 'dhokla', label: 'Dhokla & Savouries', match: /\bdhokla\b/, image: commons('Dhokla 6.jpg') },
  { id: 'poha-upma', label: 'Poha, Upma & Breakfast Bowls', match: /\bpoha\b|\bupma\b|\bsprouts\b/, image: commons('Kanda Pohe.jpg') },

  { id: 'paneer-tikka', label: 'Tandoori Starters & Chaap', match: /paneer tikka(?!.*pizza)|chaap(?!.*gravy)|shashlik/, image: STUDIO_PHOTOS.paneerTikka },
  { id: 'sizzlers', label: 'Sizzlers', match: /sizzler/, image: commons('Veg sizzlers.jpg') },

  { id: 'paneer-curries', label: 'Signature Paneer Curries', match: /shahi paneer|kadai paneer|matar paneer|khoya paneer|paneer bhurji|paneer butter masala|paneer do pyaza|paneer lababdar|paneer pasanda|paneer makhani|paneer methi malai|paneer khada masala|handi paneer|special paneer angara/, image: STUDIO_PHOTOS.shahiPaneer },
  { id: 'dal-curries', label: 'Slow-Simmered Dals', match: /\bdal\b/, image: STUDIO_PHOTOS.dalMakhani },
  { id: 'vegetable-curries', label: 'Seasonal Vegetable Curries', match: /kaju curry|malai kofta|chana masala|dum aloo|mix veg|matar|navratan curry|mushroom(?!.*chilli)|soya chaap gravy|sev bhaji|aloo jeera|aloo masala/, image: commons('Malai Kofta Curry.jpg') },

  { id: 'noodles-rice', label: 'Wok Noodles & Fried Rice', match: /noodle|fried rice/, image: STUDIO_PHOTOS.hakkaNoodles },
  { id: 'indo-chinese', label: 'Indo-Chinese Starters', match: /manchurian|chilli paneer|chilli potato|spring roll|chinese bhel|crispy corn|chilli mushroom/, image: commons('Paneer Chilli, Bengaluru (2026) 02.jpg') },

  { id: 'pizza', label: 'Stone-Baked Pizzas', match: /\bpizza\b/, image: commons('Margherita pizza on plate.jpg') },
  { id: 'pasta', label: 'Artisan Pastas', match: /\bpasta\b/, image: commons('Penne on plate with Arrabbiata 2025-02-12 04.jpg') },
  { id: 'fries', label: 'Fries & Crispy Bites', match: /\bfries\b|paneer 65|peanut masala/, image: commons('Fries (Peri Peri) 2026.jpg') },

  { id: 'soups', label: 'Comforting Soups', match: /\bsoup\b/, image: commons('Veg Manchow Soup.jpg') },
  { id: 'sandwiches', label: 'Grilled & Club Sandwiches', match: /sandwich|bread butter/, image: commons('Grilled cheese sandwich with roasted tomato soup.jpg') },

  { id: 'breads', label: 'Tandoori Rotis, Naans & Parathas', match: /\broti\b|\bnaan\b|\bparatha\b/, image: commons('Garlic Butter Naan Food by Ms Ujwala Kasambe DSCN1136 (3).jpg') },
  { id: 'rice-biryani', label: 'Handi Biryani, Pulao & Rice', match: /biryani|pulao|\brice\b/, image: commons('Vegetable Biryani IMG 001.jpg') },
  { id: 'thalis-meals', label: 'Royal Thalis & Street Classics', match: /thali|combo(?!.*raita)|pav bhaji|chhole bhature|extra pav|extra bhature/, image: STUDIO_PHOTOS.royalThali },

  { id: 'tea-coffee', label: 'Artisanal Chai & Coffee', match: /\btea\b(?!.*iced)|\bchai\b|\bcoffee\b/, image: commons('Masala Chai.JPG') },
  { id: 'lassi-coolers', label: 'Lassi, Chhaach & Coolers', match: /lassi|chhaach|lime soda|iced tea|soft drink|mineral water/, image: commons('Mango Lassi .jpg') },
  { id: 'shakes', label: 'Thick Shakes', match: /shake/, image: commons('Oreo milkshake - Creperie Doux Sourire 2025-05-03.jpg') },

  { id: 'gulab-jamun', label: 'Warm Indian Desserts', match: /gulab jamun/, image: commons('Two Gulab Jamun in a plate 01.jpg') },
  { id: 'ice-cream', label: 'Ice Creams & Sundaes', match: /ice cream|sundae/, image: commons('Strawberry Ice Cream Sundae (26853326174).jpg') },
  { id: 'raita-sides', label: 'Raita, Curd, Papad & Salads', match: /raita|curd|papad|salad/, image: commons('Boondi Raita.JPG') },
];

// Detects previously seeded default images so existing database rows automatically
// upgrade to the dish-specific high-resolution photos without overwriting admin uploads.
const LEGACY_STATIC_DEFAULTS = new Set([
  '/images/paneer.webp',
  '/images/snacks.webp',
  '/images/feast.webp',
]);

const LEGACY_TINY_BASE64_PREFIXES = [
  'data:image/webp;base64,UklGRgoJAABXRUJQVlA4IP4I',
  'data:image/webp;base64,UklGRgANAABXRUJQVlA4IPQM',
  'data:image/webp;base64,UklGRpIKAABXRUJQVlA4IIYK',
  'data:image/webp;base64,UklGRiAOAABXRUJQVlA4IBQO',
];

export function isLegacyDefaultFoodPhoto(value) {
  if (typeof value !== 'string') return true;
  const trimmed = value.trim();
  if (!trimmed || /^sprite:/i.test(trimmed)) return true;
  if (LEGACY_STATIC_DEFAULTS.has(trimmed)) return true;
  if (LEGACY_TINY_BASE64_PREFIXES.some((prefix) => trimmed.startsWith(prefix))) return true;
  if (/^https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/.+\?width=720$/i.test(trimmed)) {
    return true;
  }
  return false;
}

function normalizeDishName(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function foodPhotoGroup(item) {
  const name = normalizeDishName(item?.name);
  const category = String(item?.category || '').toLowerCase();
  const matched = photoGroups.find((group) => group.match.test(name));
  if (matched) return { id: matched.id, label: matched.label, image: matched.image };
  if (/beverages|shakes/.test(category)) return { id: 'lassi-coolers', label: 'Lassi, Chhaach & Coolers', image: commons('Mango Lassi .jpg') };
  if (/chinese/.test(category)) return { id: 'indo-chinese', label: 'Indo-Chinese Starters', image: STUDIO_PHOTOS.hakkaNoodles };
  if (/tandoori/.test(category)) return { id: 'paneer-tikka', label: 'Tandoori Starters & Chaap', image: STUDIO_PHOTOS.paneerTikka };
  if (/north indian|handi/.test(category)) return { id: 'paneer-curries', label: 'Signature Paneer Curries', image: STUDIO_PHOTOS.shahiPaneer };
  if (/south indian|breakfast/.test(category)) return { id: 'dosa', label: 'Dosa Varieties', image: STUDIO_PHOTOS.masalaDosa };
  if (/breads|rice/.test(category)) return { id: 'breads', label: 'Tandoori Rotis, Naans & Parathas', image: commons('Butter Naan 2.jpg') };
  if (/thali|meals/.test(category)) return { id: 'thalis-meals', label: 'Royal Thalis & Street Classics', image: STUDIO_PHOTOS.royalThali };
  const slug = category.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'aanch-favourites';
  return { id: 'menu-group-' + slug, label: item?.category || 'Aanch Favourites', image: STUDIO_PHOTOS.royalThali };
}

export function defaultFoodPhoto(item) {
  const normalized = normalizeDishName(item?.name);
  if (normalized && dishPhotos[normalized]) return dishPhotos[normalized];
  return foodPhotoGroup(item).image;
}

export function foodPhoto(item) {
  const savedImage = typeof item?.image === 'string' ? item.image.trim() : '';
  const isBrowserImage = /^(?:https?:\/\/|\/images\/|data:image\/(?:webp|jpeg|png);base64,)/i.test(savedImage);
  if (savedImage && isBrowserImage && !isLegacyDefaultFoodPhoto(savedImage)) {
    return savedImage;
  }
  return defaultFoodPhoto(item);
}

export function foodPhotoFallback(item) {
  const name = normalizeDishName(item?.name);
  const category = String(item?.category || '').toLowerCase();
  if (/dosa|idli|vada|uttapam|upma|poha|dhokla/.test(name) || /south indian|breakfast/.test(category)) {
    return STUDIO_PHOTOS.masalaDosa;
  }
  if (/tikka|chaap|sizzler|shashlik/.test(name) || /tandoori/.test(category)) {
    return STUDIO_PHOTOS.paneerTikka;
  }
  if (/\bdal\b/.test(name)) {
    return STUDIO_PHOTOS.dalMakhani;
  }
  if (/noodle|manchurian|chilli|fried rice|spring roll|chinese|pasta|pizza|fries|soup|sandwich/.test(name) || /chinese|continental|sandwich|soup/.test(category)) {
    return STUDIO_PHOTOS.hakkaNoodles;
  }
  if (/paneer|curry|kofta|chana|aloo|veg|mushroom|sev/.test(name) || /north indian|handi/.test(category)) {
    return STUDIO_PHOTOS.shahiPaneer;
  }
  return STUDIO_PHOTOS.royalThali;
}

export function foodPhotoStyle(item) {
  return {
    backgroundImage: 'url("' + String(foodPhoto(item)).replace(/"/g, '%22') + '")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  };
}

export function pinterestSearchUrl(item) {
  const dishName = String(item?.name || 'Indian food').trim() || 'Indian food';
  return 'https://in.pinterest.com/search/pins/?q=' + encodeURIComponent(dishName) + '&rs=typed';
}
