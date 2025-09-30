import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
    return Promise.reject(new Error(errorMessage));
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (userData) => api.put('/auth/profile', userData),
  changePassword: (passwords) => api.put('/auth/change-password', passwords),
  addAddress: (address) => api.post('/auth/addresses', address),
  updateAddress: (addressId, address) => api.put(`/auth/addresses/${addressId}`, address),
  deleteAddress: (addressId) => api.delete(`/auth/addresses/${addressId}`),
};

// Products API
export const productsAPI = {
  getProducts: (params = {}) => api.get('/products', { params }),
  getProduct: (identifier) => api.get(`/products/${identifier}`),
  searchProducts: (query, limit = 10) => api.get('/products/search', { params: { q: query, limit } }),
  getFeaturedProducts: (limit = 8) => api.get('/products/featured', { params: { limit } }),
  getProductsByCategory: (categoryId, params = {}) => api.get(`/products/category/${categoryId}`, { params }),
};

// Categories API
export const categoriesAPI = {
  getAll: () => api.get('/categories'),
  getById: (identifier) => api.get(`/categories/${identifier}`),
  getPopular: (limit = 6) => api.get('/categories/popular', { params: { limit } }),
  getFeatured: (limit = 6) => api.get('/categories/featured', { params: { limit } }),
  getProducts: (categoryId, params = {}) => api.get(`/categories/${categoryId}/products`, { params }),
};

// Cart API
export const cartAPI = {
  getCart: () => api.get('/cart'),
  addToCart: (productId, quantity) => api.post('/cart', { productId, quantity }),
  updateCartItem: (itemId, quantity) => api.put(`/cart/${itemId}`, { quantity }),
  removeFromCart: (itemId) => api.delete(`/cart/${itemId}`),
  clearCart: () => api.delete('/cart'),
  applyCoupon: (code) => api.post('/cart/apply-coupon', { code }),
  removeCoupon: () => api.delete('/cart/remove-coupon'),
};

// Wishlist API
export const wishlistAPI = {
  getWishlist: () => api.get('/wishlist'),
  addToWishlist: (productId) => api.post('/wishlist', { productId }),
  checkWishlist: (productId) => api.get(`/wishlist/check/${productId}`),
  removeFromWishlist: (itemId) => api.delete(`/wishlist/${itemId}`),
  removeProductFromWishlist: (productId) => api.delete(`/wishlist/product/${productId}`),
  clearWishlist: () => api.delete('/wishlist'),
};

// Orders API
export const ordersAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrders: (params = {}) => api.get('/orders', { params }),
  getOrder: (orderId) => api.get(`/orders/${orderId}`),
  cancelOrder: (orderId, reason) => api.put(`/orders/${orderId}/cancel`, { reason }),
  getOrderStats: () => api.get('/orders/stats'),
};

// Coupons API
export const couponsAPI = {
  validateCoupon: (code) => api.post('/coupons/validate', { code }),
};

// Admin API
export const adminAPI = {
  // Dashboard
  getDashboard: () => api.get('/admin/dashboard'),
  getDashboardStats: () => api.get('/admin/dashboard/stats'),
  
  // Products
  getAdminProducts: (params = {}) => api.get('/admin/products', { params }),
  createProduct: (productData) => api.post('/admin/products', productData),
  updateProduct: (productId, productData) => api.put(`/admin/products/${productId}`, productData),
  deleteProduct: (productId) => api.delete(`/admin/products/${productId}`),
  
  // Categories
  getAdminCategories: (params = {}) => api.get('/admin/categories', { params }),
  createCategory: (categoryData) => api.post('/admin/categories', categoryData),
  updateCategory: (categoryId, categoryData) => api.put(`/admin/categories/${categoryId}`, categoryData),
  deleteCategory: (categoryId) => api.delete(`/admin/categories/${categoryId}`),
  
  // Coupons
  getAdminCoupons: (params = {}) => api.get('/admin/coupons', { params }),
  getAdminCoupon: (couponId) => api.get(`/admin/coupons/${couponId}`),
  createCoupon: (couponData) => api.post('/admin/coupons', couponData),
  updateCoupon: (couponId, couponData) => api.put(`/admin/coupons/${couponId}`, couponData),
  deleteCoupon: (couponId) => api.delete(`/admin/coupons/${couponId}`),
  getCouponStats: () => api.get('/admin/coupons/stats'),
  
  // Orders
  getAdminOrders: (params = {}) => api.get('/admin/orders', { params }),
  updateOrderStatus: (orderId, statusData) => api.put(`/admin/orders/${orderId}/status`, statusData),
  
  // Users
  getAdminUsers: (params = {}) => api.get('/admin/users', { params }),
  createUser: (userData) => api.post('/admin/users', userData),
  updateUser: (userId, userData) => api.put(`/admin/users/${userId}`, userData),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  
  // Analytics
  getAnalytics: (params = {}) => api.get('/admin/analytics', { params }),
};

// File upload API
export const uploadAPI = {
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  uploadMultipleImages: (files) => {
    const formData = new FormData();
    files.forEach((file, index) => {
      formData.append(`images`, file);
    });
    return api.post('/upload/images', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default api;