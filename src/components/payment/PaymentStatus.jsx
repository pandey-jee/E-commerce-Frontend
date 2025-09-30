import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getPaymentStatus, verifyPayment } from '../../store/slices/paymentSlice';
import { fetchOrderById } from '../../store/slices/ordersSlice';
import { PAYMENT_STATUS } from '../../services/paymentService';
import { Button, Card, Alert } from '../ui';
import LoadingSpinner from '../ui/LoadingSpinner';

const PaymentStatus = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  
  const { 
    currentPayment, 
    isVerifying, 
    error 
  } = useSelector(state => state.payment);
  
  const { 
    currentOrder, 
    loading: orderLoading 
  } = useSelector(state => state.orders);

  const [verificationStatus, setVerificationStatus] = useState('verifying');
  const [paymentDetails, setPaymentDetails] = useState(null);

  useEffect(() => {
    const verifyPaymentStatus = async () => {
      try {
        // Get payment parameters from URL
        const paymentId = searchParams.get('payment_id') || searchParams.get('razorpay_payment_id');
        const paymentIntentId = searchParams.get('payment_intent');
        const sessionId = searchParams.get('session_id');
        const status = searchParams.get('status');

        if (status === 'cancelled') {
          setVerificationStatus('cancelled');
          return;
        }

        if (paymentId || paymentIntentId || sessionId) {
          // Verify payment with backend
          const verificationData = {
            orderId,
            razorpay_payment_id: paymentId,
            stripe_payment_intent_id: paymentIntentId,
            stripe_session_id: sessionId,
            razorpay_order_id: searchParams.get('razorpay_order_id'),
            razorpay_signature: searchParams.get('razorpay_signature')
          };

          const result = await dispatch(verifyPayment(verificationData)).unwrap();
          setPaymentDetails(result);
          setVerificationStatus(result.status);
        } else {
          // Get payment status by order ID
          const result = await dispatch(getPaymentStatus(orderId)).unwrap();
          setPaymentDetails(result);
          setVerificationStatus(result.status);
        }

        // Fetch order details
        dispatch(fetchOrderById(orderId));

      } catch (error) {
        console.error('Payment verification failed:', error);
        setVerificationStatus('failed');
      }
    };

    if (orderId) {
      verifyPaymentStatus();
    }
  }, [orderId, searchParams, dispatch]);

  const handleReturnToShop = () => {
    navigate('/shop');
  };

  const handleViewOrder = () => {
    navigate(`/orders/${orderId}`);
  };

  const handleRetryPayment = () => {
    navigate(`/checkout?order=${orderId}&retry=true`);
  };

  const handleContactSupport = () => {
    navigate('/contact');
  };

  if (isVerifying || orderLoading || verificationStatus === 'verifying') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4 p-8 text-center">
          <LoadingSpinner size="lg" />
          <h2 className="text-xl font-medium text-gray-900 mt-4">
            Verifying Payment
          </h2>
          <p className="text-gray-500 mt-2">
            Please wait while we confirm your payment...
          </p>
        </Card>
      </div>
    );
  }

  const renderStatusContent = () => {
    switch (verificationStatus) {
      case 'success':
      case PAYMENT_STATUS.SUCCESS:
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
            <p className="text-gray-600 mb-6">
              Your payment has been processed successfully. Thank you for your order!
            </p>
            
            {paymentDetails && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-medium text-gray-900 mb-3">Payment Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Order ID:</span>
                    <span className="font-medium">#{orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Payment ID:</span>
                    <span className="font-medium">{paymentDetails.paymentId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Amount:</span>
                    <span className="font-medium">₹{paymentDetails.amount?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Payment Method:</span>
                    <span className="font-medium capitalize">{paymentDetails.method}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date:</span>
                    <span className="font-medium">
                      {new Date(paymentDetails.paidAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            )}
            
            <div className="space-y-3">
              <Button onClick={handleViewOrder} className="w-full">
                View Order Details
              </Button>
              <Button onClick={handleReturnToShop} variant="outline" className="w-full">
                Continue Shopping
              </Button>
            </div>
          </div>
        );

      case 'failed':
      case PAYMENT_STATUS.FAILED:
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed</h1>
            <p className="text-gray-600 mb-6">
              {error || 'We were unable to process your payment. Please try again or use a different payment method.'}
            </p>
            
            <div className="space-y-3">
              <Button onClick={handleRetryPayment} className="w-full">
                Retry Payment
              </Button>
              <Button onClick={handleContactSupport} variant="outline" className="w-full">
                Contact Support
              </Button>
              <Button onClick={handleReturnToShop} variant="ghost" className="w-full">
                Return to Shop
              </Button>
            </div>
          </div>
        );

      case 'cancelled':
      case PAYMENT_STATUS.CANCELLED:
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Cancelled</h1>
            <p className="text-gray-600 mb-6">
              You cancelled the payment process. Your order is still pending and can be completed later.
            </p>
            
            <div className="space-y-3">
              <Button onClick={handleRetryPayment} className="w-full">
                Complete Payment
              </Button>
              <Button onClick={handleReturnToShop} variant="outline" className="w-full">
                Return to Shop
              </Button>
            </div>
          </div>
        );

      case 'pending':
      case PAYMENT_STATUS.PENDING:
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Pending</h1>
            <p className="text-gray-600 mb-6">
              Your payment is being processed. We'll update you once it's confirmed.
            </p>
            
            <div className="space-y-3">
              <Button onClick={handleViewOrder} className="w-full">
                View Order Status
              </Button>
              <Button onClick={handleReturnToShop} variant="outline" className="w-full">
                Continue Shopping
              </Button>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Status Unknown</h1>
            <p className="text-gray-600 mb-6">
              We're unable to determine your payment status. Please contact support for assistance.
            </p>
            
            <div className="space-y-3">
              <Button onClick={handleContactSupport} className="w-full">
                Contact Support
              </Button>
              <Button onClick={handleReturnToShop} variant="outline" className="w-full">
                Return to Shop
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-md mx-auto px-4">
        <Card className="p-8">
          {renderStatusContent()}
        </Card>
        
        {/* Order Summary */}
        {currentOrder && (
          <Card className="mt-6 p-6">
            <h3 className="font-medium text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-3">
              {currentOrder.items?.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
              <div className="border-t pt-3">
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>₹{currentOrder.total?.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PaymentStatus;