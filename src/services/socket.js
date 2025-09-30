import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
    this.listeners = new Map();
  }

  connect(token = null) {
    if (this.socket) {
      this.disconnect();
    }

    const socketURL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
    
    const socketConfig = {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    };

    // Only add auth token if it exists
    if (token) {
      socketConfig.auth = { token: token };
    }
    
    this.socket = io(socketURL, socketConfig);

    this.setupEventListeners();
    return this.socket;
  }

  setupEventListeners() {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket.id);
      this.isConnected = true;
    });

    this.socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
      this.isConnected = false;
    });

    this.socket.on('connect_error', (error) => {
      console.warn('Socket connection error:', error.message);
      this.isConnected = false;
      
      // If authentication fails, try connecting as guest
      if (error.message && error.message.includes('Authentication error')) {
        console.log('Authentication failed, attempting guest connection...');
        setTimeout(() => {
          if (!this.isConnected) {
            this.connectAsGuest();
          }
        }, 2000);
      }
    });

    // User-specific events
    this.socket.on('cart_updated', (data) => {
      this.emit('cart_updated', data);
    });

    this.socket.on('wishlist_updated', (data) => {
      this.emit('wishlist_updated', data);
    });

    this.socket.on('order_placed', (data) => {
      this.emit('order_placed', data);
    });

    this.socket.on('order_status_updated', (data) => {
      this.emit('order_status_updated', data);
    });

    this.socket.on('order_cancelled', (data) => {
      this.emit('order_cancelled', data);
    });

    // Product events
    this.socket.on('new_featured_product', (data) => {
      this.emit('new_featured_product', data);
    });

    this.socket.on('product_update', (data) => {
      this.emit('product_update', data);
    });

    // Admin events
    this.socket.on('new_order', (data) => {
      this.emit('new_order', data);
    });

    this.socket.on('order_status_changed', (data) => {
      this.emit('order_status_changed', data);
    });

    this.socket.on('product_created', (data) => {
      this.emit('product_created', data);
    });

    this.socket.on('product_updated', (data) => {
      this.emit('product_updated', data);
    });

    this.socket.on('product_deleted', (data) => {
      this.emit('product_deleted', data);
    });

    this.socket.on('category_created', (data) => {
      this.emit('category_created', data);
    });

    this.socket.on('category_updated', (data) => {
      this.emit('category_updated', data);
    });

    this.socket.on('category_deleted', (data) => {
      this.emit('category_deleted', data);
    });

    // User events
    this.socket.on('user_registered', (data) => {
      this.emit('user_registered', data);
    });

    this.socket.on('user_updated', (data) => {
      this.emit('user_updated', data);
    });

    this.socket.on('user_deleted', (data) => {
      this.emit('user_deleted', data);
    });

    this.socket.on('user_status_changed', (data) => {
      this.emit('user_status_changed', data);
    });

    this.socket.on('low_stock_alert', (data) => {
      this.emit('low_stock_alert', data);
    });

    this.socket.on('dashboard_update', (data) => {
      this.emit('dashboard_update', data);
    });

    this.socket.on('revenue_update', (data) => {
      this.emit('revenue_update', data);
    });

    this.socket.on('stock_alert', (data) => {
      this.emit('stock_alert', data);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // Join specific rooms
  joinOrderRoom(orderId) {
    if (this.socket && this.isConnected) {
      this.socket.emit('join_order_room', orderId);
    }
  }

  joinProductRoom(productId) {
    if (this.socket && this.isConnected) {
      this.socket.emit('join_product_room', productId);
    }
  }

  // Event listener management
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
      if (callbacks.length === 0) {
        this.listeners.delete(event);
      }
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in socket event listener for ${event}:`, error);
        }
      });
    }
  }

  // Connect as guest (without authentication)
  connectAsGuest() {
    console.log('Connecting as guest...');
    return this.connect(); // Call connect without token
  }

  // Check connection status
  isSocketConnected() {
    return this.isConnected && this.socket && this.socket.connected;
  }

  // Get socket ID
  getSocketId() {
    return this.socket ? this.socket.id : null;
  }
}

// Create singleton instance
const socketService = new SocketService();

export default socketService;