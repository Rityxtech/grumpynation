import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { Footer } from './components/layout/Footer';
import { MobileBottomDock } from './components/layout/MobileBottomDock';
import { CartDrawer } from './components/cart/CartDrawer';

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

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-clip">
      <Navbar />
      <CartDrawer />

      <div className="flex flex-1 min-h-0">
        <Sidebar />

        <div className="flex-1 min-w-0 flex flex-col">
          <main className="flex-1 pb-16 lg:pb-0">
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
