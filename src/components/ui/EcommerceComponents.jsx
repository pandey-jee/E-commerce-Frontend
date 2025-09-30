import React from 'react';
import { Badge, Button, Card } from './index';

// Product Card Component
export const ProductCard = ({ 
  product, 
  onAddToCart, 
  onAddToWishlist, 
  onViewDetails,
  isInWishlist = false,
  className = '' 
}) => {
  const { 
    _id, 
    name, 
    price, 
    salePrice, 
    images, 
    category, 
    brand, 
    inStock, 
    rating, 
    reviewCount 
  } = product;

  const displayPrice = salePrice || price;
  const hasDiscount = salePrice && salePrice < price;
  const discountPercent = hasDiscount ? Math.round(((price - salePrice) / price) * 100) : 0;

  return (
    <Card className={`group cursor-pointer transition-all duration-300 ${className}`} hover>
      <div className="relative">
        {/* Product Image */}
        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200">
          <img
            src={images?.[0] || '/placeholder-product.jpg'}
            alt={name}
            className="h-48 w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
            onClick={() => onViewDetails(_id)}
          />
        </div>
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-2">
          {!inStock && <Badge variant="danger" size="sm">Out of Stock</Badge>}
          {hasDiscount && <Badge variant="success" size="sm">{discountPercent}% OFF</Badge>}
        </div>
        
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToWishlist(_id);
          }}
          className={`absolute top-2 right-2 p-2 rounded-full transition-colors duration-200 ${
            isInWishlist 
              ? 'bg-red-500 text-white' 
              : 'bg-white text-gray-400 hover:text-red-500'
          }`}
        >
          <svg className="h-5 w-5" fill={isInWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      
      <div className="mt-4 space-y-2">
        {/* Category & Brand */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>{category?.name}</span>
          <span>{brand}</span>
        </div>
        
        {/* Product Name */}
        <h3 
          className="text-lg font-medium text-gray-900 line-clamp-2 hover:text-teal-600 transition-colors cursor-pointer"
          onClick={() => onViewDetails(_id)}
        >
          {name}
        </h3>
        
        {/* Rating */}
        {rating && (
          <div className="flex items-center space-x-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-500">({reviewCount})</span>
          </div>
        )}
        
        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold text-gray-900">₹{displayPrice?.toLocaleString()}</span>
          {hasDiscount && (
            <span className="text-sm text-gray-500 line-through">₹{price?.toLocaleString()}</span>
          )}
        </div>
        
        {/* Add to Cart Button */}
        <Button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(_id);
          }}
          variant="primary"
          size="sm"
          disabled={!inStock}
          className="w-full mt-3"
        >
          {inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </div>
    </Card>
  );
};

// Category Card Component
export const CategoryCard = ({ category, onClick, className = '' }) => {
  const { name, image, productCount, slug } = category;
  
  return (
    <Card 
      className={`cursor-pointer text-center ${className}`}
      onClick={() => onClick(slug)}
      hover
    >
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200 mb-4">
        <img
          src={image || '/placeholder-category.jpg'}
          alt={name}
          className="h-32 w-full object-cover object-center"
        />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">{name}</h3>
      <p className="text-sm text-gray-500">{productCount} products</p>
    </Card>
  );
};

// Cart Item Component
export const CartItem = ({ 
  item, 
  onUpdateQuantity, 
  onRemove, 
  className = '' 
}) => {
  const { product, quantity, price, total } = item;
  
  return (
    <div className={`flex items-center space-x-4 py-4 border-b border-gray-200 ${className}`}>
      {/* Product Image */}
      <div className="flex-shrink-0">
        <img
          src={product.images?.[0] || '/placeholder-product.jpg'}
          alt={product.name}
          className="h-16 w-16 object-cover rounded-lg"
        />
      </div>
      
      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-gray-900 truncate">{product.name}</h4>
        <p className="text-sm text-gray-500">{product.brand}</p>
        <p className="text-sm font-medium text-gray-900">₹{price?.toLocaleString()}</p>
      </div>
      
      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onUpdateQuantity(item._id, quantity - 1)}
          disabled={quantity <= 1}
          className="p-1 rounded-full hover:bg-gray-100 disabled:opacity-50"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
        <span className="w-8 text-center text-sm font-medium">{quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item._id, quantity + 1)}
          className="p-1 rounded-full hover:bg-gray-100"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>
      
      {/* Total & Remove */}
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium text-gray-900">₹{total?.toLocaleString()}</span>
        <button
          onClick={() => onRemove(item._id)}
          className="text-red-500 hover:text-red-700"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

// Order Summary Component
export const OrderSummary = ({ 
  subtotal, 
  shipping, 
  tax, 
  discount, 
  total, 
  className = '' 
}) => {
  return (
    <Card className={className}>
      <h3 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h3>
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">₹{subtotal?.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className="font-medium">
            {shipping === 0 ? 'Free' : `₹${shipping?.toLocaleString()}`}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax</span>
          <span className="font-medium">₹{tax?.toLocaleString()}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Discount</span>
            <span className="font-medium">-₹{discount?.toLocaleString()}</span>
          </div>
        )}
        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between text-lg font-medium">
            <span className="text-gray-900">Total</span>
            <span className="text-gray-900">₹{total?.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};