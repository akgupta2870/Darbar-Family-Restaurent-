import React, { useState, useEffect } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import { OrderProvider, useOrder } from './context/OrderContext';
import { FirebaseService } from './services/firebaseService';
import { MenuItem, Offer, Customer, Order } from './types';

// Common Components
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { MobileBottomNav } from './components/common/MobileBottomNav';
import { Toast } from './components/common/Toast';

// Storefront Components
import { Hero } from './components/home/Hero';
import { DarbarSpecialSection } from './components/home/DarbarSpecialSection';
import { OffersBanner } from './components/home/OffersBanner';
import { TodaySpecial } from './components/home/TodaySpecial';
import { PopularDishes } from './components/home/PopularDishes';
import { WhyChooseUs } from './components/home/WhyChooseUs';
import { Reviews } from './components/home/Reviews';
import { RestaurantInfo } from './components/home/RestaurantInfo';
import { StorySection } from './components/home/StorySection';

// Menu & Details
import { MenuPage } from './components/menu/MenuPage';
import { FoodDetailModal } from './components/menu/FoodDetailModal';
import { CartDrawer } from './components/cart/CartDrawer';
import { ReservationModal } from './components/home/ReservationModal';

// Checkout & Order Tracking
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { OrderConfirmedPage } from './components/order/OrderConfirmedPage';
import { OrderTrackingPage } from './components/order/OrderTrackingPage';

// Admin Portal
import { AdminLayout } from './components/admin/AdminLayout';

const getViewFromPath = (): 'home' | 'menu' | 'offers' | 'track' | 'checkout' | 'confirmed' | 'story' | 'admin' => {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/^\/+/, '').split('/')[0].toLowerCase();
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const search = new URLSearchParams(window.location.search);
  if (path === 'admin' || hash === 'admin' || search.get('admin') === 'true' || search.get('view') === 'admin') return 'admin';
  if (path === 'menu' || hash === 'menu') return 'menu';
  if (path === 'offers' || hash === 'offers') return 'offers';
  if (path === 'track' || path === 'orders' || hash === 'track') return 'track';
  if (path === 'checkout' || hash === 'checkout') return 'checkout';
  if (path === 'confirmed' || hash === 'confirmed') return 'confirmed';
  if (path === 'story' || hash === 'story') return 'story';
  return 'home';
};

function MainApp() {
  const [currentView, setCurrentView] = useState<'home' | 'menu' | 'offers' | 'track' | 'checkout' | 'confirmed' | 'story' | 'admin'>(getViewFromPath);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedItemForDetails, setSelectedItemForDetails] = useState<MenuItem | null>(null);
  const [latestConfirmedOrder, setLatestConfirmedOrder] = useState<Order | null>(null);
  const [isGlobalReservationOpen, setIsGlobalReservationOpen] = useState(false);

  const { totalItemsCount, setIsCartOpen } = useCart();
  const { setActiveOrder } = useOrder();

  const loadData = async () => {
    const [fetchedItems, fetchedOffers, fetchedCustomers] = await Promise.all([
      FirebaseService.getMenuItems(),
      FirebaseService.getOffers(),
      FirebaseService.getCustomers(),
    ]);
    setMenuItems(fetchedItems);
    setOffers(fetchedOffers);
    setCustomers(fetchedCustomers);
  };

  useEffect(() => {
    loadData();
    const handlePopState = () => setCurrentView(getViewFromPath());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (view: string) => {
    setCurrentView(view as typeof currentView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const targetPath = view === 'home' ? '/' : `/${view}`;
    try {
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ view }, '', targetPath);
      }
    } catch {
      // safe fallback
    }
  };

  const handleOrderSuccess = (order: Order) => {
    setLatestConfirmedOrder(order);
    setActiveOrder(order);
    setCurrentView('confirmed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentView === 'admin') {
    return (
      <div className="min-h-screen bg-[#f8f7f4] text-stone-900">
        <Toast />
        <AdminLayout
          onBackToStore={() => handleNavigate('home')}
          menuItems={menuItems}
          onRefreshMenu={loadData}
          offers={offers}
          onRefreshOffers={loadData}
          customers={customers}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-[#2c1d13] flex flex-col justify-between selection:bg-[#f3dfa8] selection:text-[#2c1d13]">
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenReservation={() => setIsGlobalReservationOpen(true)}
      />

      <Toast />

      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <Hero
              onOrderNow={() => handleNavigate('menu')}
              onViewMenu={() => handleNavigate('menu')}
              onSeeAllOffers={() => handleNavigate('offers')}
            />
            <DarbarSpecialSection
              onSelectForDetails={(item) => setSelectedItemForDetails(item)}
              onViewMenu={() => handleNavigate('menu')}
            />
            <div className="bg-[#f8f3ea] border-y border-[#e8dcc8]">
              <PopularDishes
                items={menuItems}
                onSelectForDetails={(item) => setSelectedItemForDetails(item)}
                onViewMenu={() => handleNavigate('menu')}
              />
            </div>
            <OffersBanner />
            <div className="bg-[#f8f3ea] border-y border-[#e8dcc8]">
              <WhyChooseUs />
            </div>
            <Reviews />
            <div className="bg-[#f8f3ea] border-t border-[#e8dcc8]">
              <RestaurantInfo />
            </div>
          </>
        )}

        {currentView === 'menu' && (
          <MenuPage
            menuItems={menuItems}
            onSelectForDetails={(item) => setSelectedItemForDetails(item)}
            onProceedToCheckout={() => handleNavigate('checkout')}
          />
        )}

        {currentView === 'offers' && (
          <div className="py-6">
            <OffersBanner />
            <TodaySpecial
              items={menuItems}
              onSelectForDetails={(item) => setSelectedItemForDetails(item)}
              onViewMenu={() => handleNavigate('menu')}
            />
          </div>
        )}

        {currentView === 'checkout' && (
          <CheckoutPage
            onBackToMenu={() => handleNavigate('menu')}
            onOrderSuccess={handleOrderSuccess}
          />
        )}

        {currentView === 'confirmed' && latestConfirmedOrder && (
          <OrderConfirmedPage
            order={latestConfirmedOrder}
            onTrackOrder={() => handleNavigate('track')}
            onContinueShopping={() => handleNavigate('menu')}
          />
        )}

        {currentView === 'track' && (
          <OrderTrackingPage onBackToMenu={() => handleNavigate('menu')} />
        )}

        {currentView === 'story' && <StorySection />}
      </main>

      {/* Global Floating Cart Button on non-menu/checkout pages */}
      {totalItemsCount > 0 && currentView !== 'menu' && currentView !== 'checkout' && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label="Open cart"
          className="fixed bottom-[70px] md:bottom-6 right-4 sm:right-6 z-30 flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-sm shadow-lg shadow-[#5a3b08]/20 transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Cart</span>
          <span className="bg-white text-[#2c1d13] px-1.5 py-0.5 rounded font-mono tabular-nums text-xs font-bold">
            {totalItemsCount}
          </span>
        </button>
      )}

      <CartDrawer
        onProceedToCheckout={() => handleNavigate('checkout')}
        onExploreMenu={() => handleNavigate('menu')}
      />

      {selectedItemForDetails && (
        <FoodDetailModal
          item={selectedItemForDetails}
          onClose={() => setSelectedItemForDetails(null)}
        />
      )}

      <ReservationModal
        isOpen={isGlobalReservationOpen}
        onClose={() => setIsGlobalReservationOpen(false)}
      />

      <Footer onNavigate={handleNavigate} />

      <MobileBottomNav currentView={currentView} onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <OrderProvider>
        <MainApp />
      </OrderProvider>
    </CartProvider>
  );
}
