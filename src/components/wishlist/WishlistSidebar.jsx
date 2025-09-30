import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { closeWishlist } from '../../store/slices/wishlistSlice';

const WishlistSidebar = () => {
  const dispatch = useDispatch();
  const { isOpen, items } = useSelector(state => state.wishlist);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => dispatch(closeWishlist())} />
      
      {/* Sidebar */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Wishlist</h2>
          <button
            onClick={() => dispatch(closeWishlist())}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-4 text-center text-gray-500 dark:text-gray-400">
          Wishlist component will be implemented here
        </div>
      </div>
    </div>
  );
};

export default WishlistSidebar;