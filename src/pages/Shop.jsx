import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  fetchProducts, 
  setFilters, 
  resetFilters
} from '../store/slices/productsSlice';
import { clearFilters } from '../store/slices/searchSlice';
import { fetchCategories } from '../store/slices/categoriesSlice';
import { addToCart } from '../store/slices/cartSlice';
import { addToWishlist } from '../store/slices/wishlistSlice';
import { Button, Input, Card, Badge, ShopBreadcrumb } from '../components/ui';
import { ProductCard } from '../components/ui/EcommerceComponents';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import SearchBar from '../components/search/SearchBar';
import AdvancedFilters from '../components/search/AdvancedFilters';
import SearchResults from '../components/search/SearchResults';

const Shop = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const { 
    products, 
    loading, 
    filters, 
    pagination,
    totalProducts 
  } = useSelector(state => state.products);
  
  const { items: categories } = useSelector(state => state.categories);
  
  const { wishlist } = useSelector(state => state.wishlist);
  
  const [localFilters, setLocalFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    inStock: searchParams.get('inStock') === 'true',
    sortBy: searchParams.get('sortBy') || 'newest',
  });
  
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const filterParams = {
      ...localFilters,
      page: searchParams.get('page') || 1,
      limit: 12
    };
    
    dispatch(setFilters(filterParams));
    dispatch(fetchProducts(filterParams));
  }, [dispatch, localFilters, searchParams]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    
    // Update URL params
    const newSearchParams = new URLSearchParams(searchParams);
    if (value) {
      newSearchParams.set(key, value);
    } else {
      newSearchParams.delete(key);
    }
    newSearchParams.delete('page'); // Reset to first page on filter change
    setSearchParams(newSearchParams);
  };

  const handleClearFilters = () => {
    setLocalFilters({
      search: '',
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
      inStock: false,
      sortBy: 'newest',
    });
    setSearchParams({});
    dispatch(clearFilters());
  };

  const handleAddToCart = (productId) => {
    dispatch(addToCart({ productId, quantity: 1 }));
  };

  const handleAddToWishlist = (productId) => {
    dispatch(addToWishlist(productId));
  };

  const handleViewDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handlePageChange = (page) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set('page', page);
    setSearchParams(newSearchParams);
  };

  const brands = [...new Set(products?.map(p => p.brand).filter(Boolean))];
  const activeFiltersCount = Object.values(localFilters).filter(v => v && v !== 'newest').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <ShopBreadcrumb 
            categoryName={localFilters.category} 
            variant="default"
          />
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Shop Auto Parts</h1>
          
          {/* Search Bar */}
          <div className="mb-6">
            <SearchBar
              value={localFilters.search}
              onChange={(value) => handleFilterChange('search', value)}
              onClear={() => handleFilterChange('search', '')}
              placeholder="Search for auto parts, brands, or categories..."
              className="max-w-2xl"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-80">
            <div className="lg:sticky lg:top-4">
              {/* Mobile Filter Toggle */}
              <div className="lg:hidden mb-4">
                <Button
                  onClick={() => setShowFilters(!showFilters)}
                  variant="outline"
                  className="w-full justify-between"
                >
                  <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z" />
                  </svg>
                </Button>
              </div>

              {/* Advanced Filters */}
              <div className={`${showFilters ? 'block' : 'hidden lg:block'}`}>
                <AdvancedFilters
                  filters={localFilters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  categories={categories}
                  brands={brands}
                  activeFiltersCount={activeFiltersCount}
                />
              </div>
            </div>
          </div>

          {/* Search Results */}
          <div className="flex-1">
            <SearchResults
              results={products}
              loading={loading}
              query={localFilters.search}
              totalResults={totalProducts}
              currentPage={pagination?.currentPage || 1}
              totalPages={pagination?.totalPages || 1}
              onPageChange={handlePageChange}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              sortBy={localFilters.sortBy}
              onSortChange={(value) => handleFilterChange('sortBy', value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;