import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

// Async thunks
export const searchProducts = createAsyncThunk(
  'search/searchProducts',
  async (searchParams, { rejectWithValue }) => {
    try {
      const response = await api.get('/products/search', { params: searchParams });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Search failed');
    }
  }
);

export const getSearchSuggestions = createAsyncThunk(
  'search/getSearchSuggestions',
  async (query, { rejectWithValue }) => {
    try {
      const response = await api.get('/search/suggestions', { params: { q: query } });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get suggestions');
    }
  }
);

export const getPopularSearches = createAsyncThunk(
  'search/getPopularSearches',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/search/popular');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get popular searches');
    }
  }
);

export const addSearchHistory = createAsyncThunk(
  'search/addSearchHistory',
  async (query, { rejectWithValue }) => {
    try {
      const response = await api.post('/search/history', { query });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to save search');
    }
  }
);

export const getSearchHistory = createAsyncThunk(
  'search/getSearchHistory',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/search/history');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get search history');
    }
  }
);

const initialState = {
  // Search results
  results: [],
  totalResults: 0,
  loading: false,
  error: null,
  
  // Search query and filters
  query: '',
  filters: {
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    rating: '',
    inStock: false,
    onSale: false,
    freeShipping: false,
    priceRange: [0, 10000],
    selectedCategories: [],
    selectedBrands: [],
    sortBy: 'relevance'
  },
  
  // Suggestions
  suggestions: {
    products: [],
    categories: [],
    brands: [],
    loading: false
  },
  
  // Search history
  searchHistory: [],
  popularSearches: [],
  
  // UI state
  showSuggestions: false,
  activeFilterCount: 0,
  
  // Pagination
  pagination: {
    currentPage: 1,
    totalPages: 1,
    pageSize: 12,
    hasNextPage: false,
    hasPrevPage: false
  }
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
    },
    
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.activeFilterCount = Object.values(state.filters).filter(value => {
        if (typeof value === 'boolean') return value;
        if (Array.isArray(value)) return value.length > 0;
        if (typeof value === 'string') return value !== '';
        if (typeof value === 'number') return value > 0;
        return false;
      }).length;
    },
    
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.activeFilterCount = 0;
    },
    
    toggleFilter: (state, action) => {
      const { filterType, value } = action.payload;
      const currentValues = state.filters[filterType] || [];
      
      if (currentValues.includes(value)) {
        state.filters[filterType] = currentValues.filter(v => v !== value);
      } else {
        state.filters[filterType] = [...currentValues, value];
      }
      
      // Recalculate active filter count
      state.activeFilterCount = Object.values(state.filters).filter(value => {
        if (typeof value === 'boolean') return value;
        if (Array.isArray(value)) return value.length > 0;
        if (typeof value === 'string') return value !== '';
        if (typeof value === 'number') return value > 0;
        return false;
      }).length;
    },
    
    setPriceRange: (state, action) => {
      state.filters.priceRange = action.payload;
      state.filters.minPrice = action.payload[0];
      state.filters.maxPrice = action.payload[1];
    },
    
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload;
    },
    
    setPage: (state, action) => {
      state.pagination.currentPage = action.payload;
    },
    
    showSuggestions: (state) => {
      state.showSuggestions = true;
    },
    
    hideSuggestions: (state) => {
      state.showSuggestions = false;
    },
    
    clearSuggestions: (state) => {
      state.suggestions = {
        products: [],
        categories: [],
        brands: [],
        loading: false
      };
    },
    
    clearResults: (state) => {
      state.results = [];
      state.totalResults = 0;
      state.pagination = initialState.pagination;
    },
    
    addToRecentSearches: (state, action) => {
      const query = action.payload;
      if (query && !state.searchHistory.includes(query)) {
        state.searchHistory = [query, ...state.searchHistory.slice(0, 9)]; // Keep last 10
      }
    },
    
    clearSearchHistory: (state) => {
      state.searchHistory = [];
    },
    
    removeFromSearchHistory: (state, action) => {
      state.searchHistory = state.searchHistory.filter(item => item !== action.payload);
    }
  },
  
  extraReducers: (builder) => {
    builder
      // Search products
      .addCase(searchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload.products || [];
        state.totalResults = action.payload.totalResults || 0;
        state.pagination = {
          currentPage: action.payload.currentPage || 1,
          totalPages: action.payload.totalPages || 1,
          pageSize: action.payload.pageSize || 12,
          hasNextPage: action.payload.hasNextPage || false,
          hasPrevPage: action.payload.hasPrevPage || false
        };
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.results = [];
        state.totalResults = 0;
      })
      
      // Get suggestions
      .addCase(getSearchSuggestions.pending, (state) => {
        state.suggestions.loading = true;
      })
      .addCase(getSearchSuggestions.fulfilled, (state, action) => {
        state.suggestions = {
          ...action.payload,
          loading: false
        };
      })
      .addCase(getSearchSuggestions.rejected, (state) => {
        state.suggestions = {
          products: [],
          categories: [],
          brands: [],
          loading: false
        };
      })
      
      // Popular searches
      .addCase(getPopularSearches.fulfilled, (state, action) => {
        state.popularSearches = action.payload;
      })
      
      // Search history
      .addCase(getSearchHistory.fulfilled, (state, action) => {
        state.searchHistory = action.payload;
      })
      
      .addCase(addSearchHistory.fulfilled, (state, action) => {
        if (action.payload && !state.searchHistory.includes(action.payload)) {
          state.searchHistory = [action.payload, ...state.searchHistory.slice(0, 9)];
        }
      });
  }
});

export const {
  setQuery,
  setFilters,
  clearFilters,
  toggleFilter,
  setPriceRange,
  setSortBy,
  setPage,
  showSuggestions,
  hideSuggestions,
  clearSuggestions,
  clearResults,
  addToRecentSearches,
  clearSearchHistory,
  removeFromSearchHistory
} = searchSlice.actions;

export default searchSlice.reducer;