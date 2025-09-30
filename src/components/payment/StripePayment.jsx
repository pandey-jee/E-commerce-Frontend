import React, { useState, useEffect } from 'react';
import { 
  Elements, 
  CardElement, 
  useStripe, 
  useElements 
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Button, Card, Alert } from '../ui';

// Initialize Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

// Card element options
const cardElementOptions = {
  style: {
    base: {
      fontSize: '16px',
      color: '#374151',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      '::placeholder': {
        color: '#9CA3AF',
      },
      iconColor: '#0D9488',
    },
    invalid: {
      color: '#EF4444',
      iconColor: '#EF4444',
    },
  },
  hidePostalCode: false,
};

const StripeCheckoutForm = ({
  orderData,
  onPayment,
  isProcessing,
  savedMethods = [],
  selectedSavedMethod,
  onSelectSavedMethod,
  savePaymentMethod,
  onSavePaymentMethodChange
}) => {
  const stripe = useStripe();
  const elements = useElements();
  
  const [cardError, setCardError] = useState(null);
  const [cardComplete, setCardComplete] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({
    name: orderData?.customer?.name || '',
    email: orderData?.customer?.email || '',
    phone: orderData?.customer?.phone || ''
  });
  const [billingDetails, setBillingDetails] = useState({
    address: orderData?.billing?.address || '',
    city: orderData?.billing?.city || '',
    state: orderData?.billing?.state || '',
    zipCode: orderData?.billing?.zipCode || '',
    country: orderData?.billing?.country || 'IN'
  });

  useEffect(() => {
    setCustomerDetails({
      name: orderData?.customer?.name || '',
      email: orderData?.customer?.email || '',
      phone: orderData?.customer?.phone || ''
    });
    setBillingDetails({
      address: orderData?.billing?.address || '',
      city: orderData?.billing?.city || '',
      state: orderData?.billing?.state || '',
      zipCode: orderData?.billing?.zipCode || '',
      country: orderData?.billing?.country || 'IN'
    });
  }, [orderData]);

  const handleCardChange = (event) => {
    if (event.error) {
      setCardError(event.error.message);
    } else {
      setCardError(null);
    }
    setCardComplete(event.complete);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    if (selectedSavedMethod) {
      // Use saved payment method
      const paymentData = {
        customer: customerDetails,
        billing: billingDetails,
        savedMethodId: selectedSavedMethod.id
      };
      onPayment(paymentData);
      return;
    }

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      setCardError('Card element not found');
      return;
    }

    const paymentData = {
      cardElement,
      customer: customerDetails,
      billing: billingDetails
    };

    onPayment(paymentData);
  };

  const isFormValid = () => {
    if (selectedSavedMethod) {
      return customerDetails.name && customerDetails.email;
    }
    return (
      stripe && 
      cardComplete && 
      customerDetails.name && 
      customerDetails.email &&
      billingDetails.address &&
      billingDetails.city &&
      billingDetails.zipCode
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Customer Details */}
      <Card className="p-4">
        <h4 className="font-medium text-gray-900 mb-4">Customer Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              value={customerDetails.name}
              onChange={(e) => setCustomerDetails(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              value={customerDetails.email}
              onChange={(e) => setCustomerDetails(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={customerDetails.phone}
              onChange={(e) => setCustomerDetails(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="+91 9999999999"
            />
          </div>
        </div>
      </Card>

      {/* Saved Payment Methods */}
      {savedMethods.length > 0 && (
        <Card className="p-4">
          <h4 className="font-medium text-gray-900 mb-4">Saved Cards</h4>
          <div className="space-y-2">
            {savedMethods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => onSelectSavedMethod(
                  selectedSavedMethod?.id === method.id ? null : method
                )}
                className={`flex items-center w-full p-3 border rounded-lg text-left transition-colors ${
                  selectedSavedMethod?.id === method.id
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="w-10 h-6 bg-gray-200 rounded flex items-center justify-center mr-3">
                  <span className="text-xs font-bold">{method.brand.toUpperCase()}</span>
                </div>
                <div>
                  <div className="font-medium">**** **** **** {method.last4}</div>
                  <div className="text-sm text-gray-500">
                    Expires {method.expMonth}/{method.expYear}
                  </div>
                </div>
                {selectedSavedMethod?.id === method.id && (
                  <div className="ml-auto">
                    <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
          {selectedSavedMethod && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <button
                type="button"
                onClick={() => onSelectSavedMethod(null)}
                className="text-sm text-teal-600 hover:text-teal-700"
              >
                Use a different card
              </button>
            </div>
          )}
        </Card>
      )}

      {/* New Card Payment */}
      {!selectedSavedMethod && (
        <>
          {/* Card Details */}
          <Card className="p-4">
            <h4 className="font-medium text-gray-900 mb-4">Card Details</h4>
            <div className="border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-teal-500 focus-within:border-teal-500">
              <CardElement
                options={cardElementOptions}
                onChange={handleCardChange}
              />
            </div>
            {cardError && (
              <p className="mt-2 text-sm text-red-600">{cardError}</p>
            )}
            <div className="mt-3 flex items-center text-sm text-gray-500">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2-2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Your card details are encrypted and secure
            </div>
          </Card>

          {/* Billing Address */}
          <Card className="p-4">
            <h4 className="font-medium text-gray-900 mb-4">Billing Address</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address *
                </label>
                <input
                  type="text"
                  value={billingDetails.address}
                  onChange={(e) => setBillingDetails(prev => ({ ...prev, address: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="123 Main Street"
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    value={billingDetails.city}
                    onChange={(e) => setBillingDetails(prev => ({ ...prev, city: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    State
                  </label>
                  <input
                    type="text"
                    value={billingDetails.state}
                    onChange={(e) => setBillingDetails(prev => ({ ...prev, state: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    value={billingDetails.zipCode}
                    onChange={(e) => setBillingDetails(prev => ({ ...prev, zipCode: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    required
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Save Payment Method Option */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="savePaymentMethod"
              checked={savePaymentMethod}
              onChange={(e) => onSavePaymentMethodChange(e.target.checked)}
              className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
            />
            <label htmlFor="savePaymentMethod" className="ml-2 text-sm text-gray-700">
              Save this card for future purchases
            </label>
          </div>
        </>
      )}

      {/* Payment Button */}
      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={!isFormValid() || isProcessing}
        loading={isProcessing}
      >
        {isProcessing ? 'Processing...' : `Pay $${((orderData?.amount || 0) / 100).toFixed(2)}`}
      </Button>

      {/* Security Info */}
      <div className="flex items-center justify-center text-sm text-gray-500">
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2-2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        Secured by Stripe
      </div>
    </form>
  );
};

const StripePayment = (props) => {
  return (
    <Elements stripe={stripePromise}>
      <StripeCheckoutForm {...props} />
    </Elements>
  );
};

export default StripePayment;