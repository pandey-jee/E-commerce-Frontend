// Payment Webhook Handler - Backend Integration Guide

/**
 * This file provides implementation guidance for handling payment webhooks
 * on the backend server. It includes handlers for both Razorpay and Stripe.
 */

// Dependencies needed on backend:
// npm install crypto express body-parser

import crypto from 'crypto';

// Webhook verification and handling
class PaymentWebhookHandler {
  
  // Razorpay webhook handler
  static handleRazorpayWebhook = async (req, res) => {
    try {
      const signature = req.headers['x-razorpay-signature'];
      const body = JSON.stringify(req.body);
      
      // Verify webhook signature
      const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
        .update(body)
        .digest('hex');
      
      if (signature !== expectedSignature) {
        return res.status(400).json({ error: 'Invalid signature' });
      }
      
      const event = req.body;
      
      switch (event.event) {
        case 'payment.captured':
          await this.handlePaymentCaptured(event.payload.payment.entity);
          break;
          
        case 'payment.failed':
          await this.handlePaymentFailed(event.payload.payment.entity);
          break;
          
        case 'payment.dispute.created':
          await this.handlePaymentDispute(event.payload.dispute.entity);
          break;
          
        case 'refund.created':
          await this.handleRefundCreated(event.payload.refund.entity);
          break;
          
        default:
          console.log(`Unhandled Razorpay event: ${event.event}`);
      }
      
      res.status(200).json({ status: 'success' });
      
    } catch (error) {
      console.error('Razorpay webhook error:', error);
      res.status(500).json({ error: 'Webhook processing failed' });
    }
  };
  
  // Stripe webhook handler
  static handleStripeWebhook = async (req, res) => {
    try {
      const signature = req.headers['stripe-signature'];
      const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
      
      let event;
      
      try {
        event = require('stripe').webhooks.constructEvent(
          req.body, 
          signature, 
          endpointSecret
        );
      } catch (err) {
        console.error('Webhook signature verification failed:', err);
        return res.status(400).json({ error: 'Invalid signature' });
      }
      
      switch (event.type) {
        case 'payment_intent.succeeded':
          await this.handleStripePaymentSucceeded(event.data.object);
          break;
          
        case 'payment_intent.payment_failed':
          await this.handleStripePaymentFailed(event.data.object);
          break;
          
        case 'charge.dispute.created':
          await this.handleStripeChargeback(event.data.object);
          break;
          
        case 'invoice.payment_succeeded':
          await this.handleStripeSubscriptionPayment(event.data.object);
          break;
          
        default:
          console.log(`Unhandled Stripe event: ${event.type}`);
      }
      
      res.status(200).json({ received: true });
      
    } catch (error) {
      console.error('Stripe webhook error:', error);
      res.status(500).json({ error: 'Webhook processing failed' });
    }
  };
  
  // Handle successful payment capture
  static handlePaymentCaptured = async (payment) => {
    try {
      // Update order status in database
      await this.updateOrderStatus(payment.order_id, 'paid', {
        paymentId: payment.id,
        amount: payment.amount / 100, // Convert from paise to rupees
        method: payment.method,
        capturedAt: new Date(payment.created_at * 1000),
        gateway: 'razorpay'
      });
      
      // Send confirmation email
      await this.sendPaymentConfirmationEmail(payment.order_id);
      
      // Update inventory
      await this.updateProductStock(payment.order_id);
      
      // Trigger fulfillment process
      await this.triggerOrderFulfillment(payment.order_id);
      
    } catch (error) {
      console.error('Error handling payment capture:', error);
    }
  };
  
  // Handle failed payment
  static handlePaymentFailed = async (payment) => {
    try {
      await this.updateOrderStatus(payment.order_id, 'payment_failed', {
        paymentId: payment.id,
        failureReason: payment.error_description,
        failedAt: new Date(payment.created_at * 1000),
        gateway: 'razorpay'
      });
      
      // Send failure notification
      await this.sendPaymentFailureEmail(payment.order_id);
      
      // Release reserved stock
      await this.releaseReservedStock(payment.order_id);
      
    } catch (error) {
      console.error('Error handling payment failure:', error);
    }
  };
  
  // Handle Stripe payment success
  static handleStripePaymentSucceeded = async (paymentIntent) => {
    try {
      const orderId = paymentIntent.metadata.order_id;
      
      await this.updateOrderStatus(orderId, 'paid', {
        paymentId: paymentIntent.id,
        amount: paymentIntent.amount / 100, // Convert from cents to dollars
        method: 'card',
        capturedAt: new Date(paymentIntent.created * 1000),
        gateway: 'stripe'
      });
      
      await this.sendPaymentConfirmationEmail(orderId);
      await this.updateProductStock(orderId);
      await this.triggerOrderFulfillment(orderId);
      
    } catch (error) {
      console.error('Error handling Stripe payment success:', error);
    }
  };
  
  // Handle Stripe payment failure
  static handleStripePaymentFailed = async (paymentIntent) => {
    try {
      const orderId = paymentIntent.metadata.order_id;
      
      await this.updateOrderStatus(orderId, 'payment_failed', {
        paymentId: paymentIntent.id,
        failureReason: paymentIntent.last_payment_error?.message,
        failedAt: new Date(paymentIntent.created * 1000),
        gateway: 'stripe'
      });
      
      await this.sendPaymentFailureEmail(orderId);
      await this.releaseReservedStock(orderId);
      
    } catch (error) {
      console.error('Error handling Stripe payment failure:', error);
    }
  };
  
  // Helper methods (implement based on your database and email service)
  static updateOrderStatus = async (orderId, status, paymentData) => {
    // Implement database update logic
    console.log(`Updating order ${orderId} status to ${status}`, paymentData);
  };
  
  static sendPaymentConfirmationEmail = async (orderId) => {
    // Implement email service integration
    console.log(`Sending confirmation email for order ${orderId}`);
  };
  
  static sendPaymentFailureEmail = async (orderId) => {
    // Implement email service integration
    console.log(`Sending failure email for order ${orderId}`);
  };
  
  static updateProductStock = async (orderId) => {
    // Implement stock management logic
    console.log(`Updating stock for order ${orderId}`);
  };
  
  static releaseReservedStock = async (orderId) => {
    // Implement stock release logic
    console.log(`Releasing reserved stock for order ${orderId}`);
  };
  
  static triggerOrderFulfillment = async (orderId) => {
    // Implement fulfillment trigger logic
    console.log(`Triggering fulfillment for order ${orderId}`);
  };
  
  static handlePaymentDispute = async (dispute) => {
    // Handle payment disputes/chargebacks
    console.log('Payment dispute created:', dispute.id);
    // Notify admin, update order status, etc.
  };
  
  static handleRefundCreated = async (refund) => {
    // Handle refund processing
    console.log('Refund created:', refund.id);
    // Update order status, notify customer, etc.
  };
  
  static handleStripeChargeback = async (dispute) => {
    // Handle Stripe chargebacks
    console.log('Stripe chargeback created:', dispute.id);
    // Similar to payment dispute handling
  };
  
  static handleStripeSubscriptionPayment = async (invoice) => {
    // Handle subscription payments (if applicable)
    console.log('Subscription payment succeeded:', invoice.id);
  };
}

// Express route setup example:
/*
app.post('/webhooks/razorpay', 
  express.raw({ type: 'application/json' }),
  PaymentWebhookHandler.handleRazorpayWebhook
);

app.post('/webhooks/stripe',
  express.raw({ type: 'application/json' }),
  PaymentWebhookHandler.handleStripeWebhook
);
*/

export default PaymentWebhookHandler;

// Environment variables needed:
/*
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret

STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
*/