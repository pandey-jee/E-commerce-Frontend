import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { wishlistAPI } from '../../services/api';

// Async thunks
export const fetchWishlist = createAsyncThunk(
  'wishlist/fetchWishlist',
  async (_, { rejectWithValue }) => {
    try {
      const response = await wishlistAPI.get();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addToWishlist = createAsyncThunk(
  'wishlist/addToWishlist',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await wishlistAPI.add(productId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeFromWishlist = createAsyncThunk(
  'wishlist/removeFromWishlist',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await wishlistAPI.remove(productId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const clearWishlist = createAsyncThunk(
  'wishlist/clearWishlist',
  async (_, { rejectWithValue }) => {
    try {
      const response = await wishlistAPI.clear();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const moveToCart = createAsyncThunk(
  'wishlist/moveToCart',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await wishlistAPI.moveToCart(productId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Initial state
const initialState = {
  items: [],
  totalItems: 0,
  loading: false,
  error: null,
  isOpen: false, // For wishlist sidebar/modal
};

// Wishlist slice
const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist: (state) => {
      state.isOpen = !state.isOpen;
    },
    closeWishlist: (state) => {
      state.isOpen = false;
    },
    openWishlist: (state) => {
      state.isOpen = true;
    },
    clearError: (state) => {
      state.error = null;
    },
    // Optimistic updates for better UX
    optimisticAddToWishlist: (state, action) => {
      const product = action.payload;
      const exists = state.items.some(item => item._id === product._id);
      
      if (!exists) {
        state.items.push(product);
        state.totalItems += 1;
      }
    },
    optimisticRemoveFromWishlist: (state, action) => {
      const productId = action.payload;
      const initialLength = state.items.length;
      state.items = state.items.filter(item => item._id !== productId);
      state.totalItems = state.items.length;
    },
    updateWishlistFromSocket: (state, action) => {
      const updatedWishlist = action.payload;
      state.items = updatedWishlist.items || [];
      state.totalItems = updatedWishlist.totalItems || 0;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Wishlist
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        const wishlist = action.payload;
        state.items = wishlist.items || [];
        state.totalItems = wishlist.totalItems || 0;
        state.error = null;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Add to Wishlist
      .addCase(addToWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.loading = false;
        const wishlist = action.payload;
        state.items = wishlist.items;
        state.totalItems = wishlist.totalItems;
        state.error = null;
      })
      .addCase(addToWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Remove from Wishlist
      .addCase(removeFromWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.loading = false;
        const wishlist = action.payload;
        state.items = wishlist.items;
        state.totalItems = wishlist.totalItems;
        state.error = null;
      })
      .addCase(removeFromWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Clear Wishlist
      .addCase(clearWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(clearWishlist.fulfilled, (state) => {
        state.loading = false;
        state.items = [];
        state.totalItems = 0;
        state.error = null;
      })
      .addCase(clearWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Move to Cart
      .addCase(moveToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(moveToCart.fulfilled, (state, action) => {
        state.loading = false;
        const { wishlist } = action.payload;
        state.items = wishlist.items;
        state.totalItems = wishlist.totalItems;
        state.error = null;
      })
      .addCase(moveToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  toggleWishlist,
  closeWishlist,
  openWishlist,
  clearError,
  optimisticAddToWishlist,
  optimisticRemoveFromWishlist,
  updateWishlistFromSocket,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;