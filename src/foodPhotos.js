// Shared, generated food photography grouped by dish family.
// New item-specific uploads override this default image reference.
const sprite = {
  dosa: 'sprite:dosa',
  uttapam: 'sprite:uttapam',
  idli: 'sprite:idli-vada',
  vada: 'sprite:idli-vada',
  dhokla: 'sprite:dhokla',
  poha: 'sprite:poha-upma',
  paneerTikka: 'sprite:paneer-tikka',
  paneer: 'sprite:paneer-curries',
  dal: 'sprite:dal-curries',
  vegCurry: 'sprite:vegetable-curries',
  noodles: 'sprite:noodles-rice',
  manchurian: 'sprite:indo-chinese',
  pizza: 'sprite:pizza',
  pasta: 'sprite:pasta'
};

const positions = {
  dosa: '0% 0%',
  uttapam: '66.67% 0%',
  'idli-vada': '100% 0%',
  'dhokla': '66.67% 33.33%',
  'poha-upma': '100% 33.33%',
  'paneer-tikka': '0% 66.67%',
  'paneer-curries': '33.33% 66.67%',
  'dal-curries': '66.67% 66.67%',
  'vegetable-curries': '100% 66.67%',
  'noodles-rice': '0% 100%',
  'indo-chinese': '33.33% 100%',
  pizza: '66.67% 100%',
  pasta: '100% 100%'
};

const commons = filename =>
  'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(filename) + '?width=720';

const photoGroups = [
  { id: 'dosa', label: 'Dosa Varieties', match: /\bdosa\b/, image: sprite.dosa },
  { id: 'uttapam', label: 'Uttapam Varieties', match: /\buttapam\b/, image: sprite.uttapam },
  { id: 'idli-vada', label: 'Idli & Vada', match: /\bidli\b|\bvada\b/, image: sprite.idli },
  { id: 'dhokla', label: 'Dhokla', match: /\bdhokla\b/, image: sprite.dhokla },
  { id: 'poha-upma', label: 'Poha & Upma', match: /\bpoha\b|\bupma\b|\bsprouts\b/, image: sprite.poha },

  { id: 'paneer-tikka', label: 'Tandoori Starters & Chaap', match: /paneer tikka|chaap|paneer 65|shashlik|sizzler/, image: sprite.paneerTikka },
  { id: 'paneer-curries', label: 'Paneer Curries', match: /paneer|handi paneer/, image: sprite.paneer },
  { id: 'dal-curries', label: 'Dal Varieties', match: /\bdal\b/, image: sprite.dal },
  { id: 'vegetable-curries', label: 'Vegetable Curries', match: /kaju curry|malai kofta|chana masala|dum aloo|mix veg|matar|navratan|mushroom|soya chaap gravy|sev bhaji|aloo jeera|aloo masala/, image: sprite.vegCurry },

  { id: 'noodles-rice', label: 'Chinese Noodles & Rice', match: /noodle|fried rice/, image: sprite.noodles },
  { id: 'indo-chinese', label: 'Indo-Chinese Starters', match: /manchurian|chilli paneer|chilli potato|spring roll|chinese bhel|crispy corn|chilli mushroom|peanut masala/, image: sprite.manchurian },
  { id: 'pizza', label: 'Pizza Varieties', match: /\bpizza\b/, image: sprite.pizza },
  { id: 'pasta', label: 'Pasta Varieties', match: /\bpasta\b/, image: sprite.pasta },
  { id: 'fries', label: 'Fries & Snacks', match: /\bfries\b/, image: commons('French Fries.jpg') },
  { id: 'soups', label: 'Soups', match: /\bsoup\b/, image: commons('TOMATO SOUP.JPG') },
  { id: 'sandwiches', label: 'Sandwich Varieties', match: /sandwich|bread butter/, image: commons('Sandwich tasty food.jpg') },

  { id: 'breads-rice-thali', label: 'Breads, Rice & Thalis', match: /thali|combo|pav bhaji|chhole bhature|extra pav|extra bhature|roti|naan|paratha|rice|pulao|biryani/, image: '/images/feast.webp' },
  { id: 'raita-sides', label: 'Raita, Curd & Sides', match: /raita|curd|papad|salad/, image: '/images/snacks.webp' },

  { id: 'tea-coffee', label: 'Tea & Coffee', match: /\btea\b|\bchai\b|\bcoffee\b/, image: commons('Masala_Chai.JPG') },
  { id: 'lassi-coolers', label: 'Lassi & Coolers', match: /lassi|chhaach|lime soda|iced tea/, image: commons('Buttermilk and lassi.jpg') },
  { id: 'shakes', label: 'Shake Varieties', match: /shake/, image: commons('Chocolate Milk Shake.jpg') },
  { id: 'cold-drinks', label: 'Cold Drinks & Water', match: /soft drink|mineral water/, image: '/images/snacks.webp' },

  { id: 'gulab-jamun', label: 'Gulab Jamun', match: /gulab jamun/, image: commons('Gulab Jamun Indian Dessert.jpg') },
  { id: 'ice-cream', label: 'Ice Cream & Sundaes', match: /ice cream|sundae/, image: commons('ICECREAM.jpg') }
];

export function foodPhotoGroup(item) {
  const name = String(item?.name || '').toLowerCase();
  const category = String(item?.category || '').toLowerCase();
  const matched = photoGroups.find(group => group.match.test(name));
  if (matched) return { id: matched.id, label: matched.label, image: matched.image };

  if (/beverages|shakes/.test(category)) return { id: 'beverages', label: 'Beverages', image: commons('Buttermilk and lassi.jpg') };
  if (/chinese/.test(category)) return { id: 'indo-chinese', label: 'Indo-Chinese Starters', image: sprite.manchurian };
  if (/tandoori/.test(category)) return { id: 'paneer-tikka', label: 'Tandoori Starters & Chaap', image: sprite.paneerTikka };
  if (/north indian|handi/.test(category)) return { id: 'paneer-curries', label: 'Indian Curries', image: sprite.paneer };
  return { id: 'aanch-favourites', label: 'Aanch Favourites', image: '/images/feast.webp' };
}

export function foodPhoto(item) {
  return item?.image || foodPhotoGroup(item).image;
}

export function foodPhotoStyle(item) {
  const image = foodPhoto(item);
  if (typeof image === 'string' && image.startsWith('sprite:')) {
    const id = image.slice(7);
    return {
      backgroundImage: "url('/images/menu-food-sprite.webp')",
      backgroundSize: '400% 400%',
      backgroundPosition: positions[id] || '0% 0%',
      backgroundRepeat: 'no-repeat'
    };
  }
  return {
    backgroundImage: 'url("' + String(image).replace(/"/g, '%22') + '")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
}

export function foodPhotoFallback() {
  return '/images/feast.webp';
}

export function pinterestSearchUrl(item) {
  const dishName = String(item?.name || 'Indian food').trim() || 'Indian food';
  return 'https://in.pinterest.com/search/pins/?q=' + encodeURIComponent(dishName) + '&rs=typed';
}
