import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  FunnelIcon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  TagIcon,
  CurrencyDollarIcon,
  StarIcon,
  ShoppingBagIcon,
  CheckIcon,
  MinusIcon,
  PlusIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import clsx from 'clsx';

// Price Range Slider Component
const PriceRangeSlider = ({ 
  min = 0, 
  max = 1000, 
  value = [0, 1000], 
  onChange, 
  step = 10,
  currency = '$',
  className 
}) => {
  const [localValue, setLocalValue] = useState(value);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!isDragging) {
      setLocalValue(value);
    }
  }, [value, isDragging]);

  const handleRangeChange = useCallback((newValue) => {
    setLocalValue(newValue);
    onChange?.(newValue);
  }, [onChange]);

  const handleInputChange = useCallback((index, inputValue) => {
    const numValue = Math.max(min, Math.min(max, parseInt(inputValue) || 0));
    const newValue = [...localValue];
    newValue[index] = numValue;
    
    // Ensure min <= max
    if (index === 0 && newValue[0] > newValue[1]) {
      newValue[1] = newValue[0];
    } else if (index === 1 && newValue[1] < newValue[0]) {
      newValue[0] = newValue[1];
    }
    
    handleRangeChange(newValue);
  }, [localValue, min, max, handleRangeChange]);

  const percentage = useMemo(() => {
    const range = max - min;
    return [
      ((localValue[0] - min) / range) * 100,
      ((localValue[1] - min) / range) * 100
    ];
  }, [localValue, min, max]);

  return (
    <div className={clsx('space-y-4', className)}>
      <div className="relative">
        {/* Track */}
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full relative">
          {/* Active range */}
          <div 
            className="absolute h-2 bg-teal-500 rounded-full"
            style={{
              left: `${percentage[0]}%`,
              width: `${percentage[1] - percentage[0]}%`
            }}
          />
          
          {/* Min thumb */}
          <div 
            className="absolute w-4 h-4 bg-white border-2 border-teal-500 rounded-full cursor-pointer transform -translate-y-1 shadow-md hover:shadow-lg transition-shadow"
            style={{ left: `calc(${percentage[0]}% - 0.5rem)` }}
            onMouseDown={(e) => {
              setIsDragging(true);
              const rect = e.currentTarget.parentElement.getBoundingClientRect();
              
              const handleMouseMove = (e) => {
                const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
                const value = Math.round(min + (x / rect.width) * (max - min));
                handleRangeChange([Math.min(value, localValue[1]), localValue[1]]);
              };
              
              const handleMouseUp = () => {
                setIsDragging(false);
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
              };
              
              document.addEventListener('mousemove', handleMouseMove);
              document.addEventListener('mouseup', handleMouseUp);
            }}
          />
          
          {/* Max thumb */}
          <div 
            className="absolute w-4 h-4 bg-white border-2 border-teal-500 rounded-full cursor-pointer transform -translate-y-1 shadow-md hover:shadow-lg transition-shadow"
            style={{ left: `calc(${percentage[1]}% - 0.5rem)` }}
            onMouseDown={(e) => {
              setIsDragging(true);
              const rect = e.currentTarget.parentElement.getBoundingClientRect();
              
              const handleMouseMove = (e) => {
                const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
                const value = Math.round(min + (x / rect.width) * (max - min));
                handleRangeChange([localValue[0], Math.max(value, localValue[0])]);
              };
              
              const handleMouseUp = () => {
                setIsDragging(false);
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
              };
              
              document.addEventListener('mousemove', handleMouseMove);
              document.addEventListener('mouseup', handleMouseUp);
            }}
          />
        </div>
      </div>
      
      {/* Input fields */}
      <div className="flex items-center space-x-2">
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
            Min Price
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
              {currency}
            </span>
            <input
              type="number"
              value={localValue[0]}
              onChange={(e) => handleInputChange(0, e.target.value)}
              className="w-full pl-8 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white text-sm"
              min={min}
              max={max}
              step={step}
            />
          </div>
        </div>
        
        <div className="text-gray-400 dark:text-gray-500 pt-6">-</div>
        
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
            Max Price
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
              {currency}
            </span>
            <input
              type="number"
              value={localValue[1]}
              onChange={(e) => handleInputChange(1, e.target.value)}
              className="w-full pl-8 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white text-sm"
              min={min}
              max={max}
              step={step}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Star Rating Filter Component
const StarRatingFilter = ({ value = [], onChange, className }) => {
  const ratings = [5, 4, 3, 2, 1];

  const toggleRating = (rating) => {
    const newValue = value.includes(rating)
      ? value.filter(r => r !== rating)
      : [...value, rating];
    onChange?.(newValue);
  };

  return (
    <div className={clsx('space-y-2', className)}>
      {ratings.map((rating) => (
        <label key={rating} className="flex items-center cursor-pointer group">
          <input
            type="checkbox"
            checked={value.includes(rating)}
            onChange={() => toggleRating(rating)}
            className="sr-only"
          />
          <div className={clsx(
            'flex items-center w-full p-2 rounded-md transition-colors',
            value.includes(rating) 
              ? 'bg-teal-50 dark:bg-teal-900/20' 
              : 'hover:bg-gray-50 dark:hover:bg-gray-700'
          )}>
            <div className="flex items-center flex-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <StarIconSolid
                    key={i}
                    className={clsx(
                      'h-4 w-4',
                      i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'
                    )}
                  />
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                {rating} star{rating > 1 ? 's' : ''} & up
              </span>
            </div>
            <div className={clsx(
              'w-4 h-4 border-2 rounded flex items-center justify-center transition-colors',
              value.includes(rating)
                ? 'bg-teal-600 border-teal-600'
                : 'border-gray-300 dark:border-gray-600 group-hover:border-teal-500'
            )}>
              {value.includes(rating) && (
                <CheckIcon className="h-3 w-3 text-white" />
              )}
            </div>
          </div>
        </label>
      ))}
    </div>
  );
};

// Checkbox Group Component
const CheckboxGroup = ({ 
  options = [], 
  value = [], 
  onChange, 
  searchable = false,
  maxHeight = 200,
  className 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredOptions = useMemo(() => {
    if (!searchable || !searchTerm) return options;
    return options.filter(option => 
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [options, searchTerm, searchable]);

  const toggleOption = (optionValue) => {
    const newValue = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : [...value, optionValue];
    onChange?.(newValue);
  };

  const selectAll = () => {
    onChange?.(filteredOptions.map(opt => opt.value));
  };

  const clearAll = () => {
    const remainingValues = value.filter(v => 
      !filteredOptions.some(opt => opt.value === v)
    );
    onChange?.(remainingValues);
  };

  return (
    <div className={clsx('space-y-3', className)}>
      {searchable && (
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search options..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:text-white text-sm"
          />
        </div>
      )}
      
      {filteredOptions.length > 5 && (
        <div className="flex space-x-2">
          <button
            onClick={selectAll}
            className="text-xs text-teal-600 dark:text-teal-400 hover:underline"
          >
            Select All
          </button>
          <span className="text-xs text-gray-400">|</span>
          <button
            onClick={clearAll}
            className="text-xs text-gray-600 dark:text-gray-400 hover:underline"
          >
            Clear All
          </button>
        </div>
      )}
      
      <div 
        className="space-y-1 overflow-y-auto"
        style={{ maxHeight: `${maxHeight}px` }}
      >
        {filteredOptions.map((option) => (
          <label key={option.value} className="flex items-center cursor-pointer group">
            <input
              type="checkbox"
              checked={value.includes(option.value)}
              onChange={() => toggleOption(option.value)}
              className="sr-only"
            />
            <div className={clsx(
              'flex items-center w-full p-2 rounded-md transition-colors',
              value.includes(option.value) 
                ? 'bg-teal-50 dark:bg-teal-900/20' 
                : 'hover:bg-gray-50 dark:hover:bg-gray-700'
            )}>
              <div className={clsx(
                'w-4 h-4 border-2 rounded flex items-center justify-center mr-3 transition-colors',
                value.includes(option.value)
                  ? 'bg-teal-600 border-teal-600'
                  : 'border-gray-300 dark:border-gray-600 group-hover:border-teal-500'
              )}>
                {value.includes(option.value) && (
                  <CheckIcon className="h-3 w-3 text-white" />
                )}
              </div>
              <div className="flex-1">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {option.label}
                </span>
                {option.count && (
                  <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
                    ({option.count})
                  </span>
                )}
              </div>
            </div>
          </label>
        ))}
      </div>
      
      {filteredOptions.length === 0 && searchTerm && (
        <div className="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
          No options found for "{searchTerm}"
        </div>
      )}
    </div>
  );
};

// Filter Section Component
const FilterSection = ({ 
  title, 
  icon: Icon, 
  children, 
  isOpen = true, 
  onToggle,
  className 
}) => {
  return (
    <div className={clsx('border-b border-gray-200 dark:border-gray-700 last:border-b-0', className)}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      >
        <div className="flex items-center">
          {Icon && <Icon className="h-5 w-5 text-gray-500 dark:text-gray-400 mr-3" />}
          <span className="font-medium text-gray-900 dark:text-white">{title}</span>
        </div>
        {isOpen ? (
          <ChevronUpIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
        ) : (
          <ChevronDownIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
        )}
      </button>
      
      {isOpen && (
        <div className="px-4 pb-4">
          {children}
        </div>
      )}
    </div>
  );
};

// Main Advanced Search Filters Component
const AdvancedSearchFilters = ({
  filters = {},
  onFiltersChange,
  availableFilters = {},
  className,
  collapsible = true,
  showFilterCount = true,
  onReset
}) => {
  const [openSections, setOpenSections] = useState({
    price: true,
    categories: true,
    brands: true,
    rating: true,
    availability: true,
    features: false
  });

  const toggleSection = (section) => {
    if (!collapsible) return;
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const updateFilter = (key, value) => {
    onFiltersChange?.({
      ...filters,
      [key]: value
    });
  };

  const clearFilter = (key) => {
    const newFilters = { ...filters };
    delete newFilters[key];
    onFiltersChange?.(newFilters);
  };

  const getActiveFilterCount = () => {
    return Object.keys(filters).reduce((count, key) => {
      const value = filters[key];
      if (Array.isArray(value)) {
        return count + value.length;
      } else if (value !== null && value !== undefined && value !== '') {
        return count + 1;
      }
      return count;
    }, 0);
  };

  const activeCount = getActiveFilterCount();

  // Sample filter options - in real app, these would come from props or API
  const defaultAvailableFilters = {
    categories: [
      { value: 'electronics', label: 'Electronics', count: 156 },
      { value: 'clothing', label: 'Clothing', count: 89 },
      { value: 'home', label: 'Home & Garden', count: 76 },
      { value: 'sports', label: 'Sports', count: 45 },
      { value: 'books', label: 'Books', count: 234 },
      { value: 'toys', label: 'Toys & Games', count: 67 }
    ],
    brands: [
      { value: 'apple', label: 'Apple', count: 45 },
      { value: 'samsung', label: 'Samsung', count: 38 },
      { value: 'nike', label: 'Nike', count: 29 },
      { value: 'adidas', label: 'Adidas', count: 24 },
      { value: 'sony', label: 'Sony', count: 31 },
      { value: 'lg', label: 'LG', count: 18 }
    ],
    availability: [
      { value: 'in-stock', label: 'In Stock', count: 456 },
      { value: 'out-of-stock', label: 'Out of Stock', count: 23 },
      { value: 'pre-order', label: 'Pre-order', count: 12 },
      { value: 'on-sale', label: 'On Sale', count: 78 }
    ],
    features: [
      { value: 'free-shipping', label: 'Free Shipping', count: 234 },
      { value: 'express-delivery', label: 'Express Delivery', count: 123 },
      { value: 'warranty', label: 'Warranty Included', count: 189 },
      { value: 'eco-friendly', label: 'Eco-Friendly', count: 56 },
      { value: 'new-arrival', label: 'New Arrival', count: 34 }
    ]
  };

  const mergedFilters = { ...defaultAvailableFilters, ...availableFilters };

  return (
    <div className={clsx('bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700', className)}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center">
          <FunnelIcon className="h-5 w-5 text-gray-500 dark:text-gray-400 mr-2" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Filters</h3>
          {showFilterCount && activeCount > 0 && (
            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800 dark:bg-teal-900/20 dark:text-teal-400">
              {activeCount}
            </span>
          )}
        </div>
        
        {activeCount > 0 && (
          <button
            onClick={onReset}
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white flex items-center"
          >
            <ArrowPathIcon className="h-4 w-4 mr-1" />
            Reset
          </button>
        )}
      </div>

      {/* Active Filters */}
      {activeCount > 0 && (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap gap-2">
            {Object.entries(filters).map(([key, value]) => {
              if (!value || (Array.isArray(value) && value.length === 0)) return null;
              
              let displayValue;
              if (Array.isArray(value)) {
                displayValue = value.length > 3 
                  ? `${value.slice(0, 3).join(', ')} +${value.length - 3}`
                  : value.join(', ');
              } else if (key === 'priceRange') {
                displayValue = `$${value[0]} - $${value[1]}`;
              } else {
                displayValue = String(value);
              }
              
              return (
                <span
                  key={key}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-800 dark:bg-teal-900/20 dark:text-teal-400"
                >
                  {key}: {displayValue}
                  <button
                    onClick={() => clearFilter(key)}
                    className="ml-2 hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    <XMarkIcon className="h-3 w-3" />
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Filter Sections */}
      <div>
        {/* Price Range */}
        <FilterSection
          title="Price Range"
          icon={CurrencyDollarIcon}
          isOpen={openSections.price}
          onToggle={() => toggleSection('price')}
        >
          <PriceRangeSlider
            min={0}
            max={2000}
            value={filters.priceRange || [0, 2000]}
            onChange={(value) => updateFilter('priceRange', value)}
            step={25}
          />
        </FilterSection>

        {/* Categories */}
        <FilterSection
          title="Categories"
          icon={TagIcon}
          isOpen={openSections.categories}
          onToggle={() => toggleSection('categories')}
        >
          <CheckboxGroup
            options={mergedFilters.categories}
            value={filters.categories || []}
            onChange={(value) => updateFilter('categories', value)}
            searchable
          />
        </FilterSection>

        {/* Brands */}
        <FilterSection
          title="Brands"
          icon={ShoppingBagIcon}
          isOpen={openSections.brands}
          onToggle={() => toggleSection('brands')}
        >
          <CheckboxGroup
            options={mergedFilters.brands}
            value={filters.brands || []}
            onChange={(value) => updateFilter('brands', value)}
            searchable
          />
        </FilterSection>

        {/* Rating */}
        <FilterSection
          title="Customer Rating"
          icon={StarIcon}
          isOpen={openSections.rating}
          onToggle={() => toggleSection('rating')}
        >
          <StarRatingFilter
            value={filters.rating || []}
            onChange={(value) => updateFilter('rating', value)}
          />
        </FilterSection>

        {/* Availability */}
        <FilterSection
          title="Availability"
          icon={CheckIcon}
          isOpen={openSections.availability}
          onToggle={() => toggleSection('availability')}
        >
          <CheckboxGroup
            options={mergedFilters.availability}
            value={filters.availability || []}
            onChange={(value) => updateFilter('availability', value)}
          />
        </FilterSection>

        {/* Features */}
        <FilterSection
          title="Features"
          icon={AdjustmentsHorizontalIcon}
          isOpen={openSections.features}
          onToggle={() => toggleSection('features')}
        >
          <CheckboxGroup
            options={mergedFilters.features}
            value={filters.features || []}
            onChange={(value) => updateFilter('features', value)}
          />
        </FilterSection>
      </div>
    </div>
  );
};

export default AdvancedSearchFilters;
export { PriceRangeSlider, StarRatingFilter, CheckboxGroup, FilterSection };