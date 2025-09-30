import { createSlice } from '@reduxjs/toolkit';

// Initial state
const initialState = {
  // Theme
  theme: 'dark', // 'light' | 'dark' | 'auto'
  
  // Loading states
  globalLoading: false,
  
  // Sidebar/Navigation
  sidebarOpen: false,
  mobileSidebarOpen: false,
  
  // Modals
  modals: {
    auth: false,
    cart: false,
    wishlist: false,
    quickView: false,
    search: false,
    filters: false,
    imageGallery: false,
    confirmDelete: false,
    newsletter: false,
  },
  
  // Toast notifications
  toasts: [],
  
  // Search
  searchQuery: '',
  searchSuggestions: [],
  recentSearches: JSON.parse(localStorage.getItem('recentSearches') || '[]'),
  
  // Filters (for mobile)
  activeFilters: {},
  
  // Layout
  layout: 'grid', // 'grid' | 'list'
  itemsPerPage: 12,
  
  // Breadcrumbs
  breadcrumbs: [],
  
  // Active page/section
  activePage: 'home',
  activeSection: null,
  
  // Quick view product
  quickViewProduct: null,
  
  // Image gallery
  galleryImages: [],
  currentImageIndex: 0,
  
  // Confirmation dialog
  confirmDialog: {
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    onConfirm: null,
    onCancel: null,
    variant: 'default', // 'default' | 'warning' | 'danger'
  },
  
  // Form states
  formErrors: {},
  formLoading: {},
  
  // Scroll position
  scrollPositions: {},
  
  // Device info
  isMobile: false,
  isTablet: false,
  
  // Network status
  isOnline: navigator.onLine,
  
  // App state
  isInitialized: false,
  
  // Preferences
  preferences: {
    showWelcomeMessage: true,
    enableNotifications: true,
    enableSounds: false,
    autoSave: true,
    compactMode: false,
    showPrices: true,
    currency: 'USD',
    language: 'en',
  },
  
  // Checkout flow
  checkoutStep: 1,
  checkoutSteps: [
    { id: 1, title: 'Cart Review', completed: false },
    { id: 2, title: 'Shipping', completed: false },
    { id: 3, title: 'Payment', completed: false },
    { id: 4, title: 'Confirmation', completed: false },
  ],
};

let toastId = 0;

// UI slice
const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Theme
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem('theme', action.payload);
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', state.theme);
    },
    
    // Loading
    setGlobalLoading: (state, action) => {
      state.globalLoading = action.payload;
    },
    
    // Sidebar
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebar: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    toggleMobileSidebar: (state) => {
      state.mobileSidebarOpen = !state.mobileSidebarOpen;
    },
    setMobileSidebar: (state, action) => {
      state.mobileSidebarOpen = action.payload;
    },
    
    // Modals
    openModal: (state, action) => {
      const modalName = action.payload;
      if (state.modals.hasOwnProperty(modalName)) {
        state.modals[modalName] = true;
      }
    },
    closeModal: (state, action) => {
      const modalName = action.payload;
      if (state.modals.hasOwnProperty(modalName)) {
        state.modals[modalName] = false;
      }
    },
    closeAllModals: (state) => {
      Object.keys(state.modals).forEach(modal => {
        state.modals[modal] = false;
      });
    },
    
    // Toast notifications
    addToast: (state, action) => {
      const { message, type = 'info', duration = 5000, actions = [] } = action.payload;
      const toast = {
        id: ++toastId,
        message,
        type, // 'success' | 'error' | 'warning' | 'info'
        duration,
        actions,
        timestamp: Date.now(),
      };
      state.toasts.push(toast);
    },
    removeToast: (state, action) => {
      const toastId = action.payload;
      state.toasts = state.toasts.filter(toast => toast.id !== toastId);
    },
    clearToasts: (state) => {
      state.toasts = [];
    },
    
    // Search
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSearchSuggestions: (state, action) => {
      state.searchSuggestions = action.payload;
    },
    addRecentSearch: (state, action) => {
      const query = action.payload;
      const filtered = state.recentSearches.filter(search => search !== query);
      state.recentSearches = [query, ...filtered].slice(0, 10);
      localStorage.setItem('recentSearches', JSON.stringify(state.recentSearches));
    },
    clearRecentSearches: (state) => {
      state.recentSearches = [];
      localStorage.removeItem('recentSearches');
    },
    
    // Filters
    setActiveFilters: (state, action) => {
      state.activeFilters = { ...state.activeFilters, ...action.payload };
    },
    clearActiveFilters: (state) => {
      state.activeFilters = {};
    },
    removeFilter: (state, action) => {
      const filterKey = action.payload;
      delete state.activeFilters[filterKey];
    },
    
    // Layout
    setLayout: (state, action) => {
      state.layout = action.payload;
      localStorage.setItem('layout', action.payload);
    },
    setItemsPerPage: (state, action) => {
      state.itemsPerPage = action.payload;
      localStorage.setItem('itemsPerPage', action.payload.toString());
    },
    
    // Breadcrumbs
    setBreadcrumbs: (state, action) => {
      state.breadcrumbs = action.payload;
    },
    addBreadcrumb: (state, action) => {
      state.breadcrumbs.push(action.payload);
    },
    clearBreadcrumbs: (state) => {
      state.breadcrumbs = [];
    },
    
    // Active page/section
    setActivePage: (state, action) => {
      state.activePage = action.payload;
    },
    setActiveSection: (state, action) => {
      state.activeSection = action.payload;
    },
    
    // Quick view
    setQuickViewProduct: (state, action) => {
      state.quickViewProduct = action.payload;
      state.modals.quickView = !!action.payload;
    },
    
    // Image gallery
    setGalleryImages: (state, action) => {
      state.galleryImages = action.payload;
      state.currentImageIndex = 0;
    },
    setCurrentImageIndex: (state, action) => {
      state.currentImageIndex = action.payload;
    },
    nextImage: (state) => {
      if (state.currentImageIndex < state.galleryImages.length - 1) {
        state.currentImageIndex += 1;
      }
    },
    prevImage: (state) => {
      if (state.currentImageIndex > 0) {
        state.currentImageIndex -= 1;
      }
    },
    
    // Confirmation dialog
    showConfirmDialog: (state, action) => {
      const { title, message, onConfirm, onCancel, confirmText, cancelText, variant } = action.payload;
      state.confirmDialog = {
        isOpen: true,
        title: title || 'Confirm Action',
        message,
        confirmText: confirmText || 'Confirm',
        cancelText: cancelText || 'Cancel',
        onConfirm,
        onCancel,
        variant: variant || 'default',
      };
    },
    hideConfirmDialog: (state) => {
      state.confirmDialog.isOpen = false;
    },
    
    // Form states
    setFormError: (state, action) => {
      const { form, field, error } = action.payload;
      if (!state.formErrors[form]) {
        state.formErrors[form] = {};
      }
      state.formErrors[form][field] = error;
    },
    clearFormErrors: (state, action) => {
      const form = action.payload;
      if (form) {
        delete state.formErrors[form];
      } else {
        state.formErrors = {};
      }
    },
    setFormLoading: (state, action) => {
      const { form, loading } = action.payload;
      state.formLoading[form] = loading;
    },
    
    // Scroll position
    saveScrollPosition: (state, action) => {
      const { route, position } = action.payload;
      state.scrollPositions[route] = position;
    },
    
    // Device info
    setDeviceInfo: (state, action) => {
      const { isMobile, isTablet } = action.payload;
      state.isMobile = isMobile;
      state.isTablet = isTablet;
    },
    
    // Network status
    setOnlineStatus: (state, action) => {
      state.isOnline = action.payload;
    },
    
    // App state
    setInitialized: (state, action) => {
      state.isInitialized = action.payload;
    },
    
    // Preferences
    updatePreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload };
      localStorage.setItem('preferences', JSON.stringify(state.preferences));
    },
    resetPreferences: (state) => {
      state.preferences = initialState.preferences;
      localStorage.removeItem('preferences');
    },
    
    // Checkout
    setCheckoutStep: (state, action) => {
      state.checkoutStep = action.payload;
    },
    completeCheckoutStep: (state, action) => {
      const stepId = action.payload;
      const step = state.checkoutSteps.find(s => s.id === stepId);
      if (step) {
        step.completed = true;
      }
    },
    resetCheckout: (state) => {
      state.checkoutStep = 1;
      state.checkoutSteps.forEach(step => {
        step.completed = false;
      });
    },
    
    // Utility actions
    resetUI: (state) => {
      // Reset to initial state but keep user preferences
      const { preferences, theme, recentSearches } = state;
      return {
        ...initialState,
        preferences,
        theme,
        recentSearches,
      };
    },
  },
});

export const {
  // Theme
  setTheme,
  toggleTheme,
  
  // Loading
  setGlobalLoading,
  
  // Sidebar
  toggleSidebar,
  setSidebar,
  toggleMobileSidebar,
  setMobileSidebar,
  
  // Modals
  openModal,
  closeModal,
  closeAllModals,
  
  // Toasts
  addToast,
  removeToast,
  clearToasts,
  
  // Search
  setSearchQuery,
  setSearchSuggestions,
  addRecentSearch,
  clearRecentSearches,
  
  // Filters
  setActiveFilters,
  clearActiveFilters,
  removeFilter,
  
  // Layout
  setLayout,
  setItemsPerPage,
  
  // Breadcrumbs
  setBreadcrumbs,
  addBreadcrumb,
  clearBreadcrumbs,
  
  // Active page/section
  setActivePage,
  setActiveSection,
  
  // Quick view
  setQuickViewProduct,
  
  // Image gallery
  setGalleryImages,
  setCurrentImageIndex,
  nextImage,
  prevImage,
  
  // Confirmation dialog
  showConfirmDialog,
  hideConfirmDialog,
  
  // Form states
  setFormError,
  clearFormErrors,
  setFormLoading,
  
  // Scroll position
  saveScrollPosition,
  
  // Device info
  setDeviceInfo,
  
  // Network status
  setOnlineStatus,
  
  // App state
  setInitialized,
  
  // Preferences
  updatePreferences,
  resetPreferences,
  
  // Checkout
  setCheckoutStep,
  completeCheckoutStep,
  resetCheckout,
  
  // Utility
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;