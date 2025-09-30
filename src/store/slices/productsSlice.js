import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productsAPI } from '../../services/api';

// Async thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await productsAPI.getAll(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await productsAPI.getById(productId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const searchProducts = createAsyncThunk(
  'products/searchProducts',
  async (query, { rejectWithValue }) => {
    try {
      const response = await productsAPI.search(query);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchFeaturedProducts = createAsyncThunk(
  'products/fetchFeaturedProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productsAPI.getFeatured();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchRelatedProducts = createAsyncThunk(
  'products/fetchRelatedProducts',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await productsAPI.getRelated(productId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addProductReview = createAsyncThunk(
  'products/addReview',
  async ({ productId, review }, { rejectWithValue }) => {
    try {
      const response = await productsAPI.addReview(productId, review);
      return { productId, review: response.data };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Initial state
const initialState = {
  items: [],
  featuredProducts: [],
  relatedProducts: [],
  currentProduct: null,
  searchResults: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
  loading: false,
  searchLoading: false,
  productLoading: false,
  error: null,
  filters: {
    category: '',
    brand: '',
    priceRange: [0, 10000],
    rating: 0,
    inStock: false,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
};

// Products slice
const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
    clearRelatedProducts: (state) => {
      state.relatedProducts = [];
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
    clearError: (state) => {
      state.error = null;
    },
    updateProductStock: (state, action) => {
      const { productId, stock } = action.payload;
      const product = state.items.find(p => p._id === productId);
      if (product) {
        product.stock = stock;
      }
      if (state.currentProduct && state.currentProduct._id === productId) {
        state.currentProduct.stock = stock;
      }
    },
    updateProductRating: (state, action) => {
      const { productId, rating, reviewCount } = action.payload;
      const product = state.items.find(p => p._id === productId);
      if (product) {
        product.rating = rating;
        product.reviewCount = reviewCount;
      }
      if (state.currentProduct && state.currentProduct._id === productId) {
        state.currentProduct.rating = rating;
        state.currentProduct.reviewCount = reviewCount;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.currentPage;
        state.totalItems = action.payload.totalItems;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch Product by ID
      .addCase(fetchProductById.pending, (state) => {
        state.productLoading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.productLoading = false;
        state.currentProduct = action.payload;
        state.error = null;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.productLoading = false;
        state.error = action.payload;
      })
      
      // Search Products
      .addCase(searchProducts.pending, (state) => {
        state.searchLoading = true;
        state.error = null;
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchResults = action.payload.products;
        state.error = null;
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.searchLoading = false;
        state.error = action.payload;
      })
      
      // Fetch Featured Products
      .addCase(fetchFeaturedProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.featuredProducts = action.payload;
        state.error = null;
      })
      .addCase(fetchFeaturedProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch Related Products
      .addCase(fetchRelatedProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRelatedProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.relatedProducts = action.payload;
        state.error = null;
      })
      .addCase(fetchRelatedProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Add Review
      .addCase(addProductReview.fulfilled, (state, action) => {
        const { productId, review } = action.payload;
        if (state.currentProduct && state.currentProduct._id === productId) {
          state.currentProduct.reviews = [...(state.currentProduct.reviews || []), review];
        }
      });
  },
});

export const {
  clearCurrentProduct,
  clearSearchResults,
  clearRelatedProducts,
  setFilters,
  resetFilters,
  clearError,
  updateProductStock,
  updateProductRating,
} = productsSlice.actions;

export default productsSlice.reducer;