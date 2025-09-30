import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import CartSidebar from '../cart/CartSidebar';
import WishlistSidebar from '../wishlist/WishlistSidebar';
import SearchModal from '../search/SearchModal';
import QuickViewModal from '../product/QuickViewModal';

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Sidebars and Modals */}
      <CartSidebar />
      <WishlistSidebar />
      <SearchModal />
      <QuickViewModal />
    </div>
  );
};

export default Layout;