import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { adminAPI } from '../../services/api';

// Async thunks
export const fetchDashboardStats = createAsyncThunk(
  'admin/fetchDashboardStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await adminAPI.getDashboardStats();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchUsers = createAsyncThunk(
  'admin/fetchUsers',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await adminAPI.getAdminUsers(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProducts = createAsyncThunk(
  'admin/fetchProducts',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await adminAPI.getAdminProducts(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchOrders = createAsyncThunk(
  'admin/fetchOrders',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await adminAPI.getAdminOrders(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'admin/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await adminAPI.getAdminCategories();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// User Management
export const createUser = createAsyncThunk(
  'admin/createUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await adminAPI.createUser(userData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateUser = createAsyncThunk(
  'admin/updateUser',
  async ({ userId, userData }, { rejectWithValue }) => {
    try {
      const response = await adminAPI.updateUser(userId, userData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteUser = createAsyncThunk(
  'admin/deleteUser',
  async (userId, { rejectWithValue }) => {
    try {
      await adminAPI.deleteUser(userId);
      return userId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Product Management
export const createProduct = createAsyncThunk(
  'admin/createProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const response = await adminAPI.createProduct(productData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateProduct = createAsyncThunk(
  'admin/updateProduct',
  async ({ productId, productData }, { rejectWithValue }) => {
    try {
      const response = await adminAPI.updateProduct(productId, productData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'admin/deleteProduct',
  async (productId, { rejectWithValue }) => {
    try {
      await adminAPI.deleteProduct(productId);
      return productId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Category Management
export const createCategory = createAsyncThunk(
  'admin/createCategory',
  async (categoryData, { rejectWithValue }) => {
    try {
      const response = await adminAPI.createCategory(categoryData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateCategory = createAsyncThunk(
  'admin/updateCategory',
  async ({ categoryId, categoryData }, { rejectWithValue }) => {
    try {
      const response = await adminAPI.updateCategory(categoryId, categoryData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteCategory = createAsyncThunk(
  'admin/deleteCategory',
  async (categoryId, { rejectWithValue }) => {
    try {
      await adminAPI.deleteCategory(categoryId);
      return categoryId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Order Management
export const updateOrderStatus = createAsyncThunk(
  'admin/updateOrderStatus',
  async ({ orderId, status }, { rejectWithValue }) => {
    try {
      const response = await adminAPI.updateOrderStatus(orderId, status);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Coupon Management
export const fetchCoupons = createAsyncThunk(
  'admin/fetchCoupons',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await adminAPI.getAdminCoupons(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createCoupon = createAsyncThunk(
  'admin/createCoupon',
  async (couponData, { rejectWithValue }) => {
    try {
      const response = await adminAPI.createCoupon(couponData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateCoupon = createAsyncThunk(
  'admin/updateCoupon',
  async ({ couponId, couponData }, { rejectWithValue }) => {
    try {
      const response = await adminAPI.updateCoupon(couponId, couponData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteCoupon = createAsyncThunk(
  'admin/deleteCoupon',
  async (couponId, { rejectWithValue }) => {
    try {
      await adminAPI.deleteCoupon(couponId);
      return couponId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Analytics
export const fetchAnalytics = createAsyncThunk(
  'admin/fetchAnalytics',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await adminAPI.getAnalytics(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Initial state
const initialState = {
  // Dashboard
  dashboardStats: {
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    lowStockProducts: 0,
    recentOrders: [],
    topProducts: [],
    revenueChart: [],
    ordersChart: [],
  },
  
  // Users
  users: [],
  totalUsers: 0,
  usersCurrentPage: 1,
  usersTotalPages: 0,
  
  // Products
  products: [],
  totalProducts: 0,
  productsCurrentPage: 1,
  productsTotalPages: 0,
  
  // Orders
  orders: [],
  totalOrders: 0,
  ordersCurrentPage: 1,
  ordersTotalPages: 0,
  
  // Categories
  categories: [],
  
  // Coupons
  coupons: [],
  
  // Analytics
  analytics: {
    salesData: [],
    customerData: [],
    productData: [],
    categoryData: [],
  },
  
  // Loading states
  loading: false,
  usersLoading: false,
  productsLoading: false,
  ordersLoading: false,
  categoriesLoading: false,
  couponsLoading: false,
  analyticsLoading: false,
  
  // Error states
  error: null,
  
  // Filters
  usersFilters: {
    search: '',
    role: '',
    status: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
  productsFilters: {
    search: '',
    category: '',
    status: '',
    stock: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
  ordersFilters: {
    search: '',
    status: '',
    dateRange: null,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
  
  // UI state
  selectedUsers: [],
  selectedProducts: [],
  selectedOrders: [],
  
  // Modal states
  showUserModal: false,
  showProductModal: false,
  showCategoryModal: false,
  showCouponModal: false,
  editingItem: null,
};

// Helper functions
const updateItemInList = (list, updatedItem) => {
  const index = list.findIndex(item => item._id === updatedItem._id);
  if (index !== -1) {
    list[index] = updatedItem;
  }
  return list;
};

const removeItemFromList = (list, itemId) => {
  return list.filter(item => item._id !== itemId);
};

// Admin slice
const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    // UI state
    clearError: (state) => {
      state.error = null;
    },
    
    // Modal management
    showUserModal: (state, action) => {
      state.showUserModal = true;
      state.editingItem = action.payload || null;
    },
    hideUserModal: (state) => {
      state.showUserModal = false;
      state.editingItem = null;
    },
    showProductModal: (state, action) => {
      state.showProductModal = true;
      state.editingItem = action.payload || null;
    },
    hideProductModal: (state) => {
      state.showProductModal = false;
      state.editingItem = null;
    },
    showCategoryModal: (state, action) => {
      state.showCategoryModal = true;
      state.editingItem = action.payload || null;
    },
    hideCategoryModal: (state) => {
      state.showCategoryModal = false;
      state.editingItem = null;
    },
    showCouponModal: (state, action) => {
      state.showCouponModal = true;
      state.editingItem = action.payload || null;
    },
    hideCouponModal: (state) => {
      state.showCouponModal = false;
      state.editingItem = null;
    },
    
    // Filters
    setUsersFilters: (state, action) => {
      state.usersFilters = { ...state.usersFilters, ...action.payload };
    },
    setProductsFilters: (state, action) => {
      state.productsFilters = { ...state.productsFilters, ...action.payload };
    },
    setOrdersFilters: (state, action) => {
      state.ordersFilters = { ...state.ordersFilters, ...action.payload };
    },
    resetUsersFilters: (state) => {
      state.usersFilters = initialState.usersFilters;
    },
    resetProductsFilters: (state) => {
      state.productsFilters = initialState.productsFilters;
    },
    resetOrdersFilters: (state) => {
      state.ordersFilters = initialState.ordersFilters;
    },
    
    // Selection management
    selectUser: (state, action) => {
      const userId = action.payload;
      if (!state.selectedUsers.includes(userId)) {
        state.selectedUsers.push(userId);
      }
    },
    deselectUser: (state, action) => {
      const userId = action.payload;
      state.selectedUsers = state.selectedUsers.filter(id => id !== userId);
    },
    selectAllUsers: (state) => {
      state.selectedUsers = state.users.map(user => user._id);
    },
    deselectAllUsers: (state) => {
      state.selectedUsers = [];
    },
    
    selectProduct: (state, action) => {
      const productId = action.payload;
      if (!state.selectedProducts.includes(productId)) {
        state.selectedProducts.push(productId);
      }
    },
    deselectProduct: (state, action) => {
      const productId = action.payload;
      state.selectedProducts = state.selectedProducts.filter(id => id !== productId);
    },
    selectAllProducts: (state) => {
      state.selectedProducts = state.products.map(product => product._id);
    },
    deselectAllProducts: (state) => {
      state.selectedProducts = [];
    },
    
    selectOrder: (state, action) => {
      const orderId = action.payload;
      if (!state.selectedOrders.includes(orderId)) {
        state.selectedOrders.push(orderId);
      }
    },
    deselectOrder: (state, action) => {
      const orderId = action.payload;
      state.selectedOrders = state.selectedOrders.filter(id => id !== orderId);
    },
    selectAllOrders: (state) => {
      state.selectedOrders = state.orders.map(order => order._id);
    },
    deselectAllOrders: (state) => {
      state.selectedOrders = [];
    },
    
    // Real-time updates from socket
    updateDashboardStats: (state, action) => {
      state.dashboardStats = { ...state.dashboardStats, ...action.payload };
    },
    updateOrderFromSocket: (state, action) => {
      const updatedOrder = action.payload;
      state.orders = updateItemInList(state.orders, updatedOrder);
    },
    updateProductFromSocket: (state, action) => {
      const updatedProduct = action.payload;
      state.products = updateItemInList(state.products, updatedProduct);
    },
  },
  extraReducers: (builder) => {
    builder
      // Dashboard Stats
      .addCase(fetchDashboardStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboardStats = action.payload.stats;
        state.error = null;
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Users
      .addCase(fetchUsers.pending, (state) => {
        state.usersLoading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.usersLoading = false;
        state.users = action.payload.users || [];
        state.totalUsers = action.payload.pagination?.totalItems || 0;
        state.usersCurrentPage = action.payload.pagination?.currentPage || 0;
        state.usersTotalPages = action.payload.pagination?.totalPages || 0;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.usersLoading = false;
        state.error = action.payload;
      })
      
      // Products
      .addCase(fetchProducts.pending, (state) => {
        state.productsLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.productsLoading = false;
        state.products = action.payload.products || [];
        state.totalProducts = action.payload.pagination?.totalItems || 0;
        state.productsCurrentPage = action.payload.pagination?.currentPage || 0;
        state.productsTotalPages = action.payload.pagination?.totalPages || 0;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.productsLoading = false;
        state.error = action.payload;
      })
      
      // Orders
      .addCase(fetchOrders.pending, (state) => {
        state.ordersLoading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.ordersLoading = false;
        state.orders = action.payload.orders;
        state.totalOrders = action.payload.totalOrders;
        state.ordersCurrentPage = action.payload.currentPage;
        state.ordersTotalPages = action.payload.totalPages;
        state.error = null;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.ordersLoading = false;
        state.error = action.payload;
      })
      
      // Categories
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesLoading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesLoading = false;
        state.categories = action.payload.categories || action.payload;
        state.error = null;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesLoading = false;
        state.error = action.payload;
      })
      
      // User Management
      .addCase(createUser.fulfilled, (state, action) => {
        state.users.unshift(action.payload);
        state.totalUsers += 1;
        state.showUserModal = false;
        state.editingItem = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.users = updateItemInList(state.users, action.payload);
        state.showUserModal = false;
        state.editingItem = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = removeItemFromList(state.users, action.payload);
        state.totalUsers -= 1;
        state.selectedUsers = state.selectedUsers.filter(id => id !== action.payload);
      })
      
      // Product Management
      .addCase(createProduct.fulfilled, (state, action) => {
        state.products.unshift(action.payload);
        state.totalProducts += 1;
        state.showProductModal = false;
        state.editingItem = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.products = updateItemInList(state.products, action.payload);
        state.showProductModal = false;
        state.editingItem = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = removeItemFromList(state.products, action.payload);
        state.totalProducts -= 1;
        state.selectedProducts = state.selectedProducts.filter(id => id !== action.payload);
      })
      
      // Category Management
      .addCase(createCategory.fulfilled, (state, action) => {
        state.categories.unshift(action.payload);
        state.showCategoryModal = false;
        state.editingItem = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.categories = updateItemInList(state.categories, action.payload);
        state.showCategoryModal = false;
        state.editingItem = null;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.categories = removeItemFromList(state.categories, action.payload);
      })
      
      // Order Management
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.orders = updateItemInList(state.orders, action.payload);
      })
      
      // Coupon Management
      .addCase(fetchCoupons.fulfilled, (state, action) => {
        state.coupons = action.payload;
      })
      .addCase(createCoupon.fulfilled, (state, action) => {
        state.coupons.unshift(action.payload);
        state.showCouponModal = false;
        state.editingItem = null;
      })
      .addCase(updateCoupon.fulfilled, (state, action) => {
        state.coupons = updateItemInList(state.coupons, action.payload);
        state.showCouponModal = false;
        state.editingItem = null;
      })
      .addCase(deleteCoupon.fulfilled, (state, action) => {
        state.coupons = removeItemFromList(state.coupons, action.payload);
      })
      
      // Analytics
      .addCase(fetchAnalytics.pending, (state) => {
        state.analyticsLoading = true;
        state.error = null;
      })
      .addCase(fetchAnalytics.fulfilled, (state, action) => {
        state.analyticsLoading = false;
        state.analytics = action.payload;
        state.error = null;
      })
      .addCase(fetchAnalytics.rejected, (state, action) => {
        state.analyticsLoading = false;
        state.error = action.payload;
      });
  },
});

export const {
  clearError,
  showUserModal,
  hideUserModal,
  showProductModal,
  hideProductModal,
  showCategoryModal,
  hideCategoryModal,
  showCouponModal,
  hideCouponModal,
  setUsersFilters,
  setProductsFilters,
  setOrdersFilters,
  resetUsersFilters,
  resetProductsFilters,
  resetOrdersFilters,
  selectUser,
  deselectUser,
  selectAllUsers,
  deselectAllUsers,
  selectProduct,
  deselectProduct,
  selectAllProducts,
  deselectAllProducts,
  selectOrder,
  deselectOrder,
  selectAllOrders,
  deselectAllOrders,
  updateDashboardStats,
  updateOrderFromSocket,
  updateProductFromSocket,
} = adminSlice.actions;

export default adminSlice.reducer;