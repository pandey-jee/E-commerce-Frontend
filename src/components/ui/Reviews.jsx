import React, { useState, useEffect } from 'react';
import { 
  StarIcon as StarIconOutline,
  HandThumbUpIcon,
  HandThumbDownIcon,
  FlagIcon,
  CheckIcon,
  XMarkIcon,
  EyeIcon,
  EyeSlashIcon,
  ChatBubbleLeftRightIcon,
  UserIcon,
  CalendarIcon,
  ShoppingBagIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import clsx from 'clsx';

// Star Rating Component
export const StarRating = ({ 
  rating = 0, 
  maxRating = 5, 
  size = 'md',
  interactive = false,
  onChange,
  showValue = false,
  className,
  readOnly = false
}) => {
  const [hoverRating, setHoverRating] = useState(0);
  const [currentRating, setCurrentRating] = useState(rating);

  useEffect(() => {
    setCurrentRating(rating);
  }, [rating]);

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
    xl: 'h-8 w-8'
  };

  const handleClick = (value) => {
    if (!interactive || readOnly) return;
    setCurrentRating(value);
    if (onChange) onChange(value);
  };

  const handleMouseEnter = (value) => {
    if (!interactive || readOnly) return;
    setHoverRating(value);
  };

  const handleMouseLeave = () => {
    if (!interactive || readOnly) return;
    setHoverRating(0);
  };

  const displayRating = hoverRating || currentRating;

  return (
    <div className={clsx('flex items-center gap-1', className)}>
      <div className="flex items-center">
        {Array.from({ length: maxRating }, (_, index) => {
          const starValue = index + 1;
          const isFilled = starValue <= displayRating;
          const isPartial = !isFilled && starValue - 0.5 <= displayRating;
          
          return (
            <button
              key={index}
              type="button"
              onClick={() => handleClick(starValue)}
              onMouseEnter={() => handleMouseEnter(starValue)}
              onMouseLeave={handleMouseLeave}
              disabled={!interactive || readOnly}
              className={clsx(
                sizeClasses[size],
                interactive && !readOnly
                  ? 'cursor-pointer transition-colors hover:scale-105'
                  : 'cursor-default',
                'focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-1 rounded'
              )}
              aria-label={`Rate ${starValue} stars`}
            >
              {isFilled ? (
                <StarIconSolid className={clsx(sizeClasses[size], 'text-yellow-400')} />
              ) : isPartial ? (
                <div className="relative">
                  <StarIconOutline className={clsx(sizeClasses[size], 'text-gray-300')} />
                  <div className="absolute inset-0 overflow-hidden w-1/2">
                    <StarIconSolid className={clsx(sizeClasses[size], 'text-yellow-400')} />
                  </div>
                </div>
              ) : (
                <StarIconOutline className={clsx(sizeClasses[size], 'text-gray-300')} />
              )}
            </button>
          );
        })}
      </div>
      
      {showValue && (
        <span className="ml-2 text-sm text-gray-600 dark:text-gray-300 font-medium">
          {displayRating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

// Review Form Component
export const ReviewForm = ({ 
  onSubmit, 
  loading = false, 
  initialData = {},
  productId,
  userId,
  className 
}) => {
  const [formData, setFormData] = useState({
    rating: 0,
    title: '',
    comment: '',
    pros: '',
    cons: '',
    wouldRecommend: null,
    verified: false,
    ...initialData
  });
  
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.rating || formData.rating < 1) {
      newErrors.rating = 'Please provide a rating';
    }
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.comment.trim()) {
      newErrors.comment = 'Review comment is required';
    } else if (formData.comment.trim().length < 10) {
      newErrors.comment = 'Review must be at least 10 characters long';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm() && onSubmit) {
      onSubmit({
        ...formData,
        productId,
        userId,
        createdAt: new Date().toISOString()
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className={clsx('space-y-6', className)}>
      {/* Rating */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Overall Rating *
        </label>
        <StarRating
          rating={formData.rating}
          interactive
          onChange={(rating) => handleChange('rating', rating)}
          showValue
          size="lg"
        />
        {errors.rating && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.rating}</p>
        )}
      </div>

      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Review Title *
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Summarize your review..."
          className={clsx(
            'w-full px-3 py-2 border rounded-md shadow-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent',
            errors.title
              ? 'border-red-300 dark:border-red-600'
              : 'border-gray-300 dark:border-gray-600',
            'bg-white dark:bg-gray-800 text-gray-900 dark:text-white'
          )}
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.title}</p>
        )}
      </div>

      {/* Comment */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Your Review *
        </label>
        <textarea
          value={formData.comment}
          onChange={(e) => handleChange('comment', e.target.value)}
          placeholder="Share your thoughts about this product..."
          rows={4}
          className={clsx(
            'w-full px-3 py-2 border rounded-md shadow-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none',
            errors.comment
              ? 'border-red-300 dark:border-red-600'
              : 'border-gray-300 dark:border-gray-600',
            'bg-white dark:bg-gray-800 text-gray-900 dark:text-white'
          )}
        />
        <div className="flex justify-between items-center mt-1">
          {errors.comment && (
            <p className="text-sm text-red-600 dark:text-red-400">{errors.comment}</p>
          )}
          <p className="text-sm text-gray-500 dark:text-gray-400 ml-auto">
            {formData.comment.length}/500
          </p>
        </div>
      </div>

      {/* Pros */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          What did you like? (Optional)
        </label>
        <textarea
          value={formData.pros}
          onChange={(e) => handleChange('pros', e.target.value)}
          placeholder="What are the strengths of this product?"
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
        />
      </div>

      {/* Cons */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          What could be improved? (Optional)
        </label>
        <textarea
          value={formData.cons}
          onChange={(e) => handleChange('cons', e.target.value)}
          placeholder="What are the weaknesses of this product?"
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
        />
      </div>

      {/* Recommendation */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Would you recommend this product?
        </label>
        <div className="flex space-x-4">
          <button
            type="button"
            onClick={() => handleChange('wouldRecommend', true)}
            className={clsx(
              'flex items-center px-4 py-2 rounded-md border transition-colors',
              formData.wouldRecommend === true
                ? 'bg-green-100 border-green-300 text-green-800 dark:bg-green-900/20 dark:border-green-600 dark:text-green-400'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700'
            )}
          >
            <HandThumbUpIcon className="h-4 w-4 mr-2" />
            Yes
          </button>
          <button
            type="button"
            onClick={() => handleChange('wouldRecommend', false)}
            className={clsx(
              'flex items-center px-4 py-2 rounded-md border transition-colors',
              formData.wouldRecommend === false
                ? 'bg-red-100 border-red-300 text-red-800 dark:bg-red-900/20 dark:border-red-600 dark:text-red-400'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700'
            )}
          >
            <HandThumbDownIcon className="h-4 w-4 mr-2" />
            No
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className={clsx(
            'px-6 py-2 bg-teal-600 text-white rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2',
            loading
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-teal-700'
          )}
        >
          {loading ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
              Submitting...
            </div>
          ) : (
            'Submit Review'
          )}
        </button>
      </div>
    </form>
  );
};

// Individual Review Component
export const Review = ({ 
  review, 
  onHelpful, 
  onFlag, 
  onModerate,
  showModerationActions = false,
  className 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(review.helpfulCount || 0);
  const [userFoundHelpful, setUserFoundHelpful] = useState(false);

  const handleHelpful = () => {
    if (userFoundHelpful) return;
    
    setHelpfulCount(prev => prev + 1);
    setUserFoundHelpful(true);
    
    if (onHelpful) {
      onHelpful(review.id);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const shouldTruncate = review.comment && review.comment.length > 300;
  const displayComment = shouldTruncate && !isExpanded 
    ? review.comment.substring(0, 300) + '...'
    : review.comment;

  return (
    <div className={clsx('bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6', className)}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            {review.user?.avatar ? (
              <img
                src={review.user.avatar}
                alt={review.user.name}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="h-10 w-10 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                <UserIcon className="h-6 w-6 text-gray-600 dark:text-gray-300" />
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-semibold text-gray-900 dark:text-white">
                {review.user?.name || 'Anonymous'}
              </h4>
              {review.verified && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                  <CheckIcon className="h-3 w-3 mr-1" />
                  Verified Purchase
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2 mt-1">
              <StarRating rating={review.rating} size="sm" readOnly />
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {formatDate(review.createdAt)}
              </span>
            </div>
          </div>
        </div>
        
        {/* Moderation Actions */}
        {showModerationActions && (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onModerate && onModerate(review.id, 'approve')}
              className="p-1 text-green-600 hover:text-green-700 focus:outline-none"
              title="Approve"
            >
              <CheckIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => onModerate && onModerate(review.id, 'hide')}
              className="p-1 text-gray-600 hover:text-gray-700 focus:outline-none"
              title="Hide"
            >
              <EyeSlashIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => onModerate && onModerate(review.id, 'delete')}
              className="p-1 text-red-600 hover:text-red-700 focus:outline-none"
              title="Delete"
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Review Title */}
      {review.title && (
        <h5 className="font-medium text-lg text-gray-900 dark:text-white mb-2">
          {review.title}
        </h5>
      )}

      {/* Review Content */}
      <div className="space-y-3">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {displayComment}
        </p>
        
        {shouldTruncate && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-teal-600 hover:text-teal-700 text-sm font-medium focus:outline-none"
          >
            {isExpanded ? 'Show Less' : 'Read More'}
          </button>
        )}

        {/* Pros and Cons */}
        {(review.pros || review.cons) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {review.pros && (
              <div className="bg-green-50 dark:bg-green-900/10 p-3 rounded-lg">
                <h6 className="font-medium text-green-800 dark:text-green-400 mb-1 flex items-center">
                  <HandThumbUpIcon className="h-4 w-4 mr-1" />
                  Pros
                </h6>
                <p className="text-sm text-green-700 dark:text-green-300">{review.pros}</p>
              </div>
            )}
            {review.cons && (
              <div className="bg-red-50 dark:bg-red-900/10 p-3 rounded-lg">
                <h6 className="font-medium text-red-800 dark:text-red-400 mb-1 flex items-center">
                  <HandThumbDownIcon className="h-4 w-4 mr-1" />
                  Cons
                </h6>
                <p className="text-sm text-red-700 dark:text-red-300">{review.cons}</p>
              </div>
            )}
          </div>
        )}

        {/* Recommendation */}
        {review.wouldRecommend !== null && (
          <div className="flex items-center mt-3">
            <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">
              Recommendation:
            </span>
            <span className={clsx(
              'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
              review.wouldRecommend
                ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
            )}>
              {review.wouldRecommend ? (
                <>
                  <HandThumbUpIcon className="h-3 w-3 mr-1" />
                  Recommended
                </>
              ) : (
                <>
                  <HandThumbDownIcon className="h-3 w-3 mr-1" />
                  Not Recommended
                </>
              )}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-600">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleHelpful}
            disabled={userFoundHelpful}
            className={clsx(
              'flex items-center space-x-1 text-sm transition-colors focus:outline-none',
              userFoundHelpful
                ? 'text-teal-600 dark:text-teal-400 cursor-not-allowed'
                : 'text-gray-500 dark:text-gray-400 hover:text-teal-600 dark:hover:text-teal-400'
            )}
          >
            <HandThumbUpIcon className="h-4 w-4" />
            <span>Helpful ({helpfulCount})</span>
          </button>
          
          <button
            onClick={() => onFlag && onFlag(review.id)}
            className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors focus:outline-none"
          >
            <FlagIcon className="h-4 w-4" />
            <span>Report</span>
          </button>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
          {review.purchaseDate && (
            <span className="flex items-center">
              <ShoppingBagIcon className="h-3 w-3 mr-1" />
              Purchased {formatDate(review.purchaseDate)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// Reviews List with Filtering and Sorting
export const ReviewsList = ({ 
  reviews = [], 
  loading = false,
  onLoadMore,
  hasMore = false,
  showFilters = true,
  showModerationActions = false,
  onModerate,
  className 
}) => {
  const [sortBy, setSortBy] = useState('newest');
  const [filterRating, setFilterRating] = useState('all');
  const [filterVerified, setFilterVerified] = useState(false);

  // Calculate rating distribution
  const ratingDistribution = reviews.reduce((acc, review) => {
    acc[review.rating] = (acc[review.rating] || 0) + 1;
    return acc;
  }, {});

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  // Filter and sort reviews
  const filteredReviews = reviews
    .filter(review => {
      if (filterRating !== 'all' && review.rating !== parseInt(filterRating)) {
        return false;
      }
      if (filterVerified && !review.verified) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'highest':
          return b.rating - a.rating;
        case 'lowest':
          return a.rating - b.rating;
        case 'helpful':
          return (b.helpfulCount || 0) - (a.helpfulCount || 0);
        default:
          return 0;
      }
    });

  if (loading && reviews.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-teal-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className={clsx('space-y-6', className)}>
      {/* Summary */}
      {reviews.length > 0 && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Average Rating */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  {averageRating.toFixed(1)}
                </span>
                <StarRating rating={averageRating} size="lg" readOnly />
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            {/* Rating Distribution */}
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map(rating => {
                const count = ratingDistribution[rating] || 0;
                const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                
                return (
                  <div key={rating} className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600 dark:text-gray-300 w-6">
                      {rating}
                    </span>
                    <StarIconSolid className="h-4 w-4 text-yellow-400" />
                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-300 w-8">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Filters and Sorting */}
      {showFilters && reviews.length > 0 && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Sort By */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Sort by:
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="highest">Highest Rating</option>
                  <option value="lowest">Lowest Rating</option>
                  <option value="helpful">Most Helpful</option>
                </select>
              </div>

              {/* Filter by Rating */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Rating:
                </label>
                <select
                  value={filterRating}
                  onChange={(e) => setFilterRating(e.target.value)}
                  className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="all">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>

              {/* Verified Only */}
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filterVerified}
                  onChange={(e) => setFilterVerified(e.target.checked)}
                  className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Verified purchases only
                </span>
              </label>
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-300">
              Showing {filteredReviews.length} of {reviews.length} reviews
            </div>
          </div>
        </div>
      )}

      {/* Reviews */}
      {filteredReviews.length > 0 ? (
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <Review
              key={review.id}
              review={review}
              showModerationActions={showModerationActions}
              onModerate={onModerate}
            />
          ))}
          
          {/* Load More */}
          {hasMore && (
            <div className="text-center pt-6">
              <button
                onClick={onLoadMore}
                disabled={loading}
                className="px-6 py-2 bg-teal-600 text-white rounded-md font-medium hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                    Loading...
                  </div>
                ) : (
                  'Load More Reviews'
                )}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
          <ChatBubbleLeftRightIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            {reviews.length === 0 ? 'No reviews yet' : 'No reviews match your filters'}
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            {reviews.length === 0 
              ? 'Be the first to share your thoughts about this product.'
              : 'Try adjusting your filter criteria to see more reviews.'
            }
          </p>
        </div>
      )}
    </div>
  );
};

// Main Reviews Component that combines everything
const Reviews = ({ 
  productId, 
  reviews = [], 
  loading = false,
  canWriteReview = false,
  showReviewForm = false,
  onSubmitReview,
  onLoadMore,
  hasMore = false,
  showModerationActions = false,
  onModerate,
  className 
}) => {
  const [showForm, setShowForm] = useState(showReviewForm);

  const handleSubmitReview = (reviewData) => {
    if (onSubmitReview) {
      onSubmitReview(reviewData);
      setShowForm(false);
    }
  };

  return (
    <div className={clsx('space-y-8', className)}>
      {/* Write Review Button */}
      {canWriteReview && !showForm && (
        <div className="text-center">
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center px-6 py-3 bg-teal-600 text-white rounded-md font-medium hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors"
          >
            <ChatBubbleLeftRightIcon className="h-5 w-5 mr-2" />
            Write a Review
          </button>
        </div>
      )}

      {/* Review Form */}
      {showForm && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Write Your Review
            </h3>
            <button
              onClick={() => setShowForm(false)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>
          <ReviewForm
            productId={productId}
            onSubmit={handleSubmitReview}
            loading={loading}
          />
        </div>
      )}

      {/* Reviews List */}
      <ReviewsList
        reviews={reviews}
        loading={loading}
        onLoadMore={onLoadMore}
        hasMore={hasMore}
        showModerationActions={showModerationActions}
        onModerate={onModerate}
      />
    </div>
  );
};

export default Reviews;