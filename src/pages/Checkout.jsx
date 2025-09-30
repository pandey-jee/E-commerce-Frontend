import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../store/slices/ordersSlice';
import { clearCart } from '../store/slices/cartSlice';
import { Button, Card, Input, Alert } from '../components/ui';
import { OrderSummary } from '../components/ui/EcommerceComponents';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { items, subtotal, tax, shipping, discount, total } = useSelector(state => state.cart);
  const { user } = useSelector(state => state.auth);
  const { loading } = useSelector(state => state.orders);
  
  const [formData, setFormData] = useState({
    // Shipping Address
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
    
    // Billing Address
    billingDifferent: false,
    billingFirstName: '',
    billingLastName: '',
    billingAddress: '',
    billingCity: '',
    billingState: '',
    billingZipCode: '',
    billingCountry: 'India',
    
    // Payment
    paymentMethod: 'cod',
    
    // Special Instructions
    specialInstructions: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login?redirect=/checkout');
      return;
    }
    
    if (!items || items.length === 0) {
      navigate('/cart');
      return;
    }
  }, [user, items, navigate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Required fields
    const requiredFields = [
      'firstName', 'lastName', 'email', 'phone', 
      'address', 'city', 'state', 'zipCode'
    ];
    
    requiredFields.forEach(field => {
      if (!formData[field].trim()) {
        newErrors[field] = 'This field is required';
      }
    });
    
    // Email validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Phone validation
    if (formData.phone && !/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    
    // Billing address validation if different
    if (formData.billingDifferent) {
      const billingRequired = [
        'billingFirstName', 'billingLastName', 'billingAddress', 
        'billingCity', 'billingState', 'billingZipCode'
      ];
      
      billingRequired.forEach(field => {
        if (!formData[field].trim()) {
          newErrors[field] = 'This field is required';
        }
      });
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setSubmitError('');
    
    try {
      const orderData = {
        items: items.map(item => ({
          product: item.product._id,
          quantity: item.quantity,
          price: item.price
        })),
        shippingAddress: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
          phone: formData.phone
        },
        billingAddress: formData.billingDifferent ? {
          firstName: formData.billingFirstName,
          lastName: formData.billingLastName,
          address: formData.billingAddress,
          city: formData.billingCity,
          state: formData.billingState,
          zipCode: formData.billingZipCode,
          country: formData.billingCountry
        } : {
          firstName: formData.firstName,
          lastName: formData.lastName,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        },
        paymentMethod: formData.paymentMethod,
        specialInstructions: formData.specialInstructions,
        subtotal,
        tax,
        shipping,
        discount,
        total
      };
      
      const result = await dispatch(createOrder(orderData)).unwrap();
      
      // Clear cart after successful order
      await dispatch(clearCart());
      
      // Redirect to order confirmation
      navigate(`/order-confirmation/${result.orderId}`);
      
    } catch (error) {
      setSubmitError(error.message || 'Failed to place order. Please try again.');
    }
  };

  if (!user || !items) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
        
        {submitError && (
          <Alert type="error" className="mb-6">
            {submitError}
          </Alert>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Information */}
              <Card>
                <h2 className="text-lg font-medium text-gray-900 mb-6">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    error={errors.firstName}
                    required
                  />
                  <Input
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    error={errors.lastName}
                    required
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    error={errors.email}
                    required
                  />
                  <Input
                    label="Phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    error={errors.phone}
                    required
                  />
                </div>
              </Card>

              {/* Shipping Address */}
              <Card>
                <h2 className="text-lg font-medium text-gray-900 mb-6">Shipping Address</h2>
                <div className="space-y-4">
                  <Input
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    error={errors.address}
                    required
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="City"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      error={errors.city}
                      required
                    />
                    <Input
                      label="State"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      error={errors.state}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="ZIP Code"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      error={errors.zipCode}
                      required
                    />
                    <Input
                      label="Country"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      disabled
                    />
                  </div>
                </div>
              </Card>

              {/* Billing Address */}
              <Card>
                <h2 className="text-lg font-medium text-gray-900 mb-6">Billing Address</h2>
                <div className="mb-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="billingDifferent"
                      checked={formData.billingDifferent}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Billing address is different from shipping address
                    </span>
                  </label>
                </div>
                
                {formData.billingDifferent && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="First Name"
                        name="billingFirstName"
                        value={formData.billingFirstName}
                        onChange={handleInputChange}
                        error={errors.billingFirstName}
                        required={formData.billingDifferent}
                      />
                      <Input
                        label="Last Name"
                        name="billingLastName"
                        value={formData.billingLastName}
                        onChange={handleInputChange}
                        error={errors.billingLastName}
                        required={formData.billingDifferent}
                      />
                    </div>
                    <Input
                      label="Address"
                      name="billingAddress"
                      value={formData.billingAddress}
                      onChange={handleInputChange}
                      error={errors.billingAddress}
                      required={formData.billingDifferent}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="City"
                        name="billingCity"
                        value={formData.billingCity}
                        onChange={handleInputChange}
                        error={errors.billingCity}
                        required={formData.billingDifferent}
                      />
                      <Input
                        label="State"
                        name="billingState"
                        value={formData.billingState}
                        onChange={handleInputChange}
                        error={errors.billingState}
                        required={formData.billingDifferent}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="ZIP Code"
                        name="billingZipCode"
                        value={formData.billingZipCode}
                        onChange={handleInputChange}
                        error={errors.billingZipCode}
                        required={formData.billingDifferent}
                      />
                      <Input
                        label="Country"
                        name="billingCountry"
                        value={formData.billingCountry}
                        onChange={handleInputChange}
                        disabled
                      />
                    </div>
                  </div>
                )}
              </Card>

              {/* Payment Method */}
              <Card>
                <h2 className="text-lg font-medium text-gray-900 mb-6">Payment Method</h2>
                <div className="space-y-4">
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-teal-600 focus:ring-teal-500"
                    />
                    <div className="ml-3">
                      <div className="font-medium text-gray-900">Cash on Delivery</div>
                      <div className="text-sm text-gray-500">Pay when you receive your order</div>
                    </div>
                  </label>
                  
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 opacity-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      disabled
                      className="h-4 w-4 text-teal-600 focus:ring-teal-500"
                    />
                    <div className="ml-3">
                      <div className="font-medium text-gray-900">Credit/Debit Card</div>
                      <div className="text-sm text-gray-500">Coming soon</div>
                    </div>
                  </label>
                  
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 opacity-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      disabled
                      className="h-4 w-4 text-teal-600 focus:ring-teal-500"
                    />
                    <div className="ml-3">
                      <div className="font-medium text-gray-900">UPI Payment</div>
                      <div className="text-sm text-gray-500">Coming soon</div>
                    </div>
                  </label>
                </div>
              </Card>

              {/* Special Instructions */}
              <Card>
                <h2 className="text-lg font-medium text-gray-900 mb-6">Special Instructions</h2>
                <textarea
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Any special delivery instructions or notes..."
                />
              </Card>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <OrderSummary
              subtotal={subtotal}
              shipping={shipping}
              tax={tax}
              discount={discount}
              total={total}
              className="sticky top-4"
            />
            
            <Button
              onClick={handleSubmit}
              variant="primary"
              size="lg"
              className="w-full mt-6"
              loading={loading}
            >
              Place Order
            </Button>
            
            <div className="mt-4 text-center text-sm text-gray-500">
              By placing your order, you agree to our{' '}
              <a href="/terms" className="text-teal-600 hover:text-teal-500">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="/privacy" className="text-teal-600 hover:text-teal-500">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;