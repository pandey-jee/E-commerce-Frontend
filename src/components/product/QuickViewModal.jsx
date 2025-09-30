import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { setQuickViewProduct } from '../../store/slices/uiSlice';

const QuickViewModal = () => {
  const dispatch = useDispatch();
  const { quickViewProduct } = useSelector(state => state.ui);

  if (!quickViewProduct) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50" 
        onClick={() => dispatch(setQuickViewProduct(null))} 
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-4xl bg-white dark:bg-gray-800 rounded-lg shadow-xl">
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={() => dispatch(setQuickViewProduct(null))}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            Quick view modal component will be implemented here
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;