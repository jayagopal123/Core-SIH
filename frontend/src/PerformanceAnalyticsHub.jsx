import React, { useState } from 'react';

// Custom SVG Icons
const TrendingUpIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const BarChart3Icon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3v18h18M18 17V9M13 17V5M8 17v-3" />
  </svg>
);

const FileTextIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const DownloadIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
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

const PerformanceAnalyticsHub = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Performance data
  const performanceData = [
    {
      period: 'January 2024',
      energySaved: '12.5%',
      costReduction: '₹142K',
      carbonReduced: '0.8M kg',
      efficiency: '89%'
    },
    {
      period: 'February 2024',
      energySaved: '15.2%',
      costReduction: '₹167K',
      carbonReduced: '1.1M kg',
      efficiency: '92%'
    },
    {
      period: 'March 2024',
      energySaved: '18.7%',
      costReduction: '₹203K',
      carbonReduced: '1.4M kg',
      efficiency: '94%'
    },
    {
      period: 'April 2024',
      energySaved: '22.1%',
      costReduction: '₹241K',
      carbonReduced: '1.7M kg',
      efficiency: '96%'
    }
  ];

  const trendData = [
    {
      month: 'Jan 2024',
      energy: 87,
      cost: 78,
      emissions: 92
    },
    {
      month: 'Feb 2024',
      energy: 89,
      cost: 82,
      emissions: 85
    },
    {
      month: 'Mar 2024',
      energy: 92,
      cost: 88,
      emissions: 78
    },
    {
      month: 'Apr 2024',
      energy: 96,
      cost: 94,
      emissions: 72
    }
  ];

  const reportCategories = [
    {
      title: 'Energy Performance',
      description: 'Comprehensive analysis of energy consumption patterns and optimization results',
      icon: <TrendingUpIcon className="w-6 h-6" />,
      color: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      title: 'Operational Analytics',
      description: 'Equipment performance, uptime statistics, and maintenance insights',
      icon: <BarChart3Icon className="w-6 h-6" />,
      color: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Sustainability Report',
      description: 'Environmental impact metrics, carbon footprint analysis, and compliance data',
      icon: <FileTextIcon className="w-6 h-6" />,
      color: 'bg-green-50',
      iconColor: 'text-green-600'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-green-400 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">C</span>
                </div>
                <h1 className="text-xl font-bold text-[#003366]">CORE</h1>
              </div>
              <div className="hidden md:block ml-10">
                <div className="flex items-baseline space-x-8">
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Home</a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Dashboard</a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Optimization</a>
                  <a href="#" className="text-green-600 px-3 py-2 text-sm font-medium border-b-2 border-green-600">Reports</a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">About</a>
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
              <a href="#" className="text-green-600 block px-3 py-2 text-base font-medium">Reports</a>
              <a href="#" className="text-gray-500 block px-3 py-2 text-base font-medium">About</a>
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
          <h1 className="text-4xl md:text-5xl font-normal text-green-600 mb-6">
            Performance Analytics Hub
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Deep dive into your operational data with comprehensive reports, trend analysis, 
            and actionable insights that drive continuous improvement.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-normal text-[#003366] mb-6">
              Data-Backed Growth and Sustainability
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Transform raw data into actionable insights with comprehensive reporting that drives 
              continuous improvement and regulatory compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Report Categories */}
            <div className="space-y-6">
              <h3 className="text-2xl font-normal text-[#003366] mb-6">Report Categories</h3>
              
              {reportCategories.map((category, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className={`${category.color} p-3 rounded-lg`}>
                      <div className={category.iconColor}>
                        {category.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-medium text-gray-700 mb-2">{category.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{category.description}</p>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Export Button */}
              <button className="w-full bg-gradient-to-r from-green-600 to-green-400 text-white px-6 py-3 rounded-lg flex items-center justify-center space-x-2 hover:from-green-700 hover:to-green-500 transition-colors">
                <DownloadIcon className="w-5 h-5" />
                <span className="font-medium">Export All Reports</span>
              </button>
            </div>

            {/* Right Column - Performance Data */}
            <div className="lg:col-span-2 space-y-6">
              {/* Monthly Performance Summary */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <CalendarIcon className="w-5 h-5 text-[#003366]" />
                    <h4 className="text-lg font-medium text-gray-700">Monthly Performance Summary</h4>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Period</th>
                        <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Energy Saved</th>
                        <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Cost Reduction</th>
                        <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Carbon Reduced</th>
                        <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Efficiency</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {performanceData.map((row, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-700">{row.period}</td>
                          <td className="px-6 py-4">
                            <span className="inline-flex px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full border border-green-200">
                              {row.energySaved}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full border border-blue-200">
                              {row.costReduction}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full border border-green-200">
                              {row.carbonReduced}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full border border-blue-200">
                              {row.efficiency}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Performance Trends */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <BarChart3Icon className="w-5 h-5 text-green-600" />
                  <h4 className="text-lg font-medium text-gray-700">Performance Trends</h4>
                </div>
                
                <div className="space-y-6">
                  {trendData.map((trend, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{trend.month}</span>
                        <div className="flex items-center space-x-4 text-xs">
                          <span className="text-green-600">Energy: {trend.energy}%</span>
                          <span className="text-green-600">Cost: {trend.cost}%</span>
                          <span className="text-green-600">Emissions: {trend.emissions}%</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <div 
                          className="bg-green-600 h-4 rounded-l-md"
                          style={{ width: `${(trend.energy + trend.cost + trend.emissions) / 3}%` }}
                        />
                        <div 
                          className="bg-[#003366] h-4 rounded-r-md"
                          style={{ width: `${100 - (trend.energy + trend.cost + trend.emissions) / 3}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Summary Section */}
                <div className="mt-8 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-100">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-semibold text-gray-700">Growth Trend:</span>
                        <span className="text-sm text-gray-600">Consistent improvement across all metrics</span>
                      </div>
                      <p className="text-xs text-gray-600">4-month average: 22% energy savings, $189K cost reduction</p>
                    </div>
                    <TrendingUpIcon className="w-8 h-8 text-green-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceAnalyticsHub;
