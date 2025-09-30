import React, { useState } from 'react';
import {
  ArrowLeftOnRectangleIcon,
  ClockIcon,
  CreditCardIcon,
  TruckIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  DocumentTextIcon,
  PhoneIcon,
  ShieldCheckIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

const Returns = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);

  const returnSteps = [
    {
      step: 1,
      title: 'Contact Us',
      description: 'Call customer service at (555) 123-4567 or email returns@autoparts.com',
      icon: PhoneIcon,
      details: 'Have your order number and reason for return ready'
    },
    {
      step: 2,
      title: 'Get Authorization',
      description: 'Receive your Return Authorization (RA) number via email',
      icon: DocumentTextIcon,
      details: 'Include RA number on all return packages'
    },
    {
      step: 3,
      title: 'Package Items',
      description: 'Pack items securely in original packaging when possible',
      icon: TruckIcon,
      details: 'Include all accessories, manuals, and documentation'
    },
    {
      step: 4,
      title: 'Ship Return',
      description: 'Use provided return label or ship to our return center',
      icon: ArrowLeftOnRectangleIcon,
      details: 'Track your return shipment for confirmation'
    },
    {
      step: 5,
      title: 'Get Refund',
      description: 'Receive refund within 5-7 business days after we receive your return',
      icon: CreditCardIcon,
      details: 'Refund processed to original payment method'
    }
  ];

  const returnCategories = [
    {
      category: 'Standard Returns',
      icon: CheckCircleIcon,
      timeframe: '30 days',
      conditions: [
        'Items in original condition',
        'Original packaging preferred',
        'All accessories included',
        'No signs of installation or use'
      ],
      refund: 'Full refund minus return shipping',
      color: 'green'
    },
    {
      category: 'Defective Items',
      icon: ShieldCheckIcon,
      timeframe: '90 days',
      conditions: [
        'Manufacturing defects covered',
        'Proof of defect required',
        'Photos may be requested',
        'Warranty claim preferred when applicable'
      ],
      refund: 'Full refund including return shipping',
      color: 'blue'
    },
    {
      category: 'Wrong Item Sent',
      icon: ExclamationTriangleIcon,
      timeframe: '30 days',
      conditions: [
        'Our shipping error',
        'Immediate replacement available',
        'Keep incorrect item until replacement arrives',
        'Return shipping covered by us'
      ],
      refund: 'Exchange or full refund',
      color: 'yellow'
    },
    {
      category: 'Non-Returnable',
      icon: XCircleIcon,
      timeframe: 'N/A',
      conditions: [
        'Custom or special-order parts',
        'Electrical items after installation',
        'Fluids and chemicals',
        'Items damaged by misuse'
      ],
      refund: 'No returns accepted',
      color: 'red'
    }
  ];

  const faqs = [
    {
      question: 'How long do I have to return an item?',
      answer: 'Most items can be returned within 30 days of delivery. Defective items have a 90-day return window. Custom or special-order items cannot be returned unless defective.'
    },
    {
      question: 'Do I need to pay for return shipping?',
      answer: 'For standard returns, customers pay return shipping costs. For defective items or our shipping errors, we cover return shipping costs.'
    },
    {
      question: 'Can I return an item without the original packaging?',
      answer: 'Original packaging is preferred but not always required. Items must be in resaleable condition. Some items may be subject to restocking fees without original packaging.'
    },
    {
      question: 'How long does it take to get my refund?',
      answer: 'Refunds are processed within 5-7 business days after we receive and inspect your return. Credit card refunds may take additional time to appear on your statement.'
    },
    {
      question: 'Can I exchange an item for a different part?',
      answer: 'We handle exchanges as separate return and new order transactions. Return the original item and place a new order for the replacement part.'
    },
    {
      question: 'What if my item breaks after installation?',
      answer: 'Installed items may be covered under manufacturer warranty rather than our return policy. Contact us to determine if warranty claim or return is appropriate.'
    },
    {
      question: 'Can I return special-order or custom parts?',
      answer: 'Special-order and custom parts cannot be returned unless they are defective or we sent the wrong item. These items are made specifically for your order.'
    },
    {
      question: 'What if I ordered the wrong part?',
      answer: 'If you ordered the wrong part, you can return it within 30 days in original condition. Return shipping costs and possible restocking fees may apply.'
    }
  ];

  const colorClasses = {
    green: 'border-green-200 bg-green-50 dark:bg-green-900/20',
    blue: 'border-blue-200 bg-blue-50 dark:bg-blue-900/20',
    yellow: 'border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20',
    red: 'border-red-200 bg-red-50 dark:bg-red-900/20'
  };

  const iconColorClasses = {
    green: 'text-green-600',
    blue: 'text-blue-600',
    yellow: 'text-yellow-600',
    red: 'text-red-600'
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-emerald-600 to-emerald-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ArrowLeftOnRectangleIcon className="h-16 w-16 text-emerald-200 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Returns & Refunds
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto mb-4">
            Easy returns and hassle-free refunds. We stand behind the quality of our products.
          </p>
          <div className="flex items-center justify-center space-x-6 text-emerald-200">
            <div className="flex items-center">
              <ClockIcon className="h-5 w-5 mr-2" />
              <span>30-Day Returns</span>
            </div>
            <div className="flex items-center">
              <CheckCircleIcon className="h-5 w-5 mr-2" />
              <span>Easy Process</span>
            </div>
            <div className="flex items-center">
              <CreditCardIcon className="h-5 w-5 mr-2" />
              <span>Fast Refunds</span>
            </div>
          </div>
        </div>
      </section>

      {/* Return Process Steps */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              How to Return an Item
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Follow these simple steps to return your purchase
            </p>
          </div>

          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-700 hidden lg:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {returnSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="text-center">
                    <div className="relative z-10 mx-auto w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mb-4">
                      <step.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Step {step.step}: {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                      {step.description}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {step.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Return Categories */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Return Categories
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Different return types have different policies and timeframes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {returnCategories.map((category, index) => (
              <div 
                key={index}
                className={`rounded-xl p-6 border-2 ${colorClasses[category.color]}`}
              >
                <div className="flex items-start mb-4">
                  <category.icon className={`h-8 w-8 ${iconColorClasses[category.color]} mr-3 flex-shrink-0`} />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                      {category.category}
                    </h3>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                      Return window: {category.timeframe}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Conditions:</h4>
                  <ul className="space-y-1">
                    {category.conditions.map((condition, condIndex) => (
                      <li key={condIndex} className="text-sm text-gray-600 dark:text-gray-300 flex items-start">
                        <span className="inline-block w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                        {condition}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Refund: <span className="text-gray-600 dark:text-gray-300">{category.refund}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Restocking Fees */}
      <section className="py-12 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-700 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Restocking Fees
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Items Subject to Restocking Fees:
                </h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Special-order parts (20% fee)
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Items without original packaging (15% fee)
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Large or heavy items (handling fee may apply)
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Items returned after 14 days (10% fee)
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  No Restocking Fee:
                </h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Defective or damaged items
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Wrong item shipped by us
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Items returned with original packaging
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Returns within 14 days in new condition
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Common questions about returns and refunds
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
              >
                <div 
                  className="p-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {faq.question}
                    </h3>
                    <div className={`transform transition-transform ${expandedFaq === index ? 'rotate-180' : ''}`}>
                      <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                {expandedFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 bg-emerald-50 dark:bg-emerald-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Need Help with a Return?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Our customer service team is here to help
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
              <PhoneIcon className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Call Us
              </h3>
              <p className="text-emerald-600 font-medium text-lg">
                (555) 123-4567
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Mon-Fri: 8AM-7PM EST
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
              <DocumentTextIcon className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Email Us
              </h3>
              <p className="text-emerald-600 font-medium">
                returns@autoparts.com
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Response within 24 hours
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
              <TruckIcon className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Return Address
              </h3>
              <div className="text-gray-600 dark:text-gray-300 text-sm">
                <p>Auto Parts Returns</p>
                <p>456 Return Center Dr</p>
                <p>Detroit, MI 48202</p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              <strong>Important:</strong> Always get a Return Authorization (RA) number before shipping any returns.
            </p>
            <div className="inline-flex items-center bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 px-4 py-2 rounded-lg text-sm">
              <ExclamationTriangleIcon className="h-4 w-4 mr-2" />
              Returns without RA numbers may be delayed or refused
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Returns;