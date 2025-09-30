import React, { useState, useRef } from 'react';
import { 
  EnvelopeIcon,
  PaperAirplaneIcon,
  DocumentTextIcon,
  CogIcon,
  EyeIcon,
  CodeBracketIcon,
  ClipboardDocumentIcon,
  CheckIcon,
  XMarkIcon,
  PhotoIcon,
  LinkIcon,
  BoltIcon,
  UserGroupIcon,
  ShoppingBagIcon,
  CreditCardIcon,
  TruckIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import clsx from 'clsx';

// Email Template Types
const EmailTemplateTypes = {
  ORDER_CONFIRMATION: 'order-confirmation',
  SHIPPING_NOTIFICATION: 'shipping-notification', 
  DELIVERY_CONFIRMATION: 'delivery-confirmation',
  PASSWORD_RESET: 'password-reset',
  WELCOME: 'welcome',
  NEWSLETTER: 'newsletter',
  PROMOTIONAL: 'promotional',
  ABANDONED_CART: 'abandoned-cart',
  REVIEW_REQUEST: 'review-request',
  REFUND_CONFIRMATION: 'refund-confirmation'
};

// Email Template Base Component
const EmailTemplate = ({ 
  type, 
  data = {}, 
  preview = false, 
  className 
}) => {
  const templates = {
    [EmailTemplateTypes.ORDER_CONFIRMATION]: OrderConfirmationTemplate,
    [EmailTemplateTypes.SHIPPING_NOTIFICATION]: ShippingNotificationTemplate,
    [EmailTemplateTypes.DELIVERY_CONFIRMATION]: DeliveryConfirmationTemplate,
    [EmailTemplateTypes.PASSWORD_RESET]: PasswordResetTemplate,
    [EmailTemplateTypes.WELCOME]: WelcomeTemplate,
    [EmailTemplateTypes.NEWSLETTER]: NewsletterTemplate,
    [EmailTemplateTypes.PROMOTIONAL]: PromotionalTemplate,
    [EmailTemplateTypes.ABANDONED_CART]: AbandonedCartTemplate,
    [EmailTemplateTypes.REVIEW_REQUEST]: ReviewRequestTemplate,
    [EmailTemplateTypes.REFUND_CONFIRMATION]: RefundConfirmationTemplate
  };

  const TemplateComponent = templates[type];
  
  if (!TemplateComponent) {
    return (
      <div className="p-8 text-center text-gray-500">
        <DocumentTextIcon className="h-12 w-12 mx-auto mb-4" />
        <p>Template not found for type: {type}</p>
      </div>
    );
  }

  return (
    <div className={clsx(
      'email-template',
      preview && 'email-preview',
      className
    )}>
      <TemplateComponent data={data} preview={preview} />
    </div>
  );
};

// Email Header Component
const EmailHeader = ({ logo, companyName = "Your Store", backgroundColor = "#ffffff" }) => (
  <div style={{ backgroundColor, padding: '20px 0', textAlign: 'center' }}>
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '0 20px' }}>
      {logo ? (
        <img src={logo} alt={companyName} style={{ height: '60px', marginBottom: '10px' }} />
      ) : (
        <div style={{ 
          backgroundColor: '#0d9488', 
          color: 'white', 
          padding: '15px 30px', 
          borderRadius: '8px', 
          display: 'inline-block',
          fontSize: '24px',
          fontWeight: 'bold'
        }}>
          {companyName}
        </div>
      )}
    </div>
  </div>
);

// Email Footer Component
const EmailFooter = ({ companyName = "Your Store", address, unsubscribeUrl }) => (
  <div style={{ 
    backgroundColor: '#f8f9fa', 
    padding: '30px 20px', 
    textAlign: 'center',
    borderTop: '1px solid #e9ecef'
  }}>
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ fontSize: '14px', color: '#6c757d', lineHeight: '1.5' }}>
        <p style={{ margin: '0 0 10px 0', fontWeight: 'bold', color: '#495057' }}>
          {companyName}
        </p>
        {address && (
          <p style={{ margin: '0 0 15px 0' }}>
            {address}
          </p>
        )}
        <div style={{ marginBottom: '15px' }}>
          <a href="#" style={{ color: '#0d9488', textDecoration: 'none', margin: '0 10px' }}>
            Privacy Policy
          </a>
          |
          <a href="#" style={{ color: '#0d9488', textDecoration: 'none', margin: '0 10px' }}>
            Terms of Service
          </a>
          |
          <a href="#" style={{ color: '#0d9488', textDecoration: 'none', margin: '0 10px' }}>
            Contact Us
          </a>
        </div>
        {unsubscribeUrl && (
          <p style={{ margin: '0', fontSize: '12px', color: '#868e96' }}>
            Don't want to receive these emails? <a href={unsubscribeUrl} style={{ color: '#0d9488' }}>Unsubscribe</a>
          </p>
        )}
      </div>
    </div>
  </div>
);

// Button Component for emails
const EmailButton = ({ 
  href, 
  children, 
  style = 'primary', 
  size = 'medium' 
}) => {
  const styles = {
    primary: {
      backgroundColor: '#0d9488',
      color: '#ffffff',
      border: 'none'
    },
    secondary: {
      backgroundColor: '#ffffff',
      color: '#0d9488',
      border: '2px solid #0d9488'
    },
    danger: {
      backgroundColor: '#dc3545',
      color: '#ffffff',
      border: 'none'
    }
  };

  const sizes = {
    small: { padding: '8px 16px', fontSize: '14px' },
    medium: { padding: '12px 24px', fontSize: '16px' },
    large: { padding: '16px 32px', fontSize: '18px' }
  };

  return (
    <a
      href={href}
      style={{
        display: 'inline-block',
        textDecoration: 'none',
        borderRadius: '6px',
        fontWeight: 'bold',
        textAlign: 'center',
        ...styles[style],
        ...sizes[size]
      }}
    >
      {children}
    </a>
  );
};

// Order Confirmation Template
const OrderConfirmationTemplate = ({ data = {}, preview }) => {
  const {
    customerName = 'John Doe',
    orderNumber = '#12345',
    orderDate = new Date().toLocaleDateString(),
    items = [
      { name: 'Product 1', quantity: 2, price: 29.99 },
      { name: 'Product 2', quantity: 1, price: 49.99 }
    ],
    subtotal = 109.97,
    shipping = 9.99,
    tax = 8.80,
    total = 128.76,
    shippingAddress = {
      name: 'John Doe',
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zip: '10001'
    }
  } = data;

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <EmailHeader />
        
        <div style={{ padding: '30px' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
              backgroundColor: '#dcfdf7', 
              color: '#065f46', 
              padding: '15px', 
              borderRadius: '8px',
              display: 'inline-block',
              marginBottom: '20px'
            }}>
              <CheckIcon style={{ width: '24px', height: '24px', display: 'inline-block', marginRight: '8px' }} />
              Order Confirmed!
            </div>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '28px', color: '#1f2937' }}>
              Thank you for your order, {customerName}!
            </h1>
            <p style={{ margin: '0', fontSize: '16px', color: '#6b7280' }}>
              We've received your order and will process it shortly.
            </p>
          </div>

          <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '6px', marginBottom: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#6b7280' }}>Order Number</p>
                <p style={{ margin: '0', fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>{orderNumber}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#6b7280' }}>Order Date</p>
                <p style={{ margin: '0', fontSize: '16px', color: '#1f2937' }}>{orderDate}</p>
              </div>
            </div>
          </div>

          <h2 style={{ fontSize: '20px', color: '#1f2937', marginBottom: '20px' }}>Order Items</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                <th style={{ textAlign: 'left', padding: '10px 0', fontSize: '14px', color: '#6b7280', fontWeight: '600' }}>Item</th>
                <th style={{ textAlign: 'center', padding: '10px 0', fontSize: '14px', color: '#6b7280', fontWeight: '600' }}>Qty</th>
                <th style={{ textAlign: 'right', padding: '10px 0', fontSize: '14px', color: '#6b7280', fontWeight: '600' }}>Price</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '15px 0', fontSize: '16px', color: '#1f2937' }}>{item.name}</td>
                  <td style={{ textAlign: 'center', padding: '15px 0', fontSize: '16px', color: '#1f2937' }}>{item.quantity}</td>
                  <td style={{ textAlign: 'right', padding: '15px 0', fontSize: '16px', color: '#1f2937' }}>${item.price.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ borderTop: '2px solid #e5e7eb', paddingTop: '20px', marginBottom: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span style={{ fontSize: '16px', color: '#6b7280' }}>Subtotal:</span>
              <span style={{ fontSize: '16px', color: '#1f2937' }}>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span style={{ fontSize: '16px', color: '#6b7280' }}>Shipping:</span>
              <span style={{ fontSize: '16px', color: '#1f2937' }}>${shipping.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <span style={{ fontSize: '16px', color: '#6b7280' }}>Tax:</span>
              <span style={{ fontSize: '16px', color: '#1f2937' }}>${tax.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '15px', borderTop: '1px solid #e5e7eb' }}>
              <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>Total:</span>
              <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#0d9488' }}>${total.toFixed(2)}</span>
            </div>
          </div>

          <h2 style={{ fontSize: '20px', color: '#1f2937', marginBottom: '15px' }}>Shipping Address</h2>
          <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '6px', marginBottom: '30px' }}>
            <p style={{ margin: '0 0 5px 0', fontSize: '16px', fontWeight: 'bold', color: '#1f2937' }}>{shippingAddress.name}</p>
            <p style={{ margin: '0 0 5px 0', fontSize: '16px', color: '#6b7280' }}>{shippingAddress.street}</p>
            <p style={{ margin: '0', fontSize: '16px', color: '#6b7280' }}>
              {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zip}
            </p>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <EmailButton href="#" style="primary" size="large">
              Track Your Order
            </EmailButton>
          </div>

          <div style={{ backgroundColor: '#fef3c7', border: '1px solid #f59e0b', borderRadius: '6px', padding: '15px' }}>
            <p style={{ margin: '0', fontSize: '14px', color: '#92400e' }}>
              <strong>What's next?</strong> We'll send you a shipping confirmation email with tracking information once your order ships.
            </p>
          </div>
        </div>

        <EmailFooter />
      </div>
    </div>
  );
};

// Shipping Notification Template
const ShippingNotificationTemplate = ({ data = {}, preview }) => {
  const {
    customerName = 'John Doe',
    orderNumber = '#12345',
    trackingNumber = 'TRK123456789',
    carrier = 'UPS',
    estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    trackingUrl = '#'
  } = data;

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <EmailHeader />
        
        <div style={{ padding: '30px' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
              backgroundColor: '#dbeafe', 
              color: '#1e40af', 
              padding: '15px', 
              borderRadius: '8px',
              display: 'inline-block',
              marginBottom: '20px'
            }}>
              <TruckIcon style={{ width: '24px', height: '24px', display: 'inline-block', marginRight: '8px' }} />
              Your Order Has Shipped!
            </div>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '28px', color: '#1f2937' }}>
              Your package is on its way, {customerName}!
            </h1>
            <p style={{ margin: '0', fontSize: '16px', color: '#6b7280' }}>
              Order {orderNumber} has been shipped and is on its way to you.
            </p>
          </div>

          <div style={{ backgroundColor: '#f0f9ff', border: '1px solid #0ea5e9', borderRadius: '8px', padding: '25px', marginBottom: '30px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#0369a1', fontWeight: '600' }}>Tracking Number</p>
                <p style={{ margin: '0 0 15px 0', fontSize: '18px', fontWeight: 'bold', color: '#1f2937', fontFamily: 'monospace' }}>{trackingNumber}</p>
                <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#0369a1', fontWeight: '600' }}>Carrier</p>
                <p style={{ margin: '0', fontSize: '16px', color: '#1f2937' }}>{carrier}</p>
              </div>
              <div>
                <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#0369a1', fontWeight: '600' }}>Estimated Delivery</p>
                <p style={{ margin: '0', fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>{estimatedDelivery}</p>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <EmailButton href={trackingUrl} style="primary" size="large">
              Track Your Package
            </EmailButton>
          </div>

          <div style={{ backgroundColor: '#f3f4f6', borderRadius: '6px', padding: '20px' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#1f2937' }}>Delivery Instructions</h3>
            <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '14px', color: '#6b7280', lineHeight: '1.6' }}>
              <li>Please ensure someone is available to receive the package</li>
              <li>A signature may be required for delivery</li>
              <li>If you're not available, the carrier will leave a delivery notice</li>
              <li>Contact us if you need to change the delivery address</li>
            </ul>
          </div>
        </div>

        <EmailFooter />
      </div>
    </div>
  );
};

// Password Reset Template
const PasswordResetTemplate = ({ data = {}, preview }) => {
  const {
    customerName = 'John Doe',
    resetUrl = '#',
    expirationTime = '24 hours'
  } = data;

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <EmailHeader />
        
        <div style={{ padding: '30px' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
              backgroundColor: '#fef2f2', 
              color: '#dc2626', 
              padding: '15px', 
              borderRadius: '8px',
              display: 'inline-block',
              marginBottom: '20px'
            }}>
              <ExclamationTriangleIcon style={{ width: '24px', height: '24px', display: 'inline-block', marginRight: '8px' }} />
              Password Reset Request
            </div>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '28px', color: '#1f2937' }}>
              Reset Your Password
            </h1>
            <p style={{ margin: '0', fontSize: '16px', color: '#6b7280' }}>
              Hi {customerName}, we received a request to reset your password.
            </p>
          </div>

          <div style={{ backgroundColor: '#fef9e7', border: '1px solid #f59e0b', borderRadius: '6px', padding: '20px', marginBottom: '30px' }}>
            <p style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#92400e' }}>
              If you requested this password reset, click the button below to create a new password:
            </p>
            <div style={{ textAlign: 'center', marginBottom: '15px' }}>
              <EmailButton href={resetUrl} style="primary" size="large">
                Reset Password
              </EmailButton>
            </div>
            <p style={{ margin: '0', fontSize: '14px', color: '#92400e' }}>
              This link will expire in {expirationTime}. If you didn't request this reset, please ignore this email.
            </p>
          </div>

          <div style={{ backgroundColor: '#f3f4f6', borderRadius: '6px', padding: '20px' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#1f2937' }}>Security Tips</h3>
            <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '14px', color: '#6b7280', lineHeight: '1.6' }}>
              <li>Use a strong, unique password</li>
              <li>Don't share your password with anyone</li>
              <li>Enable two-factor authentication if available</li>
              <li>Contact us if you notice any suspicious activity</li>
            </ul>
          </div>
        </div>

        <EmailFooter />
      </div>
    </div>
  );
};

// Welcome Template
const WelcomeTemplate = ({ data = {}, preview }) => {
  const {
    customerName = 'John Doe',
    welcomeOffer = '20% off your first order',
    promoCode = 'WELCOME20'
  } = data;

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <EmailHeader />
        
        <div style={{ padding: '30px' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
              backgroundColor: '#dcfdf7', 
              color: '#065f46', 
              padding: '15px', 
              borderRadius: '8px',
              display: 'inline-block',
              marginBottom: '20px'
            }}>
              <UserGroupIcon style={{ width: '24px', height: '24px', display: 'inline-block', marginRight: '8px' }} />
              Welcome to the Family!
            </div>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '28px', color: '#1f2937' }}>
              Welcome, {customerName}!
            </h1>
            <p style={{ margin: '0', fontSize: '16px', color: '#6b7280' }}>
              We're excited to have you join our community of happy customers.
            </p>
          </div>

          <div style={{ backgroundColor: '#f0fdf4', border: '2px solid #22c55e', borderRadius: '8px', padding: '25px', marginBottom: '30px', textAlign: 'center' }}>
            <h2 style={{ margin: '0 0 15px 0', fontSize: '24px', color: '#166534' }}>
              Special Welcome Offer!
            </h2>
            <p style={{ margin: '0 0 20px 0', fontSize: '18px', color: '#166534' }}>
              {welcomeOffer}
            </p>
            <div style={{ backgroundColor: '#ffffff', border: '2px dashed #22c55e', borderRadius: '6px', padding: '15px', marginBottom: '20px' }}>
              <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#166534' }}>Use promo code:</p>
              <p style={{ margin: '0', fontSize: '24px', fontWeight: 'bold', color: '#166534', fontFamily: 'monospace' }}>
                {promoCode}
              </p>
            </div>
            <EmailButton href="#" style="primary" size="large">
              Start Shopping
            </EmailButton>
          </div>

          <div style={{ backgroundColor: '#f8f9fa', borderRadius: '6px', padding: '20px' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '18px', color: '#1f2937' }}>What's Next?</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', fontSize: '14px', color: '#6b7280' }}>
              <div>
                <p style={{ margin: '0 0 5px 0', fontWeight: '600', color: '#1f2937' }}>Explore Products</p>
                <p style={{ margin: '0' }}>Browse our curated collection</p>
              </div>
              <div>
                <p style={{ margin: '0 0 5px 0', fontWeight: '600', color: '#1f2937' }}>Join Our Community</p>
                <p style={{ margin: '0' }}>Follow us on social media</p>
              </div>
            </div>
          </div>
        </div>

        <EmailFooter />
      </div>
    </div>
  );
};

// Abandoned Cart Template
const AbandonedCartTemplate = ({ data = {}, preview }) => {
  const {
    customerName = 'John Doe',
    cartItems = [
      { name: 'Product 1', price: 29.99, image: '/api/placeholder/80/80' },
      { name: 'Product 2', price: 49.99, image: '/api/placeholder/80/80' }
    ],
    cartTotal = 79.98,
    cartUrl = '#',
    discountOffer = '10% off'
  } = data;

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <EmailHeader />
        
        <div style={{ padding: '30px' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
              backgroundColor: '#fef3c7', 
              color: '#92400e', 
              padding: '15px', 
              borderRadius: '8px',
              display: 'inline-block',
              marginBottom: '20px'
            }}>
              <ShoppingBagIcon style={{ width: '24px', height: '24px', display: 'inline-block', marginRight: '8px' }} />
              Don't Forget Your Items!
            </div>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '28px', color: '#1f2937' }}>
              Complete Your Purchase, {customerName}
            </h1>
            <p style={{ margin: '0', fontSize: '16px', color: '#6b7280' }}>
              You left some great items in your cart. Complete your order before they're gone!
            </p>
          </div>

          <div style={{ backgroundColor: '#f8f9fa', borderRadius: '8px', padding: '20px', marginBottom: '25px' }}>
            <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', color: '#1f2937' }}>Your Cart Items</h3>
            {cartItems.map((item, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: '15px', paddingBottom: '15px', borderBottom: index < cartItems.length - 1 ? '1px solid #e5e7eb' : 'none' }}>
                <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', borderRadius: '6px', marginRight: '15px', objectFit: 'cover' }} />
                <div style={{ flex: '1' }}>
                  <p style={{ margin: '0 0 5px 0', fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>{item.name}</p>
                  <p style={{ margin: '0', fontSize: '18px', fontWeight: 'bold', color: '#0d9488' }}>${item.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
            <div style={{ textAlign: 'right', paddingTop: '15px', borderTop: '2px solid #e5e7eb' }}>
              <p style={{ margin: '0', fontSize: '20px', fontWeight: 'bold', color: '#1f2937' }}>
                Total: ${cartTotal.toFixed(2)}
              </p>
            </div>
          </div>

          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #f87171', borderRadius: '6px', padding: '20px', marginBottom: '25px', textAlign: 'center' }}>
            <p style={{ margin: '0 0 15px 0', fontSize: '18px', fontWeight: '600', color: '#dc2626' }}>
              Limited Time Offer: {discountOffer} your order!
            </p>
            <EmailButton href={cartUrl} style="danger" size="large">
              Complete Your Order
            </EmailButton>
          </div>

          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: '0', fontSize: '14px', color: '#6b7280' }}>
              Need help? <a href="#" style={{ color: '#0d9488', textDecoration: 'none' }}>Contact our support team</a>
            </p>
          </div>
        </div>

        <EmailFooter />
      </div>
    </div>
  );
};

// Newsletter Template  
const NewsletterTemplate = ({ data = {}, preview }) => {
  const {
    articles = [
      {
        title: 'Latest Product Updates',
        excerpt: 'Discover what\'s new in our latest collection...',
        image: '/api/placeholder/200/120',
        url: '#'
      },
      {
        title: 'Customer Success Stories',
        excerpt: 'See how our customers are using our products...',
        image: '/api/placeholder/200/120',
        url: '#'
      }
    ],
    promotions = [
      {
        title: 'Flash Sale - 50% Off',
        description: 'Limited time offer on selected items',
        cta: 'Shop Now',
        url: '#'
      }
    ]
  } = data;

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <EmailHeader />
        
        <div style={{ padding: '30px' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '28px', color: '#1f2937' }}>
              This Week's Newsletter
            </h1>
            <p style={{ margin: '0', fontSize: '16px', color: '#6b7280' }}>
              Stay updated with our latest news, products, and exclusive offers.
            </p>
          </div>

          {/* Promotions Section */}
          {promotions.map((promo, index) => (
            <div key={index} style={{ backgroundColor: '#0d9488', color: '#ffffff', borderRadius: '8px', padding: '25px', marginBottom: '30px', textAlign: 'center' }}>
              <h2 style={{ margin: '0 0 10px 0', fontSize: '24px' }}>{promo.title}</h2>
              <p style={{ margin: '0 0 20px 0', fontSize: '16px', opacity: '0.9' }}>{promo.description}</p>
              <EmailButton href={promo.url} style="secondary" size="large">
                {promo.cta}
              </EmailButton>
            </div>
          ))}

          {/* Articles Section */}
          <h2 style={{ margin: '0 0 20px 0', fontSize: '22px', color: '#1f2937' }}>Latest Articles</h2>
          {articles.map((article, index) => (
            <div key={index} style={{ display: 'flex', backgroundColor: '#f8f9fa', borderRadius: '8px', padding: '20px', marginBottom: '20px' }}>
              <img src={article.image} alt={article.title} style={{ width: '120px', height: '80px', borderRadius: '6px', marginRight: '20px', objectFit: 'cover' }} />
              <div style={{ flex: '1' }}>
                <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#1f2937' }}>
                  <a href={article.url} style={{ color: '#1f2937', textDecoration: 'none' }}>{article.title}</a>
                </h3>
                <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280', lineHeight: '1.5' }}>{article.excerpt}</p>
                <a href={article.url} style={{ fontSize: '14px', color: '#0d9488', textDecoration: 'none', fontWeight: '600' }}>
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>

        <EmailFooter unsubscribeUrl="#" />
      </div>
    </div>
  );
};

// Promotional Template
const PromotionalTemplate = ({ data = {}, preview }) => {
  const {
    promoTitle = 'Flash Sale!',
    promoDescription = 'Get up to 50% off on selected items',
    promoCode = 'FLASH50',
    validUntil = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    featuredProducts = [
      { name: 'Product 1', originalPrice: 99.99, salePrice: 49.99, image: '/api/placeholder/150/150' },
      { name: 'Product 2', originalPrice: 79.99, salePrice: 39.99, image: '/api/placeholder/150/150' },
      { name: 'Product 3', originalPrice: 59.99, salePrice: 29.99, image: '/api/placeholder/150/150' }
    ]
  } = data;

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <EmailHeader />
        
        {/* Hero Section */}
        <div style={{ background: 'linear-gradient(135deg, #dc2626 0%, #ea580c 100%)', color: '#ffffff', padding: '40px 30px', textAlign: 'center' }}>
          <h1 style={{ margin: '0 0 15px 0', fontSize: '36px', fontWeight: 'bold' }}>{promoTitle}</h1>
          <p style={{ margin: '0 0 25px 0', fontSize: '20px', opacity: '0.9' }}>{promoDescription}</p>
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', border: '2px dashed #ffffff', borderRadius: '8px', padding: '20px', marginBottom: '25px' }}>
            <p style={{ margin: '0 0 5px 0', fontSize: '16px', opacity: '0.9' }}>Use code:</p>
            <p style={{ margin: '0 0 10px 0', fontSize: '28px', fontWeight: 'bold', fontFamily: 'monospace' }}>{promoCode}</p>
            <p style={{ margin: '0', fontSize: '14px', opacity: '0.8' }}>Valid until {validUntil}</p>
          </div>
          <EmailButton href="#" style="secondary" size="large">
            Shop Sale Now
          </EmailButton>
        </div>
        
        <div style={{ padding: '30px' }}>
          <h2 style={{ margin: '0 0 25px 0', fontSize: '24px', color: '#1f2937', textAlign: 'center' }}>Featured Sale Items</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            {featuredProducts.map((product, index) => (
              <div key={index} style={{ backgroundColor: '#f8f9fa', borderRadius: '8px', padding: '15px', textAlign: 'center' }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '6px', marginBottom: '10px' }} />
                <h3 style={{ margin: '0 0 10px 0', fontSize: '16px', color: '#1f2937' }}>{product.name}</h3>
                <div style={{ marginBottom: '10px' }}>
                  <span style={{ fontSize: '14px', color: '#6b7280', textDecoration: 'line-through', marginRight: '8px' }}>
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#dc2626' }}>
                    ${product.salePrice.toFixed(2)}
                  </span>
                </div>
                <div style={{ fontSize: '12px', backgroundColor: '#dcfce7', color: '#166534', padding: '4px 8px', borderRadius: '12px', display: 'inline-block' }}>
                  {Math.round((1 - product.salePrice / product.originalPrice) * 100)}% OFF
                </div>
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: '#fef3c7', border: '1px solid #f59e0b', borderRadius: '6px', padding: '20px', textAlign: 'center' }}>
            <p style={{ margin: '0', fontSize: '14px', color: '#92400e' }}>
              ⏰ <strong>Limited time offer!</strong> Sale ends {validUntil}. Don't miss out on these amazing deals!
            </p>
          </div>
        </div>

        <EmailFooter unsubscribeUrl="#" />
      </div>
    </div>
  );
};

// Delivery Confirmation Template
const DeliveryConfirmationTemplate = ({ data = {}, preview }) => {
  const {
    customerName = 'John Doe',
    orderNumber = '#12345',
    deliveryDate = new Date().toLocaleDateString(),
    deliveryTime = '2:30 PM'
  } = data;

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <EmailHeader />
        
        <div style={{ padding: '30px' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
              backgroundColor: '#dcfdf7', 
              color: '#065f46', 
              padding: '15px', 
              borderRadius: '8px',
              display: 'inline-block',
              marginBottom: '20px'
            }}>
              <CheckIcon style={{ width: '24px', height: '24px', display: 'inline-block', marginRight: '8px' }} />
              Delivered Successfully!
            </div>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '28px', color: '#1f2937' }}>
              Your order has been delivered, {customerName}!
            </h1>
            <p style={{ margin: '0', fontSize: '16px', color: '#6b7280' }}>
              Order {orderNumber} was delivered on {deliveryDate} at {deliveryTime}.
            </p>
          </div>

          <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #22c55e', borderRadius: '8px', padding: '25px', marginBottom: '30px', textAlign: 'center' }}>
            <h2 style={{ margin: '0 0 15px 0', fontSize: '20px', color: '#166534' }}>How was your experience?</h2>
            <p style={{ margin: '0 0 20px 0', fontSize: '16px', color: '#166534' }}>
              We'd love to hear your feedback about your recent purchase.
            </p>
            <EmailButton href="#" style="primary" size="large">
              Leave a Review
            </EmailButton>
          </div>

          <div style={{ backgroundColor: '#f8f9fa', borderRadius: '6px', padding: '20px' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#1f2937' }}>Need Help?</h3>
            <p style={{ margin: '0', fontSize: '14px', color: '#6b7280', lineHeight: '1.6' }}>
              If you have any issues with your order or need assistance, please don't hesitate to contact our customer support team.
            </p>
          </div>
        </div>

        <EmailFooter />
      </div>
    </div>
  );
};

// Review Request Template
const ReviewRequestTemplate = ({ data = {}, preview }) => {
  const {
    customerName = 'John Doe',
    productName = 'Amazing Product',
    orderNumber = '#12345',
    reviewUrl = '#'
  } = data;

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <EmailHeader />
        
        <div style={{ padding: '30px' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
              backgroundColor: '#fef3c7', 
              color: '#92400e', 
              padding: '15px', 
              borderRadius: '8px',
              display: 'inline-block',
              marginBottom: '20px'
            }}>
              <StarIcon style={{ width: '24px', height: '24px', display: 'inline-block', marginRight: '8px' }} />
              Share Your Experience
            </div>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '28px', color: '#1f2937' }}>
              How did we do, {customerName}?
            </h1>
            <p style={{ margin: '0', fontSize: '16px', color: '#6b7280' }}>
              We hope you're loving your recent purchase: {productName}
            </p>
          </div>

          <div style={{ backgroundColor: '#fffbeb', border: '1px solid #f59e0b', borderRadius: '8px', padding: '25px', marginBottom: '30px', textAlign: 'center' }}>
            <h2 style={{ margin: '0 0 15px 0', fontSize: '20px', color: '#92400e' }}>Your Review Matters!</h2>
            <p style={{ margin: '0 0 20px 0', fontSize: '16px', color: '#92400e' }}>
              Help other customers by sharing your honest feedback about {productName}.
            </p>
            <EmailButton href={reviewUrl} style="primary" size="large">
              Write a Review
            </EmailButton>
          </div>

          <div style={{ backgroundColor: '#f8f9fa', borderRadius: '6px', padding: '20px' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#1f2937' }}>Why Reviews Matter</h3>
            <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '14px', color: '#6b7280', lineHeight: '1.6' }}>
              <li>Help other customers make informed decisions</li>
              <li>Provide valuable feedback to improve our products</li>
              <li>Build trust within our community</li>
              <li>Share your unique experience and insights</li>
            </ul>
          </div>
        </div>

        <EmailFooter />
      </div>
    </div>
  );
};

// Refund Confirmation Template
const RefundConfirmationTemplate = ({ data = {}, preview }) => {
  const {
    customerName = 'John Doe',
    orderNumber = '#12345',
    refundAmount = 99.99,
    refundMethod = 'Original payment method',
    processingTime = '3-5 business days'
  } = data;

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <EmailHeader />
        
        <div style={{ padding: '30px' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
              backgroundColor: '#dbeafe', 
              color: '#1e40af', 
              padding: '15px', 
              borderRadius: '8px',
              display: 'inline-block',
              marginBottom: '20px'
            }}>
              <CreditCardIcon style={{ width: '24px', height: '24px', display: 'inline-block', marginRight: '8px' }} />
              Refund Processed
            </div>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '28px', color: '#1f2937' }}>
              Your refund has been processed, {customerName}
            </h1>
            <p style={{ margin: '0', fontSize: '16px', color: '#6b7280' }}>
              We've processed your refund for order {orderNumber}.
            </p>
          </div>

          <div style={{ backgroundColor: '#f0f9ff', border: '1px solid #0ea5e9', borderRadius: '8px', padding: '25px', marginBottom: '30px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#0369a1', fontWeight: '600' }}>Refund Amount</p>
                <p style={{ margin: '0 0 15px 0', fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>${refundAmount.toFixed(2)}</p>
                <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#0369a1', fontWeight: '600' }}>Refund Method</p>
                <p style={{ margin: '0', fontSize: '16px', color: '#1f2937' }}>{refundMethod}</p>
              </div>
              <div>
                <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#0369a1', fontWeight: '600' }}>Processing Time</p>
                <p style={{ margin: '0', fontSize: '16px', color: '#1f2937' }}>{processingTime}</p>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#fef3c7', border: '1px solid #f59e0b', borderRadius: '6px', padding: '20px' }}>
            <p style={{ margin: '0', fontSize: '14px', color: '#92400e' }}>
              <strong>Please note:</strong> It may take {processingTime} for the refund to appear on your statement, depending on your financial institution.
            </p>
          </div>
        </div>

        <EmailFooter />
      </div>
    </div>
  );
};

export default EmailTemplate;
export { 
  EmailTemplateTypes,
  EmailHeader,
  EmailFooter,
  EmailButton,
  OrderConfirmationTemplate,
  ShippingNotificationTemplate,
  DeliveryConfirmationTemplate,
  PasswordResetTemplate,
  WelcomeTemplate,
  NewsletterTemplate,
  PromotionalTemplate,
  AbandonedCartTemplate,
  ReviewRequestTemplate,
  RefundConfirmationTemplate
};