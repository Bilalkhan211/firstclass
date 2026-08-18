/**
 * TastyTrail - Modern Food Ordering Web App
 * Pure Vanilla JavaScript (ES6+)
 */

// ==========================================================================
// 1. Food Products & Categories Dataset
// ==========================================================================

const CATEGORIES = [
  { id: 'burgers', name: 'Burgers', icon: 'fa-solid fa-burger', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80', count: '6 Items' },
  { id: 'pizza', name: 'Pizza', icon: 'fa-solid fa-pizza-slice', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80', count: '5 Items' },
  { id: 'pasta', name: 'Pasta', icon: 'fa-solid fa-bowl-food', img: 'https://images.unsplash.com/photo-1621996346565-e3d5d62810f4?auto=format&fit=crop&w=300&q=80', count: '4 Items' },
  { id: 'chicken', name: 'Fried Chicken', icon: 'fa-solid fa-drumstick-bite', img: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=300&q=80', count: '4 Items' },
  { id: 'sandwiches', name: 'Sandwiches', icon: 'fa-solid fa-bread-slice', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=300&q=80', count: '4 Items' },
  { id: 'desserts', name: 'Desserts', icon: 'fa-solid fa-cake-candles', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80', count: '5 Items' },
  { id: 'drinks', name: 'Drinks', icon: 'fa-solid fa-glass-water', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=300&q=80', count: '4 Items' },
  { id: 'healthy', name: 'Healthy Food', icon: 'fa-solid fa-carrot', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=300&q=80', count: '4 Items' }
];

const FOOD_ITEMS = [
  // Burgers
  {
    id: 'food-1',
    name: 'Classic Beef Burger',
    category: 'burgers',
    price: 9.99,
    rating: 4.9,
    reviewsCount: 320,
    prepTime: '15-20 min',
    calories: '540 kcal',
    servings: '1 Person',
    isPopular: true,
    tag: 'Bestseller',
    desc: 'Juicy 100% Angus beef patty topped with melted cheddar, crisp lettuce, fresh tomatoes, pickles, and our signature secret house sauce on a toasted brioche bun.',
    ingredients: ['Angus Beef', 'Cheddar Cheese', 'Brioche Bun', 'Lettuce', 'Tomato', 'Secret Sauce', 'Pickles'],
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-2',
    name: 'Smoky Bacon BBQ Burger',
    category: 'burgers',
    price: 11.49,
    rating: 4.8,
    reviewsCount: 215,
    prepTime: '20-25 min',
    calories: '680 kcal',
    servings: '1 Person',
    isPopular: true,
    tag: 'Trending',
    desc: 'Double smoked crispy bacon strips, caramelized onions, melted Monterey Jack cheese, and sweet hickory BBQ sauce stacked high on grilled beef.',
    ingredients: ['Beef Patty', 'Smoked Bacon', 'Monterey Jack', 'Caramelized Onion', 'Hickory BBQ', 'Sesame Bun'],
    img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-3',
    name: 'Spicy Jalapeño Crunch Burger',
    category: 'burgers',
    price: 10.99,
    rating: 4.7,
    reviewsCount: 140,
    prepTime: '15-20 min',
    calories: '610 kcal',
    servings: '1 Person',
    isPopular: false,
    tag: 'Spicy',
    desc: 'Fiery grilled jalapeños, pepper jack cheese, chipotle mayo, and crunchy tortilla crisps layered on a succulent beef patty.',
    ingredients: ['Grilled Beef', 'Fresh Jalapeños', 'Pepper Jack', 'Chipotle Mayo', 'Tortilla Crisps'],
    img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-4',
    name: 'Truffle Mushroom Swiss Burger',
    category: 'burgers',
    price: 13.99,
    rating: 4.9,
    reviewsCount: 185,
    prepTime: '20-25 min',
    calories: '620 kcal',
    servings: '1 Person',
    isPopular: false,
    tag: 'Chef Special',
    desc: 'Sautéed wild forest mushrooms drizzled with white truffle oil and smothered in Swiss cheese over an artisan prime rib patty.',
    ingredients: ['Prime Rib Beef', 'Wild Mushrooms', 'White Truffle Aioli', 'Swiss Cheese', 'Arugula'],
    img: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=700&q=80'
  },

  // Pizza
  {
    id: 'food-5',
    name: 'Four Cheese Supreme Pizza',
    category: 'pizza',
    price: 14.99,
    rating: 4.9,
    reviewsCount: 410,
    prepTime: '20-30 min',
    calories: '890 kcal',
    servings: '2-3 Persons',
    isPopular: true,
    tag: 'Bestseller',
    desc: 'Hand-stretched sourdough crust loaded with San Marzano tomato sauce, fresh mozzarella, creamy gorgonzola, fontina, and aged parmesan with basil leaves.',
    ingredients: ['Sourdough Crust', 'San Marzano Sauce', 'Mozzarella', 'Gorgonzola', 'Parmesan', 'Fresh Basil'],
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-6',
    name: 'Rustic Pepperoni Feast Pizza',
    category: 'pizza',
    price: 15.49,
    rating: 4.8,
    reviewsCount: 380,
    prepTime: '20-25 min',
    calories: '920 kcal',
    servings: '2-3 Persons',
    isPopular: true,
    tag: 'Top Rated',
    desc: 'Generous portions of spicy artisan pepperoni cups that crisp up in our stone oven, paired with hot honey drizzle and fragrant oregano.',
    ingredients: ['Artisan Pepperoni', 'Whole Milk Mozzarella', 'Hot Honey', 'Tomato Herb Sauce', 'Oregano'],
    img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-7',
    name: 'Mediterranean Veggie Pizza',
    category: 'pizza',
    price: 13.99,
    rating: 4.7,
    reviewsCount: 160,
    prepTime: '20-25 min',
    calories: '740 kcal',
    servings: '2-3 Persons',
    isPopular: false,
    tag: 'Vegetarian',
    desc: 'Roasted bell peppers, kalamata olives, marinated artichoke hearts, red onion, sun-dried tomatoes, and crumbled Greek feta.',
    ingredients: ['Kalamata Olives', 'Artichokes', 'Bell Peppers', 'Feta Cheese', 'Sun-dried Tomatoes'],
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80'
  },

  // Pasta
  {
    id: 'food-8',
    name: 'Creamy Alfredo Fettuccine',
    category: 'pasta',
    price: 12.99,
    rating: 4.8,
    reviewsCount: 260,
    prepTime: '15-20 min',
    calories: '650 kcal',
    servings: '1 Person',
    isPopular: true,
    tag: 'Popular',
    desc: 'Al dente fettuccine noodles bathed in a luscious, velvety sauce made from sweet butter, heavy cream, garlic, and freshly grated 24-month parmesan.',
    ingredients: ['Fettuccine Pasta', 'Parmigiano-Reggiano', 'Garlic Butter', 'Heavy Cream', 'Italian Parsley'],
    img: 'https://images.unsplash.com/photo-1621996346565-e3d5d62810f4?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-9',
    name: 'Tuscan Chicken Penne Alla Vodka',
    category: 'pasta',
    price: 13.99,
    rating: 4.9,
    reviewsCount: 190,
    prepTime: '20-25 min',
    calories: '710 kcal',
    servings: '1 Person',
    isPopular: false,
    tag: 'Chef Choice',
    desc: 'Tender grilled chicken strips tossed with ridged penne pasta in a smooth pink vodka tomato cream sauce garnished with fresh basil.',
    ingredients: ['Penne Pasta', 'Grilled Chicken', 'Vodka Sauce', 'Heavy Cream', 'Pecorino Romano'],
    img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-10',
    name: 'Spaghetti Bolognese Tradizionale',
    category: 'pasta',
    price: 12.49,
    rating: 4.7,
    reviewsCount: 220,
    prepTime: '15-20 min',
    calories: '590 kcal',
    servings: '1 Person',
    isPopular: false,
    tag: 'Classic',
    desc: 'Slow-simmered rich beef and pork ragù with aromatic vegetables, red wine, and plum tomatoes served over traditional spaghetti.',
    ingredients: ['Spaghetti', 'Slow Cooked Ragù', 'Beef & Pork', 'Red Wine', 'Rosemary'],
    img: 'https://images.unsplash.com/photo-1598866594230-a7c12756260f?auto=format&fit=crop&w=700&q=80'
  },

  // Fried Chicken
  {
    id: 'food-11',
    name: 'Crispy Golden Fried Chicken',
    category: 'chicken',
    price: 11.99,
    rating: 4.9,
    reviewsCount: 490,
    prepTime: '15-20 min',
    calories: '780 kcal',
    servings: '1-2 Persons',
    isPopular: true,
    tag: 'Bestseller',
    desc: 'Buttermilk-brined chicken pieces deep-fried to golden shatter-crisp perfection using our proprietary blend of 11 secret herbs and spices.',
    ingredients: ['Buttermilk Brined Chicken', 'Secret 11 Spices', 'Crispy Batter', 'Honey Mustard Dip'],
    img: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-12',
    name: 'Nashville Hot Chicken Tenders',
    category: 'chicken',
    price: 10.49,
    rating: 4.8,
    reviewsCount: 310,
    prepTime: '15-18 min',
    calories: '640 kcal',
    servings: '1 Person',
    isPopular: false,
    tag: 'Hot & Spicy',
    desc: 'Thick jumbo chicken tenders tossed in fiery cayenne-infused hot oil, served with dill pickles and buttermilk ranch cooling sauce.',
    ingredients: ['Chicken Tenderloins', 'Cayenne Hot Sauce', 'Dill Pickles', 'Ranch Sauce'],
    img: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80'
  },

  // Sandwiches
  {
    id: 'food-13',
    name: 'Gourmet Grilled Chicken Sandwich',
    category: 'sandwiches',
    price: 9.49,
    rating: 4.8,
    reviewsCount: 195,
    prepTime: '12-15 min',
    calories: '510 kcal',
    servings: '1 Person',
    isPopular: true,
    tag: 'Fresh',
    desc: 'Herb-marinated grilled chicken breast, sliced ripe avocado, crispy bacon, provolone cheese, and garlic herb aioli on toasted ciabatta.',
    ingredients: ['Marinated Chicken Breast', 'Fresh Avocado', 'Provolone', 'Ciabatta Bread', 'Herb Aioli'],
    img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-14',
    name: 'Classic Philly Cheesesteak',
    category: 'sandwiches',
    price: 11.99,
    rating: 4.9,
    reviewsCount: 275,
    prepTime: '15-20 min',
    calories: '720 kcal',
    servings: '1 Person',
    isPopular: false,
    tag: 'Must Try',
    desc: 'Thinly sliced ribeye steak seared with sautéed onions and bell peppers, smothered in melted provolone and cheese whiz inside a warm hoagie roll.',
    ingredients: ['Thin Sliced Ribeye', 'Sautéed Peppers & Onions', 'Provolone', 'Hoagie Roll'],
    img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=700&q=80'
  },

  // Desserts
  {
    id: 'food-15',
    name: 'Belgian Molten Chocolate Cake',
    category: 'desserts',
    price: 7.99,
    rating: 5.0,
    reviewsCount: 520,
    prepTime: '10-12 min',
    calories: '450 kcal',
    servings: '1 Person',
    isPopular: true,
    tag: 'Sweet Tooth',
    desc: 'Decadent dark Belgian chocolate lava cake with a warm flowing molten center, dusted with cocoa powder and served with vanilla ice cream.',
    ingredients: ['Belgian Dark Chocolate', 'Pure Cocoa', 'Madagascar Vanilla', 'Organic Eggs', 'Fresh Cream'],
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-16',
    name: 'New York Strawberry Cheesecake',
    category: 'desserts',
    price: 6.99,
    rating: 4.8,
    reviewsCount: 340,
    prepTime: '5-8 min',
    calories: '410 kcal',
    servings: '1 Person',
    isPopular: false,
    tag: 'Classic',
    desc: 'Rich and velvety Philadelphia cream cheese filling baked over a buttery graham cracker crust, topped with fresh strawberry coulis.',
    ingredients: ['Cream Cheese', 'Graham Cracker Crust', 'Strawberries', 'Lemon Zest', 'Whipped Cream'],
    img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80'
  },

  // Drinks
  {
    id: 'food-17',
    name: 'Fresh Mint Lemonade',
    category: 'drinks',
    price: 4.49,
    rating: 4.9,
    reviewsCount: 310,
    prepTime: '5 min',
    calories: '120 kcal',
    servings: '1 Drink',
    isPopular: true,
    tag: 'Refreshing',
    desc: 'Freshly squeezed Sicilian lemons blended with garden mint leaves, pure cane sugar, and chilled sparkling spring water.',
    ingredients: ['Fresh Lemon Juice', 'Garden Mint', 'Cane Sugar', 'Sparkling Water', 'Crushed Ice'],
    img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-18',
    name: 'Iced Caramel Macchiato',
    category: 'drinks',
    price: 5.49,
    rating: 4.8,
    reviewsCount: 220,
    prepTime: '5 min',
    calories: '230 kcal',
    servings: '1 Drink',
    isPopular: false,
    tag: 'Coffee',
    desc: 'Freshly pulled espresso shots layered with cold creamy milk, vanilla syrup, and finished with a buttery caramel drizzle over ice.',
    ingredients: ['Espresso', 'Whole Milk', 'Vanilla Syrup', 'Caramel Sauce', 'Ice'],
    img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=700&q=80'
  },

  // Healthy
  {
    id: 'food-19',
    name: 'Avocado Quinoa Power Bowl',
    category: 'healthy',
    price: 10.99,
    rating: 4.8,
    reviewsCount: 175,
    prepTime: '10-15 min',
    calories: '380 kcal',
    servings: '1 Person',
    isPopular: false,
    tag: 'Superfood',
    desc: 'Nutrient-packed organic quinoa, Hass avocado slices, chickpeas, edamame, cherry tomatoes, and kale tossed in a lemon tahini dressing.',
    ingredients: ['Organic Quinoa', 'Hass Avocado', 'Chickpeas', 'Baby Kale', 'Lemon Tahini Dressing'],
    img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'food-20',
    name: 'Crispy Truffle French Fries',
    category: 'healthy',
    price: 5.99,
    rating: 4.9,
    reviewsCount: 460,
    prepTime: '10-12 min',
    calories: '340 kcal',
    servings: '1-2 Persons',
    isPopular: true,
    tag: 'Fan Favorite',
    desc: 'Hand-cut russet potatoes fried to crisp perfection, tossed with white truffle oil, grated parmesan cheese, and fresh rosemary.',
    ingredients: ['Russet Potatoes', 'Truffle Oil', 'Parmesan Cheese', 'Rosemary', 'Sea Salt'],
    img: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=700&q=80'
  }
];

const REVIEWS_DATA = [
  {
    name: 'Emily Watson',
    role: 'Food Blogger & Critic',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    stars: 5,
    quote: "TastyTrail is hands down the best delivery experience in the city! The Classic Beef Burger arrived piping hot and still had that fresh flame-grilled crunch. Simply extraordinary."
  },
  {
    name: 'Marcus Chen',
    role: 'Verified Foodie',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    stars: 5,
    quote: "Their Four Cheese Pizza and Truffle Fries are to die for. Lightning fast delivery in under 22 minutes! The UI and cart experience are silky smooth too."
  },
  {
    name: 'Sophia Rodriguez',
    role: 'Culinary Enthusiast',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    stars: 5,
    quote: "From the gourmet pasta sauces to the Molten Chocolate dessert, you can truly taste the quality of natural ingredients. 10/10 recommendation to everyone!"
  },
  {
    name: 'David Miller',
    role: 'Tech Executive',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    stars: 5,
    quote: "We order TastyTrail for our weekly team lunches every Friday. Always on time, meticulously packaged, and 100% delicious every single time."
  }
];

// ==========================================================================
// 2. Application State Management (LocalStorage synced)
// ==========================================================================

class TastyTrailApp {
  constructor() {
    this.customFoods = this.loadCustomFoods();
    this.cart = this.loadCart();
    this.favorites = this.loadFavorites();
    this.appliedDiscount = 0; // percentage
    this.appliedCouponCode = '';
    this.activeMenuCategory = 'all';
    this.modalActiveFood = null;
    this.modalQty = 1;
    this.currentReviewIndex = 0;
    this.reviewTimer = null;
    this.uploadedImageSrc = null;

    this.init();
  }

  // Custom Foods LocalStorage Helpers
  loadCustomFoods() {
    try {
      const stored = localStorage.getItem('tastytrail_custom_foods');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  saveCustomFoods() {
    try {
      localStorage.setItem('tastytrail_custom_foods', JSON.stringify(this.customFoods));
    } catch (e) {
      console.error('Failed to save custom foods to localStorage', e);
    }
    this.renderMenuFoods();
    this.renderPopularFoods();
    this.renderMyUploadedFoods();
  }

  getAllFoods() {
    return [...this.customFoods, ...FOOD_ITEMS];
  }

  getFoodById(id) {
    return this.getAllFoods().find(f => f.id === id);
  }

  // LocalStorage Helpers
  loadCart() {
    try {
      const stored = localStorage.getItem('tastytrail_cart') || localStorage.getItem('foodiehub_cart');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem('tastytrail_cart', JSON.stringify(this.cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
    this.updateCartBadge();
    this.renderCartDrawer();
  }

  loadFavorites() {
    try {
      const stored = localStorage.getItem('tastytrail_favs') || localStorage.getItem('foodiehub_favs');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  saveFavorites() {
    try {
      localStorage.setItem('tastytrail_favs', JSON.stringify(this.favorites));
    } catch (e) {
      console.error('Failed to save favorites', e);
    }
    this.updateFavBadge();
    this.renderFavoritesDrawer();
  }

  // Initialize UI & Listeners
  init() {
    this.renderCategories();
    this.renderPopularFoods();
    this.renderMenuFoods();
    this.renderMyUploadedFoods();
    this.setupUploadStudio();
    this.renderReviewsSlider();
    this.updateCartBadge();
    this.updateFavBadge();
    this.renderCartDrawer();
    this.renderFavoritesDrawer();
    this.setupEventListeners();
    this.setupScrollEffects();
    this.startReviewAutoPlay();
  }

  // ========================================================================
  // 3. Rendering Modules
  // ========================================================================

  // Render Categories Cards
  renderCategories() {
    const grid = document.getElementById('categories-grid');
    if (!grid) return;

    grid.innerHTML = CATEGORIES.map(cat => `
      <div class="category-card" data-category="${cat.id}">
        <div class="cat-icon-wrap">
          <img src="${cat.img}" alt="${cat.name}" loading="lazy">
        </div>
        <h3 class="category-name">${cat.name}</h3>
        <span class="category-items-count">${cat.count}</span>
      </div>
    `).join('');

    // Click category to filter menu & scroll
    grid.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        const catId = card.dataset.category;
        this.filterMenuByCategory(catId);
        
        const menuSection = document.getElementById('menu');
        if (menuSection) {
          menuSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // Helper to create Food Card HTML
  createFoodCardHTML(food) {
    const isFav = this.favorites.includes(food.id);
    return `
      <div class="food-card ${food.isCustom ? 'custom-uploaded-card' : ''}" data-id="${food.id}">
        <div class="food-card-media" onclick="app.openFoodDetails('${food.id}')">
          <img src="${food.img}" alt="${food.name}" class="food-card-img" loading="lazy">
          ${food.isCustom ? '<span class="custom-dish-badge"><i class="fa-solid fa-user-check"></i> Custom</span>' : ''}
          ${food.tag ? `<span class="food-card-tag ${food.tag.toLowerCase().replace(/\s+/g, '-')}">${food.tag}</span>` : ''}
          <button class="fav-toggle-btn ${isFav ? 'favorited' : ''}" 
                  onclick="event.stopPropagation(); app.toggleFavorite('${food.id}')" 
                  aria-label="Favorite food">
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>

        <div class="food-card-body">
          <div class="food-meta-row">
            <div class="food-rating">
              <i class="fa-solid fa-star"></i>
              <span>${food.rating.toFixed(1)}</span>
            </div>
            <div class="food-prep-time">
              <i class="fa-regular fa-clock"></i>
              <span>${food.prepTime}</span>
            </div>
          </div>

          <h3 class="food-card-title" onclick="app.openFoodDetails('${food.id}')">${food.name}</h3>
          <p class="food-card-desc">${food.desc}</p>

          <div class="food-card-footer">
            <div class="food-price-box">
              <span class="price-unit">Price</span>
              <span class="price-amount">$${food.price.toFixed(2)}</span>
            </div>
            <button class="add-cart-btn" onclick="app.addToCart('${food.id}', 1)" title="Add to cart" aria-label="Add to cart">
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Render Popular Foods Grid
  renderPopularFoods() {
    const grid = document.getElementById('popular-food-grid');
    if (!grid) return;

    const popularItems = this.getAllFoods().filter(item => item.isPopular).slice(0, 8);
    grid.innerHTML = popularItems.map(item => this.createFoodCardHTML(item)).join('');
  }

  // Render Full Menu Grid with Filtering & Search
  renderMenuFoods() {
    const grid = document.getElementById('full-menu-grid');
    const noResults = document.getElementById('no-menu-results');
    const searchInput = document.getElementById('menu-search-box');
    const sortSelect = document.getElementById('menu-sort-select');
    if (!grid) return;

    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const sortBy = sortSelect ? sortSelect.value : 'featured';

    let filtered = this.getAllFoods().filter(item => {
      const matchesCategory = this.activeMenuCategory === 'all' || item.category === this.activeMenuCategory;
      const matchesQuery = !query || 
        item.name.toLowerCase().includes(query) || 
        item.desc.toLowerCase().includes(query) || 
        (item.ingredients && item.ingredients.some(ing => ing.toLowerCase().includes(query)));
      return matchesCategory && matchesQuery;
    });

    // Sorting
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (noResults) noResults.style.display = 'block';
    } else {
      if (noResults) noResults.style.display = 'none';
      grid.innerHTML = filtered.map(item => this.createFoodCardHTML(item)).join('');
    }
  }

  filterMenuByCategory(categoryId) {
    this.activeMenuCategory = categoryId;
    
    // Update active filter button
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === categoryId);
    });

    this.renderMenuFoods();
  }

  // Render Uploaded Foods in Studio Tab
  renderMyUploadedFoods() {
    const grid = document.getElementById('my-foods-grid');
    const emptyState = document.getElementById('my-foods-empty');
    const badge = document.getElementById('my-foods-count-badge');
    if (badge) badge.textContent = this.customFoods.length;

    if (!grid) return;

    if (this.customFoods.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    grid.innerHTML = this.customFoods.map(food => `
      <div class="food-card" data-id="${food.id}">
        <div class="food-card-media" onclick="app.openFoodDetails('${food.id}')">
          <img src="${food.img}" alt="${food.name}" class="food-card-img" loading="lazy">
          <span class="custom-dish-badge"><i class="fa-solid fa-user-check"></i> Custom</span>
          ${food.tag ? `<span class="food-card-tag ${food.tag.toLowerCase().replace(/\s+/g, '-')}">${food.tag}</span>` : ''}
        </div>

        <div class="food-card-body">
          <div class="food-meta-row">
            <div class="food-rating">
              <i class="fa-solid fa-star"></i>
              <span>${food.rating.toFixed(1)}</span>
            </div>
            <div class="food-prep-time">
              <i class="fa-regular fa-clock"></i>
              <span>${food.prepTime}</span>
            </div>
          </div>

          <h3 class="food-card-title" onclick="app.openFoodDetails('${food.id}')">${food.name}</h3>
          <p class="food-card-desc">${food.desc}</p>

          <div class="food-card-footer">
            <div class="food-price-box">
              <span class="price-unit">Price</span>
              <span class="price-amount">$${food.price.toFixed(2)}</span>
            </div>
            <div class="custom-card-actions">
              <button class="add-cart-btn" onclick="app.addToCart('${food.id}', 1)" title="Add to cart" aria-label="Add to cart">
                <i class="fa-solid fa-plus"></i>
              </button>
              <button class="btn-delete-dish" onclick="app.deleteCustomFood('${food.id}')" title="Delete this dish" aria-label="Delete dish">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  deleteCustomFood(foodId) {
    const food = this.customFoods.find(f => f.id === foodId);
    if (!food) return;

    if (confirm(`Are you sure you want to delete "${food.name}" from the menu?`)) {
      this.customFoods = this.customFoods.filter(f => f.id !== foodId);
      this.cart = this.cart.filter(item => item.id !== foodId);
      this.favorites = this.favorites.filter(id => id !== foodId);
      this.saveCustomFoods();
      this.saveCart();
      this.saveFavorites();
      this.showToast('Dish Deleted', `"${food.name}" has been removed from the menu.`, 'warning');
    }
  }

  // Setup Food Upload Studio Logic (File drag & drop, camera / gallery, URL, live preview)
  setupUploadStudio() {
    const dropzone = document.getElementById('food-dropzone');
    const fileInput = document.getElementById('food-file-input');
    const browseBtn = document.getElementById('btn-browse-file');
    const toggleUrlBtn = document.getElementById('btn-toggle-url-mode');
    const urlBox = document.getElementById('url-input-box');
    const urlInput = document.getElementById('food-url-input');
    const idleBox = document.getElementById('dropzone-idle');
    const previewBox = document.getElementById('dropzone-preview');
    const previewImg = document.getElementById('preview-img-thumbnail');
    const changeImgBtn = document.getElementById('btn-change-image');
    const removeImgBtn = document.getElementById('btn-remove-image');
    const uploadForm = document.getElementById('food-upload-form');
    const resetBtn = document.getElementById('btn-reset-upload-form');

    const tabBtnAdd = document.getElementById('tab-btn-add-food');
    const tabBtnMy = document.getElementById('tab-btn-my-foods');
    const paneAdd = document.getElementById('studio-pane-add');
    const paneMy = document.getElementById('studio-pane-my-foods');
    const gotoAddBtn = document.getElementById('btn-goto-add-tab');
    const emptyUploadBtn = document.getElementById('btn-empty-upload-action');

    // Studio Tab Switching
    const switchStudioTab = (tab) => {
      if (tab === 'add') {
        if (tabBtnAdd) tabBtnAdd.classList.add('active');
        if (tabBtnMy) tabBtnMy.classList.remove('active');
        if (paneAdd) paneAdd.style.display = 'block';
        if (paneMy) paneMy.style.display = 'none';
      } else {
        if (tabBtnMy) tabBtnMy.classList.add('active');
        if (tabBtnAdd) tabBtnAdd.classList.remove('active');
        if (paneMy) paneMy.style.display = 'block';
        if (paneAdd) paneAdd.style.display = 'none';
        this.renderMyUploadedFoods();
      }
    };

    if (tabBtnAdd) tabBtnAdd.addEventListener('click', (e) => { e.preventDefault(); switchStudioTab('add'); });
    if (tabBtnMy) tabBtnMy.addEventListener('click', (e) => { e.preventDefault(); switchStudioTab('my'); });
    if (gotoAddBtn) gotoAddBtn.addEventListener('click', (e) => { e.preventDefault(); switchStudioTab('add'); });
    if (emptyUploadBtn) emptyUploadBtn.addEventListener('click', (e) => { e.preventDefault(); switchStudioTab('add'); });

    // File Input change (supports both PC file selector and Mobile Camera / Gallery)
    const handleFile = (file) => {
      if (!file || !file.type.startsWith('image/')) {
        this.showToast('Invalid File', 'Please select a valid image file (JPG, PNG, WEBP).', 'warning');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        this.uploadedImageSrc = e.target.result;
        if (previewImg) previewImg.src = this.uploadedImageSrc;
        if (idleBox) idleBox.style.display = 'none';
        if (previewBox) previewBox.style.display = 'block';
        if (document.getElementById('err-food-image')) {
          document.getElementById('err-food-image').textContent = '';
        }
        this.updateLiveCardPreview();
      };
      reader.readAsDataURL(file);
    };

    // Clean dropzone click handling (prevents duplicate triggers)
    if (dropzone) {
      dropzone.addEventListener('click', (e) => {
        if (e.target.closest('#btn-toggle-url-mode') || 
            e.target.closest('#url-input-box') || 
            e.target.closest('#food-url-input') || 
            e.target.closest('#btn-remove-image')) {
          return;
        }
        if (fileInput) fileInput.click();
      });
    }

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          handleFile(e.target.files[0]);
        }
      });
    }

    // Toggle URL mode
    if (toggleUrlBtn && urlBox) {
      toggleUrlBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isHidden = urlBox.style.display === 'none' || urlBox.style.display === '';
        urlBox.style.display = isHidden ? 'block' : 'none';
        toggleUrlBtn.innerHTML = isHidden 
          ? '<i class="fa-solid fa-cloud-arrow-up"></i> Use File Instead' 
          : '<i class="fa-solid fa-link"></i> Use URL Instead';
      });
    }

    // URL input preview
    if (urlInput) {
      urlInput.addEventListener('input', () => {
        const url = urlInput.value.trim();
        if (url) {
          this.uploadedImageSrc = url;
          if (previewImg) previewImg.src = url;
          if (idleBox) idleBox.style.display = 'none';
          if (previewBox) previewBox.style.display = 'block';
          this.updateLiveCardPreview();
        }
      });
    }

    // Drag and Drop
    if (dropzone) {
      ['dragenter', 'dragover'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropzone.classList.add('dragover');
        });
      });

      ['dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropzone.classList.remove('dragover');
        });
      });

      dropzone.addEventListener('drop', (e) => {
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleFile(e.dataTransfer.files[0]);
        }
      });
    }

    // Remove image button
    if (removeImgBtn) {
      removeImgBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.uploadedImageSrc = null;
        if (fileInput) fileInput.value = '';
        if (urlInput) urlInput.value = '';
        if (previewImg) previewImg.src = '';
        if (previewBox) previewBox.style.display = 'none';
        if (idleBox) idleBox.style.display = 'flex';
        this.updateLiveCardPreview();
      });
    }

    // Real-time live card preview synchronization
    const formInputs = [
      'upload-food-name', 'upload-food-category', 'upload-food-price', 
      'upload-food-tag', 'upload-food-prep', 'upload-food-cal', 
      'upload-food-servings', 'upload-food-ingredients', 'upload-food-desc'
    ];

    formInputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => this.updateLiveCardPreview());
        el.addEventListener('change', () => this.updateLiveCardPreview());
      }
    });

    // Reset Form
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (uploadForm) uploadForm.reset();
        this.uploadedImageSrc = null;
        if (previewBox) previewBox.style.display = 'none';
        if (idleBox) idleBox.style.display = 'flex';
        if (urlBox) urlBox.style.display = 'none';
        this.updateLiveCardPreview();
      });
    }

    // Form Submission
    if (uploadForm) {
      uploadForm.addEventListener('submit', (e) => this.handleFoodUpload(e));
    }
  }

  updateLiveCardPreview() {
    const nameVal = document.getElementById('upload-food-name')?.value.trim() || 'Your Delicious Dish Name';
    const catVal = document.getElementById('upload-food-category')?.value || 'burgers';
    const priceRaw = document.getElementById('upload-food-price')?.value;
    const priceVal = priceRaw ? parseFloat(priceRaw) : 12.99;
    const tagVal = document.getElementById('upload-food-tag')?.value || 'Chef Special';
    const prepVal = document.getElementById('upload-food-prep')?.value.trim() || '20-25 min';
    const descVal = document.getElementById('upload-food-desc')?.value.trim() || 'A wonderful appetizing description of your dish will appear right here when you type in the form.';
    
    // Default fallback images by category
    const defaultImages = {
      burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
      pizza: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80',
      pasta: 'https://images.unsplash.com/photo-1621996346565-e3d5d62810f4?auto=format&fit=crop&w=700&q=80',
      chicken: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=700&q=80',
      sandwiches: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80',
      desserts: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80',
      drinks: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80',
      healthy: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80'
    };

    const imgSrc = this.uploadedImageSrc || defaultImages[catVal] || defaultImages.burgers;

    const imgEl = document.getElementById('card-preview-img');
    const titleEl = document.getElementById('card-preview-title');
    const priceEl = document.getElementById('card-preview-price');
    const tagEl = document.getElementById('card-preview-tag');
    const timeEl = document.getElementById('card-preview-time');
    const descEl = document.getElementById('card-preview-desc');

    if (imgEl) imgEl.src = imgSrc;
    if (titleEl) titleEl.textContent = nameVal;
    if (priceEl) priceEl.textContent = `$${(isNaN(priceVal) ? 12.99 : priceVal).toFixed(2)}`;
    if (tagEl) {
      tagEl.textContent = tagVal;
      tagEl.className = `food-card-tag ${tagVal.toLowerCase().replace(/\s+/g, '-')}`;
    }
    if (timeEl) timeEl.textContent = prepVal;
    if (descEl) descEl.textContent = descVal;
  }

  handleFoodUpload(e) {
    if (e) e.preventDefault();

    const nameInput = document.getElementById('upload-food-name');
    const catInput = document.getElementById('upload-food-category');
    const priceInput = document.getElementById('upload-food-price');
    const tagInput = document.getElementById('upload-food-tag');
    const prepInput = document.getElementById('upload-food-prep');
    const calInput = document.getElementById('upload-food-cal');
    const servingsInput = document.getElementById('upload-food-servings');
    const ingredientsInput = document.getElementById('upload-food-ingredients');
    const descInput = document.getElementById('upload-food-desc');

    const errName = document.getElementById('err-food-name');
    const errPrice = document.getElementById('err-food-price');
    const errDesc = document.getElementById('err-food-desc');

    if (errName) errName.textContent = '';
    if (errPrice) errPrice.textContent = '';
    if (errDesc) errDesc.textContent = '';

    let isValid = true;
    const name = nameInput ? nameInput.value.trim() : '';
    const rawPrice = priceInput ? priceInput.value.trim() : '';
    const price = parseFloat(rawPrice);
    const desc = descInput ? descInput.value.trim() : '';

    if (!name) {
      if (errName) errName.textContent = 'Please enter a name for the dish.';
      if (nameInput) nameInput.focus();
      isValid = false;
    } else if (isNaN(price) || price < 0.50) {
      if (errPrice) errPrice.textContent = 'Please enter a valid price (min $0.50).';
      if (priceInput) priceInput.focus();
      isValid = false;
    } else if (!desc) {
      if (errDesc) errDesc.textContent = 'Please enter a brief description of the dish.';
      if (descInput) descInput.focus();
      isValid = false;
    }

    if (!isValid) {
      this.showToast('Incomplete Form ⚠️', 'Please fill in Dish Name, Price, and Description.', 'warning');
      return;
    }

    // Default category fallback image if no photo uploaded
    const defaultImages = {
      burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
      pizza: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80',
      pasta: 'https://images.unsplash.com/photo-1621996346565-e3d5d62810f4?auto=format&fit=crop&w=700&q=80',
      chicken: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=700&q=80',
      sandwiches: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80',
      desserts: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80',
      drinks: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80',
      healthy: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80'
    };

    const cat = catInput ? catInput.value : 'burgers';
    const finalImage = this.uploadedImageSrc || defaultImages[cat] || defaultImages.burgers;

    // Parse ingredients
    const rawIngs = ingredientsInput ? ingredientsInput.value.trim() : '';
    const ingredients = rawIngs 
      ? rawIngs.split(',').map(i => i.trim()).filter(Boolean)
      : ['Fresh Ingredients', 'Chef Crafted'];

    const newDish = {
      id: `custom-food-${Date.now()}`,
      name: name,
      category: cat,
      price: price,
      rating: 5.0,
      reviewsCount: 1,
      prepTime: prepInput ? prepInput.value.trim() || '20-25 min' : '20-25 min',
      calories: calInput ? calInput.value.trim() || '520 kcal' : '520 kcal',
      servings: servingsInput ? servingsInput.value.trim() || '1 Person' : '1 Person',
      isPopular: true,
      isCustom: true,
      tag: tagInput ? tagInput.value : 'Chef Special',
      desc: desc,
      ingredients: ingredients,
      img: finalImage
    };

    // Prepend new dish to customFoods state
    this.customFoods.unshift(newDish);
    this.saveCustomFoods();

    // Reset Form
    const uploadForm = document.getElementById('food-upload-form');
    if (uploadForm) uploadForm.reset();
    this.uploadedImageSrc = null;
    const previewBox = document.getElementById('dropzone-preview');
    const idleBox = document.getElementById('dropzone-idle');
    const urlBox = document.getElementById('url-input-box');
    if (previewBox) previewBox.style.display = 'none';
    if (idleBox) idleBox.style.display = 'flex';
    if (urlBox) urlBox.style.display = 'none';
    this.updateLiveCardPreview();

    // Show celebratory toast
    this.showToast('Dish Published! 🎉', `"${newDish.name}" is now live on the menu!`, 'success');

    // Switch menu filter to 'all' so the new item is clearly visible at the top
    this.filterMenuByCategory('all');

    // Scroll to Menu section smoothly
    const menuSec = document.getElementById('menu');
    if (menuSec) {
      setTimeout(() => {
        menuSec.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }

  // Render Customer Reviews Carousel
  renderReviewsSlider() {
    const track = document.getElementById('reviews-track');
    const dotsContainer = document.getElementById('slider-dots');
    if (!track || !dotsContainer) return;

    track.innerHTML = REVIEWS_DATA.map(rev => `
      <div class="review-slide">
        <div class="review-card">
          <i class="fa-solid fa-quote-left review-quote-icon"></i>
          <p class="review-text">"${rev.quote}"</p>
          <div class="review-stars">
            ${Array(rev.stars).fill('<i class="fa-solid fa-star"></i>').join('')}
          </div>
          <div class="review-author">
            <img src="${rev.avatar}" alt="${rev.name}" class="author-img" loading="lazy">
            <div class="author-info">
              <h4>${rev.name}</h4>
              <span>${rev.role}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    dotsContainer.innerHTML = REVIEWS_DATA.map((_, i) => `
      <div class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
    `).join('');

    dotsContainer.querySelectorAll('.slider-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        this.goToReview(parseInt(dot.dataset.index, 10));
      });
    });
  }

  goToReview(index) {
    const track = document.getElementById('reviews-track');
    const dots = document.querySelectorAll('.slider-dot');
    if (!track) return;

    this.currentReviewIndex = (index + REVIEWS_DATA.length) % REVIEWS_DATA.length;
    track.style.transform = `translateX(-${this.currentReviewIndex * 100}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === this.currentReviewIndex);
    });
  }

  startReviewAutoPlay() {
    if (this.reviewTimer) clearInterval(this.reviewTimer);
    this.reviewTimer = setInterval(() => {
      this.goToReview(this.currentReviewIndex + 1);
    }, 6000);
  }

  // ========================================================================
  // 4. Cart & Calculations System
  // ========================================================================

  addToCart(foodId, quantity = 1) {
    const food = this.getFoodById(foodId);
    if (!food) return;

    const existingIndex = this.cart.findIndex(item => item.id === foodId);
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({ id: foodId, quantity: quantity });
    }

    this.saveCart();
    this.showToast('Added to Cart! 🛒', `${food.name} (x${quantity}) was added.`, 'success');
  }

  updateQuantity(foodId, delta) {
    const itemIndex = this.cart.findIndex(item => item.id === foodId);
    if (itemIndex > -1) {
      this.cart[itemIndex].quantity += delta;
      if (this.cart[itemIndex].quantity <= 0) {
        this.cart.splice(itemIndex, 1);
      }
      this.saveCart();
    }
  }

  removeFromCart(foodId) {
    const item = this.getFoodById(foodId);
    this.cart = this.cart.filter(item => item.id !== foodId);
    this.saveCart();
    if (item) {
      this.showToast('Item Removed', `${item.name} removed from your cart.`, 'warning');
    }
  }

  clearCart() {
    if (this.cart.length === 0) return;
    this.cart = [];
    this.appliedDiscount = 0;
    this.appliedCouponCode = '';
    this.saveCart();
    this.showToast('Cart Cleared', 'All items have been removed.', 'warning');
  }

  calculateTotals() {
    let subtotal = 0;
    this.cart.forEach(cartItem => {
      const food = this.getFoodById(cartItem.id);
      if (food) {
        subtotal += food.price * cartItem.quantity;
      }
    });

    const discountAmount = subtotal * (this.appliedDiscount / 100);
    const discountedSubtotal = subtotal - discountAmount;
    
    // Delivery is free if discounted subtotal > $35 or if coupon FREESHIP applied
    const freeDeliveryThreshold = 35.00;
    let deliveryFee = subtotal > 0 ? (discountedSubtotal >= freeDeliveryThreshold || this.appliedCouponCode === 'FREESHIP' ? 0.00 : 3.99) : 0.00;
    
    const tax = subtotal > 0 ? discountedSubtotal * 0.08 : 0; // 8% sales tax
    const grandTotal = subtotal > 0 ? discountedSubtotal + deliveryFee + tax : 0;

    return {
      subtotal,
      discountAmount,
      deliveryFee,
      tax,
      grandTotal,
      freeDeliveryThreshold,
      remainingForFreeDelivery: Math.max(0, freeDeliveryThreshold - discountedSubtotal)
    };
  }

  updateCartBadge() {
    const badge = document.getElementById('cart-count');
    const drawerBadge = document.getElementById('cart-drawer-count');
    const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);

    if (badge) {
      badge.textContent = totalItems;
      badge.classList.remove('bump');
      void badge.offsetWidth; // trigger reflow
      badge.classList.add('bump');
    }
    if (drawerBadge) {
      drawerBadge.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
    }
  }

  renderCartDrawer() {
    const container = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-footer');
    const totals = this.calculateTotals();

    // Delivery Tracker
    const deliveryMsg = document.getElementById('delivery-progress-msg');
    const deliveryFill = document.getElementById('delivery-progress-fill');
    if (deliveryMsg && deliveryFill) {
      if (totals.subtotal === 0) {
        deliveryMsg.innerHTML = 'Add items to unlock <strong>FREE Delivery!</strong>';
        deliveryFill.style.width = '0%';
      } else if (totals.remainingForFreeDelivery <= 0 || totals.deliveryFee === 0) {
        deliveryMsg.innerHTML = '<strong class="text-success"><i class="fa-solid fa-circle-check"></i> You unlocked FREE Delivery!</strong>';
        deliveryFill.style.width = '100%';
      } else {
        const percent = Math.min(100, Math.round(((totals.freeDeliveryThreshold - totals.remainingForFreeDelivery) / totals.freeDeliveryThreshold) * 100));
        deliveryMsg.innerHTML = `Add <strong>$${totals.remainingForFreeDelivery.toFixed(2)}</strong> more for <strong>FREE Delivery!</strong>`;
        deliveryFill.style.width = `${percent}%`;
      }
    }

    if (!container) return;

    if (this.cart.length === 0) {
      container.innerHTML = `
        <div class="empty-cart-state">
          <i class="fa-solid fa-basket-shopping"></i>
          <h4>Your Cart is Empty</h4>
          <p>Explore our menu and add delicious meals to your cart!</p>
          <a href="#menu" class="btn btn-primary btn-sm" onclick="app.closeAllDrawers()">Browse Menu</a>
        </div>
      `;
      if (footer) footer.style.display = 'none';
      return;
    }

    if (footer) footer.style.display = 'block';

    container.innerHTML = this.cart.map(cartItem => {
      const food = this.getFoodById(cartItem.id);
      if (!food) return '';
      const itemTotal = (food.price * cartItem.quantity).toFixed(2);
      return `
        <div class="cart-item-card">
          <img src="${food.img}" alt="${food.name}" class="cart-item-img">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${food.name}</h4>
            <div class="cart-item-price">$${food.price.toFixed(2)} × ${cartItem.quantity} = <strong>$${itemTotal}</strong></div>
            <div class="cart-item-controls">
              <div class="cart-item-qty">
                <button class="cart-qty-btn" onclick="app.updateQuantity('${food.id}', -1)" aria-label="Decrease quantity">
                  <i class="fa-solid fa-minus"></i>
                </button>
                <span class="cart-qty-val">${cartItem.quantity}</span>
                <button class="cart-qty-btn" onclick="app.updateQuantity('${food.id}', 1)" aria-label="Increase quantity">
                  <i class="fa-solid fa-plus"></i>
                </button>
              </div>
              <button class="cart-item-remove" onclick="app.removeFromCart('${food.id}')" title="Remove item" aria-label="Remove item">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Update Pricing in Cart Footer
    const subtotalEl = document.getElementById('cart-subtotal');
    const discountRow = document.getElementById('cart-discount-row');
    const discountEl = document.getElementById('cart-discount');
    const deliveryEl = document.getElementById('cart-delivery-fee');
    const taxEl = document.getElementById('cart-tax');
    const grandTotalEl = document.getElementById('cart-grand-total');

    if (subtotalEl) subtotalEl.textContent = `$${totals.subtotal.toFixed(2)}`;
    if (discountRow && discountEl) {
      if (totals.discountAmount > 0) {
        discountRow.style.display = 'flex';
        discountEl.textContent = `-$${totals.discountAmount.toFixed(2)}`;
      } else {
        discountRow.style.display = 'none';
      }
    }
    if (deliveryEl) deliveryEl.textContent = totals.deliveryFee === 0 ? 'FREE' : `$${totals.deliveryFee.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${totals.tax.toFixed(2)}`;
    if (grandTotalEl) grandTotalEl.textContent = `$${totals.grandTotal.toFixed(2)}`;
  }

  // Coupon Application Logic
  applyCoupon(code) {
    const cleanCode = code.trim().toUpperCase();
    const feedback = document.getElementById('coupon-feedback');

    if (cleanCode === 'TASTY30' || cleanCode === 'FOODIE30') {
      this.appliedDiscount = 30;
      this.appliedCouponCode = 'TASTY30';
      if (feedback) {
        feedback.innerHTML = '<span class="text-success"><i class="fa-solid fa-circle-check"></i> Code TASTY30 applied: 30% OFF!</span>';
      }
      this.renderCartDrawer();
      this.showToast('Coupon Applied 🎉', '30% discount has been applied to your cart!', 'success');
    } else if (cleanCode === 'FREESHIP') {
      this.appliedDiscount = 0;
      this.appliedCouponCode = 'FREESHIP';
      if (feedback) {
        feedback.innerHTML = '<span class="text-success"><i class="fa-solid fa-circle-check"></i> Code FREESHIP applied: Free Delivery!</span>';
      }
      this.renderCartDrawer();
      this.showToast('Coupon Applied 🎉', 'Free delivery unlocked!', 'success');
    } else {
      if (feedback) {
        feedback.innerHTML = '<span class="text-primary"><i class="fa-solid fa-circle-xmark"></i> Invalid promo code. Try TASTY30</span>';
      }
    }
  }

  // ========================================================================
  // 5. Favorites System
  // ========================================================================

  toggleFavorite(foodId) {
    const index = this.favorites.indexOf(foodId);
    const food = this.getFoodById(foodId);
    
    if (index > -1) {
      this.favorites.splice(index, 1);
      this.showToast('Removed from Favorites', `${food ? food.name : 'Item'} removed.`, 'warning');
    } else {
      this.favorites.push(foodId);
      this.showToast('Saved to Favorites ❤️', `${food ? food.name : 'Item'} saved for later.`, 'success');
    }

    this.saveFavorites();
    this.renderPopularFoods();
    this.renderMenuFoods();

    // Also update modal fav button if modal is currently open
    if (this.modalActiveFood && this.modalActiveFood.id === foodId) {
      const modalFavBtn = document.getElementById('modal-food-fav-btn');
      if (modalFavBtn) {
        modalFavBtn.classList.toggle('favorited', this.favorites.includes(foodId));
      }
    }
  }

  updateFavBadge() {
    const badge = document.getElementById('fav-count');
    const drawerBadge = document.getElementById('fav-drawer-count');
    if (badge) badge.textContent = this.favorites.length;
    if (drawerBadge) drawerBadge.textContent = `${this.favorites.length} saved`;
  }

  renderFavoritesDrawer() {
    const container = document.getElementById('favorites-items-container');
    if (!container) return;

    if (this.favorites.length === 0) {
      container.innerHTML = `
        <div class="empty-cart-state">
          <i class="fa-regular fa-heart"></i>
          <h4>No Favorites Yet</h4>
          <p>Tap the heart icon on any dish to save it here!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.favorites.map(favId => {
      const food = this.getFoodById(favId);
      if (!food) return '';
      return `
        <div class="cart-item-card">
          <img src="${food.img}" alt="${food.name}" class="cart-item-img">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${food.name}</h4>
            <div class="cart-item-price">$${food.price.toFixed(2)}</div>
            <div class="cart-item-controls">
              <button class="btn btn-primary btn-sm" onclick="app.addToCart('${food.id}', 1)">
                <i class="fa-solid fa-plus"></i> Add to Cart
              </button>
              <button class="cart-item-remove" onclick="app.toggleFavorite('${food.id}')" title="Remove">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ========================================================================
  // 6. Food Details Modal
  // ========================================================================

  openFoodDetails(foodId) {
    const food = this.getFoodById(foodId);
    if (!food) return;

    this.modalActiveFood = food;
    this.modalQty = 1;

    const modal = document.getElementById('food-details-modal');
    const overlay = document.getElementById('backdrop-overlay');
    if (!modal) return;

    document.getElementById('modal-food-img').src = food.img;
    document.getElementById('modal-food-category').textContent = food.category;
    document.getElementById('modal-food-title').textContent = food.name;
    document.getElementById('modal-food-desc').textContent = food.desc;
    document.getElementById('modal-food-rating').innerHTML = `
      <span class="stars"><i class="fa-solid fa-star"></i> ${food.rating.toFixed(1)}</span>
      <span class="reviews-count">(${food.reviewsCount} verified reviews)</span>
    `;
    document.getElementById('modal-food-cal').textContent = food.calories;
    document.getElementById('modal-food-time').textContent = food.prepTime;
    document.getElementById('modal-food-servings').textContent = food.servings;
    document.getElementById('modal-food-price').textContent = `$${food.price.toFixed(2)}`;
    document.getElementById('modal-qty-value').textContent = '1';

    // Ingredients Pills
    const ingredientsBox = document.getElementById('modal-food-ingredients');
    if (ingredientsBox) {
      ingredientsBox.innerHTML = food.ingredients.map(ing => `
        <span class="ingredient-tag">${ing}</span>
      `).join('');
    }

    // Fav Button
    const favBtn = document.getElementById('modal-food-fav-btn');
    if (favBtn) {
      favBtn.classList.toggle('favorited', this.favorites.includes(food.id));
    }

    modal.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeFoodDetails() {
    const modal = document.getElementById('food-details-modal');
    const overlay = document.getElementById('backdrop-overlay');
    if (modal) modal.classList.remove('active');
    if (overlay && !document.querySelector('.cart-drawer.active, .favorites-drawer.active, .checkout-modal.active, .auth-modal.active')) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // ========================================================================
  // 7. Checkout Flow & Modals
  // ========================================================================

  openCheckout() {
    if (this.cart.length === 0) {
      this.showToast('Cart is Empty', 'Please add some items to your cart first.', 'warning');
      return;
    }

    this.closeAllDrawers();

    const checkoutModal = document.getElementById('checkout-modal');
    const overlay = document.getElementById('backdrop-overlay');
    const totals = this.calculateTotals();

    // Populate order summary in checkout modal
    const list = document.getElementById('checkout-items-list');
    if (list) {
      list.innerHTML = this.cart.map(cartItem => {
        const food = this.getFoodById(cartItem.id);
        if (!food) return '';
        return `
          <div class="checkout-item-row">
            <span class="chk-item-name">${food.name} <small class="text-muted">× ${cartItem.quantity}</small></span>
            <span class="chk-item-price">$${(food.price * cartItem.quantity).toFixed(2)}</span>
          </div>
        `;
      }).join('');
    }

    document.getElementById('chk-subtotal').textContent = `$${totals.subtotal.toFixed(2)}`;
    const chkDiscountRow = document.getElementById('chk-discount-row');
    if (chkDiscountRow) {
      if (totals.discountAmount > 0) {
        chkDiscountRow.style.display = 'flex';
        document.getElementById('chk-discount').textContent = `-$${totals.discountAmount.toFixed(2)}`;
      } else {
        chkDiscountRow.style.display = 'none';
      }
    }
    document.getElementById('chk-delivery').textContent = totals.deliveryFee === 0 ? 'FREE' : `$${totals.deliveryFee.toFixed(2)}`;
    document.getElementById('chk-tax').textContent = `$${totals.tax.toFixed(2)}`;
    document.getElementById('chk-grand-total').textContent = `$${totals.grandTotal.toFixed(2)}`;
    document.getElementById('btn-order-total').textContent = `$${totals.grandTotal.toFixed(2)}`;

    if (checkoutModal) checkoutModal.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeCheckout() {
    const modal = document.getElementById('checkout-modal');
    const overlay = document.getElementById('backdrop-overlay');
    if (modal) modal.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  handlePlaceOrder(e) {
    e.preventDefault();
    
    // Form Validation
    const name = document.getElementById('checkout-name').value.trim();
    const phone = document.getElementById('checkout-phone').value.trim();
    const email = document.getElementById('checkout-email').value.trim();
    const address = document.getElementById('checkout-address').value.trim();
    const city = document.getElementById('checkout-city').value.trim();
    const zip = document.getElementById('checkout-zip').value.trim();

    let isValid = true;

    // Reset error messages
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

    if (!name) {
      document.getElementById('chk-name-err').textContent = 'Please enter your full name.';
      isValid = false;
    }
    if (!phone || phone.length < 7) {
      document.getElementById('chk-phone-err').textContent = 'Please enter a valid phone number.';
      isValid = false;
    }
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      document.getElementById('chk-email-err').textContent = 'Please enter a valid email address.';
      isValid = false;
    }
    if (!address) {
      document.getElementById('chk-addr-err').textContent = 'Please enter your delivery street address.';
      isValid = false;
    }
    if (!city) {
      document.getElementById('chk-city-err').textContent = 'Please enter your city.';
      isValid = false;
    }
    if (!zip) {
      document.getElementById('chk-zip-err').textContent = 'Please enter your zip code.';
      isValid = false;
    }

    if (!isValid) return;

    // Submit Simulation
    const submitBtn = document.getElementById('place-order-submit-btn');
    if (submitBtn) {
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing Order...';
      submitBtn.disabled = true;
    }

    const totals = this.calculateTotals();
    const grandTotalStr = `$${totals.grandTotal.toFixed(2)}`;

    setTimeout(() => {
      // Order Completed Successfully
      if (submitBtn) {
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Place Order';
        submitBtn.disabled = false;
      }

      this.closeCheckout();

      // Show Order Success Modal
      const orderId = `#FH-${Math.floor(10000 + Math.random() * 90000)}`;
      document.getElementById('receipt-order-id').textContent = orderId;
      document.getElementById('receipt-customer-address').textContent = `${address}, ${city}`;
      document.getElementById('receipt-total-amount').textContent = grandTotalStr;

      const successModal = document.getElementById('order-success-modal');
      const overlay = document.getElementById('backdrop-overlay');
      if (successModal) successModal.classList.add('active');
      if (overlay) overlay.classList.add('active');

      // Clear the Cart
      this.cart = [];
      this.appliedDiscount = 0;
      this.appliedCouponCode = '';
      this.saveCart();

    }, 1200);
  }

  // ========================================================================
  // 8. Event Listeners & Interactive Handlers
  // ========================================================================

  setupEventListeners() {
    const overlay = document.getElementById('backdrop-overlay');

    // Cart Drawer Trigger & Close
    const cartToggle = document.getElementById('cart-toggle-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const closeCart = document.getElementById('close-cart-btn');

    if (cartToggle && cartDrawer) {
      cartToggle.addEventListener('click', () => {
        this.closeAllDrawers();
        cartDrawer.classList.add('active');
        if (overlay) overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    }

    if (closeCart) {
      closeCart.addEventListener('click', () => this.closeAllDrawers());
    }

    // Favorites Drawer Trigger & Close
    const favToggle = document.getElementById('wishlist-toggle-btn');
    const favDrawer = document.getElementById('favorites-drawer');
    const closeFav = document.getElementById('close-fav-btn');

    if (favToggle && favDrawer) {
      favToggle.addEventListener('click', () => {
        this.closeAllDrawers();
        favDrawer.classList.add('active');
        if (overlay) overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    }

    if (closeFav) {
      closeFav.addEventListener('click', () => this.closeAllDrawers());
    }

    // Backdrop Click closes all open overlays
    if (overlay) {
      overlay.addEventListener('click', () => {
        this.closeAllDrawers();
        this.closeFoodDetails();
        this.closeCheckout();
        this.closeAuthModal();
        const successModal = document.getElementById('order-success-modal');
        if (successModal) successModal.classList.remove('active');
      });
    }

    // Mobile Hamburger Nav
    const hamburger = document.getElementById('hamburger');
    const navbar = document.getElementById('navbar');

    if (hamburger && navbar) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navbar.classList.toggle('active');
      });

      // Close mobile menu on clicking any navigation link
      navbar.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          navbar.classList.remove('active');
        });
      });
    }

    // Search Toggle & Quick Search Box
    const searchBtn = document.getElementById('search-toggle-btn');
    const searchDropdown = document.getElementById('search-bar-dropdown');
    const searchInput = document.getElementById('quick-search-input');
    const searchClear = document.getElementById('search-clear-btn');
    const searchResults = document.getElementById('search-live-results');

    if (searchBtn && searchDropdown) {
      searchBtn.addEventListener('click', () => {
        searchDropdown.classList.toggle('active');
        if (searchDropdown.classList.contains('active') && searchInput) {
          searchInput.focus();
        }
      });
    }

    if (searchInput && searchResults && searchClear) {
      searchInput.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase().trim();
        searchClear.style.display = val ? 'block' : 'none';

        if (!val) {
          searchResults.innerHTML = '';
          return;
        }

        const matches = this.getAllFoods().filter(f => 
          f.name.toLowerCase().includes(val) || 
          f.category.toLowerCase().includes(val)
        ).slice(0, 5);

        if (matches.length === 0) {
          searchResults.innerHTML = '<div style="padding: 12px; color: var(--text-muted); text-align: center;">No matching dishes found.</div>';
        } else {
          searchResults.innerHTML = matches.map(f => `
            <div class="search-result-item" onclick="app.openFoodDetails('${f.id}'); document.getElementById('search-bar-dropdown').classList.remove('active');">
              <div class="search-res-info">
                <img src="${f.img}" alt="${f.name}" class="search-res-img">
                <div>
                  <div class="search-res-title">${f.name}</div>
                  <div class="search-res-cat">${f.category.toUpperCase()}</div>
                </div>
              </div>
              <div class="search-res-price">$${f.price.toFixed(2)}</div>
            </div>
          `).join('');
        }
      });

      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchResults.innerHTML = '';
        searchClear.style.display = 'none';
        searchInput.focus();
      });
    }

    // Menu Filter Buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterMenuByCategory(btn.dataset.category);
      });
    });

    // Menu In-page Search & Sort Controls
    const menuSearch = document.getElementById('menu-search-box');
    const menuSort = document.getElementById('menu-sort-select');
    const resetFilterBtn = document.getElementById('reset-filter-btn');

    if (menuSearch) {
      menuSearch.addEventListener('input', () => this.renderMenuFoods());
    }
    if (menuSort) {
      menuSort.addEventListener('change', () => this.renderMenuFoods());
    }
    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', () => {
        if (menuSearch) menuSearch.value = '';
        this.filterMenuByCategory('all');
      });
    }

    // Food Details Modal Controls
    const foodModalClose = document.getElementById('food-modal-close');
    const modalPlus = document.getElementById('modal-qty-plus');
    const modalMinus = document.getElementById('modal-qty-minus');
    const modalAddToCart = document.getElementById('modal-add-to-cart-btn');
    const modalFavBtn = document.getElementById('modal-food-fav-btn');

    if (foodModalClose) {
      foodModalClose.addEventListener('click', () => this.closeFoodDetails());
    }

    if (modalPlus) {
      modalPlus.addEventListener('click', () => {
        this.modalQty++;
        document.getElementById('modal-qty-value').textContent = this.modalQty;
      });
    }

    if (modalMinus) {
      modalMinus.addEventListener('click', () => {
        if (this.modalQty > 1) {
          this.modalQty--;
          document.getElementById('modal-qty-value').textContent = this.modalQty;
        }
      });
    }

    if (modalAddToCart) {
      modalAddToCart.addEventListener('click', () => {
        if (this.modalActiveFood) {
          this.addToCart(this.modalActiveFood.id, this.modalQty);
          this.closeFoodDetails();
        }
      });
    }

    if (modalFavBtn) {
      modalFavBtn.addEventListener('click', () => {
        if (this.modalActiveFood) {
          this.toggleFavorite(this.modalActiveFood.id);
        }
      });
    }

    // Coupon Apply Buttons
    const couponInput = document.getElementById('cart-coupon-input');
    const couponBtn = document.getElementById('apply-coupon-btn');
    if (couponBtn && couponInput) {
      couponBtn.addEventListener('click', () => {
        this.applyCoupon(couponInput.value);
      });
    }

    // Copy Promo Code Button
    const copyPromoBtn = document.getElementById('copy-promo-btn');
    if (copyPromoBtn) {
      copyPromoBtn.addEventListener('click', () => {
        navigator.clipboard.writeText('TASTY30').then(() => {
          const copyText = document.getElementById('copy-text');
          if (copyText) copyText.textContent = 'Copied! 🎉';
          this.showToast('Copied to Clipboard!', 'Use code TASTY30 on checkout for 30% OFF.', 'success');
          setTimeout(() => {
            if (copyText) copyText.textContent = 'Copy Code';
          }, 3000);
        });
      });
    }

    // Clear Cart & Proceed to Checkout Buttons
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');

    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', () => this.clearCart());
    }

    if (proceedCheckoutBtn) {
      proceedCheckoutBtn.addEventListener('click', () => this.openCheckout());
    }

    // Checkout Form & Close Controls
    const chkModalClose = document.getElementById('checkout-modal-close');
    const checkoutForm = document.getElementById('checkout-form');
    const successDoneBtn = document.getElementById('success-done-btn');

    if (chkModalClose) {
      chkModalClose.addEventListener('click', () => this.closeCheckout());
    }

    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => this.handlePlaceOrder(e));
    }

    if (successDoneBtn) {
      successDoneBtn.addEventListener('click', () => {
        const successModal = document.getElementById('order-success-modal');
        if (successModal) successModal.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    // Payment Radio Toggle
    const paymentRadios = document.querySelectorAll('input[name="payment-method"]');
    const cardFields = document.getElementById('card-fields-box');
    paymentRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        if (cardFields) {
          cardFields.style.display = e.target.value === 'card' ? 'block' : 'none';
        }
      });
    });

    // Reviews Slider Controls
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        this.goToReview(this.currentReviewIndex - 1);
        this.startReviewAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.goToReview(this.currentReviewIndex + 1);
        this.startReviewAutoPlay();
      });
    }

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        const email = emailInput ? emailInput.value.trim() : '';

        if (!email || !/\S+@\S+\.\S+/.test(email)) {
          this.showToast('Invalid Email', 'Please enter a valid email address.', 'warning');
          return;
        }

        emailInput.value = '';
        this.showToast('Subscribed! 💌', 'Welcome to TastyTrail VIP! Check your inbox for your 30% discount voucher.', 'success');
      });
    }

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const msg = document.getElementById('contact-message').value.trim();

        let valid = true;
        document.getElementById('contact-name-err').textContent = '';
        document.getElementById('contact-email-err').textContent = '';
        document.getElementById('contact-msg-err').textContent = '';

        if (!name) {
          document.getElementById('contact-name-err').textContent = 'Please enter your name.';
          valid = false;
        }
        if (!email || !/\S+@\S+\.\S+/.test(email)) {
          document.getElementById('contact-email-err').textContent = 'Please enter a valid email.';
          valid = false;
        }
        if (!msg) {
          document.getElementById('contact-msg-err').textContent = 'Please enter your message.';
          valid = false;
        }

        if (!valid) return;

        contactForm.reset();
        this.showToast('Message Sent! 🚀', 'Thank you for reaching out. We will get back to you within 2 hours.', 'success');
      });
    }

    // Auth (Login / Register) Modal
    const loginModalBtn = document.getElementById('login-modal-btn');
    const authModal = document.getElementById('auth-modal');
    const authClose = document.getElementById('auth-modal-close');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (loginModalBtn && authModal) {
      loginModalBtn.addEventListener('click', () => {
        this.closeAllDrawers();
        authModal.classList.add('active');
        if (overlay) overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    }

    if (authClose) {
      authClose.addEventListener('click', () => this.closeAuthModal());
    }

    if (tabLogin && tabRegister && loginForm && registerForm) {
      tabLogin.addEventListener('click', () => {
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
      });

      tabRegister.addEventListener('click', () => {
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        registerForm.style.display = 'block';
        loginForm.style.display = 'none';
      });

      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.closeAuthModal();
        this.showToast('Welcome Back! 👋', 'You have successfully logged in to TastyTrail.', 'success');
      });

      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.closeAuthModal();
        this.showToast('Account Created! 🎉', 'Welcome to TastyTrail! Enjoy $10 credit on your first order.', 'success');
      });
    }

    // Footer Category Links Click Delegation
    document.querySelectorAll('[data-cat-link]').forEach(link => {
      link.addEventListener('click', (e) => {
        const cat = e.currentTarget.getAttribute('data-cat-link');
        this.filterMenuByCategory(cat);
      });
    });
  }

  closeAllDrawers() {
    const cartDrawer = document.getElementById('cart-drawer');
    const favDrawer = document.getElementById('favorites-drawer');
    const overlay = document.getElementById('backdrop-overlay');

    if (cartDrawer) cartDrawer.classList.remove('active');
    if (favDrawer) favDrawer.classList.remove('active');
    
    if (overlay && !document.querySelector('.modal.active')) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    const overlay = document.getElementById('backdrop-overlay');
    if (modal) modal.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ========================================================================
  // 9. Scroll Effects, Back to Top & Toast Notifications
  // ========================================================================

  setupScrollEffects() {
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('back-to-top-btn');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;

      // Header sticky styling
      if (header) {
        header.classList.toggle('scrolled', scrollY > 50);
      }

      // Back to top visibility
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', scrollY > 400);
      }

      // Scroll Spy for Nav Links
      sections.forEach(sec => {
        const secHeight = sec.offsetHeight;
        const secTop = sec.offsetTop - 120;
        const secId = sec.getAttribute('id');

        if (scrollY > secTop && scrollY <= secTop + secHeight) {
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${secId}`);
          });
        }
      });
    });

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // Custom Toast Notification System
  showToast(title, message, type = 'primary') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconClass = 'fa-solid fa-bell';
    if (type === 'success') iconClass = 'fa-solid fa-circle-check';
    if (type === 'warning') iconClass = 'fa-solid fa-triangle-exclamation';

    toast.innerHTML = `
      <div class="toast-icon"><i class="${iconClass}"></i></div>
      <div class="toast-body">
        <strong>${title}</strong>
        <span>${message}</span>
      </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 4000);
  }
}

// Instantiate App on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new TastyTrailApp();
});
