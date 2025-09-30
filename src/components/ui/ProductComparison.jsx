import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  XMarkIcon,
  PlusIcon,
  CheckIcon,
  MinusIcon,
  HeartIcon,
  ShoppingCartIcon,
  StarIcon,
  ScaleIcon,
  ArrowsRightLeftIcon,
  InformationCircleIcon,
  ChevronUpIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid, StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import clsx from 'clsx';

// Product Comparison Context
const ComparisonContext = React.createContext();

export const ComparisonProvider = ({ children }) => {
  const [comparisonItems, setComparisonItems] = useState([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const maxItems = 4;

  const addToComparison = (product) => {
    if (comparisonItems.length >= maxItems) {
      return { success: false, message: `Maximum ${maxItems} products can be compared` };
    }
    
    if (comparisonItems.find(item => item.id === product.id)) {
      return { success: false, message: 'Product already in comparison' };
    }
    
    setComparisonItems(prev => [...prev, product]);
    return { success: true, message: 'Added to comparison' };
  };

  const removeFromComparison = (productId) => {
    setComparisonItems(prev => prev.filter(item => item.id !== productId));
  };

  const clearComparison = () => {
    setComparisonItems([]);
  };

  const isInComparison = (productId) => {
    return comparisonItems.some(item => item.id === productId);
  };

  return (
    <ComparisonContext.Provider value={{
      comparisonItems,
      isComparisonOpen,
      setIsComparisonOpen,
      addToComparison,
      removeFromComparison,
      clearComparison,
      isInComparison,
      maxItems
    }}>
      {children}
    </ComparisonContext.Provider>
  );
};

export const useComparison = () => {
  const context = React.useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within ComparisonProvider');
  }
  return context;
};

// Compare Button Component
export const CompareButton = ({ 
  product, 
  size = 'md',
  variant = 'outline',
  showText = true,
  className 
}) => {
  const { addToComparison, removeFromComparison, isInComparison } = useComparison();
  const [isLoading, setIsLoading] = useState(false);
  const inComparison = isInComparison(product.id);

  const handleClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsLoading(true);
    
    try {
      if (inComparison) {
        removeFromComparison(product.id);
      } else {
        const result = addToComparison(product);
        if (!result.success) {
          // Show toast notification in real app
          console.warn(result.message);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base'
  };

  const variantClasses = {
    outline: inComparison 
      ? 'border-teal-600 bg-teal-50 text-teal-700 hover:bg-teal-100'
      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
    solid: inComparison
      ? 'bg-teal-600 text-white hover:bg-teal-700'
      : 'bg-gray-600 text-white hover:bg-gray-700',
    ghost: inComparison 
      ? 'text-teal-600 bg-teal-50 hover:bg-teal-100'
      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={clsx(
        'inline-flex items-center justify-center font-medium rounded-md border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      title={inComparison ? 'Remove from comparison' : 'Add to comparison'}
    >
      {isLoading ? (
        <div className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent" />
      ) : (
        <>
          {inComparison ? (
            <CheckIcon className="h-4 w-4" />
          ) : (
            <ScaleIcon className="h-4 w-4" />
          )}
          {showText && (
            <span className="ml-1">
              {inComparison ? 'In Compare' : 'Compare'}
            </span>
          )}
        </>
      )}
    </button>
  );
};

// Comparison Bar (floating at bottom)
export const ComparisonBar = () => {
  const { comparisonItems, isComparisonOpen, setIsComparisonOpen, clearComparison } = useComparison();

  if (comparisonItems.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg z-40">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <ScaleIcon className="h-5 w-5 text-teal-600" />
              <span className="font-medium text-gray-900 dark:text-white">
                Compare Products ({comparisonItems.length})
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              {comparisonItems.slice(0, 3).map((item) => (
                <div key={item.id} className="relative">
                  <img
                    src={item.images?.[0] || '/placeholder-product.png'}
                    alt={item.name}
                    className="h-10 w-10 object-cover rounded-md"
                  />
                  <button
                    onClick={() => removeFromComparison(item.id)}
                    className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                  >
                    <XMarkIcon className="h-3 w-3" />
                  </button>
                </div>
              ))}
              {comparisonItems.length > 3 && (
                <div className="h-10 w-10 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-300">
                  +{comparisonItems.length - 3}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsComparisonOpen(true)}
              className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors"
            >
              Compare Now
            </button>
            <button
              onClick={clearComparison}
              className="px-3 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white focus:outline-none"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Comparison Modal/Page
export const ComparisonModal = () => {
  const { comparisonItems, isComparisonOpen, setIsComparisonOpen, removeFromComparison } = useComparison();
  const [selectedCategories, setSelectedCategories] = useState(['all']);
  const [isSticky, setIsSticky] = useState(false);

  // Define comparison categories
  const comparisonCategories = {
    all: 'All Specifications',
    basic: 'Basic Information',
    pricing: 'Pricing & Availability',
    specifications: 'Technical Specifications',
    features: 'Features & Benefits',
    reviews: 'Reviews & Ratings',
    warranty: 'Warranty & Support'
  };

  // Sample comparison attributes - in real app, this would be dynamic based on product category
  const comparisonAttributes = [
    { key: 'name', label: 'Product Name', category: 'basic', type: 'text' },
    { key: 'price', label: 'Price', category: 'pricing', type: 'price' },
    { key: 'rating', label: 'Rating', category: 'reviews', type: 'rating' },
    { key: 'brand', label: 'Brand', category: 'basic', type: 'text' },
    { key: 'category', label: 'Category', category: 'basic', type: 'text' },
    { key: 'availability', label: 'Availability', category: 'pricing', type: 'availability' },
    { key: 'warranty', label: 'Warranty Period', category: 'warranty', type: 'text' },
    { key: 'material', label: 'Material', category: 'specifications', type: 'text' },
    { key: 'dimensions', label: 'Dimensions', category: 'specifications', type: 'text' },
    { key: 'weight', label: 'Weight', category: 'specifications', type: 'text' },
    { key: 'features', label: 'Key Features', category: 'features', type: 'list' },
    { key: 'pros', label: 'Pros', category: 'features', type: 'list' },
    { key: 'cons', label: 'Cons', category: 'features', type: 'list' }
  ];

  const filteredAttributes = selectedCategories.includes('all') 
    ? comparisonAttributes
    : comparisonAttributes.filter(attr => selectedCategories.includes(attr.category));

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    if (isComparisonOpen) {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isComparisonOpen]);

  if (!isComparisonOpen || comparisonItems.length === 0) return null;

  const renderAttributeValue = (product, attribute) => {
    const value = product[attribute.key];
    
    switch (attribute.type) {
      case 'price':
        return (
          <div className="text-lg font-semibold text-green-600">
            ${value?.toFixed(2) || 'N/A'}
          </div>
        );
      
      case 'rating':
        return (
          <div className="flex items-center space-x-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIconSolid
                  key={i}
                  className={clsx(
                    'h-4 w-4',
                    i < Math.floor(value || 0) ? 'text-yellow-400' : 'text-gray-300'
                  )}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-300">
              {value?.toFixed(1) || 'N/A'}
            </span>
          </div>
        );
      
      case 'availability':
        const isAvailable = value === 'in-stock' || value === true;
        return (
          <span className={clsx(
            'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
            isAvailable 
              ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
              : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
          )}>
            {isAvailable ? 'In Stock' : 'Out of Stock'}
          </span>
        );
      
      case 'list':
        if (!value || !Array.isArray(value)) return 'N/A';
        return (
          <ul className="text-sm space-y-1">
            {value.map((item, index) => (
              <li key={index} className="flex items-center">
                <CheckIcon className="h-3 w-3 text-green-500 mr-1 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        );
      
      default:
        return value || 'N/A';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-7xl mx-auto bg-white dark:bg-gray-900 rounded-lg shadow-xl">
          {/* Header */}
          <div className={clsx(
            'flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700',
            isSticky && 'sticky top-0 bg-white dark:bg-gray-900 z-10'
          )}>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Product Comparison
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                Compare {comparisonItems.length} products side by side
              </p>
            </div>
            <button
              onClick={() => setIsComparisonOpen(false)}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Category Filter */}
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-wrap gap-2">
              {Object.entries(comparisonCategories).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => {
                    if (key === 'all') {
                      setSelectedCategories(['all']);
                    } else {
                      setSelectedCategories(prev => {
                        const newCategories = prev.filter(c => c !== 'all');
                        if (newCategories.includes(key)) {
                          const filtered = newCategories.filter(c => c !== key);
                          return filtered.length === 0 ? ['all'] : filtered;
                        } else {
                          return [...newCategories, key];
                        }
                      });
                    }
                  }}
                  className={clsx(
                    'px-3 py-1 text-sm rounded-full border transition-colors',
                    selectedCategories.includes(key) || selectedCategories.includes('all')
                      ? 'bg-teal-100 border-teal-300 text-teal-800 dark:bg-teal-900/20 dark:border-teal-600 dark:text-teal-400'
                      : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-600'
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Product Headers */}
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="w-48 p-4 text-left font-medium text-gray-900 dark:text-white">
                    Specification
                  </th>
                  {comparisonItems.map((product) => (
                    <th key={product.id} className="p-4 text-center min-w-64">
                      <div className="space-y-3">
                        <div className="relative">
                          <button
                            onClick={() => removeFromComparison(product.id)}
                            className="absolute -top-2 -right-2 h-6 w-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 focus:outline-none"
                          >
                            <XMarkIcon className="h-4 w-4" />
                          </button>
                          <img
                            src={product.images?.[0] || '/placeholder-product.png'}
                            alt={product.name}
                            className="w-24 h-24 object-cover rounded-lg mx-auto"
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                            {product.name}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {product.brand}
                          </p>
                        </div>
                        <div className="flex flex-col space-y-2">
                          <button className="w-full px-3 py-2 bg-teal-600 text-white text-sm rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors">
                            <ShoppingCartIcon className="h-4 w-4 inline mr-1" />
                            Add to Cart
                          </button>
                          <button className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none transition-colors">
                            <HeartIcon className="h-4 w-4 inline mr-1" />
                            Wishlist
                          </button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Product Attributes */}
              <tbody>
                {filteredAttributes.map((attribute, index) => (
                  <tr 
                    key={attribute.key}
                    className={clsx(
                      'border-b border-gray-200 dark:border-gray-700',
                      index % 2 === 0 && 'bg-gray-50 dark:bg-gray-800/50'
                    )}
                  >
                    <td className="p-4 font-medium text-gray-900 dark:text-white">
                      {attribute.label}
                    </td>
                    {comparisonItems.map((product) => (
                      <td key={product.id} className="p-4 text-center">
                        {renderAttributeValue(product, attribute)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Actions */}
          <div className="p-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Comparing {comparisonItems.length} products
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none transition-colors"
                >
                  Print Comparison
                </button>
                <button
                  onClick={() => setIsComparisonOpen(false)}
                  className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Product Comparison Component
const ProductComparison = ({ 
  products = [],
  onAddToCart,
  onAddToWishlist,
  className 
}) => {
  return (
    <ComparisonProvider>
      <div className={className}>
        {products.map((product) => (
          <div key={product.id} className="relative">
            {/* Add compare button to existing product cards */}
            <CompareButton product={product} />
          </div>
        ))}
        
        <ComparisonBar />
        <ComparisonModal />
      </div>
    </ComparisonProvider>
  );
};

export default ProductComparison;