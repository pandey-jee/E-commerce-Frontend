import React, { useState, useEffect } from 'react';
import { Button, Card, Alert } from '../ui';

const RazorpayPayment = ({
  orderData,
  onPayment,
  isProcessing,
  savedMethods = [],
  selectedSavedMethod,
  onSelectSavedMethod,
  savePaymentMethod,
  onSavePaymentMethodChange
}) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [customerDetails, setCustomerDetails] = useState({
    name: orderData?.customer?.name || '',
    email: orderData?.customer?.email || '',
    phone: orderData?.customer?.phone || ''
  });

  useEffect(() => {
    setCustomerDetails({
      name: orderData?.customer?.name || '',
      email: orderData?.customer?.email || '',
      phone: orderData?.customer?.phone || ''
    });
  }, [orderData]);

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    onSelectSavedMethod(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const paymentData = {
      method: paymentMethod,
      customer: customerDetails,
      preferences: {
        method: paymentMethod
      }
    };

    onPayment(paymentData);
  };

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      description: 'Visa, Mastercard, American Express, RuPay',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      )
    },
    {
      id: 'upi',
      name: 'UPI',
      description: 'Pay using any UPI app',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      )
    },
    {
      id: 'wallet',
      name: 'Wallets',
      description: 'Paytm, PhonePe, Google Pay, Amazon Pay',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      description: 'All major banks supported',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      id: 'emi',
      name: 'EMI',
      description: 'Easy monthly installments',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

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
              Phone Number *
            </label>
            <input
              type="tel"
              value={customerDetails.phone}
              onChange={(e) => setCustomerDetails(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="+91 9999999999"
              required
            />
          </div>
        </div>
      </Card>

      {/* Payment Method Selection */}
      <Card className="p-4">
        <h4 className="font-medium text-gray-900 mb-4">Payment Method</h4>
        
        {/* Saved Methods */}
        {savedMethods.length > 0 && (
          <div className="mb-4">
            <h5 className="text-sm font-medium text-gray-700 mb-2">Saved Methods</h5>
            <div className="space-y-2">
              {savedMethods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => onSelectSavedMethod(method)}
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
                    <div className="text-sm text-gray-500">Expires {method.expMonth}/{method.expYear}</div>
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-gray-200">
              <button
                type="button"
                onClick={() => onSelectSavedMethod(null)}
                className="text-sm text-teal-600 hover:text-teal-700"
              >
                Use a different method
              </button>
            </div>
          </div>
        )}

        {/* New Payment Methods */}
        {!selectedSavedMethod && (
          <div className="space-y-3">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => handlePaymentMethodChange(method.id)}
                className={`flex items-center w-full p-4 border rounded-lg text-left transition-colors ${
                  paymentMethod === method.id
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="text-teal-600 mr-3">
                  {method.icon}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{method.name}</div>
                  <div className="text-sm text-gray-500">{method.description}</div>
                </div>
                {paymentMethod === method.id && (
                  <div className="ml-auto">
                    <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </Card>

      {/* Save Payment Method Option */}
      {!selectedSavedMethod && (
        <div className="flex items-center">
          <input
            type="checkbox"
            id="savePaymentMethod"
            checked={savePaymentMethod}
            onChange={(e) => onSavePaymentMethodChange(e.target.checked)}
            className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
          />
          <label htmlFor="savePaymentMethod" className="ml-2 text-sm text-gray-700">
            Save this payment method for future purchases
          </label>
        </div>
      )}

      {/* Payment Button */}
      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={isProcessing || !customerDetails.name || !customerDetails.email || !customerDetails.phone}
        loading={isProcessing}
      >
        {isProcessing ? 'Processing...' : `Pay ₹${(orderData?.amount || 0).toLocaleString()}`}
      </Button>

      {/* Security Info */}
      <div className="flex items-center justify-center text-sm text-gray-500">
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2-2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        Secured by Razorpay
      </div>
    </form>
  );
};

export default RazorpayPayment;