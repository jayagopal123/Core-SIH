import React, { useState } from 'react';

// Custom SVG Icons
const CheckCircleIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const LeafIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l14 9-9 5-5-9z M5 3l5 5L3 16l8-5-6-8z" />
  </svg>
);

const TargetIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
  </svg>
);

const CogIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ArrowRightIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const QuoteIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const Bars3Icon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const XMarkIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const AboutPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const coreValues = [
    {
      icon: <LeafIcon className="w-6 h-6" />,
      title: "Sustainability",
      description: "Reducing carbon footprint while maximizing operational efficiency through intelligent energy management.",
      bgColor: "bg-green-500",
      iconBg: "bg-green-50"
    },
    {
      icon: <TargetIcon className="w-6 h-6" />,
      title: "Precision",
      description: "Advanced AI algorithms deliver precise optimization recommendations for maximum ROI.",
      bgColor: "bg-[#003366]",
      iconBg: "bg-blue-50"
    },
    {
      icon: <CogIcon className="w-6 h-6" />,
      title: "Reliability",
      description: "Enterprise-grade platform built for 24/7 operations with 99.9% uptime guarantee.",
      bgColor: "bg-green-500",
      iconBg: "bg-green-50"
    }
  ];

  const companyLogos = ['N', 'V', 'RT', 'B', 'G', 'AA'];

  const achievements = [
    {
      number: "15+",
      title: "Global Mining Partners",
      description: "Leading mining companies worldwide",
      bgColor: "bg-green-50",
      textColor: "text-green-600"
    },
    {
      number: "$2.1B",
      title: "Energy Savings Generated",
      description: "Cumulative cost reductions achieved",
      bgColor: "bg-blue-50",
      textColor: "text-[#003366]"
    },
    {
      number: "45%",
      title: "Average Energy Reduction",
      description: "Typical improvement across operations",
      bgColor: "bg-green-50",
      textColor: "text-green-600"
    }
  ];

  const trustedCompanies = ['NMDC', 'VALE', 'RIO', 'BHP'];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-green-400 rounded-lg flex items-center justify-center">
                  <CheckCircleIcon className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-[#003366]">CORE</h1>
              </div>
              <div className="hidden md:block ml-10">
                <div className="flex items-baseline space-x-8">
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Home</a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Dashboard</a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Optimization</a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Reports</a>
                  <a href="#" className="text-[#003366] px-3 py-2 text-sm font-medium border-b-2 border-[#003366]">About</a>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <button className="border border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                Get Started
              </button>
            </div>
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-500 hover:text-gray-700"
              >
                {isMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
              <a href="#" className="text-gray-500 block px-3 py-2 text-base font-medium">Home</a>
              <a href="#" className="text-gray-500 block px-3 py-2 text-base font-medium">Dashboard</a>
              <a href="#" className="text-gray-500 block px-3 py-2 text-base font-medium">Optimization</a>
              <a href="#" className="text-gray-500 block px-3 py-2 text-base font-medium">Reports</a>
              <a href="#" className="text-[#003366] block px-3 py-2 text-base font-medium">About</a>
              <button className="w-full text-left border border-[#003366] text-[#003366] px-3 py-2 text-base font-medium rounded-md mt-2">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-normal text-[#003366] mb-6">
            Pioneering Sustainable Mining
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Leading the future of sustainable mining through AI-powered energy optimization. 
            Trusted by industry leaders worldwide.
          </p>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((value, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className={`w-16 h-16 ${value.bgColor} rounded-full flex items-center justify-center mx-auto mb-6`}>
                <div className="text-white">
                  {value.icon}
                </div>
              </div>
              <h3 className="text-2xl font-normal text-[#003366] mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-normal text-green-600 mb-6">
              Proven Stability in Mining
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Join industry leaders who trust CORE to drive sustainable growth and operational 
              excellence in their mining operations.
            </p>
          </div>

          {/* Industry Leaders */}
          <div className="text-center mb-16">
            <h3 className="text-2xl font-normal text-[#003366] mb-8">
              Trusted by Industry Leaders
            </h3>
            <div className="flex justify-center items-center space-x-6 flex-wrap gap-4">
              {companyLogos.map((logo, index) => (
                <div key={index} className="w-20 h-20 bg-gray-300 bg-opacity-50 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 text-xl font-normal">{logo}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Main Testimonial */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="bg-gradient-to-br from-gray-200 to-white rounded-2xl p-12 shadow-lg">
              <div className="text-center mb-8">
                <QuoteIcon className="w-12 h-12 text-green-600 mx-auto mb-6 opacity-60" />
                <blockquote className="text-xl md:text-2xl italic text-gray-600 leading-relaxed">
                  "CORE transformed our operations, delivering 30% energy savings while maintaining 
                  production targets. The AI-driven insights have been game-changing for our 
                  sustainability goals."
                </blockquote>
              </div>
              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-green-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">JS</span>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">John Smith</p>
                  <p className="text-gray-600">Chief Operations Officer</p>
                  <p className="text-gray-500 text-sm">Global Mining Corp</p>
                </div>
              </div>
            </div>
          </div>

          {/* Achievement Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 ${achievement.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className={`${achievement.textColor} text-xl font-semibold`}>
                    {achievement.number}
                  </span>
                </div>
                <h4 className="text-lg font-medium text-gray-600 mb-2">{achievement.title}</h4>
                <p className="text-sm text-gray-500">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-[#003366] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Impact Numbers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="text-4xl font-normal text-white mb-2">50%</div>
              <div className="text-white text-opacity-80">Energy Savings</div>
            </div>
            <div>
              <div className="text-4xl font-normal text-white mb-2">30%</div>
              <div className="text-white text-opacity-80">Cost Reduction</div>
            </div>
            <div>
              <div className="text-4xl font-normal text-white mb-2">25%</div>
              <div className="text-white text-opacity-80">Emissions Cut</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-medium shadow-lg hover:shadow-xl transition-shadow flex items-center space-x-2">
              <span>Sign Up Free</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-green-600 transition-colors">
              Schedule Demo Call
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="border-t border-white border-opacity-20 pt-8">
            <p className="text-white text-opacity-70 text-sm mb-4">
              Trusted by 15+ global mining companies
            </p>
            <div className="flex justify-center items-center space-x-4 opacity-60">
              {trustedCompanies.map((company, index) => (
                <div key={index} className="bg-white bg-opacity-20 px-3 py-1 rounded text-white text-xs">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
