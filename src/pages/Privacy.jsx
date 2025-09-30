import React, { useState } from 'react';
import {
  ShieldCheckIcon,
  EyeIcon,
  CogIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  GlobeAltIcon,
  UserGroupIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline';

const Privacy = () => {
  const [expandedSection, setExpandedSection] = useState(1);

  const sections = [
    {
      id: 1,
      title: 'Information We Collect',
      icon: DocumentTextIcon,
      content: `We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support.

**Personal Information:**
• Name, email address, phone number
• Billing and shipping addresses
• Payment information (processed securely through our payment providers)
• Vehicle information (make, model, year) to help recommend compatible parts
• Account preferences and communication settings

**Automatically Collected Information:**
• Device information (IP address, browser type, operating system)
• Usage data (pages visited, time spent, features used)
• Location information (general geographic area, not precise location)
• Cookies and similar tracking technologies

**Information from Third Parties:**
• Social media platforms (if you choose to log in through social media)
• Payment processors and fraud prevention services
• Shipping and logistics partners
• Marketing and analytics partners`
    },
    {
      id: 2,
      title: 'How We Use Your Information',
      icon: CogIcon,
      content: `We use the information we collect for legitimate business purposes, including:

**Service Delivery:**
• Processing and fulfilling orders
• Managing your account and preferences
• Providing customer support and technical assistance
• Facilitating returns, exchanges, and warranty claims

**Communication:**
• Sending order confirmations and shipping notifications
• Providing important account or service updates
• Responding to your inquiries and requests
• Marketing communications (with your consent)

**Business Operations:**
• Analyzing website usage and improving our services
• Preventing fraud and ensuring security
• Complying with legal obligations
• Conducting research and analytics

**Personalization:**
• Recommending products based on your vehicle and purchase history
• Customizing your shopping experience
• Showing relevant content and advertisements`
    },
    {
      id: 3,
      title: 'Information Sharing',
      icon: UserGroupIcon,
      content: `We do not sell your personal information. We may share your information in these circumstances:

**Service Providers:**
• Payment processors (Stripe, PayPal) to handle transactions
• Shipping companies to deliver your orders
• Cloud hosting providers to store data securely
• Customer service platforms to provide support
• Analytics providers to understand website usage

**Business Transfers:**
• In connection with mergers, acquisitions, or asset sales
• During bankruptcy or similar proceedings
• To successors or assigns of our business

**Legal Requirements:**
• To comply with applicable laws and regulations
• To respond to legal process or government requests
• To protect our rights, property, or safety
• To prevent fraud or other illegal activities

**With Your Consent:**
• When you explicitly agree to share information
• For marketing partnerships (opt-in only)
• For product reviews and testimonials`
    },
    {
      id: 4,
      title: 'Data Security',
      icon: LockClosedIcon,
      content: `We implement comprehensive security measures to protect your information:

**Technical Safeguards:**
• SSL/TLS encryption for data transmission
• Secure servers with regular security updates
• Firewalls and intrusion detection systems
• Regular security audits and vulnerability assessments

**Administrative Safeguards:**
• Limited access to personal information on a need-to-know basis
• Employee training on privacy and security practices
• Background checks for employees with access to sensitive data
• Regular review of access controls and permissions

**Physical Safeguards:**
• Secure data centers with restricted access
• Environmental controls and monitoring
• Backup systems and disaster recovery plans
• Secure disposal of hardware and storage media

**Payment Security:**
• PCI DSS compliance for payment processing
• Tokenization of payment information
• Fraud detection and prevention systems
• Secure payment gateways with industry-standard encryption

While we use industry-standard security measures, no method of transmission over the internet or electronic storage is 100% secure.`
    },
    {
      id: 5,
      title: 'Cookies and Tracking',
      icon: EyeIcon,
      content: `We use cookies and similar technologies to enhance your experience:

**Essential Cookies:**
• Required for basic website functionality
• Shopping cart and checkout processes
• User authentication and security
• Cannot be disabled without affecting site functionality

**Performance Cookies:**
• Analytics and usage tracking
• Website performance monitoring
• Error reporting and debugging
• Help us improve our services

**Marketing Cookies:**
• Personalized advertisements
• Social media integration
• Email marketing optimization
• Third-party advertising networks

**Your Cookie Choices:**
• Most browsers allow you to control cookies through settings
• You can delete existing cookies and block future ones
• Some website features may not work if you block cookies
• Use our cookie preference center to manage your choices

**Third-Party Services:**
• Google Analytics for website analytics
• Facebook Pixel for advertising
• Payment processor cookies for secure transactions
• Social media plugins for sharing features`
    },
    {
      id: 6,
      title: 'Your Rights and Choices',
      icon: ShieldCheckIcon,
      content: `You have several rights regarding your personal information:

**Access and Portability:**
• Request a copy of your personal information
• Download your data in a machine-readable format
• Receive information about how we process your data
• Contact us to exercise these rights

**Correction and Updates:**
• Update your account information at any time
• Request correction of inaccurate information
• Modify your communication preferences
• Change your password and security settings

**Deletion and Restriction:**
• Request deletion of your personal information
• Restrict processing in certain circumstances
• Object to processing for marketing purposes
• Withdraw consent where processing is based on consent

**Marketing Communications:**
• Unsubscribe from marketing emails using the link provided
• Opt out of SMS marketing by replying STOP
• Adjust notification preferences in your account settings
• Contact customer support to update preferences

**California Privacy Rights (CCPA):**
• Right to know what personal information is collected
• Right to delete personal information
• Right to opt-out of the sale of personal information
• Right to non-discrimination for exercising privacy rights`
    },
    {
      id: 7,
      title: 'Data Retention',
      icon: GlobeAltIcon,
      content: `We retain your information only as long as necessary:

**Account Information:**
• Retained while your account is active
• Deleted within 30 days of account closure (unless legal obligations require longer retention)
• Some information may be retained for legitimate business purposes

**Transaction Data:**
• Order history retained for 7 years for tax and warranty purposes
• Payment information deleted after transaction completion (tokens may be retained for recurring payments)
• Shipping information retained for warranty and customer service

**Marketing Data:**
• Retained until you unsubscribe or withdraw consent
• Anonymous analytics data may be retained longer
• Inactive contacts removed from marketing lists after 2 years

**Legal Requirements:**
• Some data must be retained to comply with applicable laws
• Financial records retained per tax regulations
• Security logs may be retained for fraud prevention

**Data Minimization:**
• We regularly review and delete unnecessary data
• Automated processes remove outdated information
• Manual reviews ensure compliance with retention policies`
    },
    {
      id: 8,
      title: 'International Transfers',
      icon: GlobeAltIcon,
      content: `We operate globally and may transfer data internationally:

**Transfer Mechanisms:**
• Standard Contractual Clauses approved by regulatory authorities
• Adequacy decisions where available
• Appropriate safeguards for international transfers
• Regular review of transfer arrangements

**Data Processing Locations:**
• Primary data centers in the United States
• Cloud services may process data globally
• Customer support may be provided from multiple locations
• Payment processing through global payment networks

**European Users:**
• We comply with GDPR requirements for EU residents
• Appropriate safeguards for transfers outside the EU
• You can contact our Data Protection Officer with questions
• Right to lodge complaints with supervisory authorities

**Other Jurisdictions:**
• We comply with applicable privacy laws in countries where we operate
• Local data protection requirements are respected
• Regular compliance reviews and updates to our practices`
    },
    {
      id: 9,
      title: 'Children\'s Privacy',
      icon: ExclamationTriangleIcon,
      content: `We are committed to protecting children's privacy:

**Age Restrictions:**
• Our services are not intended for children under 13
• We do not knowingly collect information from children under 13
• Parents should supervise children's online activities
• Age verification may be required for certain services

**Parental Controls:**
• Parents can contact us to review information collected from their children
• Request deletion of children's information
• Prevent further collection of children's information
• Access account settings to manage privacy controls

**Educational Use:**
• Any educational content is designed for general audiences
• No targeted advertising to children
• No collection of more information than necessary
• Compliance with applicable children's privacy laws

**If We Learn of Children's Information:**
• We will delete information from children under 13
• Parents will be notified if possible
• Account access may be suspended
• Compliance measures will be reviewed and updated`
    }
  ];

  const quickLinks = [
    { title: 'Contact Privacy Team', email: 'privacy@autoparts.com' },
    { title: 'Data Protection Officer', email: 'dpo@autoparts.com' },
    { title: 'Security Team', email: 'security@autoparts.com' },
    { title: 'Customer Support', email: 'support@autoparts.com' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShieldCheckIcon className="h-16 w-16 text-blue-200 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-4">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <p className="text-blue-200">
            Last updated: December 2024
          </p>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="py-12 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Privacy at a Glance
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  What We Collect
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Personal information you provide, usage data, and technical information to provide our services.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  How We Use It
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  To process orders, provide support, improve our services, and communicate with you.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Your Control
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Access, update, delete your information, and control marketing communications.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Data Security
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Industry-standard encryption, secure servers, and comprehensive security measures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {sections.map((section) => (
              <div 
                key={section.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
              >
                <div 
                  className="p-6 cursor-pointer border-b border-gray-200 dark:border-gray-700"
                  onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <section.icon className="h-6 w-6 text-blue-600 mr-3" />
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {section.title}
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

      {/* Contact Information */}
      <section className="py-12 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Privacy Questions?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Contact our privacy team for any questions or concerns
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quickLinks.map((link, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-gray-700 rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {link.title}
                </h3>
                <a 
                  href={`mailto:${link.email}`}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  {link.email}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <div className="bg-white dark:bg-gray-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Mailing Address
              </h3>
              <div className="text-gray-600 dark:text-gray-300">
                <p>Auto Parts Company</p>
                <p>Privacy Department</p>
                <p>123 Auto Parts Avenue</p>
                <p>Detroit, MI 48201</p>
                <p>United States</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Notice */}
      <section className="py-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-300 mb-4">
            This privacy policy may be updated from time to time. We will notify you of any material changes 
            by email or through our website.
          </p>
          <p className="text-sm text-gray-400">
            © 2024 Auto Parts Company. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Privacy;