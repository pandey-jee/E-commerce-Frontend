import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Cog6ToothIcon,
  CreditCardIcon,
  TruckIcon,
  BellIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  CurrencyDollarIcon,
  EnvelopeIcon,
  KeyIcon,
  ServerIcon,
  PhotoIcon,
  CheckIcon,
  XMarkIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { Card, Button, Input, Alert, Badge } from '../ui';

const Settings = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.admin);

  // Settings sections state
  const [activeSection, setActiveSection] = useState('general');
  const [hasChanges, setHasChanges] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'AutoParts Pro',
    siteDescription: 'Your trusted source for quality automobile parts',
    siteUrl: 'https://autoparts-pro.com',
    contactEmail: 'support@autoparts-pro.com',
    contactPhone: '+1 (555) 123-4567',
    companyAddress: '123 Auto Street, Car City, AC 12345',
    timezone: 'America/New_York',
    dateFormat: 'MM/dd/yyyy',
    currency: 'USD',
    language: 'en'
  });

  // Payment Settings
  const [paymentSettings, setPaymentSettings] = useState({
    stripeEnabled: true,
    stripePublishableKey: 'pk_test_...',
    stripeSecretKey: '••••••••••••••••',
    paypalEnabled: true,
    paypalClientId: 'sb-paypal-client-id',
    paypalClientSecret: '••••••••••••••••',
    razorpayEnabled: false,
    razorpayKeyId: '',
    razorpayKeySecret: '••••••••••••••••',
    acceptCreditCards: true,
    acceptDebitCards: true,
    acceptDigitalWallets: true,
    minimumOrderAmount: 10.00,
    processingFee: 2.50
  });

  // Shipping Settings
  const [shippingSettings, setShippingSettings] = useState({
    freeShippingThreshold: 50.00,
    standardShippingRate: 5.99,
    expeditedShippingRate: 12.99,
    overnightShippingRate: 24.99,
    internationalShipping: false,
    internationalShippingRate: 19.99,
    shippingCalculation: 'flat_rate', // flat_rate, weight_based, zone_based
    estimatedDelivery: {
      standard: '5-7 business days',
      expedited: '2-3 business days',
      overnight: 'Next business day'
    },
    packagingFee: 0.50,
    handlingFee: 1.00
  });

  // Email Settings
  const [emailSettings, setEmailSettings] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    smtpUsername: 'noreply@autoparts-pro.com',
    smtpPassword: '••••••••••••••••',
    smtpEncryption: 'tls',
    fromEmail: 'noreply@autoparts-pro.com',
    fromName: 'AutoParts Pro',
    orderConfirmationEnabled: true,
    shippingNotificationEnabled: true,
    deliveryConfirmationEnabled: true,
    promotionalEmailsEnabled: true,
    passwordResetEnabled: true,
    welcomeEmailEnabled: true,
    abandonedCartEnabled: true,
    abandonedCartDelay: 24 // hours
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    orderNotifications: true,
    inventoryAlerts: true,
    lowStockThreshold: 10,
    paymentNotifications: true,
    customerNotifications: true,
    adminDailyDigest: true,
    adminWeeklyReport: true,
    systemMaintenanceAlerts: true
  });

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: 60, // minutes
    passwordMinLength: 8,
    passwordRequireSymbols: true,
    passwordRequireNumbers: true,
    passwordRequireUppercase: true,
    passwordRequireLowercase: true,
    loginAttemptLimit: 5,
    lockoutDuration: 15, // minutes
    ipWhitelist: '',
    sslEnabled: true,
    corsEnabled: true,
    rateLimitEnabled: true,
    rateLimitRequests: 100,
    rateLimitWindow: 15 // minutes
  });

  // SEO Settings
  const [seoSettings, setSeoSettings] = useState({
    metaTitle: 'AutoParts Pro - Quality Automobile Parts & Accessories',
    metaDescription: 'Find quality automobile parts and accessories at AutoParts Pro. Fast shipping, competitive prices, and expert customer service.',
    metaKeywords: 'auto parts, car parts, automobile accessories, engine parts, brake parts',
    ogTitle: 'AutoParts Pro - Quality Auto Parts',
    ogDescription: 'Your trusted source for quality automobile parts and accessories',
    ogImage: '/images/og-image.jpg',
    twitterCard: 'summary_large_image',
    robotsTxt: 'User-agent: *\nAllow: /',
    sitemapEnabled: true,
    googleAnalyticsId: 'GA-XXXXXXXXX',
    googleTagManagerId: 'GTM-XXXXXXX',
    facebookPixelId: ''
  });

  // API Settings
  const [apiSettings, setApiSettings] = useState({
    apiRateLimit: 1000,
    apiRateLimitWindow: 60, // minutes
    webhooksEnabled: true,
    webhookSecret: '••••••••••••••••',
    apiVersioning: true,
    currentApiVersion: 'v1',
    deprecationWarnings: true,
    corsOrigins: 'https://autoparts-pro.com',
    apiDocumentationEnabled: true,
    sandboxMode: false
  });

  // Menu items for settings sections
  const settingsSections = [
    { id: 'general', name: 'General', icon: Cog6ToothIcon },
    { id: 'payment', name: 'Payment', icon: CreditCardIcon },
    { id: 'shipping', name: 'Shipping', icon: TruckIcon },
    { id: 'email', name: 'Email', icon: EnvelopeIcon },
    { id: 'notifications', name: 'Notifications', icon: BellIcon },
    { id: 'security', name: 'Security', icon: ShieldCheckIcon },
    { id: 'seo', name: 'SEO', icon: GlobeAltIcon },
    { id: 'api', name: 'API', icon: ServerIcon }
  ];

  // Handle setting changes
  const handleSettingChange = (section, field, value) => {
    setHasChanges(true);
    
    switch (section) {
      case 'general':
        setGeneralSettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'payment':
        setPaymentSettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'shipping':
        setShippingSettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'email':
        setEmailSettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'notifications':
        setNotificationSettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'security':
        setSecuritySettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'seo':
        setSeoSettings(prev => ({ ...prev, [field]: value }));
        break;
      case 'api':
        setApiSettings(prev => ({ ...prev, [field]: value }));
        break;
    }
  };

  // Handle nested setting changes (for objects like estimatedDelivery)
  const handleNestedSettingChange = (section, parentField, field, value) => {
    setHasChanges(true);
    
    switch (section) {
      case 'shipping':
        setShippingSettings(prev => ({
          ...prev,
          [parentField]: {
            ...prev[parentField],
            [field]: value
          }
        }));
        break;
    }
  };

  // Save settings
  const handleSaveSettings = async () => {
    try {
      // In a real app, this would make API calls to save settings
      console.log('Saving settings...', {
        general: generalSettings,
        payment: paymentSettings,
        shipping: shippingSettings,
        email: emailSettings,
        notifications: notificationSettings,
        security: securitySettings,
        seo: seoSettings,
        api: apiSettings
      });

      setSaveMessage('Settings saved successfully!');
      setHasChanges(false);
      
      setTimeout(() => {
        setSaveMessage('');
      }, 3000);
    } catch (error) {
      console.error('Error saving settings:', error);
      setSaveMessage('Error saving settings. Please try again.');
    }
  };

  // Test connection function
  const testConnection = (service) => {
    console.log(`Testing ${service} connection...`);
    // In a real app, this would test the actual connection
    setSaveMessage(`${service} connection test successful!`);
    setTimeout(() => setSaveMessage(''), 3000);
  };

  // Render General Settings
  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Site Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
            <Input
              value={generalSettings.siteName}
              onChange={(e) => handleSettingChange('general', 'siteName', e.target.value)}
              placeholder="Your Site Name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Site URL</label>
            <Input
              value={generalSettings.siteUrl}
              onChange={(e) => handleSettingChange('general', 'siteUrl', e.target.value)}
              placeholder="https://yoursite.com"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Site Description</label>
            <textarea
              value={generalSettings.siteDescription}
              onChange={(e) => handleSettingChange('general', 'siteDescription', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Brief description of your site"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
            <Input
              type="email"
              value={generalSettings.contactEmail}
              onChange={(e) => handleSettingChange('general', 'contactEmail', e.target.value)}
              placeholder="support@yoursite.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Phone</label>
            <Input
              value={generalSettings.contactPhone}
              onChange={(e) => handleSettingChange('general', 'contactPhone', e.target.value)}
              placeholder="+1 (555) 123-4567"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Company Address</label>
            <Input
              value={generalSettings.companyAddress}
              onChange={(e) => handleSettingChange('general', 'companyAddress', e.target.value)}
              placeholder="123 Main St, City, State 12345"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Localization</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
            <select
              value={generalSettings.timezone}
              onChange={(e) => handleSettingChange('general', 'timezone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="America/New_York">Eastern Time</option>
              <option value="America/Chicago">Central Time</option>
              <option value="America/Denver">Mountain Time</option>
              <option value="America/Los_Angeles">Pacific Time</option>
              <option value="UTC">UTC</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
            <select
              value={generalSettings.dateFormat}
              onChange={(e) => handleSettingChange('general', 'dateFormat', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="MM/dd/yyyy">MM/dd/yyyy</option>
              <option value="dd/MM/yyyy">dd/MM/yyyy</option>
              <option value="yyyy-MM-dd">yyyy-MM-dd</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
            <select
              value={generalSettings.currency}
              onChange={(e) => handleSettingChange('general', 'currency', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="CAD">CAD - Canadian Dollar</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
            <select
              value={generalSettings.language}
              onChange={(e) => handleSettingChange('general', 'language', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  // Render Payment Settings
  const renderPaymentSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Gateways</h3>
        
        {/* Stripe Settings */}
        <Card className="p-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-full">
                <CreditCardIcon className="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Stripe</h4>
                <p className="text-sm text-gray-600">Credit cards, digital wallets</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {paymentSettings.stripeEnabled && <Badge variant="success">Active</Badge>}
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={paymentSettings.stripeEnabled}
                  onChange={(e) => handleSettingChange('payment', 'stripeEnabled', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
          
          {paymentSettings.stripeEnabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Publishable Key</label>
                <Input
                  value={paymentSettings.stripePublishableKey}
                  onChange={(e) => handleSettingChange('payment', 'stripePublishableKey', e.target.value)}
                  placeholder="pk_test_..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Secret Key</label>
                <Input
                  type="password"
                  value={paymentSettings.stripeSecretKey}
                  onChange={(e) => handleSettingChange('payment', 'stripeSecretKey', e.target.value)}
                  placeholder="sk_test_..."
                />
              </div>
            </div>
          )}
        </Card>

        {/* PayPal Settings */}
        <Card className="p-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-full">
                <CurrencyDollarIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">PayPal</h4>
                <p className="text-sm text-gray-600">PayPal payments and express checkout</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {paymentSettings.paypalEnabled && <Badge variant="success">Active</Badge>}
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={paymentSettings.paypalEnabled}
                  onChange={(e) => handleSettingChange('payment', 'paypalEnabled', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
          
          {paymentSettings.paypalEnabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Client ID</label>
                <Input
                  value={paymentSettings.paypalClientId}
                  onChange={(e) => handleSettingChange('payment', 'paypalClientId', e.target.value)}
                  placeholder="PayPal Client ID"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Client Secret</label>
                <Input
                  type="password"
                  value={paymentSettings.paypalClientSecret}
                  onChange={(e) => handleSettingChange('payment', 'paypalClientSecret', e.target.value)}
                  placeholder="PayPal Client Secret"
                />
              </div>
            </div>
          )}
        </Card>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Order Amount</label>
            <Input
              type="number"
              step="0.01"
              value={paymentSettings.minimumOrderAmount}
              onChange={(e) => handleSettingChange('payment', 'minimumOrderAmount', parseFloat(e.target.value))}
              placeholder="10.00"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Processing Fee</label>
            <Input
              type="number"
              step="0.01"
              value={paymentSettings.processingFee}
              onChange={(e) => handleSettingChange('payment', 'processingFee', parseFloat(e.target.value))}
              placeholder="2.50"
            />
          </div>
        </div>

        <div className="mt-6">
          <h4 className="font-medium text-gray-900 mb-3">Accepted Payment Methods</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={paymentSettings.acceptCreditCards}
                onChange={(e) => handleSettingChange('payment', 'acceptCreditCards', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Credit Cards</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={paymentSettings.acceptDebitCards}
                onChange={(e) => handleSettingChange('payment', 'acceptDebitCards', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Debit Cards</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={paymentSettings.acceptDigitalWallets}
                onChange={(e) => handleSettingChange('payment', 'acceptDigitalWallets', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Digital Wallets (Apple Pay, Google Pay)</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  // Render Shipping Settings
  const renderShippingSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping Rates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Free Shipping Threshold</label>
            <Input
              type="number"
              step="0.01"
              value={shippingSettings.freeShippingThreshold}
              onChange={(e) => handleSettingChange('shipping', 'freeShippingThreshold', parseFloat(e.target.value))}
              placeholder="50.00"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Standard Shipping</label>
            <Input
              type="number"
              step="0.01"
              value={shippingSettings.standardShippingRate}
              onChange={(e) => handleSettingChange('shipping', 'standardShippingRate', parseFloat(e.target.value))}
              placeholder="5.99"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Expedited Shipping</label>
            <Input
              type="number"
              step="0.01"
              value={shippingSettings.expeditedShippingRate}
              onChange={(e) => handleSettingChange('shipping', 'expeditedShippingRate', parseFloat(e.target.value))}
              placeholder="12.99"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Overnight Shipping</label>
            <Input
              type="number"
              step="0.01"
              value={shippingSettings.overnightShippingRate}
              onChange={(e) => handleSettingChange('shipping', 'overnightShippingRate', parseFloat(e.target.value))}
              placeholder="24.99"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">International Shipping</label>
            <Input
              type="number"
              step="0.01"
              value={shippingSettings.internationalShippingRate}
              onChange={(e) => handleSettingChange('shipping', 'internationalShippingRate', parseFloat(e.target.value))}
              placeholder="19.99"
              disabled={!shippingSettings.internationalShipping}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Packaging Fee</label>
            <Input
              type="number"
              step="0.01"
              value={shippingSettings.packagingFee}
              onChange={(e) => handleSettingChange('shipping', 'packagingFee', parseFloat(e.target.value))}
              placeholder="0.50"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping Options</h3>
        <div className="space-y-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={shippingSettings.internationalShipping}
              onChange={(e) => handleSettingChange('shipping', 'internationalShipping', e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Enable International Shipping</span>
          </label>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Shipping Calculation Method</label>
            <select
              value={shippingSettings.shippingCalculation}
              onChange={(e) => handleSettingChange('shipping', 'shippingCalculation', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="flat_rate">Flat Rate</option>
              <option value="weight_based">Weight Based</option>
              <option value="zone_based">Zone Based</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Estimated Delivery Times</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Standard Delivery</label>
            <Input
              value={shippingSettings.estimatedDelivery.standard}
              onChange={(e) => handleNestedSettingChange('shipping', 'estimatedDelivery', 'standard', e.target.value)}
              placeholder="5-7 business days"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Expedited Delivery</label>
            <Input
              value={shippingSettings.estimatedDelivery.expedited}
              onChange={(e) => handleNestedSettingChange('shipping', 'estimatedDelivery', 'expedited', e.target.value)}
              placeholder="2-3 business days"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Overnight Delivery</label>
            <Input
              value={shippingSettings.estimatedDelivery.overnight}
              onChange={(e) => handleNestedSettingChange('shipping', 'estimatedDelivery', 'overnight', e.target.value)}
              placeholder="Next business day"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Get content for active section
  const getActiveContent = () => {
    switch (activeSection) {
      case 'general':
        return renderGeneralSettings();
      case 'payment':
        return renderPaymentSettings();
      case 'shipping':
        return renderShippingSettings();
      case 'email':
        return (
          <div className="text-center py-12">
            <EnvelopeIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900">Email Settings</h3>
            <p className="mt-1 text-gray-500">SMTP configuration and email notifications</p>
            <p className="mt-2 text-sm text-blue-600">Coming soon...</p>
          </div>
        );
      case 'notifications':
        return (
          <div className="text-center py-12">
            <BellIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900">Notification Settings</h3>
            <p className="mt-1 text-gray-500">Push notifications and alert preferences</p>
            <p className="mt-2 text-sm text-blue-600">Coming soon...</p>
          </div>
        );
      case 'security':
        return (
          <div className="text-center py-12">
            <ShieldCheckIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900">Security Settings</h3>
            <p className="mt-1 text-gray-500">Authentication, access control, and security policies</p>
            <p className="mt-2 text-sm text-blue-600">Coming soon...</p>
          </div>
        );
      case 'seo':
        return (
          <div className="text-center py-12">
            <GlobeAltIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900">SEO Settings</h3>
            <p className="mt-1 text-gray-500">Meta tags, analytics, and search optimization</p>
            <p className="mt-2 text-sm text-blue-600">Coming soon...</p>
          </div>
        );
      case 'api':
        return (
          <div className="text-center py-12">
            <ServerIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900">API Settings</h3>
            <p className="mt-1 text-gray-500">API keys, rate limits, and webhook configuration</p>
            <p className="mt-2 text-sm text-blue-600">Coming soon...</p>
          </div>
        );
      default:
        return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600">Manage your application configuration and preferences</p>
        </div>
        
        {hasChanges && (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => window.location.reload()}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveSettings}
              disabled={loading}
              className="flex items-center gap-2"
            >
              <CheckIcon className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* Save Success Message */}
      {saveMessage && (
        <Alert variant={saveMessage.includes('Error') ? 'destructive' : 'default'}>
          {saveMessage}
        </Alert>
      )}

      {/* Settings Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <Card className="p-4">
            <nav className="space-y-1">
              {settingsSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeSection === section.id
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <section.icon className="h-5 w-5" />
                  {section.name}
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <Card className="p-6">
            {getActiveContent()}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;