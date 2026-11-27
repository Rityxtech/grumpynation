import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS, SHIPBUBBLE_COURIERS } from '../data/products';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  // Navigation State
  const [activePage, setActivePage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);

  // Auth State
  const [user, setUser] = useState(null);

  const login = (email) => {
    const nameFromEmail = email.split('@')[0]?.replace(/[._-]/g, ' ') || 'Patron';
    const formattedName = nameFromEmail.replace(/\b\w/g, (c) => c.toUpperCase());
    setUser({ name: formattedName, email });
    navigateTo('home');
  };

  const signup = ({ firstName, lastName, email }) => {
    setUser({ name: `${firstName} ${lastName}`.trim() || 'Patron', email });
    navigateTo('home');
  };

  const logout = () => {
    setUser(null);
    navigateTo('login');
  };
  
  // Shopping States
  const [cart, setCart] = useState([
    {
      id: 'cart-init-1',
      product: PRODUCTS[0],
      selectedColor: PRODUCTS[0].colors[0],
      selectedSize: 'M',
      quantity: 1,
    }
  ]);
  const [wishlist, setWishlist] = useState(['grompy-02', 'grompy-03']);
  const [giftWrap, setGiftWrap] = useState(true);

  // Shipbubble Delivery States
  const [deliveryLocation, setDeliveryLocation] = useState({
    city: 'New York',
    postcode: '10012',
    state: 'NY',
    country: 'United States'
  });
  const [selectedCourier, setSelectedCourier] = useState(SHIPBUBBLE_COURIERS[0]);
  const [isCalculatingShipbubble, setIsCalculatingShipbubble] = useState(false);

  // Filter & Search States
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([100, 1200]);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  // UI Overlays & Drawers (per modern-web-guidance)
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Orders History & Active Selected Order State
  const [orders, setOrders] = useState([
    {
      orderId: 'GROMPY-849204',
      date: 'Today, 3:45 PM',
      status: 'In Transit',
      customerName: 'Alexander Vane',
      email: 'alexander.vane@couture.com',
      phone: '+1 (212) 555-0199',
      paymentMethod: 'Visa •••• 9012',
      giftWrapIncluded: true,
      courier: SHIPBUBBLE_COURIERS[0],
      trackingCode: 'GN-NY-9021489X',
      destination: '742 Broadway, Apt 4B, New York, NY 10003',
      items: [
        {
          product: PRODUCTS[0],
          selectedColor: PRODUCTS[0].colors[0],
          selectedSize: 'M',
          quantity: 1
        }
      ],
      subtotal: 340,
      shippingFee: 18.00,
      total: 373.00,
      currentStep: 3,
      estimatedArrival: 'Tomorrow by 2:00 PM'
    },
    {
      orderId: 'GROMPY-731902',
      date: 'Nov 18, 2026',
      status: 'Delivered',
      customerName: 'Alexander Vane',
      email: 'alexander.vane@couture.com',
      phone: '+1 (212) 555-0199',
      paymentMethod: 'Apple Pay',
      giftWrapIncluded: false,
      courier: SHIPBUBBLE_COURIERS[2],
      trackingCode: 'GN-NY-7319024A',
      destination: '742 Broadway, Apt 4B, New York, NY 10003',
      items: [
        {
          product: PRODUCTS[1],
          selectedColor: PRODUCTS[1].colors[0],
          selectedSize: 'EU 42',
          quantity: 1
        },
        {
          product: PRODUCTS[4],
          selectedColor: PRODUCTS[4].colors[0],
          selectedSize: 'Standard 52-20-145',
          quantity: 1
        }
      ],
      subtotal: 750,
      shippingFee: 0,
      total: 750.00,
      currentStep: 5,
      estimatedArrival: 'Delivered Nov 19, 1:15 PM'
    },
    {
      orderId: 'GROMPY-610485',
      date: 'Nov 04, 2026',
      status: 'Delivered',
      customerName: 'Alexander Vane',
      email: 'alexander.vane@couture.com',
      phone: '+1 (212) 555-0199',
      paymentMethod: 'Visa •••• 9012',
      giftWrapIncluded: true,
      courier: SHIPBUBBLE_COURIERS[1],
      trackingCode: 'GN-NY-6104851B',
      destination: '742 Broadway, Apt 4B, New York, NY 10003',
      items: [
        {
          product: PRODUCTS[2],
          selectedColor: PRODUCTS[2].colors[1],
          selectedSize: 'One Size (30 x 18 x 10 cm)',
          quantity: 1
        }
      ],
      subtotal: 680,
      shippingFee: 0,
      total: 695.00,
      currentStep: 5,
      estimatedArrival: 'Delivered Nov 06, 11:40 AM'
    }
  ]);
  const [selectedOrder, setSelectedOrder] = useState(orders[0]);

  const openOrderDetails = (order) => {
    setSelectedOrder(order);
    navigateTo('order-details');
  };

  const openOrderTracking = (order) => {
    setSelectedOrder(order);
    navigateTo('order-tracking');
  };

  // Scroll to top on page change
  const navigateTo = (page, product = null) => {
    if (product) setSelectedProduct(product);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsCartOpen(false);
    setIsMobileMenuOpen(false);
    setIsFilterSheetOpen(false);
    setIsSearchOpen(false);
  };

  const openPdp = (product) => {
    setSelectedProduct(product);
    navigateTo('pdp', product);
  };

  // Cart Handlers
  const addToCart = (product, color, size, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && 
                item.selectedColor.name === color.name && 
                item.selectedSize === size
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prev,
        {
          id: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          product,
          selectedColor: color,
          selectedSize: size,
          quantity
        }
      ];
    });

    setIsCartOpen(true);
  };

  const updateQuantity = (cartItemId, delta) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === cartItemId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  // Complimentary delivery threshold: $500
  const freeShippingThreshold = 500;
  const isFreeShipping = cartSubtotal >= freeShippingThreshold;
  const deliveryFee = isFreeShipping ? 0 : (selectedCourier?.basePrice || 18.00);
  const orderTotal = cartSubtotal + deliveryFee + (giftWrap ? 15 : 0);

  // Recalculate Shipbubble rates based on zipcode
  const updateShipbubbleRates = (postcode, city) => {
    setIsCalculatingShipbubble(true);
    setDeliveryLocation(prev => ({ ...prev, postcode, city }));
    setTimeout(() => {
      setIsCalculatingShipbubble(false);
    }, 600);
  };

  const placeOrder = (customerData) => {
    const newOrderId = `GROMPY-${Math.floor(100000 + Math.random() * 900000)}`;
    const paymentLabels = {
      card: 'Visa •••• 9012',
      apple: 'Apple Pay',
      klarna: 'Klarna Pay in 4'
    };
    const newOrder = {
      orderId: newOrderId,
      date: 'Just now',
      status: 'Order Confirmed',
      customerName: `${customerData.firstName || 'Alexander'} ${customerData.lastName || 'Vane'}`,
      email: customerData.email || 'alexander.vane@couture.com',
      phone: customerData.phone || '+1 (212) 555-0199',
      paymentMethod: paymentLabels[customerData.paymentMethod] || 'Visa •••• 9012',
      giftWrapIncluded: giftWrap,
      courier: selectedCourier,
      trackingCode: `GN-${customerData.state || deliveryLocation.state || 'VIP'}-${Math.floor(1000000 + Math.random() * 9000000)}X`,
      destination: `${customerData.address || '742 Broadway'}, ${customerData.city || deliveryLocation.city}, ${customerData.state || 'NY'} ${customerData.zipcode || deliveryLocation.postcode}`,
      items: [...cart],
      subtotal: cartSubtotal,
      shippingFee: deliveryFee,
      total: orderTotal,
      currentStep: 1,
      estimatedArrival: selectedCourier.eta
    };

    setOrders((prev) => [newOrder, ...prev]);
    setSelectedOrder(newOrder);
    setCart([]);
    navigateTo('order-details');
  };

  return (
    <ShopContext.Provider
      value={{
        activePage,
        navigateTo,
        selectedProduct,
        openPdp,
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        cartSubtotal,
        cartCount,
        deliveryFee,
        orderTotal,
        freeShippingThreshold,
        isFreeShipping,
        wishlist,
        toggleWishlist,
        giftWrap,
        setGiftWrap,
        deliveryLocation,
        selectedCourier,
        setSelectedCourier,
        isCalculatingShipbubble,
        updateShipbubbleRates,
        selectedCategory,
        setSelectedCategory,
        priceRange,
        setPriceRange,
        sortBy,
        setSortBy,
        searchQuery,
        setSearchQuery,
        isCartOpen,
        setIsCartOpen,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        isFilterSheetOpen,
        setIsFilterSheetOpen,
        isSearchOpen,
        setIsSearchOpen,
        orders,
        selectedOrder,
        lastOrder: selectedOrder,
        openOrderDetails,
        openOrderTracking,
        placeOrder,
        user,
        login,
        signup,
        logout
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used within a ShopProvider');
  return context;
};
