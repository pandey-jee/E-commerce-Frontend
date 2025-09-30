import React, { useState } from 'react';
import {
  TruckIcon,
  ClockIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  PhoneIcon,
  DocumentTextIcon,
  CalculatorIcon
} from '@heroicons/react/24/outline';

const Shipping = () => {
  const [selectedTab, setSelectedTab] = useState('domestic');
  const [shippingCalculator, setShippingCalculator] = useState({
    zipCode: '',
    weight: '',
    value: ''
  });

  const shippingOptions = [
    {
      name: 'Standard Ground',
      timeframe: '3-5 Business Days',
      cost: 'Starting at $8.99',
      description: 'Reliable ground shipping for most orders',
      icon: TruckIcon,
      features: ['Free tracking', 'Delivery confirmation', 'Insurance up to $100'],
      cutoff: '2:00 PM EST for same-day processing'
    },
    {
      name: 'Express 2-Day',
      timeframe: '2 Business Days',
      cost: 'Starting at $19.99',
      description: 'Fast delivery for urgent orders',
      icon: ClockIcon,
      features: ['Priority handling', 'Full tracking', 'Insurance up to $500'],
      cutoff: '3:00 PM EST for same-day processing'
    },
    {
      name: 'Next Day Air',
      timeframe: '1 Business Day',
      cost: 'Starting at $34.99',
      description: 'Overnight delivery when you need it fast',
      icon: ShieldCheckIcon,
      features: ['Guaranteed delivery', 'Signature required', 'Full insurance'],
      cutoff: '12:00 PM EST for same-day processing'
    },
    {
      name: 'Freight Shipping',
      timeframe: '5-7 Business Days',
      cost: 'Quote Required',
      description: 'For large or heavy items over 150 lbs',
      icon: MapPinIcon,
      features: ['Curbside delivery', 'Appointment scheduling', 'Full insurance'],
      cutoff: 'Custom scheduling required'
    }
  ];

  const shippingZones = [
    {
      zone: 'Zone 1 (Local)',
      states: 'MI, OH, IN, IL, WI',
      standardCost: '$8.99',
      expressCost: '$19.99',
      timeframe: '1-3 days'
    },
    {
      zone: 'Zone 2 (Regional)',
      states: 'PA, NY, MN, IA, MO, KY, TN, WV',
      standardCost: '$12.99',
      expressCost: '$24.99',
      timeframe: '2-4 days'
    },
    {
      zone: 'Zone 3 (Extended)',
      states: 'TX, FL, CA, WA, OR, CO, AZ, NV',
      standardCost: '$16.99',
      expressCost: '$29.99',
      timeframe: '3-5 days'
    },
    {
      zone: 'Zone 4 (Remote)',
      states: 'AK, HI, PR, VI, GU, APO/FPO',
      standardCost: '$24.99',
      expressCost: '$39.99',
      timeframe: '5-7 days'
    }
  ];

  const internationalInfo = [
    {
      region: 'Canada',
      timeframe: '7-10 Business Days',
      cost: 'Starting at $29.99',
      notes: 'Duties and taxes may apply',
      tracking: 'Full tracking available'
    },
    {
      region: 'Europe (EU)',
      timeframe: '10-14 Business Days',
      cost: 'Starting at $49.99',
      notes: 'VAT and duties customer responsibility',
      tracking: 'Tracking to destination country'
    },
    {
      region: 'Asia Pacific',
      timeframe: '12-16 Business Days',
      cost: 'Starting at $59.99',
      notes: 'Import duties may apply',
      tracking: 'Tracking to destination country'
    },
    {
      region: 'Other International',
      timeframe: '14-21 Business Days',
      cost: 'Quote Required',
      notes: 'Restrictions may apply',
      tracking: 'Limited tracking available'
    }
  ];

  const specialServices = [
    {
      name: 'Saturday Delivery',
      description: 'Delivery on Saturday for urgent orders',
      cost: '+$15.00',
      availability: 'Express and Next Day only'
    },
    {
      name: 'Signature Required',
      description: 'Adult signature required for delivery',
      cost: '+$5.00',
      availability: 'All shipping methods'
    },
    {
      name: 'Delivery Confirmation',
      description: 'Photo proof of delivery',
      cost: 'Free',
      availability: 'Standard and Express'
    },
    {
      name: 'Hold at Location',
      description: 'Pick up at carrier facility',
      cost: 'Free',
      availability: 'UPS and FedEx locations'
    }
  ];

  const handleCalculatorChange = (field, value) => {
    setShippingCalculator(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <TruckIcon className="h-16 w-16 text-blue-200 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Shipping Information
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-4">
            Fast, reliable shipping options to get your auto parts delivered when you need them.
          </p>
          <div className="flex items-center justify-center space-x-6 text-blue-200">
            <div className="flex items-center">
              <TruckIcon className="h-5 w-5 mr-2" />
              <span>Free Shipping $99+</span>
            </div>
            <div className="flex items-center">
              <ShieldCheckIcon className="h-5 w-5 mr-2" />
              <span>Insured Packages</span>
            </div>
            <div className="flex items-center">
              <ClockIcon className="h-5 w-5 mr-2" />
              <span>Same-Day Processing</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Calculator */}
      <section className="py-12 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8">
            <div className="flex items-center mb-6">
              <CalculatorIcon className="h-8 w-8 text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Shipping Calculator
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  ZIP Code
                </label>
                <input
                  type="text"
                  value={shippingCalculator.zipCode}
                  onChange={(e) => handleCalculatorChange('zipCode', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="12345"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Weight (lbs)
                </label>
                <input
                  type="number"
                  value={shippingCalculator.weight}
                  onChange={(e) => handleCalculatorChange('weight', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="10"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Order Value
                </label>
                <input
                  type="number"
                  value={shippingCalculator.value}
                  onChange={(e) => handleCalculatorChange('value', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="150.00"
                />
              </div>
              <div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors">
                  Calculate
                </button>
              </div>
            </div>
            
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                <strong>FREE SHIPPING</strong> on orders over $99 to most US addresses
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Options */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Shipping Options
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Choose the delivery speed that fits your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {shippingOptions.map((option, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start mb-4">
                  <option.icon className="h-8 w-8 text-blue-600 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                      {option.name}
                    </h3>
                    <p className="text-blue-600 font-medium mb-1">
                      {option.timeframe}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {option.description}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {option.cost}
                  </p>
                  <ul className="space-y-1">
                    {option.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                        <ShieldCheckIcon className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    <strong>Order by:</strong> {option.cutoff}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Zones */}
      <section className="py-16 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Shipping Zones & Rates
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Rates vary by destination within the United States
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white dark:bg-gray-700 rounded-lg shadow-lg">
              <thead className="bg-gray-50 dark:bg-gray-600">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Zone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    States Included
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Standard
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Express
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Timeframe
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                {shippingZones.map((zone, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-600">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {zone.zone}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                      {zone.states}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-medium">
                      {zone.standardCost}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-medium">
                      {zone.expressCost}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                      {zone.timeframe}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* International Shipping */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-12">
            <GlobeAltIcon className="h-8 w-8 text-blue-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              International Shipping
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {internationalInfo.map((region, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {region.region}
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-blue-600 font-medium">
                    {region.timeframe}
                  </p>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {region.cost}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300">
                    {region.tracking}
                  </p>
                  <p className="text-orange-600 text-xs">
                    {region.notes}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-6">
            <div className="flex items-start">
              <ExclamationTriangleIcon className="h-6 w-6 text-yellow-600 mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  International Shipping Important Notes
                </h3>
                <ul className="space-y-1 text-gray-600 dark:text-gray-300 text-sm">
                  <li>• Customers are responsible for all customs duties, taxes, and fees</li>
                  <li>• Some automotive parts may be restricted from international shipping</li>
                  <li>• Delivery times may vary based on customs processing</li>
                  <li>• Returns from international orders incur additional shipping costs</li>
                  <li>• Contact us before ordering to verify shipping availability</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Services */}
      <section className="py-16 bg-blue-50 dark:bg-blue-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Special Shipping Services
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Additional options to customize your delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specialServices.map((service, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg p-6"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {service.name}
                  </h3>
                  <span className="text-blue-600 font-bold">
                    {service.cost}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                  {service.description}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Available for: {service.availability}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Policies */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Shipping Policies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Order Processing
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <ShieldCheckIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Orders placed by 2:00 PM EST ship same day
                </li>
                <li className="flex items-start">
                  <ShieldCheckIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  All orders processed Monday through Friday
                </li>
                <li className="flex items-start">
                  <ShieldCheckIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Weekend orders processed Monday morning
                </li>
                <li className="flex items-start">
                  <ShieldCheckIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Email confirmation sent with tracking information
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Delivery Information
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <ShieldCheckIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Signature required for orders over $500
                </li>
                <li className="flex items-start">
                  <ShieldCheckIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  No deliveries to PO Boxes for large items
                </li>
                <li className="flex items-start">
                  <ShieldCheckIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Residential delivery available
                </li>
                <li className="flex items-start">
                  <ShieldCheckIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Business addresses receive priority scheduling
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Insurance and Liability
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
              All shipments are insured against loss and damage during transit. Insurance coverage varies by shipping method:
            </p>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
              <li>• Standard Ground: Up to $100 automatic coverage</li>
              <li>• Express shipping: Up to $500 automatic coverage</li>
              <li>• Next Day Air: Full value coverage included</li>
              <li>• Additional insurance available for high-value orders</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Shipping Questions?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Our shipping team is here to help
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 text-center">
              <PhoneIcon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Call Us
              </h3>
              <p className="text-blue-600 font-medium text-lg">
                (555) 123-4567
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Mon-Fri: 8AM-7PM EST
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 text-center">
              <DocumentTextIcon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Email Us
              </h3>
              <p className="text-blue-600 font-medium">
                shipping@autoparts.com
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Response within 24 hours
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 text-center">
              <TruckIcon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Track Orders
              </h3>
              <p className="text-blue-600 font-medium">
                Order Tracking
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Real-time delivery updates
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shipping;