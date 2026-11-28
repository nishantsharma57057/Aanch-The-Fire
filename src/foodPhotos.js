// Shared representative food photographs for related menu dishes.
// An admin-uploaded image on a menu item always takes precedence.
const commons = filename =>
  'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(filename) + '?width=720';

const photoGroups = [
  { id: 'dosa', label: 'Dosa Varieties', match: /\bdosa\b/, image: commons('Plain Dosa.jpg') },
  { id: 'uttapam', label: 'Uttapam Varieties', match: /\buttapam\b/, image: commons('Mixed Uttapam.jpg') },
  { id: 'idli-vada', label: 'Idli & Vada', match: /\bidli\b|\bvada\b/, image: commons('Idli plate with sambar and coconut chutney.jpg') },
  { id: 'dhokla', label: 'Dhokla', match: /\bdhokla\b/, image: commons('Dhokla Dhokla.jpg') },
  { id: 'poha-upma', label: 'Poha & Upma', match: /\bpoha\b|\bupma\b|\bsprouts\b/, image: commons('Poha and toast.jpg') },

  { id: 'paneer-tikka', label: 'Tandoori Starters & Chaap', match: /paneer tikka|chaap|paneer 65|shashlik|sizzler/, image: commons('Paneer Tikka in Food.jpg') },
  { id: 'paneer-curries', label: 'Paneer Curries', match: /paneer|handi paneer/, image: commons('Shahi Paneer.jpg') },
  { id: 'dal-curries', label: 'Dal Varieties', match: /\bdal\b/, image: commons('Dal Makhani.jpg') },
  { id: 'vegetable-curries', label: 'Vegetable Curries', match: /kaju curry|malai kofta|chana masala|dum aloo|mix veg|matar|navratan|mushroom|soya chaap gravy|sev bhaji|aloo jeera|aloo masala/, image: commons('Vegetable curry.jpg') },

  { id: 'noodles-rice', label: 'Chinese Noodles & Rice', match: /noodle|fried rice/, image: commons('Veg Hakka Noodles.jpg') },
  { id: 'indo-chinese', label: 'Indo-Chinese Starters', match: /manchurian|chilli paneer|chilli potato|spring roll|chinese bhel|crispy corn|chilli mushroom|peanut masala/, image: commons('Veg manchurian recipe.jpg') },
  { id: 'pizza', label: 'Pizza Varieties', match: /\bpizza\b/, image: commons('Vegetarian Pizza.jpg') },
  { id: 'pasta', label: 'Pasta Varieties', match: /\bpasta\b/, image: commons('Pasta with tomato sauce.jpg') },
  { id: 'fries', label: 'Fries & Snacks', match: /\bfries\b/, image: commons('French Fries.jpg') },
  { id: 'soups', label: 'Soups', match: /\bsoup\b/, image: commons('TOMATO SOUP.JPG') },
  { id: 'sandwiches', label: 'Sandwich Varieties', match: /sandwich|bread butter/, image: commons('Sandwich tasty food.jpg') },

  { id: 'breads-rice-thali', label: 'Breads, Rice & Thalis', match: /thali|combo|pav bhaji|chhole bhature|extra pav|extra bhature|roti|naan|paratha|rice|pulao|biryani/, image: commons('Punjabi Thali.JPG') },
  { id: 'raita-sides', label: 'Raita, Curd & Sides', match: /raita|curd|papad|salad/, image: commons('Indian salad.jpg') },

  { id: 'tea-coffee', label: 'Tea & Coffee', match: /\btea\b|\bchai\b|\bcoffee\b/, image: commons('Masala Chai.JPG') },
  { id: 'lassi-coolers', label: 'Lassi & Coolers', match: /lassi|chhaach|lime soda|iced tea/, image: commons('Buttermilk and lassi.jpg') },
  { id: 'shakes', label: 'Shake Varieties', match: /shake/, image: commons('Chocolate Milk Shake.jpg') },
  { id: 'cold-drinks', label: 'Cold Drinks & Water', match: /soft drink|mineral water/, image: commons('Cold drink.jpg') },

  { id: 'gulab-jamun', label: 'Gulab Jamun', match: /gulab jamun/, image: commons('Gulab Jamun Indian Dessert.jpg') },
  { id: 'ice-cream', label: 'Ice Cream & Sundaes', match: /ice cream|sundae/, image: commons('ICECREAM.jpg') }
];

export function foodPhotoGroup(item) {
  const name = String(item?.name || '').toLowerCase();
  const category = String(item?.category || '').toLowerCase();
  const matched = photoGroups.find(group => group.match.test(name));
  if (matched) return { id: matched.id, label: matched.label, image: matched.image };
  if (/beverages|shakes/.test(category)) return { id: 'beverages', label: 'Beverages', image: commons('Buttermilk and lassi.jpg') };
  if (/chinese/.test(category)) return { id: 'indo-chinese', label: 'Indo-Chinese Starters', image: commons('Veg manchurian recipe.jpg') };
  if (/tandoori/.test(category)) return { id: 'paneer-tikka', label: 'Tandoori Starters & Chaap', image: commons('Paneer Tikka in Food.jpg') };
  if (/north indian|handi/.test(category)) return { id: 'paneer-curries', label: 'Indian Curries', image: commons('Shahi Paneer.jpg') };
  return { id: 'aanch-favourites', label: 'Aanch Favourites', image: '/images/feast.webp' };
}

export function foodPhoto(item) {
  return item?.image || foodPhotoGroup(item).image;
}

export function foodPhotoFallback(item) {
  const category = String(item?.category || '').toLowerCase();
  if (/north indian|handi|tandoori/.test(category)) return '/images/paneer.webp';
  if (/chinese|continental|sandwich|soup/.test(category)) return '/images/snacks.webp';
  return '/images/feast.webp';
}

export function foodPhotoStyle(item) {
  return {
    backgroundImage: 'url("' + String(foodPhoto(item)).replace(/"/g, '%22') + '")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
}

export function pinterestSearchUrl(item) {
  const dishName = String(item?.name || 'Indian food').trim() || 'Indian food';
  return 'https://in.pinterest.com/search/pins/?q=' + encodeURIComponent(dishName) + '&rs=typed';
}
