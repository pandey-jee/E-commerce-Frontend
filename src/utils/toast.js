import { store } from '../store';
import { addToast, removeToast, clearToasts } from '../store/slices/uiSlice';

// Toast utility functions for easy usage throughout the app
class ToastService {
  constructor() {
    this.dispatch = store.dispatch;
  }

  // Success toast
  success(message, options = {}) {
    return this.addToast({
      message,
      type: 'success',
      duration: options.duration || 5000,
      actions: options.actions || [],
      ...options
    });
  }

  // Error toast
  error(message, options = {}) {
    return this.addToast({
      message,
      type: 'error',
      duration: options.duration || 7000, // Longer duration for errors
      actions: options.actions || [],
      ...options
    });
  }

  // Warning toast
  warning(message, options = {}) {
    return this.addToast({
      message,
      type: 'warning',
      duration: options.duration || 6000,
      actions: options.actions || [],
      ...options
    });
  }

  // Info toast
  info(message, options = {}) {
    return this.addToast({
      message,
      type: 'info',
      duration: options.duration || 5000,
      actions: options.actions || [],
      ...options
    });
  }

  // Loading toast (doesn't auto-dismiss)
  loading(message, options = {}) {
    return this.addToast({
      message,
      type: 'info',
      duration: 0, // No auto-dismiss
      actions: options.actions || [],
      loading: true,
      ...options
    });
  }

  // Promise toast - shows loading, then success/error based on promise result
  async promise(promise, messages = {}) {
    const loadingToast = this.loading(messages.loading || 'Loading...');
    
    try {
      const result = await promise;
      this.remove(loadingToast);
      this.success(messages.success || 'Operation completed successfully');
      return result;
    } catch (error) {
      this.remove(loadingToast);
      this.error(messages.error || error.message || 'An error occurred');
      throw error;
    }
  }

  // Custom toast with full options
  custom(options) {
    return this.addToast({
      type: 'info',
      duration: 5000,
      ...options
    });
  }

  // Add toast with Redux action
  addToast(payload) {
    this.dispatch(addToast(payload));
    return payload.id || Date.now(); // Return ID for potential removal
  }

  // Remove specific toast
  remove(toastId) {
    this.dispatch(removeToast(toastId));
  }

  // Clear all toasts
  clear() {
    this.dispatch(clearToasts());
  }

  // Preset toasts for common scenarios:

  // Authentication toasts
  auth = {
    loginSuccess: (username) => this.success(`Welcome back, ${username}!`),
    loginError: () => this.error('Invalid email or password'),
    logoutSuccess: () => this.info('You have been logged out'),
    registerSuccess: () => this.success('Account created successfully! Please verify your email.'),
    registerError: (message) => this.error(message || 'Registration failed'),
    passwordResetSent: () => this.success('Password reset link sent to your email'),
    passwordResetSuccess: () => this.success('Password updated successfully'),
    emailVerified: () => this.success('Email verified successfully'),
  };

  // E-commerce toasts
  cart = {
    added: (productName) => this.success(`${productName} added to cart`, {
      actions: [
        { label: 'View Cart', onClick: () => console.log('Navigate to cart'), variant: 'primary' }
      ]
    }),
    removed: (productName) => this.info(`${productName} removed from cart`),
    updated: (productName) => this.info(`${productName} quantity updated`),
    cleared: () => this.warning('Cart cleared'),
    checkoutSuccess: (orderNumber) => this.success(`Order #${orderNumber} placed successfully!`),
    checkoutError: (message) => this.error(message || 'Checkout failed'),
  };

  // Wishlist toasts
  wishlist = {
    added: (productName) => this.success(`${productName} added to wishlist`),
    removed: (productName) => this.info(`${productName} removed from wishlist`),
  };

  // Admin/CRUD toasts
  admin = {
    created: (itemType) => this.success(`${itemType} created successfully`),
    updated: (itemType) => this.success(`${itemType} updated successfully`),
    deleted: (itemType) => this.success(`${itemType} deleted successfully`),
    uploadSuccess: (fileName) => this.success(`${fileName} uploaded successfully`),
    uploadError: (fileName) => this.error(`Failed to upload ${fileName}`),
    saveError: (message) => this.error(message || 'Failed to save changes'),
    validationError: (message) => this.warning(message || 'Please check your input'),
  };

  // Network/API toasts
  network = {
    offline: () => this.warning('You are currently offline'),
    online: () => this.success('Connection restored'),
    slowConnection: () => this.warning('Slow connection detected'),
    requestTimeout: () => this.error('Request timed out. Please try again.'),
    serverError: () => this.error('Server error. Please try again later.'),
    rateLimited: () => this.warning('Too many requests. Please wait a moment.'),
  };

  // File operation toasts
  file = {
    uploadStart: (fileName) => this.loading(`Uploading ${fileName}...`),
    uploadSuccess: (fileName) => this.success(`${fileName} uploaded successfully`),
    uploadError: (fileName, error) => this.error(`Failed to upload ${fileName}: ${error}`),
    downloadStart: (fileName) => this.info(`Downloading ${fileName}...`),
    downloadComplete: (fileName) => this.success(`${fileName} downloaded`),
    deleteConfirm: (fileName, onConfirm) => this.warning(`Delete ${fileName}?`, {
      duration: 0,
      actions: [
        { label: 'Cancel', onClick: () => {}, variant: 'secondary' },
        { label: 'Delete', onClick: onConfirm, variant: 'primary' }
      ]
    }),
  };

  // Form toasts
  form = {
    saved: () => this.success('Changes saved successfully'),
    discarded: () => this.info('Changes discarded'),
    validationError: (errors = []) => {
      if (errors.length > 0) {
        this.error(`Please fix the following errors: ${errors.join(', ')}`);
      } else {
        this.error('Please check your input and try again');
      }
    },
    unsavedChanges: (onSave, onDiscard) => this.warning('You have unsaved changes', {
      duration: 0,
      actions: [
        { label: 'Discard', onClick: onDiscard, variant: 'secondary' },
        { label: 'Save', onClick: onSave, variant: 'primary' }
      ]
    }),
  };
}

// Create singleton instance
const toast = new ToastService();

// Export both the class and instance
export { ToastService };
export default toast;

// Also export individual methods for convenience
export const {
  success,
  error,
  warning,
  info,
  loading,
  promise,
  custom,
  remove,
  clear,
  auth,
  cart,
  wishlist,
  admin,
  network,
  file,
  form
} = toast;