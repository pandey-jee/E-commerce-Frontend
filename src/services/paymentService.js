// Payment Service - Handles multiple payment gateways
import api from './api';

// Payment gateway types
export const PAYMENT_GATEWAYS = {
  RAZORPAY: 'razorpay',
  STRIPE: 'stripe',
  PAYPAL: 'paypal'
};

// Payment status types
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SUCCESS: 'success',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded'
};

class PaymentService {
  constructor() {
    this.razorpay = null;
    this.stripe = null;
    this.isRazorpayLoaded = false;
    this.isStripeLoaded = false;
  }

  // Initialize Razorpay
  async initializeRazorpay() {
    if (this.isRazorpayLoaded) return;

    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        this.isRazorpayLoaded = true;
        resolve(window.Razorpay);
      };
      script.onerror = () => reject(new Error('Failed to load Razorpay SDK'));
      document.head.appendChild(script);
    });
  }

  // Initialize Stripe
  async initializeStripe() {
    if (this.isStripeLoaded) return this.stripe;

    const { loadStripe } = await import('@stripe/stripe-js');
    this.stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
    this.isStripeLoaded = true;
    return this.stripe;
  }

  // Create payment order
  async createPaymentOrder(orderData) {
    try {
      const response = await api.post('/payments/create-order', orderData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create payment order');
    }
  }

  // Process Razorpay payment
  async processRazorpayPayment(orderData) {
    try {
      await this.initializeRazorpay();
      
      // Create order on backend
      const order = await this.createPaymentOrder({
        ...orderData,
        gateway: PAYMENT_GATEWAYS.RAZORPAY
      });

      return new Promise((resolve, reject) => {
        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,
          amount: order.amount,
          currency: order.currency || 'INR',
          name: 'Auto Parts Store',
          description: `Order #${order.orderId}`,
          order_id: order.razorpayOrderId,
          handler: async (response) => {
            try {
              // Verify payment on backend
              const verification = await this.verifyPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderId: order.orderId
              });
              resolve(verification);
            } catch (error) {
              reject(error);
            }
          },
          prefill: {
            name: orderData.customer?.name,
            email: orderData.customer?.email,
            contact: orderData.customer?.phone
          },
          notes: {
            orderId: order.orderId
          },
          theme: {
            color: '#0D9488'
          },
          modal: {
            ondismiss: () => {
              reject(new Error('Payment cancelled by user'));
            }
          }
        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
      });
    } catch (error) {
      throw new Error(`Razorpay payment failed: ${error.message}`);
    }
  }

  // Process Stripe payment
  async processStripePayment(orderData) {
    try {
      const stripe = await this.initializeStripe();
      
      // Create payment intent on backend
      const paymentIntent = await this.createPaymentOrder({
        ...orderData,
        gateway: PAYMENT_GATEWAYS.STRIPE
      });

      // Confirm payment with Stripe
      const { error, paymentIntent: confirmedPayment } = await stripe.confirmCardPayment(
        paymentIntent.clientSecret,
        {
          payment_method: {
            card: orderData.cardElement,
            billing_details: {
              name: orderData.customer?.name,
              email: orderData.customer?.email,
              address: {
                line1: orderData.billing?.address,
                city: orderData.billing?.city,
                state: orderData.billing?.state,
                postal_code: orderData.billing?.zipCode,
                country: orderData.billing?.country || 'IN'
              }
            }
          }
        }
      );

      if (error) {
        throw new Error(error.message);
      }

      // Verify payment on backend
      const verification = await this.verifyPayment({
        stripe_payment_intent_id: confirmedPayment.id,
        orderId: paymentIntent.orderId
      });

      return verification;
    } catch (error) {
      throw new Error(`Stripe payment failed: ${error.message}`);
    }
  }

  // Verify payment on backend
  async verifyPayment(paymentData) {
    try {
      const response = await api.post('/payments/verify', paymentData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Payment verification failed');
    }
  }

  // Get payment status
  async getPaymentStatus(paymentId) {
    try {
      const response = await api.get(`/payments/${paymentId}/status`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get payment status');
    }
  }

  // Refund payment
  async refundPayment(paymentId, amount, reason) {
    try {
      const response = await api.post(`/payments/${paymentId}/refund`, {
        amount,
        reason
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Refund failed');
    }
  }

  // Get payment methods
  async getPaymentMethods() {
    try {
      const response = await api.get('/payments/methods');
      return response.data;
    } catch (error) {
      return {
        gateways: [PAYMENT_GATEWAYS.RAZORPAY, PAYMENT_GATEWAYS.STRIPE],
        cards: ['visa', 'mastercard', 'amex', 'rupay'],
        wallets: ['paytm', 'phonepe', 'googlepay'],
        netbanking: true,
        upi: true
      };
    }
  }

  // Process payment based on gateway
  async processPayment(gateway, orderData) {
    switch (gateway) {
      case PAYMENT_GATEWAYS.RAZORPAY:
        return await this.processRazorpayPayment(orderData);
      
      case PAYMENT_GATEWAYS.STRIPE:
        return await this.processStripePayment(orderData);
      
      default:
        throw new Error(`Unsupported payment gateway: ${gateway}`);
    }
  }

  // Handle payment webhook (for backend)
  async handleWebhook(gateway, payload, signature) {
    try {
      const response = await api.post('/payments/webhook', {
        gateway,
        payload,
        signature
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Webhook processing failed');
    }
  }

  // Get payment analytics
  async getPaymentAnalytics(dateRange) {
    try {
      const response = await api.get('/payments/analytics', {
        params: dateRange
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get payment analytics');
    }
  }

  // Save payment method for future use
  async savePaymentMethod(paymentMethodData) {
    try {
      const response = await api.post('/payments/save-method', paymentMethodData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to save payment method');
    }
  }

  // Get saved payment methods
  async getSavedPaymentMethods() {
    try {
      const response = await api.get('/payments/saved-methods');
      return response.data;
    } catch (error) {
      return [];
    }
  }

  // Delete saved payment method
  async deleteSavedPaymentMethod(methodId) {
    try {
      const response = await api.delete(`/payments/saved-methods/${methodId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete payment method');
    }
  }
}

export default new PaymentService();