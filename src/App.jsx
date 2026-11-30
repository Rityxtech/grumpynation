import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { Footer } from './components/layout/Footer';
import { MobileBottomDock } from './components/layout/MobileBottomDock';
import { CartDrawer } from './components/cart/CartDrawer';
import { PageLoader } from './components/ui/PageLoader';

// Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { OrderDetailsPage } from './pages/OrderDetailsPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { LookbookPage } from './pages/LookbookPage';
import { AboutPage } from './pages/AboutPage';
import { AuthPage } from './pages/AuthPage';
import { SearchPage } from './pages/SearchPage';
import { LegalPage } from './pages/LegalPage';

const MainContent = () => {
  const { activePage } = useShop();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-clip">
      <PageLoader />
      <Navbar />
      <CartDrawer />

      <div className="flex flex-1 min-h-0">
        <Sidebar />

        <div className="flex-1 min-w-0 flex flex-col">
          <main className="flex-1">
            {activePage === 'home' && <HomePage />}
            {activePage === 'shop' && <ShopPage />}
            {activePage === 'pdp' && <ProductDetailPage />}
            {activePage === 'checkout' && <CheckoutPage />}
            {activePage === 'orders' && <MyOrdersPage />}
            {activePage === 'order-details' && <OrderDetailsPage />}
            {activePage === 'order-tracking' && <OrderTrackingPage />}
            {activePage === 'lookbook' && <LookbookPage />}
            {activePage === 'about' && <AboutPage />}
            {activePage === 'search' && <SearchPage />}
            {['terms', 'privacy'].includes(activePage) && <LegalPage mode={activePage} />}
            {['login', 'signup', 'forgot-password', 'reset-password'].includes(activePage) && (
              <AuthPage mode={activePage} />
            )}
          </main>

          <Footer />
        </div>
      </div>

      <MobileBottomDock />

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className={`fixed right-3.5 lg:right-6 z-30 h-9 w-9 rounded-full bg-black/85 hover:bg-black text-white shadow-lg backdrop-blur-md border border-white/15 flex items-center justify-center transition-all active:scale-95 ${
            activePage === 'pdp' ? 'bottom-28 lg:bottom-6' : 'bottom-15 lg:bottom-6'
          }`}
        >
          <ArrowUp size={15} />
        </button>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <MainContent />
    </ShopProvider>
  );
}
