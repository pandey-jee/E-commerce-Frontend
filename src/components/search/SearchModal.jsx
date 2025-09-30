import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { closeModal } from '../../store/slices/uiSlice';

const SearchModal = () => {
  const dispatch = useDispatch();
  const { modals } = useSelector(state => state.ui);

  if (!modals.search) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50" 
        onClick={() => dispatch(closeModal('search'))} 
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-start justify-center p-4 pt-20">
        <div className="relative w-full max-w-lg bg-white dark:bg-gray-800 rounded-lg shadow-xl">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Search Products</h2>
            <button
              onClick={() => dispatch(closeModal('search'))}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            Search modal component will be implemented here
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;