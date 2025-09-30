import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import paymentService, { PAYMENT_STATUS, PAYMENT_GATEWAYS } from '../../services/paymentService';

// Async thunks
export const createPaymentOrder = createAsyncThunk(
  'payment/createPaymentOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      const response = await paymentService.createPaymentOrder(orderData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const processPayment = createAsyncThunk(
  'payment/processPayment',
  async ({ gateway, orderData }, { rejectWithValue }) => {
    try {
      const response = await paymentService.processPayment(gateway, orderData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const verifyPayment = createAsyncThunk(
  'payment/verifyPayment',
  async (paymentData, { rejectWithValue }) => {
    try {
      const response = await paymentService.verifyPayment(paymentData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const getPaymentStatus = createAsyncThunk(
  'payment/getPaymentStatus',
  async (paymentId, { rejectWithValue }) => {
    try {
      const response = await paymentService.getPaymentStatus(paymentId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const refundPayment = createAsyncThunk(
  'payment/refundPayment',
  async ({ paymentId, amount, reason }, { rejectWithValue }) => {
    try {
      const response = await paymentService.refundPayment(paymentId, amount, reason);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const getPaymentMethods = createAsyncThunk(
  'payment/getPaymentMethods',
  async (_, { rejectWithValue }) => {
    try {
      const response = await paymentService.getPaymentMethods();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const getSavedPaymentMethods = createAsyncThunk(
  'payment/getSavedPaymentMethods',
  async (_, { rejectWithValue }) => {
    try {
      const response = await paymentService.getSavedPaymentMethods();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const savePaymentMethod = createAsyncThunk(
  'payment/savePaymentMethod',
  async (paymentMethodData, { rejectWithValue }) => {
    try {
      const response = await paymentService.savePaymentMethod(paymentMethodData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteSavedPaymentMethod = createAsyncThunk(
  'payment/deleteSavedPaymentMethod',
  async (methodId, { rejectWithValue }) => {
    try {
      const response = await paymentService.deleteSavedPaymentMethod(methodId);
      return { methodId, ...response };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const getPaymentAnalytics = createAsyncThunk(
  'payment/getPaymentAnalytics',
  async (dateRange, { rejectWithValue }) => {
    try {
      const response = await paymentService.getPaymentAnalytics(dateRange);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  // Current payment
  currentPayment: {
    orderId: null,
    paymentId: null,
    gateway: null,
    amount: 0,
    currency: 'INR',
    status: PAYMENT_STATUS.PENDING,
    clientSecret: null,
    razorpayOrderId: null,
    stripePaymentIntentId: null
  },
  
  // Payment processing state
  isProcessing: false,
  isVerifying: false,
  error: null,
  success: false,
  
  // Payment methods
  availableGateways: [PAYMENT_GATEWAYS.RAZORPAY, PAYMENT_GATEWAYS.STRIPE],
  paymentMethods: {
    cards: [],
    wallets: [],
    netbanking: false,
    upi: false,
    loading: false
  },
  
  // Saved payment methods
  savedMethods: [],
  savedMethodsLoading: false,
  
  // Transaction history
  transactions: [],
  transactionsLoading: false,
  
  // Analytics
  analytics: {
    totalRevenue: 0,
    totalTransactions: 0,
    successRate: 0,
    averageOrderValue: 0,
    gatewayStats: {},
    monthlyTrends: [],
    loading: false
  },
  
  // Refunds
  refunds: [],
  refundLoading: false,
  
  // UI state
  selectedGateway: PAYMENT_GATEWAYS.RAZORPAY,
  showPaymentMethods: false,
  retryCount: 0,
  maxRetries: 3
};

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    setSelectedGateway: (state, action) => {
      state.selectedGateway = action.payload;
    },
    
    setCurrentPayment: (state, action) => {
      state.currentPayment = { ...state.currentPayment, ...action.payload };
    },
    
    resetPaymentState: (state) => {
      state.currentPayment = initialState.currentPayment;
      state.isProcessing = false;
      state.isVerifying = false;
      state.error = null;
      state.success = false;
      state.retryCount = 0;
    },
    
    setPaymentError: (state, action) => {
      state.error = action.payload;
      state.isProcessing = false;
      state.isVerifying = false;
    },
    
    clearPaymentError: (state) => {
      state.error = null;
    },
    
    incrementRetryCount: (state) => {
      state.retryCount += 1;
    },
    
    resetRetryCount: (state) => {
      state.retryCount = 0;
    },
    
    setShowPaymentMethods: (state, action) => {
      state.showPaymentMethods = action.payload;
    },
    
    updatePaymentStatus: (state, action) => {
      state.currentPayment.status = action.payload;
      if (action.payload === PAYMENT_STATUS.SUCCESS) {
        state.success = true;
        state.isProcessing = false;
        state.isVerifying = false;
      } else if (action.payload === PAYMENT_STATUS.FAILED) {
        state.error = 'Payment failed';
        state.isProcessing = false;
        state.isVerifying = false;
      }
    },
    
    addTransaction: (state, action) => {
      state.transactions.unshift(action.payload);
    },
    
    updateTransaction: (state, action) => {
      const { transactionId, updates } = action.payload;
      const index = state.transactions.findIndex(t => t.id === transactionId);
      if (index !== -1) {
        state.transactions[index] = { ...state.transactions[index], ...updates };
      }
    }
  },
  
  extraReducers: (builder) => {
    builder
      // Create payment order
      .addCase(createPaymentOrder.pending, (state) => {
        state.isProcessing = true;
        state.error = null;
      })
      .addCase(createPaymentOrder.fulfilled, (state, action) => {
        state.isProcessing = false;
        state.currentPayment = { ...state.currentPayment, ...action.payload };
      })
      .addCase(createPaymentOrder.rejected, (state, action) => {
        state.isProcessing = false;
        state.error = action.payload;
      })
      
      // Process payment
      .addCase(processPayment.pending, (state) => {
        state.isProcessing = true;
        state.error = null;
      })
      .addCase(processPayment.fulfilled, (state, action) => {
        state.isProcessing = false;
        state.success = true;
        state.currentPayment = { ...state.currentPayment, ...action.payload };
        state.retryCount = 0;
      })
      .addCase(processPayment.rejected, (state, action) => {
        state.isProcessing = false;
        state.error = action.payload;
        state.retryCount += 1;
      })
      
      // Verify payment
      .addCase(verifyPayment.pending, (state) => {
        state.isVerifying = true;
        state.error = null;
      })
      .addCase(verifyPayment.fulfilled, (state, action) => {
        state.isVerifying = false;
        state.success = true;
        state.currentPayment = { ...state.currentPayment, ...action.payload };
      })
      .addCase(verifyPayment.rejected, (state, action) => {
        state.isVerifying = false;
        state.error = action.payload;
      })
      
      // Get payment status
      .addCase(getPaymentStatus.fulfilled, (state, action) => {
        state.currentPayment.status = action.payload.status;
        if (action.payload.status === PAYMENT_STATUS.SUCCESS) {
          state.success = true;
        } else if (action.payload.status === PAYMENT_STATUS.FAILED) {
          state.error = 'Payment failed';
        }
      })
      
      // Refund payment
      .addCase(refundPayment.pending, (state) => {
        state.refundLoading = true;
        state.error = null;
      })
      .addCase(refundPayment.fulfilled, (state, action) => {
        state.refundLoading = false;
        state.refunds.unshift(action.payload);
      })
      .addCase(refundPayment.rejected, (state, action) => {
        state.refundLoading = false;
        state.error = action.payload;
      })
      
      // Get payment methods
      .addCase(getPaymentMethods.pending, (state) => {
        state.paymentMethods.loading = true;
      })
      .addCase(getPaymentMethods.fulfilled, (state, action) => {
        state.paymentMethods = { ...action.payload, loading: false };
        state.availableGateways = action.payload.gateways || state.availableGateways;
      })
      .addCase(getPaymentMethods.rejected, (state) => {
        state.paymentMethods.loading = false;
      })
      
      // Get saved payment methods
      .addCase(getSavedPaymentMethods.pending, (state) => {
        state.savedMethodsLoading = true;
      })
      .addCase(getSavedPaymentMethods.fulfilled, (state, action) => {
        state.savedMethodsLoading = false;
        state.savedMethods = action.payload;
      })
      .addCase(getSavedPaymentMethods.rejected, (state) => {
        state.savedMethodsLoading = false;
      })
      
      // Save payment method
      .addCase(savePaymentMethod.fulfilled, (state, action) => {
        state.savedMethods.push(action.payload);
      })
      
      // Delete saved payment method
      .addCase(deleteSavedPaymentMethod.fulfilled, (state, action) => {
        state.savedMethods = state.savedMethods.filter(
          method => method.id !== action.payload.methodId
        );
      })
      
      // Get payment analytics
      .addCase(getPaymentAnalytics.pending, (state) => {
        state.analytics.loading = true;
      })
      .addCase(getPaymentAnalytics.fulfilled, (state, action) => {
        state.analytics = { ...action.payload, loading: false };
      })
      .addCase(getPaymentAnalytics.rejected, (state) => {
        state.analytics.loading = false;
      });
  }
});

export const {
  setSelectedGateway,
  setCurrentPayment,
  resetPaymentState,
  setPaymentError,
  clearPaymentError,
  incrementRetryCount,
  resetRetryCount,
  setShowPaymentMethods,
  updatePaymentStatus,
  addTransaction,
  updateTransaction
} = paymentSlice.actions;

export default paymentSlice.reducer;