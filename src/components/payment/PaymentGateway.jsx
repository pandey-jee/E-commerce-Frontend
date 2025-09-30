import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  processPayment, 
  setSelectedGateway, 
  resetPaymentState,
  getPaymentMethods,
  getSavedPaymentMethods
} from '../../store/slices/paymentSlice';
import { PAYMENT_GATEWAYS } from '../../services/paymentService';
import { Button, Card, Alert, Modal } from '../ui';
import LoadingSpinner from '../ui/LoadingSpinner';
import RazorpayPayment from './RazorpayPayment';
import StripePayment from './StripePayment';

const PaymentGateway = ({ 
  orderData, 
  onSuccess, 
  onError, 
  onCancel,
  className = '' 
}) => {
  const dispatch = useDispatch();
  const {
    selectedGateway,
    isProcessing,
    isVerifying,
    error,
    success,
    availableGateways,
    paymentMethods,
    savedMethods,
    retryCount,
    maxRetries
  } = useSelector(state => state.payment);

  const [showSavedMethods, setShowSavedMethods] = useState(false);
  const [selectedSavedMethod, setSelectedSavedMethod] = useState(null);
  const [savePaymentMethod, setSavePaymentMethod] = useState(false);
  const [processingGateway, setProcessingGateway] = useState(null);

  useEffect(() => {
    dispatch(getPaymentMethods());
    dispatch(getSavedPaymentMethods());
    
    return () => {
      dispatch(resetPaymentState());
    };
  }, [dispatch]);

  useEffect(() => {
    if (success && onSuccess) {
      onSuccess();
    }
  }, [success, onSuccess]);

  useEffect(() => {
    if (error && onError) {
      onError(error);
    }
  }, [error, onError]);

  const handleGatewaySelect = (gateway) => {
    dispatch(setSelectedGateway(gateway));
    setProcessingGateway(null);
  };

  const handlePayment = async (paymentData = {}) => {
    try {
      setProcessingGateway(selectedGateway);
      
      const paymentPayload = {
        ...orderData,
        ...paymentData,
        saveMethod: savePaymentMethod,
        savedMethodId: selectedSavedMethod?.id
      };

      await dispatch(processPayment({ 
        gateway: selectedGateway, 
        orderData: paymentPayload 
      })).unwrap();
      
    } catch (error) {
      console.error('Payment failed:', error);
      setProcessingGateway(null);
    }
  };

  const handleRetryPayment = () => {
    if (retryCount < maxRetries) {
      handlePayment();
    }
  };

  const handleCancel = () => {
    dispatch(resetPaymentState());
    if (onCancel) {
      onCancel();
    }
  };

  const getGatewayIcon = (gateway) => {
    switch (gateway) {
      case PAYMENT_GATEWAYS.RAZORPAY:
        return (
          <div className="w-8 h-8 bg-blue-600 text-white rounded flex items-center justify-center font-bold">
            R
          </div>
        );
      case PAYMENT_GATEWAYS.STRIPE:
        return (
          <div className="w-8 h-8 bg-purple-600 text-white rounded flex items-center justify-center">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z"/>
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-8 h-8 bg-gray-600 text-white rounded flex items-center justify-center">
            $
          </div>
        );
    }
  };

  const getGatewayName = (gateway) => {
    switch (gateway) {
      case PAYMENT_GATEWAYS.RAZORPAY:
        return 'Razorpay';
      case PAYMENT_GATEWAYS.STRIPE:
        return 'Stripe';
      default:
        return gateway;
    }
  };

  const renderPaymentForm = () => {
    switch (selectedGateway) {
      case PAYMENT_GATEWAYS.RAZORPAY:
        return (
          <RazorpayPayment
            orderData={orderData}
            onPayment={handlePayment}
            isProcessing={processingGateway === PAYMENT_GATEWAYS.RAZORPAY}
            savedMethods={savedMethods.filter(m => m.gateway === PAYMENT_GATEWAYS.RAZORPAY)}
            selectedSavedMethod={selectedSavedMethod}
            onSelectSavedMethod={setSelectedSavedMethod}
            savePaymentMethod={savePaymentMethod}
            onSavePaymentMethodChange={setSavePaymentMethod}
          />
        );
      
      case PAYMENT_GATEWAYS.STRIPE:
        return (
          <StripePayment
            orderData={orderData}
            onPayment={handlePayment}
            isProcessing={processingGateway === PAYMENT_GATEWAYS.STRIPE}
            savedMethods={savedMethods.filter(m => m.gateway === PAYMENT_GATEWAYS.STRIPE)}
            selectedSavedMethod={selectedSavedMethod}
            onSelectSavedMethod={setSelectedSavedMethod}
            savePaymentMethod={savePaymentMethod}
            onSavePaymentMethodChange={setSavePaymentMethod}
          />
        );
      
      default:
        return (
          <div className="text-center py-8">
            <p className="text-gray-500">Select a payment method to continue</p>
          </div>
        );
    }
  };

  if (paymentMethods.loading) {
    return (
      <Card className={`p-6 ${className}`}>
        <div className="flex items-center justify-center py-8">
          <LoadingSpinner size="lg" text="Loading payment methods..." />
        </div>
      </Card>
    );
  }

  return (
    <div className={className}>
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Choose Payment Method</h3>
          
          {/* Payment Gateway Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {availableGateways.map((gateway) => (
              <button
                key={gateway}
                onClick={() => handleGatewaySelect(gateway)}
                className={`flex items-center p-4 border-2 rounded-lg transition-all ${
                  selectedGateway === gateway
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                disabled={isProcessing || isVerifying}
              >
                {getGatewayIcon(gateway)}
                <div className="ml-3 text-left">
                  <div className="font-medium text-gray-900">
                    {getGatewayName(gateway)}
                  </div>
                  <div className="text-sm text-gray-500">
                    {gateway === PAYMENT_GATEWAYS.RAZORPAY && 'Cards, UPI, Wallets, Net Banking'}
                    {gateway === PAYMENT_GATEWAYS.STRIPE && 'Credit & Debit Cards'}
                  </div>
                </div>
                {selectedGateway === gateway && (
                  <div className="ml-auto">
                    <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Saved Payment Methods */}
          {savedMethods.length > 0 && (
            <div className="mb-6">
              <button
                onClick={() => setShowSavedMethods(!showSavedMethods)}
                className="flex items-center text-sm text-teal-600 hover:text-teal-700"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Use saved payment method ({savedMethods.length})
              </button>

              {showSavedMethods && (
                <div className="mt-3 space-y-2">
                  {savedMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => {
                        setSelectedSavedMethod(method);
                        handleGatewaySelect(method.gateway);
                        setShowSavedMethods(false);
                      }}
                      className="flex items-center w-full p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      {getGatewayIcon(method.gateway)}
                      <div className="ml-3 text-left">
                        <div className="font-medium text-gray-900">
                          **** **** **** {method.last4}
                        </div>
                        <div className="text-sm text-gray-500">
                          {method.brand.toUpperCase()} • Expires {method.expMonth}/{method.expYear}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Error Display */}
        {error && (
          <Alert
            type="error"
            title="Payment Failed"
            message={error}
            className="mb-6"
            onClose={() => dispatch(resetPaymentState())}
            actions={
              retryCount < maxRetries ? (
                <Button
                  onClick={handleRetryPayment}
                  variant="outline"
                  size="sm"
                >
                  Retry Payment
                </Button>
              ) : null
            }
          />
        )}

        {/* Success Display */}
        {success && (
          <Alert
            type="success"
            title="Payment Successful"
            message="Your payment has been processed successfully!"
            className="mb-6"
          />
        )}

        {/* Payment Form */}
        {selectedGateway && !success && renderPaymentForm()}

        {/* Processing Overlay */}
        {(isProcessing || isVerifying) && (
          <Modal isOpen={true}>
            <div className="text-center py-8">
              <LoadingSpinner size="lg" />
              <h3 className="text-lg font-medium text-gray-900 mt-4">
                {isVerifying ? 'Verifying Payment...' : 'Processing Payment...'}
              </h3>
              <p className="text-gray-500 mt-2">
                Please don't close this window or navigate away.
              </p>
            </div>
          </Modal>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between mt-6">
          <Button
            onClick={handleCancel}
            variant="outline"
            disabled={isProcessing || isVerifying}
          >
            Cancel
          </Button>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">
              ₹{orderData?.amount?.toLocaleString() || 0}
            </div>
            <div className="text-sm text-gray-500">
              Total Amount
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PaymentGateway;