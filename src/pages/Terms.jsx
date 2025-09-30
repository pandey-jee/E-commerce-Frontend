import React, { useState } from 'react';
import {
  DocumentTextIcon,
  UserIcon,
  ShoppingCartIcon,
  CreditCardIcon,
  TruckIcon,
  ExclamationTriangleIcon,
  ScaleIcon,
  PhoneIcon,
  GlobeAltIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

const Terms = () => {
  const [expandedSection, setExpandedSection] = useState(1);

  const sections = [
    {
      id: 1,
      title: 'Acceptance of Terms',
      icon: DocumentTextIcon,
      content: `By accessing and using our website and services, you accept and agree to be bound by these Terms of Service.

**Agreement to Terms:**
• These terms constitute a legally binding agreement between you and Auto Parts Company
• By using our services, you represent that you are at least 18 years old
• If you do not agree to these terms, you must not use our services
• We may modify these terms at any time with notice to users

**Scope of Services:**
• Online catalog of automotive parts and accessories
• E-commerce platform for purchasing auto parts
• Customer support and technical assistance
• Product information and compatibility guidance

**Modifications:**
• We reserve the right to modify these terms at any time
• Changes will be posted on this page with updated effective date
• Continued use after changes constitutes acceptance
• Material changes will be communicated via email when possible

**Jurisdiction:**
• These terms are governed by the laws of Michigan, United States
• Any disputes will be resolved in the courts of Wayne County, Michigan
• If any provision is found invalid, the remaining provisions remain in effect`
    },
    {
      id: 2,
      title: 'User Accounts',
      icon: UserIcon,
      content: `Account creation and management requirements for using our services.

**Account Registration:**
• You must provide accurate and complete registration information
• You are responsible for maintaining the security of your account
• You must notify us immediately of any unauthorized use
• One account per person; no shared accounts allowed

**Account Responsibilities:**
• Keep your login credentials confidential and secure
• Update your information when it changes
• Use your account only for lawful purposes
• Do not share your account with others

**Account Termination:**
• You may close your account at any time by contacting customer service
• We may suspend or terminate accounts for violation of these terms
• Upon termination, your right to use the service ceases immediately
• We may retain certain information as required by law

**Prohibited Activities:**
• Using false or misleading information during registration
• Creating multiple accounts to circumvent restrictions
• Using automated systems to create accounts
• Impersonating another person or entity

**Account Security:**
• Use strong, unique passwords for your account
• Enable two-factor authentication when available
• Log out from shared computers
• Report suspicious activity immediately`
    },
    {
      id: 3,
      title: 'Product Information',
      icon: ShoppingCartIcon,
      content: `Information about our products, pricing, and availability.

**Product Descriptions:**
• We strive to provide accurate product descriptions and specifications
• Product images are for illustration purposes and may not reflect exact appearance
• We reserve the right to correct errors in product information
• Compatibility information is provided as guidance only

**Pricing:**
• All prices are in US dollars unless otherwise specified
• Prices are subject to change without notice
• We reserve the right to correct pricing errors
• Special offers and promotions have terms and conditions

**Availability:**
• Product availability is subject to change
• We may discontinue products at any time
• Out-of-stock items may be backordered with your consent
• We will notify you of significant delays in shipping

**Product Quality:**
• All products are subject to manufacturer warranties where applicable
• We stand behind the quality of products we sell
• Defective products will be replaced or refunded according to our return policy
• Custom or special-order items may have different terms

**Compatibility:**
• Vehicle compatibility information is provided for guidance
• You are responsible for verifying compatibility with your vehicle
• We recommend consulting with a qualified mechanic when in doubt
• We are not liable for incorrect part selection`
    },
    {
      id: 4,
      title: 'Orders and Payment',
      icon: CreditCardIcon,
      content: `Terms governing orders, payments, and financial transactions.

**Order Process:**
• Orders are subject to acceptance and product availability
• We reserve the right to refuse or cancel orders
• Order confirmation does not guarantee acceptance
• We may require additional information before processing

**Payment Terms:**
• Payment is due at the time of order placement
• We accept major credit cards, PayPal, and other payment methods
• All payments are processed securely through encrypted systems
• You authorize us to charge your payment method for orders placed

**Pricing and Taxes:**
• Prices do not include applicable taxes, shipping, or handling fees
• Sales tax will be added where required by law
• International orders may be subject to customs duties and taxes
• Currency conversion rates may apply for international payments

**Order Changes and Cancellation:**
• Orders may be modified or canceled before shipping
• Contact customer service immediately to request changes
• Shipped orders cannot be modified but may be returned
• Custom orders may not be cancelable after production begins

**Payment Security:**
• We use industry-standard security measures for payment processing
• We do not store complete credit card information
• PCI DSS compliance ensures secure payment handling
• Report unauthorized charges immediately`
    },
    {
      id: 5,
      title: 'Shipping and Delivery',
      icon: TruckIcon,
      content: `Terms and conditions for shipping, delivery, and order fulfillment.

**Shipping Methods:**
• We offer various shipping options at different price points
• Shipping costs are calculated based on weight, size, and destination
• Express shipping options are available for urgent orders
• International shipping is available to select countries

**Delivery Times:**
• Estimated delivery times are provided at checkout
• Delivery times are estimates and not guaranteed
• Delays may occur due to weather, carrier issues, or other factors
• We will notify you of significant delays when possible

**Shipping Address:**
• You are responsible for providing accurate shipping addresses
• We are not responsible for packages shipped to incorrect addresses
• Address changes may not be possible once orders are processed
• PO Boxes may not be accepted for certain large items

**Risk of Loss:**
• Risk of loss transfers to you upon delivery to the carrier
• We recommend purchasing shipping insurance for valuable orders
• Report damaged or missing packages to the carrier and us immediately
• We will assist with claims but are not liable for carrier issues

**International Shipping:**
• International customers are responsible for customs duties and taxes
• Some products may be restricted from international shipping
• Delivery times for international orders may be significantly longer
• Return shipping costs for international orders are customer's responsibility

**Delivery Confirmation:**
• Signature confirmation may be required for high-value orders
• Adult signature may be required for certain products
• Delivery to secure location is available in some areas
• Photo confirmation of delivery may be provided by carriers`
    },
    {
      id: 6,
      title: 'Returns and Refunds',
      icon: ExclamationTriangleIcon,
      content: `Our policy for returns, refunds, and exchanges.

**Return Policy:**
• Most items may be returned within 30 days of delivery
• Items must be in original condition with all packaging
• Return authorization is required before sending items back
• Some items are not eligible for return (custom parts, electrical items, etc.)

**Return Process:**
• Contact customer service to initiate a return
• Provide order number and reason for return
• We will provide return shipping instructions and labels
• Pack items securely to prevent damage during return shipping

**Refund Terms:**
• Refunds will be processed to the original payment method
• Refunds typically process within 5-7 business days
• Original shipping costs are generally not refundable
• Return shipping costs may be deducted from refunds

**Exchanges:**
• Exchanges are available for defective or incorrect items
• We will arrange return shipping for our errors
• Exchanges for different products require separate return and new order
• Size or specification changes may incur additional costs

**Non-Returnable Items:**
• Custom or special-order parts
• Electrical items that have been installed
• Fluids, chemicals, and hazardous materials
• Items damaged by customer misuse

**Restocking Fees:**
• Some returns may be subject to restocking fees
• Special-order items typically have 20% restocking fee
• Opened packages may have restocking fees
• Large or heavy items may have additional handling fees`
    },
    {
      id: 7,
      title: 'Warranties and Disclaimers',
      icon: ShieldCheckIcon,
      content: `Warranty information and legal disclaimers for our products and services.

**Product Warranties:**
• Products carry manufacturer warranties where applicable
• We pass through manufacturer warranty terms to customers
• Warranty claims should be directed to manufacturers
• We assist with warranty claims but do not control warranty terms

**Service Warranty:**
• We warrant that our services will be provided with professional care
• Technical support is provided on a best-effort basis
• We do not guarantee compatibility of parts with specific vehicles
• Installation advice is for guidance only

**Disclaimer of Warranties:**
• Except as expressly stated, all products and services are provided "as is"
• We disclaim all implied warranties including merchantability and fitness
• We do not warrant that our website will be error-free or uninterrupted
• Third-party content and links are provided without warranty

**Limitation of Liability:**
• Our liability is limited to the purchase price of products or services
• We are not liable for indirect, incidental, or consequential damages
• This includes lost profits, vehicle damage, or personal injury
• Some jurisdictions do not allow liability limitations

**Indemnification:**
• You agree to indemnify us against claims arising from your use of our services
• This includes claims related to product installation or use
• You are responsible for ensuring proper installation and use
• Professional installation is recommended for complex parts

**Force Majeure:**
• We are not liable for delays or failures due to circumstances beyond our control
• This includes natural disasters, government actions, labor disputes, etc.
• We will make reasonable efforts to minimize impact of such events
• Extended force majeure events may result in order cancellation`
    },
    {
      id: 8,
      title: 'Intellectual Property',
      icon: GlobeAltIcon,
      content: `Rights and restrictions regarding intellectual property and content.

**Our Intellectual Property:**
• Our website, content, and services are protected by intellectual property laws
• This includes trademarks, copyrights, trade secrets, and proprietary information
• You may not copy, modify, or create derivative works without permission
• Commercial use of our content is prohibited without license

**User Content:**
• You retain ownership of content you submit (reviews, photos, etc.)
• You grant us license to use your content in connection with our services
• You represent that you have rights to any content you submit
• We may remove user content at any time for any reason

**Third-Party Content:**
• Our website may contain content owned by third parties
• We respect intellectual property rights of others
• Report copyright infringement using our DMCA procedures
• We will remove infringing content when properly notified

**Trademark Usage:**
• Our trademarks and logos may not be used without permission
• Third-party trademarks are used for identification purposes only
• We claim no ownership of third-party trademarks
• Product names and brands belong to their respective owners

**Copyright Policy:**
• We comply with the Digital Millennium Copyright Act (DMCA)
• Copyright holders may request removal of infringing content
• We will remove content upon valid DMCA notice
• Counter-notices may be filed if content was removed in error

**License to Use Website:**
• You are granted limited license to use our website for personal use
• This license does not include rights to reproduce or distribute content
• Commercial use requires separate agreement
• License terminates if you violate these terms`
    },
    {
      id: 9,
      title: 'Privacy and Data',
      icon: ScaleIcon,
      content: `How we handle your personal information and privacy.

**Privacy Policy:**
• Our privacy practices are detailed in our Privacy Policy
• By using our services, you consent to our privacy practices
• We collect information necessary to provide our services
• We protect your information using industry-standard security measures

**Data Collection:**
• We collect information you provide and usage information
• This includes personal information, vehicle information, and preferences
• We use cookies and similar technologies to enhance your experience
• You can control cookie settings through your browser

**Data Use:**
• We use your information to provide services and improve our offerings
• This includes processing orders, providing support, and marketing
• We may share information with service providers and as required by law
• We do not sell your personal information to third parties

**Data Security:**
• We implement technical and administrative safeguards to protect your data
• This includes encryption, access controls, and regular security audits
• While we strive to protect your information, no system is completely secure
• Report security concerns to our security team immediately

**Your Rights:**
• You have rights regarding your personal information
• This may include access, correction, deletion, and portability rights
• Contact our privacy team to exercise your rights
• We will respond to requests within required timeframes

**International Users:**
• Users outside the US may have additional privacy rights
• We comply with applicable international privacy laws
• Data may be transferred internationally for processing
• Appropriate safeguards are used for international transfers`
    },
    {
      id: 10,
      title: 'Dispute Resolution',
      icon: ScaleIcon,
      content: `Procedures for resolving disputes and legal matters.

**Informal Resolution:**
• We encourage resolving disputes through direct communication
• Contact our customer service team to discuss concerns
• Most issues can be resolved through good-faith discussion
• Document your communications for reference

**Formal Complaints:**
• If informal resolution fails, you may file a formal complaint
• Provide detailed information about the dispute
• We will investigate and respond within a reasonable time
• You may escalate to management if not satisfied with initial response

**Arbitration:**
• Disputes may be resolved through binding arbitration
• Arbitration is conducted under American Arbitration Association rules
• Arbitration takes place in Wayne County, Michigan
• Each party bears their own costs unless otherwise awarded

**Class Action Waiver:**
• You agree to resolve disputes individually, not as part of class actions
• This includes class arbitrations and representative actions
• You may opt out of this waiver within 30 days of account creation
• Opt-out must be in writing and sent to our legal department

**Governing Law:**
• These terms are governed by Michigan state law and US federal law
• Any court proceedings take place in Wayne County, Michigan
• You consent to jurisdiction of Michigan courts
• We may seek injunctive relief in any court of competent jurisdiction

**Limitation Period:**
• Claims must be brought within one year of when the claim arose
• This applies to all claims regardless of type
• Failure to bring timely claims waives your right to pursue them
• This limitation period is shorter than some state statutes of limitations`
    }
  ];

  const keyPoints = [
    {
      icon: UserIcon,
      title: 'Account Responsibility',
      description: 'You are responsible for your account security and accurate information.'
    },
    {
      icon: ShoppingCartIcon,
      title: 'Order Terms',
      description: 'Orders are subject to acceptance, availability, and our return policy.'
    },
    {
      icon: CreditCardIcon,
      title: 'Payment Security',
      description: 'We use secure payment processing with industry-standard encryption.'
    },
    {
      icon: TruckIcon,
      title: 'Shipping Policy',
      description: 'Shipping terms, delivery times, and risk of loss transfer upon shipment.'
    },
    {
      icon: ExclamationTriangleIcon,
      title: 'Returns & Refunds',
      description: '30-day return policy with some restrictions on certain products.'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Limited Warranty',
      description: 'Products carry manufacturer warranties; service provided as-is.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-slate-600 to-slate-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <DocumentTextIcon className="h-16 w-16 text-slate-200 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Terms of Service
          </h1>
          <p className="text-xl text-slate-100 max-w-3xl mx-auto mb-4">
            These terms govern your use of our website and services. Please read them carefully.
          </p>
          <p className="text-slate-200">
            Last updated: December 2024 | Effective Date: December 2024
          </p>
        </div>
      </section>

      {/* Key Points Summary */}
      <section className="py-12 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Terms Summary
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Key points you should know about our terms of service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyPoints.map((point, index) => (
              <div 
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <point.icon className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {point.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Terms Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {sections.map((section) => (
              <div 
                key={section.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
              >
                <div 
                  className="p-6 cursor-pointer border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                  onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <section.icon className="h-6 w-6 text-slate-600 mr-3" />
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {section.id}. {section.title}
                      </h2>
                    </div>
                    <div className={`transform transition-transform ${expandedSection === section.id ? 'rotate-180' : ''}`}>
                      <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                {expandedSection === section.id && (
                  <div className="p-6">
                    <div className="prose dark:prose-invert max-w-none">
                      {section.content.split('\n\n').map((paragraph, index) => (
                        <div key={index} className="mb-4">
                          {paragraph.startsWith('**') ? (
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                {paragraph.replace(/\*\*/g, '')}
                              </h3>
                            </div>
                          ) : paragraph.startsWith('•') ? (
                            <ul className="list-disc pl-6 space-y-1 text-gray-600 dark:text-gray-300">
                              {paragraph.split('\n').map((item, itemIndex) => (
                                <li key={itemIndex}>{item.replace('• ', '')}</li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                              {paragraph}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-12 bg-yellow-50 dark:bg-yellow-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 border-l-4 border-yellow-400">
            <div className="flex items-start">
              <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600 mr-4 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Important Legal Notice
                </h3>
                <div className="text-gray-600 dark:text-gray-300 space-y-2">
                  <p>
                    <strong>Binding Agreement:</strong> By using our services, you agree to these terms. 
                    If you do not agree, you must not use our services.
                  </p>
                  <p>
                    <strong>Changes to Terms:</strong> We may modify these terms at any time. 
                    Continued use after changes constitutes acceptance.
                  </p>
                  <p>
                    <strong>Professional Installation:</strong> We strongly recommend professional 
                    installation of automotive parts to ensure safety and proper function.
                  </p>
                  <p>
                    <strong>Liability Limitation:</strong> Our liability is limited as described in 
                    these terms. We are not responsible for vehicle damage or personal injury.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Legal Questions?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Contact our legal team for questions about these terms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 text-center">
              <PhoneIcon className="h-8 w-8 text-slate-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Legal Department
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                For terms and legal questions
              </p>
              <a 
                href="mailto:legal@autoparts.com"
                className="text-slate-600 hover:text-slate-700 font-medium"
              >
                legal@autoparts.com
              </a>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 text-center">
              <DocumentTextIcon className="h-8 w-8 text-slate-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Mailing Address
              </h3>
              <div className="text-gray-600 dark:text-gray-300 text-sm">
                <p>Auto Parts Company</p>
                <p>Legal Department</p>
                <p>123 Auto Parts Avenue</p>
                <p>Detroit, MI 48201</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="py-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-300 mb-2">
            These terms of service were last updated on December 2024.
          </p>
          <p className="text-sm text-gray-400">
            © 2024 Auto Parts Company. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Terms;