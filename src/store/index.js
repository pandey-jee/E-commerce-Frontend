import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from '@reduxjs/toolkit';

// Import slices
import authSlice from './slices/authSlice';
import cartSlice from './slices/cartSlice';
import wishlistSlice from './slices/wishlistSlice';
import productsSlice from './slices/productsSlice';
import categoriesSlice from './slices/categoriesSlice';
import ordersSlice from './slices/ordersSlice';
import adminSlice from './slices/adminSlice';
import uiSlice from './slices/uiSlice';
import searchSlice from './slices/searchSlice';
import paymentSlice from './slices/paymentSlice';
import imageUploadSlice from './slices/imageUploadSlice';

// Persist configuration
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'cart', 'wishlist', 'ui', 'search'], // Only persist these reducers
};

// Combine reducers
const rootReducer = combineReducers({
  auth: authSlice,
  cart: cartSlice,
  wishlist: wishlistSlice,
  products: productsSlice,
  categories: categoriesSlice,
  orders: ordersSlice,
  admin: adminSlice,
  ui: uiSlice,
  search: searchSlice,
  payment: paymentSlice,
  imageUpload: imageUploadSlice,
});

// Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
  devTools: import.meta.env.MODE !== 'production',
});

// Create persistor
export const persistor = persistStore(store);

export default store;