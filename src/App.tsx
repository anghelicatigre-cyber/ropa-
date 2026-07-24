import React, { useState, useMemo } from 'react';
import { PRODUCTS } from './data/products';
import { Product, CartItem, ApparelSize, ColorOption, UserOrder } from './types';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryBrandFilter } from './components/CategoryBrandFilter';
import { ProductGrid } from './components/ProductGrid';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { PromotionalBanner } from './components/PromotionalBanner';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SizeChartModal } from './components/SizeChartModal';
import { StreetStyleSection } from './components/StreetStyleSection';
import { AccountModal } from './components/AccountModal';
import { Footer } from './components/Footer';
import { Check, Flame } from 'lucide-react';

export default function App() {
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [onlyOnSale, setOnlyOnSale] = useState(false);

  // Cart & Wishlist State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [orderHistory, setOrderHistory] = useState<UserOrder[]>([]);

  // Modals & Drawers State
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Checkout discount applied
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);
  const [checkoutPromoCode, setCheckoutPromoCode] = useState('');

  // Toast alert
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesBrand = product.brand.toLowerCase().includes(q);
        const matchesCategory = product.category.toLowerCase().includes(q);
        const matchesSku = product.sku.toLowerCase().includes(q);
        const matchesBadge = product.badge?.toLowerCase().includes(q) || false;
        if (!matchesName && !matchesBrand && !matchesCategory && !matchesSku && !matchesBadge) {
          return false;
        }
      }

      // Category match
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }

      // Brand match
      if (selectedBrand !== 'All' && product.brand !== selectedBrand) {
        return false;
      }

      // Size match
      if (selectedSize !== 'All' && !product.sizes.includes(selectedSize as ApparelSize)) {
        return false;
      }

      // Sale match
      if (onlyOnSale && !product.originalPrice && !product.badge?.includes('SALE')) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') return b.badge === 'NEW DROP' ? 1 : -1;
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });
  }, [searchQuery, selectedCategory, selectedBrand, selectedSize, onlyOnSale, sortBy]);

  // Add To Cart Handler
  const handleAddToCart = (product: Product, size: ApparelSize, color: ColorOption, qty = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor.name === color.name
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += qty;
        return updated;
      } else {
        return [...prev, { product, selectedSize: size, selectedColor: color, quantity: qty }];
      }
    });

    showToast(`Added ${product.name} (${size}) to your bag!`);
  };

  // Cart quantity controls
  const handleUpdateQuantity = (productId: string, size: string, colorName: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor.name === colorName
          ) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  // Remove from cart
  const handleRemoveFromCart = (productId: string, size: string, colorName: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor.name === colorName
          )
      )
    );
    showToast('Item removed from cart.');
  };

  // Wishlist toggle
  const handleToggleWishlist = (product: Product) => {
    setWishlistProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        showToast(`Removed ${product.name} from favorites.`);
        return prev.filter((p) => p.id !== product.id);
      } else {
        showToast(`Saved ${product.name} to favorites!`);
        return [...prev, product];
      }
    });
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedBrand('All');
    setSelectedSize('All');
    setOnlyOnSale(false);
    setSortBy('featured');
  };

  // Proceed from Cart to Checkout
  const handleProceedToCheckout = (discountAmount: number, promoCode: string) => {
    setCheckoutDiscount(discountAmount);
    setCheckoutPromoCode(promoCode);
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  // Order Completed
  const handleOrderPlaced = (newOrder: UserOrder) => {
    setOrderHistory((prev) => [newOrder, ...prev]);
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-sans selection:bg-[#E50914] selection:text-white" id="app-root">
      
      {/* Toast Alert Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#E50914] text-white font-extrabold text-xs uppercase px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 red-glow-lg animate-bounce" id="global-toast">
          <Check className="w-4 h-4 text-white" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Sticky Navbar */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlistProducts.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        selectedBrand={selectedBrand}
        onSelectBrand={setSelectedBrand}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={setSelectedCategory}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroBanner
          onShopClick={() => {
            const el = document.getElementById('clothing-product-grid');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onBrandSelect={(brand) => {
            setSelectedBrand(brand);
            const el = document.getElementById('clothing-product-grid');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Category & Brand Filters Strip */}
        <CategoryBrandFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onlyOnSale={onlyOnSale}
          onToggleSale={() => setOnlyOnSale(!onlyOnSale)}
          onResetFilters={handleResetFilters}
          totalProductsCount={filteredProducts.length}
        />

        {/* Responsive Clothing Product Grid */}
        <ProductGrid
          products={filteredProducts}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistProducts.map((p) => p.id)}
          onQuickView={(product) => setQuickViewProduct(product)}
          onResetFilters={handleResetFilters}
          searchQuery={searchQuery}
        />

        {/* High-Impact Promotional Banner */}
        <PromotionalBanner
          onExploreDrop={() => {
            setOnlyOnSale(true);
            const el = document.getElementById('clothing-product-grid');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Community Street Style Gallery */}
        <StreetStyleSection
          onQuickViewProduct={(p) => setQuickViewProduct(p)}
        />
      </main>

      {/* Footer */}
      <Footer onOpenSizeChart={() => setSizeChartOpen(true)} />

      {/* Drawers & Modals */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlistProducts.some((p) => p.id === quickViewProduct.id) : false}
        onOpenSizeChart={() => setSizeChartOpen(true)}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        discountAmount={checkoutDiscount}
        promoCode={checkoutPromoCode}
        onOrderPlaced={handleOrderPlaced}
      />

      <SizeChartModal
        isOpen={sizeChartOpen}
        onClose={() => setSizeChartOpen(false)}
      />

      <AccountModal
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
        orderHistory={orderHistory}
      />

    </div>
  );
}
