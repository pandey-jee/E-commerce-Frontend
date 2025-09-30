import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../store/slices/categoriesSlice';
import { AdjustmentsHorizontalIcon, FunnelIcon } from '@heroicons/react/24/outline';
import { Button, Card, Badge } from '../ui';

const AdvancedFilters = ({ 
  filters = {}, 
  onFiltersChange, 
  onClearFilters,
  className = '' 
}) => {
  const dispatch = useDispatch();
  const { items: categories } = useSelector(state => state.categories);
  
  const [localFilters, setLocalFilters] = useState({
    priceRange: [0, 100000],
    categories: [],
    brands: [],
    rating: 0,
    availability: '',
    discount: false,
    sortBy: 'relevance',
    ...filters
  });

  const [showMoreBrands, setShowMoreBrands] = useState(false);
  const [showMoreCategories, setShowMoreCategories] = useState(false);

  // Popular brands (this would typically come from an API)
  const popularBrands = [
    'Bosch', 'Denso', 'ACDelco', 'Motorcraft', 'NGK', 'Gates', 
    'Continental', 'Mahle', 'Febi', 'Monroe', 'KYB', 'Brembo',
    'Castrol', 'Mobil1', 'Shell', 'Valvoline'
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price_low', label: 'Price: Low to High' },
    { value: 'price_high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Rating' },
    { value: 'newest', label: 'Newest First' },
    { value: 'popularity', label: 'Most Popular' },
    { value: 'discount', label: 'Highest Discount' }
  ];

  const availabilityOptions = [
    { value: '', label: 'All Items' },
    { value: 'in_stock', label: 'In Stock' },
    { value: 'out_of_stock', label: 'Out of Stock' },
    { value: 'low_stock', label: 'Low Stock' }
  ];

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    if (onFiltersChange) {
      onFiltersChange(localFilters);
    }
  }, [localFilters, onFiltersChange]);

  const handlePriceRangeChange = (index, value) => {
    const newPriceRange = [...localFilters.priceRange];
    newPriceRange[index] = parseInt(value) || 0;
    
    // Ensure min doesn't exceed max and vice versa
    if (index === 0 && newPriceRange[0] > newPriceRange[1]) {
      newPriceRange[1] = newPriceRange[0];
    } else if (index === 1 && newPriceRange[1] < newPriceRange[0]) {
      newPriceRange[0] = newPriceRange[1];
    }
    
    setLocalFilters(prev => ({
      ...prev,
      priceRange: newPriceRange
    }));
  };

  const handleArrayFilterChange = (filterType, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter(item => item !== value)
        : [...prev[filterType], value]
    }));
  };

  const handleSingleFilterChange = (filterType, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearAll = () => {
    const clearedFilters = {
      priceRange: [0, 100000],
      categories: [],
      brands: [],
      rating: 0,
      availability: '',
      discount: false,
      sortBy: 'relevance'
    };
    setLocalFilters(clearedFilters);
    if (onClearFilters) {
      onClearFilters();
    }
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (localFilters.categories.length > 0) count++;
    if (localFilters.brands.length > 0) count++;
    if (localFilters.rating > 0) count++;
    if (localFilters.availability) count++;
    if (localFilters.discount) count++;
    if (localFilters.priceRange[0] > 0 || localFilters.priceRange[1] < 100000) count++;
    return count;
  };

  const renderStarRating = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="text-sm text-gray-600 ml-2">& up</span>
      </div>
    );
  };

  return (
    <div className={className}>
      <Card className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-medium text-gray-900">Filters</h3>
            {getActiveFiltersCount() > 0 && (
              <Badge variant="primary">
                {getActiveFiltersCount()}
              </Badge>
            )}
          </div>
          {getActiveFiltersCount() > 0 && (
            <Button
              onClick={handleClearAll}
              variant="ghost"
              size="sm"
              className="text-red-600 hover:text-red-700"
            >
              Clear All
            </Button>
          )}
        </div>

        <div className="space-y-8">
          {/* Sort By */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Sort By</h4>
            <select
              value={localFilters.sortBy}
              onChange={(e) => handleSingleFilterChange('sortBy', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Price Range</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="flex-1">
                  <label className="block text-xs text-gray-500 mb-1">Min Price</label>
                  <input
                    type="number"
                    min="0"
                    value={localFilters.priceRange[0]}
                    onChange={(e) => handlePriceRangeChange(0, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                    placeholder="0"
                  />
                </div>
                <div className="text-gray-400">-</div>
                <div className="flex-1">
                  <label className="block text-xs text-gray-500 mb-1">Max Price</label>
                  <input
                    type="number"
                    min="0"
                    value={localFilters.priceRange[1]}
                    onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                    placeholder="100000"
                  />
                </div>
              </div>
              <div className="text-center text-sm text-gray-600">
                ₹{localFilters.priceRange[0].toLocaleString()} - ₹{localFilters.priceRange[1].toLocaleString()}
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Categories</h4>
            <div className="max-h-40 overflow-y-auto space-y-2">
              {categories?.slice(0, showMoreCategories ? categories.length : 6).map((category) => (
                <label key={category._id} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={localFilters.categories.includes(category._id)}
                    onChange={() => handleArrayFilterChange('categories', category._id)}
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">{category.name}</span>
                  {category.productCount && (
                    <span className="ml-auto text-xs text-gray-500">
                      ({category.productCount})
                    </span>
                  )}
                </label>
              ))}
            </div>
            {categories?.length > 6 && (
              <button
                onClick={() => setShowMoreCategories(!showMoreCategories)}
                className="mt-2 text-sm text-teal-600 hover:text-teal-500"
              >
                {showMoreCategories ? 'Show Less' : `Show More (${categories.length - 6})`}
              </button>
            )}
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Brands</h4>
            <div className="max-h-40 overflow-y-auto space-y-2">
              {popularBrands.slice(0, showMoreBrands ? popularBrands.length : 8).map((brand) => (
                <label key={brand} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={localFilters.brands.includes(brand)}
                    onChange={() => handleArrayFilterChange('brands', brand)}
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">{brand}</span>
                </label>
              ))}
            </div>
            {popularBrands.length > 8 && (
              <button
                onClick={() => setShowMoreBrands(!showMoreBrands)}
                className="mt-2 text-sm text-teal-600 hover:text-teal-500"
              >
                {showMoreBrands ? 'Show Less' : `Show More (${popularBrands.length - 8})`}
              </button>
            )}
          </div>

          {/* Customer Rating */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Customer Rating</h4>
            <div className="space-y-2">
              {[4, 3, 2, 1].map((rating) => (
                <label key={rating} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    value={rating}
                    checked={localFilters.rating === rating}
                    onChange={() => handleSingleFilterChange('rating', rating)}
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                  />
                  <div className="ml-2">
                    {renderStarRating(rating)}
                  </div>
                </label>
              ))}
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  value={0}
                  checked={localFilters.rating === 0}
                  onChange={() => handleSingleFilterChange('rating', 0)}
                  className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">All Ratings</span>
              </label>
            </div>
          </div>

          {/* Availability */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Availability</h4>
            <div className="space-y-2">
              {availabilityOptions.map((option) => (
                <label key={option.value} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="availability"
                    value={option.value}
                    checked={localFilters.availability === option.value}
                    onChange={() => handleSingleFilterChange('availability', option.value)}
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Special Offers */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Special Offers</h4>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={localFilters.discount}
                onChange={(e) => handleSingleFilterChange('discount', e.target.checked)}
                className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">On Sale / Discounted</span>
            </label>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AdvancedFilters;