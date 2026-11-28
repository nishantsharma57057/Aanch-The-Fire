# Food image credits

The `/#/order` online-ordering menu combines bespoke studio-rendered signature photographs created for Aanch The Fire (`/public/images/dishes/*.jpg`), owner-supplied dish photography (`/public/assets/aistudio/image_820b3f49.png`), and curated dish-specific photography loaded via direct Pinterest CDN links (`https://i.pinimg.com/736x/...`).

- **Aanch Signature Studio Photography (`/public/images/dishes/`)**: Masala Dosa, Tandoori Paneer Tikka, Shahi Paneer, Dal Makhani Handi, Wok Hakka Noodles, and Royal Vegetarian Thali.
- **Owner-Supplied Photography (`/public/assets/aistudio/`)**: Plain Dosa (`image_820b3f49.png`).
- **Dish-Specific Pinterest Photography**: Mapped per dish in `src/foodPhotos.js` across Breakfast, South Indian, Tandoori & Sizzlers, North Indian, Handi Aanch Se, Chinese, Pizza & Continental, Soups & Sandwiches, Breads & Rice, Thalis & Meals, Beverages & Shakes, and Desserts & Sides.
- **Admin Overrides & Pinterest Pin Support**: Any direct image URL or Pinterest pin link (`https://in.pinterest.com/pin/...`) added by restaurant staff in Menu Management is automatically resolved and takes precedence over the default dish photograph.

