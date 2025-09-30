import React from 'react';
import {
  WrenchScrewdriverIcon,
  TruckIcon,
  ShieldCheckIcon,
  ClockIcon,
  StarIcon,
  UsersIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  CheckCircleIcon,
  HeartIcon,
  LightBulbIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

const About = () => {
  const stats = [
    { label: 'Years in Business', value: '25+' },
    { label: 'Happy Customers', value: '50,000+' },
    { label: 'Parts in Stock', value: '100,000+' },
    { label: 'Expert Technicians', value: '50+' }
  ];

  const values = [
    {
      icon: ShieldCheckIcon,
      title: 'Quality Assurance',
      description: 'Every part undergoes rigorous quality testing to ensure it meets or exceeds OEM standards.'
    },
    {
      icon: ClockIcon,
      title: 'Fast Delivery',
      description: 'Same-day shipping on most orders placed before 2 PM, with free shipping on orders over $50.'
    },
    {
      icon: UsersIcon,
      title: 'Expert Support',
      description: 'Our certified technicians provide professional guidance to help you find the right parts.'
    },
    {
      icon: HeartIcon,
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We stand behind every part with comprehensive warranties.'
    }
  ];

  const teamMembers = [
    {
      name: 'Michael Rodriguez',
      role: 'Founder & CEO',
      image: '/images/team/michael.jpg',
      bio: '25+ years in automotive industry, ASE Master Technician',
      specialties: ['Business Strategy', 'Quality Control', 'Customer Relations']
    },
    {
      name: 'Sarah Johnson',
      role: 'Head of Operations',
      image: '/images/team/sarah.jpg',
      bio: 'Supply chain expert with 15 years experience in automotive parts distribution',
      specialties: ['Supply Chain', 'Inventory Management', 'Vendor Relations']
    },
    {
      name: 'David Chen',
      role: 'Technical Director',
      image: '/images/team/david.jpg',
      bio: 'Mechanical Engineer and ASE certified with expertise in engine diagnostics',
      specialties: ['Engine Systems', 'Diagnostics', 'Technical Training']
    },
    {
      name: 'Lisa Thompson',
      role: 'Customer Success Manager',
      image: '/images/team/lisa.jpg',
      bio: 'Dedicated to ensuring every customer has an exceptional experience',
      specialties: ['Customer Support', 'Order Management', 'Returns Processing']
    }
  ];

  const milestones = [
    {
      year: '1999',
      title: 'Company Founded',
      description: 'Started as a small family business in a garage, serving local mechanics and car enthusiasts.'
    },
    {
      year: '2005',
      title: 'First Warehouse',
      description: 'Opened our first 20,000 sq ft warehouse to meet growing demand and expand inventory.'
    },
    {
      year: '2012',
      title: 'Online Launch',
      description: 'Launched our e-commerce platform, making quality parts accessible nationwide.'
    },
    {
      year: '2018',
      title: 'Major Expansion',
      description: 'Expanded to 100,000 sq ft facility with automated inventory management systems.'
    },
    {
      year: '2023',
      title: 'AI Integration',
      description: 'Implemented AI-powered part matching and predictive inventory management.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About AutoParts Pro
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Your trusted partner for quality automobile parts since 1999. 
              We're passionate about keeping you on the road with reliable, 
              affordable parts and exceptional service.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                  <div className="text-blue-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              To provide automotive professionals and enthusiasts with the highest quality parts, 
              fastest delivery, and most knowledgeable support in the industry. We believe that 
              every vehicle deserves the best parts to keep it running safely and efficiently.
            </p>
            <div className="flex justify-center">
              <div className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold">
                Quality • Speed • Expertise • Trust
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core principles guide everything we do, from sourcing parts to serving customers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                  <value.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Company Story */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 1999 by Michael Rodriguez, a master technician with a passion for quality, 
                  AutoParts Pro began as a small family business serving local mechanics and car enthusiasts. 
                  What started in a modest garage has grown into one of the nation's most trusted sources 
                  for automotive parts.
                </p>
                <p>
                  Our journey has been driven by a simple philosophy: every vehicle owner deserves access 
                  to high-quality parts at fair prices, backed by expert knowledge and exceptional service. 
                  This commitment has earned us the trust of over 50,000 customers nationwide.
                </p>
                <p>
                  Today, we operate from a state-of-the-art 100,000 square foot facility, stocking over 
                  100,000 parts from leading manufacturers. Our team of certified technicians and customer 
                  service specialists work around the clock to ensure you get the right part, on time, 
                  every time.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <WrenchScrewdriverIcon className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Expert Installation</h3>
                <p className="text-sm text-gray-600">Professional installation guides and support</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <TruckIcon className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Fast Shipping</h3>
                <p className="text-sm text-gray-600">Same-day processing and quick delivery</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <ShieldCheckIcon className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Quality Guaranteed</h3>
                <p className="text-sm text-gray-600">All parts meet or exceed OEM standards</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <StarIcon className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">5-Star Service</h3>
                <p className="text-sm text-gray-600">Consistently rated excellent by customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Key milestones that have shaped AutoParts Pro into the company we are today.
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-blue-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                  
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The experts behind AutoParts Pro, dedicated to serving you with knowledge and passion.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="aspect-w-1 aspect-h-1 bg-gray-200">
                  <div className="w-full h-64 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                    <div className="text-white text-6xl font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
                  <div className="space-y-1">
                    {member.specialties.map((specialty, idx) => (
                      <span key={idx} className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mr-2">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose AutoParts Pro?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Here's what sets us apart from other automotive parts suppliers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
              <CheckCircleIcon className="h-12 w-12 text-green-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">OEM Quality Parts</h3>
              <p className="text-gray-600">
                All our parts meet or exceed Original Equipment Manufacturer standards, 
                ensuring perfect fit and long-lasting performance.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
              <LightBulbIcon className="h-12 w-12 text-yellow-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Guidance</h3>
              <p className="text-gray-600">
                Our ASE-certified technicians provide free technical support to help you 
                choose the right parts and installation guidance.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
              <AcademicCapIcon className="h-12 w-12 text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Educational Resources</h3>
              <p className="text-gray-600">
                Access our comprehensive library of installation guides, maintenance tips, 
                and troubleshooting resources.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Have questions? Our team is here to help you find the right parts for your vehicle.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="bg-blue-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <PhoneIcon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Phone Support</h3>
              <p className="text-blue-100 mb-2">Mon-Fri: 8AM-8PM EST</p>
              <p className="text-white font-medium">1-800-AUTO-PART</p>
            </div>
            
            <div>
              <div className="bg-blue-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <EnvelopeIcon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email Support</h3>
              <p className="text-blue-100 mb-2">24/7 Response</p>
              <p className="text-white font-medium">support@autoparts-pro.com</p>
            </div>
            
            <div>
              <div className="bg-blue-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPinIcon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Visit Our Warehouse</h3>
              <p className="text-blue-100 mb-2">Mon-Sat: 8AM-6PM EST</p>
              <p className="text-white font-medium">123 Auto Street<br />Car City, AC 12345</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;