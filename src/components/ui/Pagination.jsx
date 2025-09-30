import React, { useState, useMemo } from 'react';
import { 
  ChevronLeftIcon, 
  ChevronRightIcon, 
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
  EllipsisHorizontalIcon
} from '@heroicons/react/24/outline';
import clsx from 'clsx';

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 10,
  onPageChange,
  onItemsPerPageChange,
  size = 'md',
  variant = 'default',
  loading = false,
  showInfo = true,
  showItemsPerPage = true,
  showFirstLast = true,
  showPrevNext = true,
  maxVisiblePages = 7,
  itemsPerPageOptions = [10, 25, 50, 100],
  className,
  disabled = false
}) => {
  const [isJumpToPageOpen, setIsJumpToPageOpen] = useState(false);
  const [jumpToPageValue, setJumpToPageValue] = useState('');

  // Size variants
  const sizeClasses = {
    sm: {
      button: 'px-2 py-1 text-xs',
      select: 'text-xs px-2 py-1',
      info: 'text-xs',
      input: 'px-2 py-1 text-xs w-12'
    },
    md: {
      button: 'px-3 py-2 text-sm',
      select: 'text-sm px-3 py-2',
      info: 'text-sm',
      input: 'px-3 py-2 text-sm w-16'
    },
    lg: {
      button: 'px-4 py-3 text-base',
      select: 'text-base px-4 py-3',
      info: 'text-base',
      input: 'px-4 py-3 text-base w-20'
    }
  };

  // Variant styles
  const variantClasses = {
    default: {
      container: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg',
      button: 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-600',
      activeButton: 'bg-teal-600 text-white border-teal-600',
      disabledButton: 'text-gray-400 dark:text-gray-500 cursor-not-allowed border-gray-200 dark:border-gray-700',
      info: 'text-gray-600 dark:text-gray-300'
    },
    minimal: {
      container: 'bg-transparent',
      button: 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700',
      activeButton: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300',
      disabledButton: 'text-gray-300 dark:text-gray-600 cursor-not-allowed',
      info: 'text-gray-500 dark:text-gray-400'
    },
    outlined: {
      container: 'bg-white dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-600 rounded-lg',
      button: 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 border-2 border-gray-300 dark:border-gray-600',
      activeButton: 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 border-teal-600 dark:border-teal-400',
      disabledButton: 'text-gray-400 dark:text-gray-500 cursor-not-allowed border-gray-200 dark:border-gray-700',
      info: 'text-gray-600 dark:text-gray-300'
    },
    solid: {
      container: 'bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 rounded-lg',
      button: 'text-teal-700 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-800/40 border border-teal-300 dark:border-teal-600',
      activeButton: 'bg-teal-600 text-white border-teal-600',
      disabledButton: 'text-teal-400 dark:text-teal-500 cursor-not-allowed border-teal-200 dark:border-teal-700',
      info: 'text-teal-700 dark:text-teal-300'
    }
  };

  const currentSize = sizeClasses[size];
  const currentVariant = variantClasses[variant];

  // Calculate visible page numbers
  const visiblePages = useMemo(() => {
    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const halfVisible = Math.floor(maxVisiblePages / 2);
    let start = Math.max(1, currentPage - halfVisible);
    let end = Math.min(totalPages, start + maxVisiblePages - 1);

    // Adjust start if we're near the end
    if (end - start + 1 < maxVisiblePages) {
      start = Math.max(1, end - maxVisiblePages + 1);
    }

    const pages = [];
    
    // Add first page and ellipsis if needed
    if (start > 1) {
      pages.push(1);
      if (start > 2) {
        pages.push('ellipsis-start');
      }
    }

    // Add visible pages
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    // Add ellipsis and last page if needed
    if (end < totalPages) {
      if (end < totalPages - 1) {
        pages.push('ellipsis-end');
      }
      pages.push(totalPages);
    }

    return pages;
  }, [currentPage, totalPages, maxVisiblePages]);

  // Calculate info text
  const startItem = Math.max(1, (currentPage - 1) * itemsPerPage + 1);
  const endItem = Math.min(totalItems, currentPage * itemsPerPage);

  const handlePageClick = (page) => {
    if (page !== currentPage && !loading && !disabled && onPageChange) {
      onPageChange(page);
    }
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    if (onItemsPerPageChange) {
      onItemsPerPageChange(newItemsPerPage);
    }
  };

  const handleJumpToPage = () => {
    const page = parseInt(jumpToPageValue);
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      handlePageClick(page);
    }
    setJumpToPageValue('');
    setIsJumpToPageOpen(false);
  };

  const PaginationButton = ({ onClick, disabled: buttonDisabled, active, children, ariaLabel }) => (
    <button
      onClick={onClick}
      disabled={disabled || loading || buttonDisabled}
      aria-label={ariaLabel}
      className={clsx(
        'inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2',
        currentSize.button,
        active 
          ? currentVariant.activeButton
          : (disabled || loading || buttonDisabled)
            ? currentVariant.disabledButton
            : currentVariant.button
      )}
    >
      {loading && active ? (
        <div className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent" />
      ) : (
        children
      )}
    </button>
  );

  if (totalPages <= 1 && !showInfo && !showItemsPerPage) {
    return null;
  }

  return (
    <div className={clsx(
      'flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4',
      currentVariant.container,
      className
    )}>
      {/* Info and Items Per Page */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {showInfo && totalItems > 0 && (
          <div className={clsx('whitespace-nowrap', currentSize.info, currentVariant.info)}>
            Showing {startItem.toLocaleString()} to {endItem.toLocaleString()} of {totalItems.toLocaleString()} results
          </div>
        )}
        
        {showItemsPerPage && itemsPerPageOptions.length > 1 && (
          <div className="flex items-center gap-2">
            <label className={clsx('whitespace-nowrap', currentSize.info, currentVariant.info)}>
              Show:
            </label>
            <select
              value={itemsPerPage}
              onChange={(e) => handleItemsPerPageChange(parseInt(e.target.value))}
              disabled={disabled || loading}
              className={clsx(
                'rounded-md border focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600',
                currentSize.select,
                disabled || loading ? 'opacity-50 cursor-not-allowed' : ''
              )}
            >
              {itemsPerPageOptions.map(option => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <span className={clsx('whitespace-nowrap', currentSize.info, currentVariant.info)}>
              per page
            </span>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center gap-1">
          {/* First Page */}
          {showFirstLast && (
            <PaginationButton
              onClick={() => handlePageClick(1)}
              disabled={currentPage === 1}
              ariaLabel="Go to first page"
            >
              <ChevronDoubleLeftIcon className="h-4 w-4" />
            </PaginationButton>
          )}

          {/* Previous Page */}
          {showPrevNext && (
            <PaginationButton
              onClick={() => handlePageClick(currentPage - 1)}
              disabled={currentPage === 1}
              ariaLabel="Go to previous page"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </PaginationButton>
          )}

          {/* Page Numbers */}
          <div className="flex items-center gap-1">
            {visiblePages.map((page, index) => {
              if (typeof page === 'string' && page.startsWith('ellipsis')) {
                return (
                  <div key={page} className="relative">
                    <button
                      onClick={() => setIsJumpToPageOpen(!isJumpToPageOpen)}
                      disabled={disabled || loading}
                      className={clsx(
                        'inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2',
                        currentSize.button,
                        disabled || loading 
                          ? currentVariant.disabledButton
                          : currentVariant.button
                      )}
                      aria-label="More pages"
                    >
                      <EllipsisHorizontalIcon className="h-4 w-4" />
                    </button>
                    
                    {/* Jump to Page Dropdown */}
                    {isJumpToPageOpen && (
                      <div className="absolute top-full mt-1 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg p-2 z-10">
                        <div className="flex items-center gap-2 whitespace-nowrap">
                          <span className={clsx('text-sm', currentVariant.info)}>Go to:</span>
                          <input
                            type="number"
                            min="1"
                            max={totalPages}
                            value={jumpToPageValue}
                            onChange={(e) => setJumpToPageValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleJumpToPage()}
                            className={clsx(
                              'border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white dark:bg-gray-700',
                              currentSize.input
                            )}
                            placeholder="Page"
                          />
                          <button
                            onClick={handleJumpToPage}
                            className="px-2 py-1 bg-teal-600 text-white rounded text-sm hover:bg-teal-700 transition"
                          >
                            Go
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <PaginationButton
                  key={page}
                  onClick={() => handlePageClick(page)}
                  active={page === currentPage}
                  ariaLabel={`Go to page ${page}`}
                >
                  {page}
                </PaginationButton>
              );
            })}
          </div>

          {/* Next Page */}
          {showPrevNext && (
            <PaginationButton
              onClick={() => handlePageClick(currentPage + 1)}
              disabled={currentPage === totalPages}
              ariaLabel="Go to next page"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </PaginationButton>
          )}

          {/* Last Page */}
          {showFirstLast && (
            <PaginationButton
              onClick={() => handlePageClick(totalPages)}
              disabled={currentPage === totalPages}
              ariaLabel="Go to last page"
            >
              <ChevronDoubleRightIcon className="h-4 w-4" />
            </PaginationButton>
          )}
        </div>
      )}
    </div>
  );
};

// Simple pagination component for minimal use cases
export const SimplePagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  loading,
  size = 'md',
  className 
}) => {
  return (
    <div className={clsx('flex items-center justify-center gap-2', className)}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || loading}
        className={clsx(
          'inline-flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
          size === 'sm' && 'px-2 py-1 text-xs',
          size === 'lg' && 'px-4 py-3 text-base'
        )}
      >
        <ChevronLeftIcon className="h-4 w-4 mr-1" />
        Previous
      </button>
      
      <span className="text-sm text-gray-700 dark:text-gray-300">
        Page {currentPage} of {totalPages}
      </span>
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages || loading}
        className={clsx(
          'inline-flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
          size === 'sm' && 'px-2 py-1 text-xs',
          size === 'lg' && 'px-4 py-3 text-base'
        )}
      >
        Next
        <ChevronRightIcon className="h-4 w-4 ml-1" />
      </button>
    </div>
  );
};

// Numbered pagination without extra features
export const NumberedPagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  maxVisible = 5,
  loading,
  className 
}) => {
  const getVisiblePages = () => {
    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const half = Math.floor(maxVisible / 2);
    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  return (
    <nav className={clsx('flex items-center justify-center gap-1', className)} aria-label="Pagination">
      {visiblePages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          disabled={loading}
          className={clsx(
            'px-3 py-2 text-sm font-medium rounded-md transition-colors',
            page === currentPage
              ? 'bg-teal-600 text-white'
              : 'text-gray-700 hover:text-teal-600 hover:bg-teal-50',
            loading && 'opacity-50 cursor-not-allowed'
          )}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}
    </nav>
  );
};

export default Pagination;