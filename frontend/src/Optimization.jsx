import React, { useState } from 'react';
import { 
  ChartBarIcon, 
  CogIcon, 
  EyeIcon, 
  BoltIcon,
  PlayIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Optimization = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);

  const optimizationSteps = [
    {
      id: 1,
      title: "Monitoring",
      subtitle: "Real-time data collection from all mining equipment and processes",
      description: "Continuous monitoring of energy consumption, equipment performance, and operational parameters",
      icon: <EyeIcon className="w-12 h-12" />,
      color: "bg-blue-500"
    },
    {
      id: 2,
      title: "Predictive",
      subtitle: "AI algorithms analyze patterns and predict optimal settings",
      description: "Machine learning models forecast energy needs and equipment performance",
      icon: <ChartBarIcon className="w-12 h-12" />,
      color: "bg-green-500"
    },
    {
      id: 3,
      title: "Dynamic",
      subtitle: "Automatic adjustments for optimal energy efficiency",
      description: "Real-time optimization based on current conditions and predictions",
      icon: <CogIcon className="w-12 h-12" />,
      color: "bg-orange-500"
    },
    {
      id: 4,
      title: "Renewables",
      subtitle: "Integration with sustainable energy sources",
      description: "Smart grid integration and renewable energy optimization",
      icon: <BoltIcon className="w-12 h-12" />,
      color: "bg-emerald-500"
    }
  ];

  const digitalTwinFeatures = [
    "Equipment Performance Modeling",
    "Energy Consumption Forecasting",
    "Environmental Impact Analysis",
    "Cost-Benefit Scenarios",
    "Maintenance Planning", 
    "Renewable Integration Planning"
  ];

  const equipmentIcons = [
    { id: 'drill', name: 'Mining Drill', x: 100, y: 150 },
    { id: 'conveyor', name: 'Conveyor Belt', x: 200, y: 200 },
    { id: 'crusher', name: 'Crusher', x: 300, y: 100 },
    { id: 'truck', name: 'Haul Truck', x: 150, y: 250 }
  ];

  const handleDragStart = (e, item) => {
    setDraggedItem(item);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    // Handle drop logic here
    setDraggedItem(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-gray-900">EIE</h1>
              </div>
              <div className="hidden md:block ml-10">
                <div className="flex items-baseline space-x-8">
                  <a href="#" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">Home</a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Dashboard</a>
                  <a href="#" className="text-blue-600 px-3 py-2 text-sm font-medium">Optimization</a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Reports</a>
                  <a href="#" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">About</a>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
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
              <a href="#" className="text-gray-900 block px-3 py-2 text-base font-medium">Home</a>
              <a href="#" className="text-gray-500 block px-3 py-2 text-base font-medium">Dashboard</a>
              <a href="#" className="text-blue-600 block px-3 py-2 text-base font-medium">Optimization</a>
              <a href="#" className="text-gray-500 block px-3 py-2 text-base font-medium">Reports</a>
              <a href="#" className="text-gray-500 block px-3 py-2 text-base font-medium">About</a>
              <button className="w-full text-left bg-blue-600 text-white px-3 py-2 text-base font-medium rounded-md mt-2">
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
            Energy Intelligence Engine
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Leverage advanced digital twin technology and machine learning algorithms to optimize 
            your energy consumption and reduce operational costs by up to 50%.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* AI-Driven Actions Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            AI-Driven Actions for Eco-Optimization
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Transform your mining operations with intelligent automation that continuously 
            optimizes for efficiency, sustainability, and profitability.
          </p>
        </div>

        {/* Optimization Process */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Optimization Process
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {optimizationSteps.map((step, index) => (
              <div key={step.id} className="relative">
                {/* Step Card */}
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 h-full hover:shadow-xl transition-shadow">
                  <div className="flex flex-col items-center text-center">
                    {/* Step Number */}
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-semibold text-gray-600 mb-4">
                      {step.id}
                    </div>
                    
                    {/* Icon */}
                    <div className={`${step.color} text-white p-3 rounded-lg mb-4`}>
                      {step.icon}
                    </div>
                    
                    {/* Content */}
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h4>
                    <p className="text-sm font-medium text-gray-700 mb-3">{step.subtitle}</p>
                    <p className="text-xs text-gray-500 leading-relaxed">{step.description}</p>
                  </div>
                </div>
                
                {/* Arrow (hidden on mobile, shown on larger screens) */}
                {index < optimizationSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Digital Twin Simulation */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Digital Twin Simulation
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Interactive Simulation Area */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Interactive 3D Visualization</h4>
              
              {/* Simulation Canvas */}
              <div 
                className="relative bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg h-80 border-2 border-dashed border-gray-300 overflow-hidden"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
              >
                <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <PlayIcon className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm">Drag equipment here to simulate</p>
                  </div>
                </div>
                
                {/* Equipment Icons */}
                {equipmentIcons.map((equipment) => (
                  <div
                    key={equipment.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, equipment)}
                    className="absolute w-8 h-8 bg-blue-600 rounded-lg cursor-move hover:bg-blue-700 transition-colors flex items-center justify-center"
                    style={{ left: equipment.x, top: equipment.y }}
                    title={equipment.name}
                  >
                    <CogIcon className="w-5 h-5 text-white" />
                  </div>
                ))}
              </div>
              
              {/* Equipment Library */}
              <div className="mt-6">
                <h5 className="text-sm font-medium text-gray-700 mb-3">Equipment Library</h5>
                <div className="flex flex-wrap gap-2">
                  {equipmentIcons.map((equipment) => (
                    <div
                      key={equipment.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, equipment)}
                      className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg text-xs font-medium text-gray-700 cursor-move transition-colors"
                    >
                      {equipment.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Features List */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-gray-900">Simulation Features</h4>
              
              <div className="grid grid-cols-1 gap-4">
                {digitalTwinFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="flex-shrink-0">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              
              {/* Real-time Parameters */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <h5 className="text-sm font-semibold text-gray-900 mb-4">Real-time Parameters</h5>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Energy Efficiency</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full w-3/4"></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">75%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Cost Savings</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full w-1/2"></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">42%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Renewable Integration</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-emerald-500 h-2 rounded-full w-2/3"></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">68%</span>
                    </div>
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

export default Optimization;
