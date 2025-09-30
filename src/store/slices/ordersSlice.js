import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ordersAPI } from '../../services/api';

// Async thunks
export const fetchOrders = createAsyncThunk(
  'orders/fetchOrders',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await ordersAPI.getAll(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchOrderById = createAsyncThunk(
  'orders/fetchOrderById',
  async (orderId, { rejectWithValue }) => {
    try {
      const response = await ordersAPI.getById(orderId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createOrder = createAsyncThunk(
  'orders/createOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      const response = await ordersAPI.create(orderData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateOrderStatus',
  async ({ orderId, status }, { rejectWithValue }) => {
    try {
      const response = await ordersAPI.updateStatus(orderId, status);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const cancelOrder = createAsyncThunk(
  'orders/cancelOrder',
  async ({ orderId, reason }, { rejectWithValue }) => {
    try {
      const response = await ordersAPI.cancel(orderId, reason);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const trackOrder = createAsyncThunk(
  'orders/trackOrder',
  async (orderId, { rejectWithValue }) => {
    try {
      const response = await ordersAPI.track(orderId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const processPayment = createAsyncThunk(
  'orders/processPayment',
  async ({ orderId, paymentData }, { rejectWithValue }) => {
    try {
      const response = await ordersAPI.processPayment(orderId, paymentData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const initiateReturn = createAsyncThunk(
  'orders/initiateReturn',
  async ({ orderId, items, reason }, { rejectWithValue }) => {
    try {
      const response = await ordersAPI.initiateReturn(orderId, items, reason);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addOrderReview = createAsyncThunk(
  'orders/addOrderReview',
  async ({ orderId, productId, review }, { rejectWithValue }) => {
    try {
      const response = await ordersAPI.addReview(orderId, productId, review);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Initial state
const initialState = {
  items: [],
  currentOrder: null,
  trackingInfo: null,
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
  loading: false,
  orderLoading: false,  // For single order operations
  trackingLoading: false,
  paymentLoading: false,
  error: null,
  filters: {
    status: '',
    dateRange: null,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
  orderStats: {
    total: 0,
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
    returned: 0,
  },
};

// Helper function to update order in list
const updateOrderInList = (state, updatedOrder) => {
  const index = state.items.findIndex(order => order._id === updatedOrder._id);
  if (index !== -1) {
    state.items[index] = updatedOrder;
  }
};

// Orders slice
const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
    clearTrackingInfo: (state) => {
      state.trackingInfo = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    updateOrderFromSocket: (state, action) => {
      const updatedOrder = action.payload;
      updateOrderInList(state, updatedOrder);
      
      if (state.currentOrder && state.currentOrder._id === updatedOrder._id) {
        state.currentOrder = updatedOrder;
      }
    },
    updateOrderStats: (state, action) => {
      state.orderStats = { ...state.orderStats, ...action.payload };
    },
    // Optimistic updates
    optimisticUpdateStatus: (state, action) => {
      const { orderId, status } = action.payload;
      const order = state.items.find(order => order._id === orderId);
      if (order) {
        order.status = status;
        order.updatedAt = new Date().toISOString();
      }
      if (state.currentOrder && state.currentOrder._id === orderId) {
        state.currentOrder.status = status;
        state.currentOrder.updatedAt = new Date().toISOString();
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Orders
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.orders;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.currentPage;
        state.totalItems = action.payload.totalItems;
        state.orderStats = action.payload.stats || state.orderStats;
        state.error = null;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch Order by ID
      .addCase(fetchOrderById.pending, (state) => {
        state.orderLoading = true;
        state.error = null;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.orderLoading = false;
        state.currentOrder = action.payload;
        state.error = null;
      })
      .addCase(fetchOrderById.rejected, (state, action) => {
        state.orderLoading = false;
        state.error = action.payload;
      })
      
      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
        state.currentOrder = action.payload;
        state.totalItems += 1;
        state.error = null;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update Order Status
      .addCase(updateOrderStatus.pending, (state) => {
        state.orderLoading = true;
        state.error = null;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.orderLoading = false;
        const updatedOrder = action.payload;
        updateOrderInList(state, updatedOrder);
        
        if (state.currentOrder && state.currentOrder._id === updatedOrder._id) {
          state.currentOrder = updatedOrder;
        }
        state.error = null;
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.orderLoading = false;
        state.error = action.payload;
      })
      
      // Cancel Order
      .addCase(cancelOrder.pending, (state) => {
        state.orderLoading = true;
        state.error = null;
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.orderLoading = false;
        const updatedOrder = action.payload;
        updateOrderInList(state, updatedOrder);
        
        if (state.currentOrder && state.currentOrder._id === updatedOrder._id) {
          state.currentOrder = updatedOrder;
        }
        state.error = null;
      })
      .addCase(cancelOrder.rejected, (state, action) => {
        state.orderLoading = false;
        state.error = action.payload;
      })
      
      // Track Order
      .addCase(trackOrder.pending, (state) => {
        state.trackingLoading = true;
        state.error = null;
      })
      .addCase(trackOrder.fulfilled, (state, action) => {
        state.trackingLoading = false;
        state.trackingInfo = action.payload;
        state.error = null;
      })
      .addCase(trackOrder.rejected, (state, action) => {
        state.trackingLoading = false;
        state.error = action.payload;
      })
      
      // Process Payment
      .addCase(processPayment.pending, (state) => {
        state.paymentLoading = true;
        state.error = null;
      })
      .addCase(processPayment.fulfilled, (state, action) => {
        state.paymentLoading = false;
        const updatedOrder = action.payload;
        updateOrderInList(state, updatedOrder);
        
        if (state.currentOrder && state.currentOrder._id === updatedOrder._id) {
          state.currentOrder = updatedOrder;
        }
        state.error = null;
      })
      .addCase(processPayment.rejected, (state, action) => {
        state.paymentLoading = false;
        state.error = action.payload;
      })
      
      // Initiate Return
      .addCase(initiateReturn.pending, (state) => {
        state.orderLoading = true;
        state.error = null;
      })
      .addCase(initiateReturn.fulfilled, (state, action) => {
        state.orderLoading = false;
        const updatedOrder = action.payload;
        updateOrderInList(state, updatedOrder);
        
        if (state.currentOrder && state.currentOrder._id === updatedOrder._id) {
          state.currentOrder = updatedOrder;
        }
        state.error = null;
      })
      .addCase(initiateReturn.rejected, (state, action) => {
        state.orderLoading = false;
        state.error = action.payload;
      })
      
      // Add Order Review
      .addCase(addOrderReview.fulfilled, (state, action) => {
        const { orderId, productId, review } = action.payload;
        const order = state.items.find(order => order._id === orderId);
        if (order) {
          const item = order.items.find(item => item.product._id === productId);
          if (item) {
            item.review = review;
          }
        }
        
        if (state.currentOrder && state.currentOrder._id === orderId) {
          const item = state.currentOrder.items.find(item => item.product._id === productId);
          if (item) {
            item.review = review;
          }
        }
      });
  },
});

export const {
  clearCurrentOrder,
  clearTrackingInfo,
  clearError,
  setFilters,
  resetFilters,
  setCurrentPage,
  updateOrderFromSocket,
  updateOrderStats,
  optimisticUpdateStatus,
} = ordersSlice.actions;

export default ordersSlice.reducer;