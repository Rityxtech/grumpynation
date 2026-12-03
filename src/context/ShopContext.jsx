import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { PRODUCTS, SHIPBUBBLE_COURIERS, getVariantPrice } from '../data/products';

const ShopContext = createContext();

const VALID_PAGES = new Set([
  'home', 'shop', 'pdp', 'checkout', 'orders', 'order-details',
  'order-tracking', 'lookbook', 'about', 'search', 'terms',
  'privacy', 'login', 'signup', 'forgot-password', 'reset-password',
]);

const parseRouteFromHash = () => {
  const raw = (typeof window !== 'undefined' ? window.location.hash : '').replace(/^#\/?/, '');
  if (!raw) return { page: 'home', param: null };
  const [segment, param] = raw.split('/');
  if (segment === 'product') return { page: 'pdp', param: param || null };
  if (segment === 'track') return { page: 'order-tracking', param: param || null };
  if (segment === 'order') return { page: 'order-details', param: param || null };
  if (VALID_PAGES.has(segment)) return { page: segment, param: param || null };
  return { page: 'home', param: null };
};

const buildHashForRoute = (page, param = null) => {
  if (page === 'home') return '#/';
  if (page === 'pdp') return param ? `#/product/${param}` : '#/pdp';
  if (page === 'order-tracking') return param ? `#/track/${param}` : '#/track';
  if (page === 'order-details') return param ? `#/order/${param}` : '#/order-details';
  return `#/${page}`;
};

export const ShopProvider = ({ children }) => {
  const initialRoute = parseRouteFromHash();

  // Navigation State (persisted in URL hash & browser history)
  const [activePage, setActivePage] = useState(initialRoute.page);
  const [selectedProduct, setSelectedProduct] = useState(() => {
    if (initialRoute.page === 'pdp' && initialRoute.param) {
      return PRODUCTS.find((p) => p.id === initialRoute.param) || PRODUCTS[0];
    }
    return PRODUCTS[0];
  });

  // Auth State (restored from HttpOnly session cookie when backend is active)
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) setUser(data.user);
      })
      .catch(() => {});
  }, []);

  const login = async (email, password = '') => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.user) {
          setUser(data.user);
          navigateTo('home');
          return { ok: true };
        }
      } else if (res.status !== 404) {
        const err = await res.json().catch(() => ({}));
        return { ok: false, error: err.error || 'Invalid email or password.' };
      }
    } catch {
      // Fallback for offline / Vite-only preview
    }

    const nameFromEmail = email.split('@')[0]?.replace(/[._-]/g, ' ') || 'Patron';
    const formattedName = nameFromEmail.replace(/\b\w/g, (c) => c.toUpperCase());
    setUser({ name: formattedName, email });
    navigateTo('home');
    return { ok: true };
  };

  const signup = async ({ firstName, lastName, email, password = '' }) => {
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ firstName, lastName, email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.user) {
          setUser(data.user);
          navigateTo('home');
          return { ok: true };
        }
      } else if (res.status !== 404) {
        const err = await res.json().catch(() => ({}));
        return { ok: false, error: err.error || 'Unable to create account.' };
      }
    } catch {
      // Fallback for offline / Vite-only preview
    }

    setUser({ name: `${firstName} ${lastName}`.trim() || 'Patron', email });
    navigateTo('home');
    return { ok: true };
  };

  const logout = async () => {
    fetch('/api/auth/logout', { method: 'POST', credentials: 'include' }).catch(() => {});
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
  const [priceRange, setPriceRange] = useState([100000, 1200000]);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  // UI Overlays & Drawers (per modern-web-guidance)
  const [isCartOpen, setIsCartOpenState] = useState(false);
  const [isPageTransitioning, setIsPageTransitioning] = useState(false);
  const transitionTimerRef = useRef(null);

  const triggerPageLoader = (duration = 380) => {
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    setIsPageTransitioning(true);
    transitionTimerRef.current = setTimeout(() => {
      setIsPageTransitioning(false);
    }, duration);
  };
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
      subtotal: 340000,
      shippingFee: 18000,
      total: 373000,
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
      subtotal: 750000,
      shippingFee: 0,
      total: 750000,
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
      subtotal: 680000,
      shippingFee: 0,
      total: 695000,
      currentStep: 5,
      estimatedArrival: 'Delivered Nov 06, 11:40 AM'
    }
  ]);
  const [selectedOrder, setSelectedOrder] = useState(() => {
    if (initialRoute.page === 'order-details' && initialRoute.param) {
      return orders.find((o) => o.orderId === initialRoute.param) || orders[0];
    }
    return orders[0];
  });
  const [trackedOrder, setTrackedOrderState] = useState(() => {
    if (initialRoute.page === 'order-tracking' && initialRoute.param) {
      return orders.find((o) => o.orderId === initialRoute.param) || null;
    }
    return null;
  });

  const pushRouteHash = (page, param = null) => {
    const nextHash = buildHashForRoute(page, param);
    if (window.location.hash !== nextHash) {
      window.history.pushState({ page, param }, '', nextHash);
    }
  };

  const setTrackedOrder = (order) => {
    setTrackedOrderState(order);
    pushRouteHash('order-tracking', order?.orderId || null);
  };

  const setIsCartOpen = (nextOpen) => {
    if (nextOpen) {
      if (!isCartOpen) {
        window.history.pushState(
          { ...(window.history.state || {}), cartOpen: true },
          '',
          window.location.hash || '#/'
        );
      }
      setIsCartOpenState(true);
    } else {
      setIsCartOpenState(false);
      if (window.history.state?.cartOpen) {
        window.history.back();
      }
    }
  };

  useEffect(() => {
    const syncFromHash = (event) => {
      const route = parseRouteFromHash();
      const isCartHistoryState = Boolean(event?.state?.cartOpen);
      setIsCartOpenState(isCartHistoryState);

      setActivePage((prevPage) => {
        if (prevPage !== route.page) {
          triggerPageLoader(340);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return route.page;
      });

      if (route.page === 'pdp' && route.param) {
        const matchedProduct = PRODUCTS.find((p) => p.id === route.param);
        if (matchedProduct) setSelectedProduct(matchedProduct);
      } else if (route.page === 'order-details' && route.param) {
        const matchedOrder = orders.find((o) => o.orderId === route.param);
        if (matchedOrder) setSelectedOrder(matchedOrder);
      } else if (route.page === 'order-tracking') {
        const matchedOrder = route.param ? orders.find((o) => o.orderId === route.param) || null : null;
        setTrackedOrderState(matchedOrder);
      }
    };

    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.removeEventListener('popstate', syncFromHash);
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, [orders]);

  const openOrderDetails = (order) => {
    setSelectedOrder(order);
    navigateTo('order-details', null, order.orderId);
  };

  const openOrderTracking = (order) => {
    setSelectedOrder(order);
    setTrackedOrderState(order);
    navigateTo('order-tracking', null, order.orderId);
  };

  // Scroll to top on page change & record browser history entry
  const navigateTo = (page, product = null, paramOverride = null) => {
    if (product) setSelectedProduct(product);
    if (page === 'order-tracking' && !paramOverride) setTrackedOrderState(null);
    const param = paramOverride || (page === 'pdp' ? (product || selectedProduct)?.id : null);
    pushRouteHash(page, param);
    if (page !== activePage || product) {
      triggerPageLoader(380);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsCartOpenState(false);
    setIsMobileMenuOpen(false);
    setIsFilterSheetOpen(false);
    setIsSearchOpen(false);
  };

  const openPdp = (product) => {
    setSelectedProduct(product);
    navigateTo('pdp', product, product.id);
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
  const cartSubtotal = cart.reduce(
    (acc, item) => acc + getVariantPrice(item.product, item.selectedColor, item.selectedSize) * item.quantity,
    0
  );
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  // Complimentary delivery threshold: ₦500,000
  const freeShippingThreshold = 500000;
  const isFreeShipping = cartSubtotal >= freeShippingThreshold;
  const deliveryFee = isFreeShipping ? 0 : (selectedCourier?.basePrice || 18000);
  const orderTotal = cartSubtotal + deliveryFee + (giftWrap ? 15000 : 0);

  // Recalculate Shipbubble rates based on zipcode
  const updateShipbubbleRates = (postcode, city) => {
    setIsCalculatingShipbubble(true);
    setDeliveryLocation(prev => ({ ...prev, postcode, city }));
    fetch('/api/shipping/rates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postcode, city }),
    }).catch(() => {});
    setTimeout(() => {
      setIsCalculatingShipbubble(false);
    }, 600);
  };

  const placeOrder = async (customerData) => {
    let serverOrder = null;
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          firstName: customerData.firstName || 'Alexander',
          lastName: customerData.lastName || 'Vane',
          email: customerData.email || 'alexander.vane@couture.com',
          phone: customerData.phone || '+234 800 000 0000',
          address: customerData.address || '14 Adeola Odeku',
          city: customerData.city || deliveryLocation.city,
          state: customerData.state || deliveryLocation.state,
          courierId: selectedCourier.id,
          giftWrap,
          items: cart.map((item) => ({
            productId: item.product.id,
            colorName: item.selectedColor.name,
            size: item.selectedSize,
            quantity: item.quantity,
          })),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        serverOrder = data?.order || null;
      }
    } catch {
      // Fallback for offline / Vite-only preview
    }

    const newOrderId = serverOrder?.order_code || `GROMPY-${Math.floor(100000 + Math.random() * 900000)}`;
    const paymentLabels = {
      card: 'Paystack / Card •••• 9012',
      apple: 'Apple Pay',
      klarna: 'Pay in 4'
    };
    const newOrder = {
      orderId: newOrderId,
      date: 'Just now',
      status: serverOrder?.order_status || 'Order Confirmed',
      customerName: `${customerData.firstName || 'Alexander'} ${customerData.lastName || 'Vane'}`,
      email: customerData.email || 'alexander.vane@couture.com',
      phone: customerData.phone || '+234 800 000 0000',
      paymentMethod: paymentLabels[customerData.paymentMethod] || 'Paystack / Card •••• 9012',
      giftWrapIncluded: giftWrap,
      courier: selectedCourier,
      trackingCode: serverOrder?.tracking_code || `GN-NG-${Math.floor(1000000 + Math.random() * 9000000)}X`,
      destination: `${customerData.address || '14 Adeola Odeku'}, ${customerData.city || deliveryLocation.city}, ${customerData.state || 'LA'} ${customerData.zipcode || deliveryLocation.postcode}`,
      items: [...cart],
      subtotal: cartSubtotal,
      shippingFee: deliveryFee,
      total: serverOrder?.total_ngn ?? orderTotal,
      currentStep: serverOrder?.current_step || 1,
      estimatedArrival: serverOrder?.estimated_arrival || selectedCourier.eta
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
        isPageTransitioning,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        isFilterSheetOpen,
        setIsFilterSheetOpen,
        isSearchOpen,
        setIsSearchOpen,
        orders,
        selectedOrder,
        trackedOrder,
        setTrackedOrder,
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
