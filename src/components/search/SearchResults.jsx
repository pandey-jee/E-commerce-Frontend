import React from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../ui/EcommerceComponents';
import { StarIcon } from '@heroicons/react/24/solid';
import { Button, Badge } from '../ui';
import LoadingSpinner from '../ui/LoadingSpinner';

const SearchResults = ({
  results = [],
  loading = false,
  query = '',
  totalResults = 0,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  viewMode = 'grid',
  onViewModeChange,
  sortBy = 'relevance',
  onSortChange,
  className = ''
}) => {
  const highlightMatch = (text, query) => {
    if (!query || !text) return text;
    
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, index) => 
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={index} className="bg-yellow-200 text-gray-900 px-1 rounded">{part}</mark>
      ) : part
    );
  };

  const formatResultsText = () => {
    if (totalResults === 0) return 'No results found';
    if (totalResults === 1) return '1 result';
    return `${totalResults.toLocaleString()} results`;
  };

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price_low', label: 'Price: Low to High' },
    { value: 'price_high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Rating' },
    { value: 'newest', label: 'Newest First' },
    { value: 'popularity', label: 'Most Popular' },
    { value: 'discount', label: 'Highest Discount' }
  ];

  if (loading) {
    return (
      <div className={`flex items-center justify-center py-12 ${className}`}>
        <LoadingSpinner size="lg" text="Searching products..." />
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {query ? (
              <>Search results for "{highlightMatch(query, query)}"</>
            ) : (
              'All Products'
            )}
          </h2>
          <p className="text-gray-600 mt-1">
            {formatResultsText()}
            {currentPage > 1 && ` (Page ${currentPage} of ${totalPages})`}
          </p>
        </div>

        <div className="flex items-center space-x-4">
          {/* Sort Dropdown */}
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-700 whitespace-nowrap">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => onSortChange && onSortChange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm bg-white"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex rounded-lg border border-gray-300">
            <button
              onClick={() => onViewModeChange && onViewModeChange('grid')}
              className={`p-2 rounded-l-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-teal-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
              title="Grid View"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => onViewModeChange && onViewModeChange('list')}
              className={`p-2 rounded-r-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-teal-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
              title="List View"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* No Results */}
      {totalResults === 0 ? (
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-500 mb-6">
            {query ? (
              <>No products match your search for "{query}"</>
            ) : (
              'No products match your current filters'
            )}
          </p>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Try:</p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Checking your spelling</li>
              <li>• Using more general terms</li>
              <li>• Clearing some filters</li>
              <li>• Browsing our categories</li>
            </ul>
          </div>
          <div className="mt-6">
            <Link to="/shop">
              <Button variant="primary">
                Browse All Products
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Results Grid/List */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {results.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  highlightQuery={query}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((product) => (
                <div key={product._id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <img
                        src={product.images?.[0] || '/api/placeholder/120/120'}
                        alt={product.name}
                        className="h-24 w-24 rounded-lg object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-medium text-gray-900 mb-2">
                            <Link 
                              to={`/products/${product._id}`}
                              className="hover:text-teal-600 transition-colors"
                            >
                              {highlightMatch(product.name, query)}
                            </Link>
                          </h3>
                          <p className="text-sm text-gray-600 mb-2">
                            Brand: {highlightMatch(product.brand, query)}
                          </p>
                          <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                            {highlightMatch(product.description, query)}
                          </p>
                          
                          {/* Rating */}
                          <div className="flex items-center mb-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < Math.floor(product.rating || 0)
                                      ? 'text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                              <span className="ml-2 text-sm text-gray-600">
                                ({product.reviewCount || 0} reviews)
                              </span>
                            </div>
                          </div>

                          {/* Category and Stock */}
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>Category: {product.category?.name}</span>
                            <Badge 
                              variant={(product.stock?.quantity || 0) > 0 ? 'success' : 'error'}
                              size="sm"
                            >
                              {(product.stock?.quantity || 0) > 0 ? `${product.stock?.quantity || 0} in stock` : 'Out of stock'}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex flex-col items-end">
                          <div className="text-right mb-4">
                            <div className="text-2xl font-bold text-gray-900">
                              ₹{product.price?.toLocaleString()}
                            </div>
                            {product.originalPrice && product.originalPrice > product.price && (
                              <div className="text-sm text-gray-500 line-through">
                                ₹{product.originalPrice.toLocaleString()}
                              </div>
                            )}
                            {product.originalPrice && product.originalPrice > product.price && (
                              <Badge variant="success" size="sm" className="mt-1">
                                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                              </Badge>
                            )}
                          </div>

                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              disabled={(product.stock?.quantity || 0) === 0}
                            >
                              Add to Cart
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                            >
                              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                              </svg>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center mt-12">
              <nav className="flex items-center space-x-2">
                <Button
                  onClick={() => onPageChange && onPageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  variant="outline"
                  size="sm"
                >
                  Previous
                </Button>
                
                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1;
                  const showPage = page === 1 || page === totalPages || 
                    (page >= currentPage - 2 && page <= currentPage + 2);
                  
                  if (!showPage) {
                    if (page === currentPage - 3 || page === currentPage + 3) {
                      return <span key={page} className="px-2 text-gray-500">...</span>;
                    }
                    return null;
                  }
                  
                  return (
                    <Button
                      key={page}
                      onClick={() => onPageChange && onPageChange(page)}
                      variant={currentPage === page ? "primary" : "ghost"}
                      size="sm"
                    >
                      {page}
                    </Button>
                  );
                })}
                
                <Button
                  onClick={() => onPageChange && onPageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  variant="outline"
                  size="sm"
                >
                  Next
                </Button>
              </nav>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchResults;