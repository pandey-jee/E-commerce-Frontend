import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { categoriesAPI } from '../../services/api';

// Async thunks
export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await categoriesAPI.getAll();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchCategoryById = createAsyncThunk(
  'categories/fetchCategoryById',
  async (categoryId, { rejectWithValue }) => {
    try {
      const response = await categoriesAPI.getById(categoryId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchCategoryProducts = createAsyncThunk(
  'categories/fetchCategoryProducts',
  async ({ categoryId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await categoriesAPI.getProducts(categoryId, params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchPopularCategories = createAsyncThunk(
  'categories/fetchPopularCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await categoriesAPI.getPopular();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchFeaturedCategories = createAsyncThunk(
  'categories/fetchFeaturedCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await categoriesAPI.getFeatured();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Initial state
const initialState = {
  items: [],
  popularCategories: [],
  featuredCategories: [],
  currentCategory: null,
  categoryProducts: [],
  totalPages: 0,
  currentPage: 1,
  totalItems: 0,
  loading: false,
  categoryLoading: false,
  productsLoading: false,
  error: null,
  hierarchy: [], // For nested categories
};

// Helper function to build category hierarchy
const buildHierarchy = (categories) => {
  // Safety check: ensure categories is an array
  if (!Array.isArray(categories)) {
    console.warn('buildHierarchy: categories is not an array:', categories);
    return [];
  }

  const categoryMap = {};
  const hierarchy = [];

  // Create a map of all categories
  categories.forEach(category => {
    categoryMap[category._id] = { ...category, children: [] };
  });

  // Build the hierarchy
  categories.forEach(category => {
    if (category.parent) {
      const parent = categoryMap[category.parent];
      if (parent) {
        parent.children.push(categoryMap[category._id]);
      }
    } else {
      hierarchy.push(categoryMap[category._id]);
    }
  });

  return hierarchy;
};

// Categories slice
const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    clearCurrentCategory: (state) => {
      state.currentCategory = null;
    },
    clearCategoryProducts: (state) => {
      state.categoryProducts = [];
      state.totalPages = 0;
      state.currentPage = 1;
      state.totalItems = 0;
    },
    clearError: (state) => {
      state.error = null;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    updateCategoryProductCount: (state, action) => {
      const { categoryId, productCount } = action.payload;
      const category = state.items.find(cat => cat._id === categoryId);
      if (category) {
        category.productCount = productCount;
      }
      if (state.currentCategory && state.currentCategory._id === categoryId) {
        state.currentCategory.productCount = productCount;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Categories
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.categories || [];
        state.hierarchy = buildHierarchy(action.payload.categories || []);
        state.error = null;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch Category by ID
      .addCase(fetchCategoryById.pending, (state) => {
        state.categoryLoading = true;
        state.error = null;
      })
      .addCase(fetchCategoryById.fulfilled, (state, action) => {
        state.categoryLoading = false;
        state.currentCategory = action.payload;
        state.error = null;
      })
      .addCase(fetchCategoryById.rejected, (state, action) => {
        state.categoryLoading = false;
        state.error = action.payload;
      })
      
      // Fetch Category Products
      .addCase(fetchCategoryProducts.pending, (state) => {
        state.productsLoading = true;
        state.error = null;
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, action) => {
        state.productsLoading = false;
        state.categoryProducts = action.payload.products;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.currentPage;
        state.totalItems = action.payload.totalItems;
        state.error = null;
      })
      .addCase(fetchCategoryProducts.rejected, (state, action) => {
        state.productsLoading = false;
        state.error = action.payload;
      })
      
      // Fetch Popular Categories
      .addCase(fetchPopularCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPopularCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.popularCategories = action.payload;
        state.error = null;
      })
      .addCase(fetchPopularCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch Featured Categories
      .addCase(fetchFeaturedCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeaturedCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.featuredCategories = action.payload;
        state.error = null;
      })
      .addCase(fetchFeaturedCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  clearCurrentCategory,
  clearCategoryProducts,
  clearError,
  setCurrentPage,
  updateCategoryProductCount,
} = categoriesSlice.actions;

export default categoriesSlice.reducer;