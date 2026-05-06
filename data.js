// Product Database
const PRODUCTS = [
  {
    id: 1,
    name: "T-shirt with Tape Details",
    category: "casual",
    price: 120,
    originalPrice: 120,
    discount: 0,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1516035069371-29a08e8be625?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 4.5,
    reviews: 124,
    colors: ["White", "Black", "Blue"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "This graphic t-shirt is perfect for any occasion. Crafted from soft and breathable fabric, it keeps you comfortable all day long."
  },
  {
    id: 2,
    name: "Skinny Fit Jeans",
    category: "formal",
    price: 240,
    originalPrice: 260,
    discount: 20,
    image: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1542272604-787c62d465d1?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 3.5,
    reviews: 89,
    colors: ["Blue", "Black", "Gray"],
    sizes: ["28", "30", "32", "34", "36", "38"],
    description: "Classic blue jeans that never go out of style. Perfect fit and comfortable wear for everyday use."
  },
  {
    id: 3,
    name: "Checkered Shirt",
    category: "casual",
    price: 180,
    originalPrice: 180,
    discount: 0,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1473831243895-35686200fbee?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 4.5,
    reviews: 156,
    colors: ["Red", "Blue", "Green"],
    sizes: ["S", "M", "L", "XL"],
    description: "Comfortable checkered shirt ideal for casual outings and everyday wear. Made with quality fabric."
  },
  {
    id: 4,
    name: "Sleeve Striped T-shirt",
    category: "casual",
    price: 130,
    originalPrice: 160,
    discount: 30,
    image: "https://images.unsplash.com/photo-1520975910616-1a32df3826ba?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1520975910616-1a32df3826ba?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 4.5,
    reviews: 92,
    colors: ["Orange", "White"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Stylish striped t-shirt with contrasting sleeve details. Perfect for casual and semi-formal occasions."
  },
  {
    id: 5,
    name: "Vertical Striped Shirt",
    category: "formal",
    price: 212,
    originalPrice: 232,
    discount: 20,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 5.0,
    reviews: 203,
    colors: ["Green", "Blue"],
    sizes: ["S", "M", "L", "XL"],
    description: "Elegant vertical striped shirt perfect for professional settings and formal events."
  },
  {
    id: 6,
    name: "Courage Graphic T-shirt",
    category: "casual",
    price: 145,
    originalPrice: 145,
    discount: 0,
    image: "https://images.unsplash.com/photo-1520975910616-1a32df3826ba?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1520975910616-1a32df3826ba?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 4.0,
    reviews: 141,
    colors: ["Orange"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Motivational graphic t-shirt with inspiring design. Made from premium cotton blend."
  },
  {
    id: 7,
    name: "Loose Fit Bermuda Shorts",
    category: "gym",
    price: 80,
    originalPrice: 80,
    discount: 0,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 3.0,
    reviews: 62,
    colors: ["Khaki", "Black"],
    sizes: ["S", "M", "L", "XL"],
    description: "Comfortable bermuda shorts for casual and gym wear. Breathable fabric keeps you cool."
  },
  {
    id: 8,
    name: "Faded Skinny Jeans",
    category: "formal",
    price: 210,
    originalPrice: 210,
    discount: 0,
    image: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 4.5,
    reviews: 178,
    colors: ["Black", "Blue"],
    sizes: ["28", "30", "32", "34", "36"],
    description: "Trendy faded black jeans with a perfect skinny fit for a modern look."
  }
];

// Cart Manager
class CartManager {
  constructor() {
    this.cart = this.loadCart();
  }

  loadCart() {
    try {
      const saved = localStorage.getItem('shopco_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  saveCart() {
    localStorage.setItem('shopco_cart', JSON.stringify(this.cart));
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: this.cart }));
  }

  addItem(productId, quantity = 1, size = 'M', color = 'Black') {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingItem = this.cart.find(item => item.id === productId && item.size === size && item.color === color);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
        size,
        color
      });
    }

    this.saveCart();
  }

  removeItem(productId, size, color) {
    this.cart = this.cart.filter(item => !(item.id === productId && item.size === size && item.color === color));
    this.saveCart();
  }

  updateQuantity(productId, size, color, quantity) {
    const item = this.cart.find(item => item.id === productId && item.size === size && item.color === color);
    if (item && quantity > 0) {
      item.quantity = quantity;
      this.saveCart();
    }
  }

  getCart() {
    return this.cart;
  }

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  getCartTotal() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }
}

// Initialize global cart manager
const cartManager = new CartManager();

// Product Helper Functions
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function getProductsByCategory(category) {
  if (category === 'all') return PRODUCTS;
  return PRODUCTS.filter(p => p.category === category);
}

function getCategories() {
  return ['casual', 'formal', 'gym', 'party'];
}
