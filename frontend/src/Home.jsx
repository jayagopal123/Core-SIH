import React, { useState } from 'react';

const Home = () => {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Navigation Header */}
      <nav className="w-full px-5 py-4 bg-transparent">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-300 rounded-lg flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 9L16 11L22 5L20 3L14 9ZM14 9L12 11L8 7M14 9L10 5L8 7M8 7L6 9L2 5L4 3L8 7ZM2 13L6 17M6 17H22M6 17L2 21H18L22 17M22 17L18 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="text-blue-900 text-3xl font-normal">CORE</div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-10">
            <nav className="flex items-center gap-8">
              <a href="#" className="text-gray-500 text-base hover:text-blue-900 transition-colors">Home</a>
              <a href="#" className="text-gray-500 text-base hover:text-blue-900 transition-colors">Dashboard</a>
              <a href="#" className="text-gray-500 text-base hover:text-blue-900 transition-colors">Optimization</a>
              <a href="#" className="text-gray-500 text-base hover:text-blue-900 transition-colors">Reports</a>
              <a href="#" className="text-gray-500 text-base hover:text-blue-900 transition-colors">About</a>
            </nav>
            <button className="px-4 py-2 bg-white border border-blue-900 rounded-lg text-blue-900 text-sm hover:bg-blue-900 hover:text-white transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl font-normal leading-tight">
                <span className="text-green-500">Revolutionize Energy Efficiency</span>
                <span className="text-blue-900"> Mining Growth with AI</span>
              </h1>
              <p className="text-xl text-blue-900">
                Optimize energy in crushing and grinding—achieve 50% savings, stable operations, and eco-friendly reductions in emissions.
              </p>
            </div>

            {/* Feature Tags */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 px-4 py-3 bg-green-50 rounded-lg border border-green-500">
                <div className="flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.5 6L6 2.5L9.5 6" stroke="#008000" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6 9.5V2.5" stroke="#008000" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-green-500 text-sm font-medium">20% Energy Cut</span>
              </div>

              <div className="flex items-center gap-3 px-4 py-3 bg-blue-50 rounded-lg border border-blue-900">
                <div className="flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.83541 2.06801C4.86296 1.77818 4.99757 1.50904 5.21296 1.31315C5.42834 1.11727 5.70902 1.00873 6.00016 1.00873C6.29129 1.00873 6.57197 1.11727 6.78736 1.31315C7.00274 1.50904 7.13736 1.77818 7.16491 2.06801C7.18147 2.25524 7.24289 2.43572 7.34398 2.59418C7.44506 2.75265 7.58284 2.88442 7.74564 2.97835C7.90844 3.07229 8.09148 3.12562 8.27926 3.13382C8.46704 3.14203 8.65403 3.10488 8.82441 3.02551C9.08896 2.9054 9.38875 2.88802 9.66541 2.97676C9.94207 3.06549 10.1758 3.25399 10.3212 3.50557C10.4665 3.75714 10.5131 4.0538 10.4517 4.3378C10.3904 4.6218 10.2256 4.87282 9.98941 5.04201C9.8356 5.14994 9.71004 5.29332 9.62336 5.46003C9.53669 5.62674 9.49143 5.81187 9.49143 5.99976C9.49143 6.18766 9.53669 6.37279 9.62336 6.5395C9.71004 6.70621 9.8356 6.84959 9.98941 6.95751C10.2256 7.12671 10.3904 7.37773 10.4517 7.66173C10.5131 7.94573 10.4665 8.24239 10.3212 8.49396C10.1758 8.74554 9.94207 8.93404 9.66541 9.02277C9.38875 9.11151 9.08896 9.09413 8.82441 8.97401C8.65403 8.89465 8.46704 8.85749 8.27926 8.8657C8.09148 8.87391 7.90844 8.92724 7.74564 9.02118C7.58284 9.11511 7.44506 9.24688 7.34398 9.40534C7.24289 9.5638 7.18147 9.74429 7.16491 9.93151C7.13736 10.2213 7.00274 10.4905 6.78736 10.6864C6.57197 10.8823 6.29129 10.9908 6.00016 10.9908C5.70902 10.9908 5.42834 10.8823 5.21296 10.6864C4.99757 10.4905 4.86296 10.2213 4.83541 9.93151C4.81888 9.74422 4.75746 9.56367 4.65634 9.40515C4.55522 9.24663 4.41739 9.11482 4.25452 9.02088C4.09165 8.92693 3.90854 8.87362 3.7207 8.86547C3.53285 8.85731 3.34581 8.89454 3.17541 8.97401C2.91085 9.09413 2.61107 9.11151 2.33441 9.02277C2.05775 8.93404 1.82399 8.74554 1.67865 8.49396C1.53331 8.24239 1.48677 7.94573 1.54809 7.66173C1.60941 7.37773 1.77421 7.12671 2.01041 6.95751C2.16422 6.84959 2.28977 6.70621 2.37645 6.5395C2.46313 6.37279 2.50839 6.18766 2.50839 5.99976C2.50839 5.81187 2.46313 5.62674 2.37645 5.46003C2.28977 5.29332 2.16422 5.14994 2.01041 5.04201C1.77454 4.87274 1.61003 4.62181 1.54886 4.33801C1.48768 4.0542 1.53421 3.75778 1.6794 3.50637C1.82459 3.25496 2.05806 3.0665 2.33445 2.97764C2.61084 2.88877 2.9104 2.90583 3.17491 3.02551C3.34529 3.10488 3.53228 3.14203 3.72006 3.13382C3.90784 3.12562 4.09087 3.07229 4.25368 2.97835C4.41648 2.88442 4.55425 2.75265 4.65534 2.59418C4.75643 2.43572 4.81785 2.25524 4.83441 2.06801" stroke="#003366" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6 7.5C6.82843 7.5 7.5 6.82843 7.5 6C7.5 5.17157 6.82843 4.5 6 4.5C5.17157 4.5 4.5 5.17157 4.5 6C4.5 6.82843 5.17157 7.5 6 7.5Z" stroke="#003366" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-blue-900 text-sm font-medium">Stable Throughput</span>
              </div>

              <div className="flex items-center gap-3 px-4 py-3 bg-green-50 rounded-lg border border-green-500">
                <div className="flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.49999 10C4.62202 10.0027 3.77512 9.67525 3.12725 9.08271C2.47938 8.49017 2.07787 7.67577 2.00236 6.80105C1.92684 5.92633 2.18283 5.05518 2.71956 4.36037C3.25629 3.66556 4.03455 3.19785 4.89999 3.05C7.74999 2.5 8.49999 2.24 9.49999 1C9.99999 2 10.5 3.09 10.5 5C10.5 7.75 8.10999 10 5.49999 10Z" stroke="#008000" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M1 10.5C1 9 1.925 7.82 3.54 7.5C4.75 7.26 6 6.5 6.5 6" stroke="#008000" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-green-500 text-sm font-medium">Carbon Footprint Down</span>
              </div>

              <div className="flex items-center gap-3 px-4 py-3 bg-blue-50 rounded-lg border border-blue-900">
                <div className="flex items-center justify-center">
                  <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.73862 6.94501L8.49612 11.208C8.5046 11.2582 8.49756 11.3098 8.47593 11.3559C8.4543 11.402 8.41912 11.4404 8.37509 11.4659C8.33105 11.4915 8.28027 11.503 8.22952 11.4989C8.17878 11.4948 8.13049 11.4753 8.09112 11.443L6.30112 10.0995C6.21471 10.0349 6.10973 10.0001 6.00187 10.0001C5.89401 10.0001 5.78903 10.0349 5.70262 10.0995L3.90962 11.4425C3.87028 11.4747 3.82205 11.4942 3.77137 11.4983C3.72068 11.5024 3.66996 11.4909 3.62595 11.4654C3.58195 11.44 3.54676 11.4017 3.52508 11.3557C3.5034 11.3097 3.49626 11.2582 3.50462 11.208L4.26162 6.94501" stroke="#003366" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6 7.5C7.65685 7.5 9 6.15685 9 4.5C9 2.84315 7.65685 1.5 6 1.5C4.34315 1.5 3 2.84315 3 4.5C3 6.15685 4.34315 7.5 6 7.5Z" stroke="#003366" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-blue-900 text-sm font-medium">Proven by NMDC</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-6">
              <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-300 rounded-lg text-white text-lg hover:shadow-lg transition-shadow">
                Request Demo
              </button>
              <button className="px-8 py-3 bg-white border border-blue-900 rounded-lg text-blue-900 text-lg hover:bg-blue-900 hover:text-white transition-colors">
                Explore Flow
              </button>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Dashboard mockup image would go here */}
              <div className="w-full h-96 bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-300 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 6V18L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p className="text-gray-600">Dashboard Preview</p>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute top-4 right-4 bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-500 text-sm">Live Monitoring</span>
            </div>

            <div className="absolute bottom-4 left-4 bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3">
              <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.33325 8.49998L7.99992 3.83331L12.6666 8.49998" stroke="#008000" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 13.1666V3.83331" stroke="#008000" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-gray-500 text-sm">50% Energy Saved</span>
            </div>
          </div>
        </div>
      </section>

      {/* User Journey Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-green-500 mb-4">Seamless User Journey for Mining Excellence</h2>
            <p className="text-xl text-gray-500">From initial login to continuous optimization, our platform guides you through every step of sustainable mining operations.</p>
          </div>

          {/* Journey Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Step 1 - Onboarding */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.0002 19.5V12.5C20.0002 12.3674 19.9475 12.24 19.8537 12.1463C19.76 12.0525 19.6326 11.9998 19.5 11.9998H17.5C17.2239 11.9998 17.0001 11.776 17.0001 11.4999C17.0001 11.2237 17.2239 11 17.5 11H19.5C19.8978 11 20.2796 11.1578 20.5609 11.4391C20.8422 11.7204 21 12.1022 21 12.5V19.5C21 19.8978 20.8422 20.2796 20.5609 20.5609C20.2796 20.8422 19.8978 21 19.5 21H17.5C17.2239 21 17.0001 20.7763 17.0001 20.5001C17.0001 20.224 17.2239 20.0002 17.5 20.0002H19.5C19.6326 20.0002 19.76 19.9475 19.8537 19.8537C19.9475 19.76 20.0002 19.6326 20.0002 19.5ZM14.6465 13.1464C14.8417 12.9511 15.1584 12.9511 15.3536 13.1464L17.8534 15.6466C18.0487 15.8419 18.0487 16.1581 17.8534 16.3534L15.3536 18.8536C15.1584 19.0489 14.8417 19.0489 14.6465 18.8536C14.4512 18.6583 14.4512 18.3417 14.6465 18.1464L16.2933 16.4999H11.4999C11.2237 16.4999 11 16.2761 11 16C11 15.7239 11.2237 15.5001 11.4999 15.5001H16.2933L14.6465 13.8536C14.4512 13.6583 14.4512 13.3417 14.6465 13.1464Z" fill="#003366"/>
                </svg>
              </div>
              <h3 className="text-lg text-gray-500 mb-2">Onboarding</h3>
              <p className="text-xs text-gray-500">Quick Login for Stable Access</p>
            </div>

            {/* Step 2 - Dashboard */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.8 19.5V11.4999C11.8 11.2237 12.0238 11 12.2999 11C12.5761 11 12.7998 11.2237 12.7998 11.4999V19.5C12.7998 19.6326 12.8525 19.76 12.9463 19.8537C13.0401 19.9475 13.1675 20.0002 13.3001 20.0002H21.3002C21.5763 20.0002 21.8 20.224 21.8 20.5001C21.8 20.7763 21.5763 21 21.3002 21H13.3001C12.9023 21 12.5205 20.8422 12.2391 20.5609C11.9578 20.2796 11.8 19.8978 11.8 19.5ZM14.2999 18.5002V17.0001C14.2999 16.724 14.524 16.4999 14.8001 16.4999C15.0762 16.5 15.3 16.724 15.3 17.0001V18.5002C15.2999 18.7762 15.0762 19 14.8001 19.0001C14.524 19.0001 14.2999 18.7763 14.2999 18.5002ZM16.8 18.5002V12.5C16.8 12.2239 17.0238 11.9998 17.2999 11.9998C17.5761 11.9998 17.8002 12.2239 17.8002 12.5V18.5002C17.8001 18.7763 17.576 19.0001 17.2999 19.0001C17.0239 19 16.8001 18.7762 16.8 18.5002ZM19.3002 18.5002V14.5C19.3002 14.2238 19.524 14.0001 19.8001 14.0001C20.0763 14.0001 20.3 14.2238 20.3 14.5V18.5002C20.2999 18.7763 20.0762 19.0001 19.8001 19.0001C19.524 19.0001 19.3003 18.7763 19.3002 18.5002Z" fill="#008000"/>
                </svg>
              </div>
              <h3 className="text-lg text-gray-500 mb-2">Dashboard</h3>
              <p className="text-xs text-gray-500">Real-time Mining Insights</p>
            </div>

            {/* Step 3 - Optimization */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.2122 11.0114C17.3585 10.9868 17.5092 11.0022 17.6449 11.0553L17.7024 11.0806L17.757 11.1099C17.8632 11.1727 17.9502 11.2589 18.0099 11.3606L18.0377 11.4128L18.0601 11.4667C18.1067 11.5943 18.1109 11.732 18.0714 11.8625C18.0697 11.8683 18.068 11.8743 18.0659 11.8801L17.1061 14.6157L17.0984 14.6367H20.5985C20.7872 14.6364 20.9722 14.6847 21.1319 14.7758C21.2921 14.8673 21.4204 14.9982 21.5021 15.1533C21.5837 15.3084 21.6154 15.4814 21.5932 15.6522C21.571 15.823 21.496 15.9846 21.3768 16.1182C21.3675 16.1286 21.3575 16.1388 21.3472 16.1485L16.3988 20.7836L16.3984 20.7833C16.2891 20.8896 16.1456 20.9621 15.9876 20.9886C15.8205 21.0168 15.6478 20.9923 15.4978 20.9194C15.3479 20.8465 15.2296 20.7293 15.1625 20.5872C15.0954 20.4452 15.0833 20.2866 15.1284 20.1376L15.1343 20.1199L16.0938 17.3843L16.1019 17.3633H12.6013V17.363C12.4128 17.3633 12.228 17.3153 12.0683 17.2242C11.9081 17.1328 11.7795 17.0019 11.6978 16.8468C11.6162 16.6916 11.5848 16.5186 11.607 16.3478C11.6292 16.177 11.7042 16.0154 11.8234 15.8819L11.8527 15.8516L16.8011 11.2164V11.2168C16.9104 11.1103 17.0542 11.038 17.2122 11.0114ZM12.6024 16.4544H16.1C16.2612 16.4541 16.4201 16.4892 16.5631 16.5569C16.7066 16.6247 16.8299 16.7235 16.9223 16.8441C17.0146 16.9647 17.0734 17.104 17.0936 17.2498C17.1128 17.3883 17.0961 17.5286 17.046 17.6602L16.413 19.4652L20.5978 15.5457H17.0998V15.5454C16.9387 15.5456 16.7797 15.5105 16.6367 15.4428C16.4934 15.375 16.3703 15.2765 16.278 15.1559C16.1856 15.0353 16.1265 14.8961 16.1063 14.7502C16.0871 14.6117 16.1037 14.4712 16.1539 14.3395L16.7865 12.5348L12.6024 16.4544Z" fill="#003366"/>
                </svg>
              </div>
              <h3 className="text-lg text-gray-500 mb-2">Optimization</h3>
              <p className="text-xs text-gray-500">AI-Powered Energy Management</p>
            </div>

            {/* Step 4 - Renewables */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.4474 15.2857C20.4474 13.9569 20.1816 13.0807 19.8475 12.3243C19.4973 12.6652 19.1214 12.9238 18.6303 13.1359C17.9376 13.435 17.0279 13.6358 15.6804 13.8958C15.6771 13.8965 15.6739 13.8974 15.6706 13.8979C14.9641 14.0186 14.3286 14.4004 13.8905 14.9676C13.4524 15.5348 13.2433 16.2458 13.3049 16.9598C13.3193 17.1261 13.3486 17.2898 13.391 17.4491C13.6411 17.3415 13.9118 17.257 14.2023 17.1994C14.72 17.0967 15.2608 16.8792 15.733 16.6257C16.2089 16.3702 16.5827 16.0958 16.7773 15.9013C16.9632 15.7153 17.2648 15.7153 17.4508 15.9013C17.6367 16.0872 17.6367 16.3888 17.4508 16.5748C17.1691 16.8564 16.7097 17.1822 16.1833 17.4648C15.6532 17.7494 15.0225 18.0079 14.3878 18.1338H14.3875C14.1703 18.1768 13.9695 18.2383 13.7855 18.3158C13.9101 18.4999 14.0567 18.6703 14.2232 18.8226C14.7521 19.3063 15.4436 19.5736 16.1603 19.5714H16.1617L16.2663 19.57C18.4568 19.5107 20.4473 17.5964 20.4474 15.2857ZM21.3999 15.2857C21.3998 18.1759 18.9024 20.5226 16.1627 20.5232L16.1631 20.5236L16.1624 20.5232L16.1617 20.5236V20.5232C15.2066 20.5258 14.2852 20.17 13.5804 19.5254C13.3572 19.3212 13.1612 19.0926 12.9945 18.8456C12.5729 19.2771 12.3521 19.8593 12.3521 20.5236C12.3521 20.7866 12.139 21 11.876 21C11.613 21 11.3999 20.7866 11.3999 20.5236C11.3999 19.4822 11.8114 18.5761 12.5522 17.9594C12.4504 17.6649 12.3835 17.357 12.3562 17.0418C12.2741 16.0897 12.5526 15.1414 13.1368 14.3852C13.7189 13.6316 14.5621 13.1236 15.5001 12.9608L15.987 12.8652C17.0644 12.6497 17.7442 12.481 18.2526 12.2615C18.8006 12.0249 19.159 11.7248 19.6006 11.1771L19.6414 11.1328C19.7422 11.036 19.8813 10.9875 20.0223 11.0028C20.1833 11.0201 20.3247 11.118 20.3972 11.2629C20.8886 12.2458 21.3999 13.3611 21.3999 15.2857Z" fill="#008000"/>
                </svg>
              </div>
              <h3 className="text-lg text-gray-500 mb-2">Renewables</h3>
              <p className="text-xs text-gray-500">Sustainable Integration</p>
            </div>

            {/* Step 5 - Reports */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.2 19.6363V12.3637C11.2 12.002 11.3753 11.6549 11.6878 11.3992C12.0004 11.1434 12.4246 11 12.8666 11H17.8666L17.9215 11.002C18.0487 11.0124 18.1681 11.0586 18.2593 11.1332L21.0372 13.4057C21.1414 13.4909 21.2 13.6067 21.2 13.7273V19.6363C21.2 19.998 21.0242 20.3448 20.7117 20.6005C20.3991 20.8562 19.9753 21 19.5333 21H12.8666C12.4246 21 12.0004 20.8562 11.6878 20.6005C11.3753 20.3448 11.2 19.998 11.2 19.6363ZM18.422 17.8183C18.7289 17.8183 18.9775 18.0217 18.9775 18.2727C18.9775 18.5237 18.7289 18.7271 18.422 18.7271H13.9775C13.6707 18.7271 13.422 18.5237 13.422 18.2727C13.422 18.0217 13.6707 17.8183 13.9775 17.8183H18.422ZM18.422 15.9998C18.7289 15.9998 18.9775 16.2036 18.9775 16.4546C18.9774 16.7056 18.7288 16.909 18.422 16.909H13.9775C13.6707 16.909 13.4221 16.7056 13.422 16.4546C13.422 16.2036 13.6707 15.9999 13.9775 15.9998H18.422ZM15.0887 14.1817C15.3955 14.1817 15.6441 14.3852 15.6441 14.6362C15.6441 14.8872 15.3955 15.091 15.0887 15.091H13.9775C13.6707 15.0909 13.422 14.8872 13.422 14.6362C13.4221 14.3852 13.6707 14.1818 13.9775 14.1817H15.0887ZM17.8666 13.2725C17.8666 13.3931 17.9252 13.5089 18.0294 13.5941C18.1336 13.6793 18.2748 13.7273 18.422 13.7273H19.8588L17.8666 12.0973V13.2725ZM12.3108 19.6363C12.3108 19.7569 12.3694 19.8724 12.4736 19.9576C12.5777 20.0429 12.7193 20.0908 12.8666 20.0908H19.5333C19.6806 20.0908 19.8218 20.0428 19.9259 19.9576C20.0301 19.8724 20.0887 19.7569 20.0887 19.6363V14.6362H18.422C17.9801 14.6362 17.5562 14.4927 17.2437 14.237C16.9311 13.9813 16.7554 13.6342 16.7554 13.2725V11.9089H12.8666C12.7193 11.9089 12.5777 11.9568 12.4736 12.042C12.3694 12.1273 12.3108 12.2431 12.3108 12.3637V19.6363Z" fill="#003366"/>
                </svg>
              </div>
              <h3 className="text-lg text-gray-500 mb-2">Reports</h3>
              <p className="text-xs text-gray-500">Comprehensive Analytics</p>
            </div>

            {/* Step 6 - Continuous */}
            <div className="text-center">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.9999 11C16.9888 11 17.9554 11.2933 18.7777 11.8427C19.5999 12.3921 20.2409 13.1728 20.6194 14.0865C20.9978 15.0001 21.0969 16.0056 20.9039 16.9755C20.711 17.9454 20.2346 18.8361 19.5354 19.5354C18.8361 20.2346 17.9454 20.711 16.9755 20.9039C16.0056 21.0969 15.0001 20.9978 14.0865 20.6194C13.1728 20.2409 12.3921 19.5999 11.8427 18.7777C11.2933 17.9554 11 16.9888 11 15.9999C11 15.7238 11.2237 15.5001 11.4999 15.5001C11.776 15.5001 11.9998 15.7238 11.9998 15.9999C11.9998 16.791 12.2345 17.5643 12.674 18.2221C13.1135 18.8799 13.7383 19.3927 14.4692 19.6954C15.2001 19.9982 16.0044 20.0775 16.7803 19.9232C17.5563 19.7689 18.2688 19.3876 18.8282 18.8282C19.3876 18.2688 19.7689 17.5563 19.9232 16.7803C20.0775 16.0044 19.9982 15.2001 19.6954 14.4692C19.3927 13.7383 18.8799 13.1135 18.2221 12.674C17.5646 12.2346 16.7915 11.9999 16.0007 11.9998C14.8721 12.0043 13.789 12.4451 12.9776 13.2295L12.9772 13.2292L12.7069 13.4998H14C14.2761 13.4999 14.4999 13.7239 14.4999 14C14.4999 14.2761 14.2761 14.4999 14 14.4999H11.4999C11.3673 14.4999 11.2402 14.4472 11.1465 14.3534C11.0527 14.2597 11 14.1326 11 14V11.4999C11 11.2237 11.2237 11 11.4999 11C11.776 11 11.9998 11.2237 11.9998 11.4999V12.793L12.2825 12.5103C13.2797 11.5463 14.6111 11.0052 15.9981 11H15.9999Z" fill="#008000"/>
                </svg>
              </div>
              <h3 className="text-lg text-gray-500 mb-2">Continuous</h3>
              <p className="text-xs text-gray-500">Improvement Loop</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Secure Access */}
            <div className="bg-white border border-green-200 rounded-2xl p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.0002 19.5V12.5C20.0002 12.3674 19.9475 12.24 19.8537 12.1463C19.76 12.0525 19.6326 11.9998 19.5 11.9998H17.5C17.2239 11.9998 17.0001 11.776 17.0001 11.4999C17.0001 11.2237 17.2239 11 17.5 11H19.5C19.8978 11 20.2796 11.1578 20.5609 11.4391C20.8422 11.7204 21 12.1022 21 12.5V19.5C21 19.8978 20.8422 20.2796 20.5609 20.5609C20.2796 20.8422 19.8978 21 19.5 21H17.5C17.2239 21 17.0001 20.7763 17.0001 20.5001C17.0001 20.224 17.2239 20.0002 17.5 20.0002H19.5C19.6326 20.0002 19.76 19.9475 19.8537 19.8537C19.9475 19.76 20.0002 19.6326 20.0002 19.5ZM14.6465 13.1464C14.8417 12.9511 15.1584 12.9511 15.3536 13.1464L17.8534 15.6466C18.0487 15.8419 18.0487 16.1581 17.8534 16.3534L15.3536 18.8536C15.1584 19.0489 14.8417 19.0489 14.6465 18.8536C14.4512 18.6583 14.4512 18.3417 14.6465 18.1464L16.2933 16.4999H11.4999C11.2237 16.4999 11 16.2761 11 16C11 15.7239 11.2237 15.5001 11.4999 15.5001H16.2933L14.6465 13.8536C14.4512 13.6583 14.4512 13.3417 14.6465 13.1464Z" fill="#003366"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base text-gray-500 mb-2">Secure Access</h3>
                  <p className="text-xs text-gray-500">Role-based authentication ensures secure access control with multi-factor authentication and encrypted data transmission.</p>
                </div>
              </div>
            </div>

            {/* AI Optimization */}
            <div className="bg-white border border-green-200 rounded-2xl p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.6121 11.0114C16.7584 10.9868 16.9091 11.0022 17.0448 11.0553L17.1023 11.0806L17.1569 11.1099C17.2631 11.1727 17.3501 11.2589 17.4098 11.3606L17.4377 11.4128L17.46 11.4667C17.5066 11.5943 17.5108 11.732 17.4713 11.8625C17.4696 11.8683 17.4679 11.8743 17.4658 11.8801L16.506 14.6157L16.4983 14.6367H19.9984C20.1871 14.6364 20.3721 14.6847 20.5318 14.7758C20.692 14.8673 20.8203 14.9982 20.902 15.1533C20.9836 15.3084 21.0153 15.4814 20.9931 15.6522C20.9709 15.823 20.8959 15.9846 20.7768 16.1182C20.7674 16.1286 20.7574 16.1388 20.7471 16.1485L15.7987 20.7836L15.7983 20.7833C15.689 20.8896 15.5455 20.9621 15.3876 20.9886C15.2204 21.0168 15.0477 20.9923 14.8977 20.9194C14.7478 20.8465 14.6295 20.7293 14.5624 20.5872C14.4953 20.4452 14.4832 20.2866 14.5283 20.1376L14.5342 20.1199L15.4937 17.3843L15.5018 17.3633H12.0012V17.363C11.8127 17.3633 11.6279 17.3153 11.4682 17.2242C11.308 17.1328 11.1794 17.0019 11.0977 16.8468C11.0161 16.6916 10.9847 16.5186 11.0069 16.3478C11.0291 16.177 11.1041 16.0154 11.2233 15.8819L11.2526 15.8516L16.201 11.2164V11.2168C16.3103 11.1103 16.4541 11.038 16.6121 11.0114ZM12.0023 16.4544H15.4999C15.6611 16.4541 15.82 16.4892 15.963 16.5569C16.1065 16.6247 16.2298 16.7235 16.3222 16.8441C16.4145 16.9647 16.4733 17.104 16.4935 17.2498C16.5127 17.3883 16.496 17.5286 16.4459 17.6602L15.8129 19.4652L19.9977 15.5457H16.4997V15.5454C16.3386 15.5456 16.1796 15.5105 16.0366 15.4428C15.8933 15.375 15.7702 15.2765 15.6779 15.1559C15.5855 15.0353 15.5264 14.8961 15.5062 14.7502C15.487 14.6117 15.5036 14.4712 15.5538 14.3395L16.1864 12.5348L12.0023 16.4544Z" fill="#003366"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base text-gray-500 mb-2">AI Optimization</h3>
                  <p className="text-xs text-gray-500">Machine learning algorithms continuously optimize crushing and grinding operations for maximum efficiency and minimal environmental impact.</p>
                </div>
              </div>
            </div>

            {/* More features would continue... */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-normal mb-4">AI-Powered Mining Solutions</h3>
                <p className="text-xs text-white text-opacity-80 leading-relaxed">
                  Empowering sustainable mining growth through AI-powered energy optimization. Transform your operations with intelligent automation and eco-friendly solutions.
                </p>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.3333 6.66671C13.3333 9.99537 9.64063 13.462 8.40063 14.5327C8.28511 14.6196 8.14449 14.6665 7.99996 14.6665C7.85543 14.6665 7.71481 14.6196 7.59929 14.5327C6.35929 13.462 2.66663 9.99537 2.66663 6.66671C2.66663 5.25222 3.22853 3.89567 4.22872 2.89547C5.22892 1.89528 6.58547 1.33337 7.99996 1.33337C9.41445 1.33337 10.771 1.89528 11.7712 2.89547C12.7714 3.89567 13.3333 5.25222 13.3333 6.66671Z" stroke="#90EE90" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 8.66663C9.10457 8.66663 10 7.7712 10 6.66663C10 5.56206 9.10457 4.66663 8 4.66663C6.89543 4.66663 6 5.56206 6 6.66663C6 7.7712 6.89543 8.66663 8 8.66663Z" stroke="#90EE90" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="text-xs text-white text-opacity-80">Mumbai, Maharashtra</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.22137 11.0454C9.35906 11.1086 9.51417 11.1231 9.66117 11.0863C9.80816 11.0496 9.93826 10.9639 10.03 10.8434L10.2667 10.5334C10.3909 10.3678 10.5519 10.2334 10.7371 10.1408C10.9222 10.0482 11.1264 10 11.3334 10H13.3334C13.687 10 14.0261 10.1405 14.2762 10.3906C14.5262 10.6406 14.6667 10.9798 14.6667 11.3334V13.3334C14.6667 13.687 14.5262 14.0261 14.2762 14.2762C14.0261 14.5262 13.687 14.6667 13.3334 14.6667C10.1508 14.6667 7.09853 13.4024 4.84809 11.152C2.59766 8.90155 1.33337 5.8493 1.33337 2.66671C1.33337 2.31309 1.47385 1.97395 1.7239 1.7239C1.97395 1.47385 2.31309 1.33337 2.66671 1.33337H4.66671C5.02033 1.33337 5.35947 1.47385 5.60952 1.7239C5.85956 1.97395 6.00004 2.31309 6.00004 2.66671V4.66671C6.00004 4.8737 5.95185 5.07785 5.85928 5.26299C5.76671 5.44813 5.6323 5.60918 5.46671 5.73337L5.15471 5.96737C5.03232 6.06083 4.94605 6.19376 4.91057 6.34361C4.87508 6.49345 4.89256 6.65096 4.96004 6.78937C5.87116 8.63995 7.36966 10.1366 9.22137 11.0454Z" stroke="#90EE90" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="text-xs text-white text-opacity-80">+91 98765 43210</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.6667 4.66663L8.67271 8.48463C8.4693 8.60277 8.23827 8.665 8.00304 8.665C7.76782 8.665 7.53678 8.60277 7.33337 8.48463L1.33337 4.66663" stroke="#90EE90" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M13.3334 2.66663H2.66671C1.93033 2.66663 1.33337 3.26358 1.33337 3.99996V12C1.33337 12.7363 1.93033 13.3333 2.66671 13.3333H13.3334C14.0698 13.3333 14.6667 12.7363 14.6667 12V3.99996C14.6667 3.26358 14.0698 2.66663 13.3334 2.66663Z" stroke="#90EE90" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="text-xs text-white text-opacity-80">hello@core.com</span>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-base font-normal mb-6">Company</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">Solutions</a></li>
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">Case Studies</a></li>
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="text-base font-normal mb-6">Support</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">Support Center</a></li>
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">Training</a></li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-base font-normal mb-6">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="text-xs text-white text-opacity-70 hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mt-16 pt-8 border-t border-white border-opacity-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h4 className="text-xs font-normal mb-2">Get Eco-Tips</h4>
                <p className="text-xs text-white text-opacity-70">Subscribe to receive the latest insights on sustainable mining practices and energy optimization.</p>
              </div>
              
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3 py-2 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <button className="px-3 py-2 bg-green-500 rounded-lg hover:bg-green-600 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.6667 4.66663L8.67271 8.48463C8.4693 8.60277 8.23827 8.665 8.00304 8.665C7.76782 8.665 7.53678 8.60277 7.33337 8.48463L1.33337 4.66663" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M13.3334 2.66663H2.66671C1.93033 2.66663 1.33337 3.26358 1.33337 3.99996V12C1.33337 12.7363 1.93033 13.3333 2.66671 13.3333H13.3334C14.0698 13.3333 14.6667 12.7363 14.6667 12V3.99996C14.6667 3.26358 14.0698 2.66663 13.3334 2.66663Z" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="mt-8 flex items-center gap-4">
            <span className="text-xs font-normal">Follow Us</span>
            <div className="flex gap-4">
              {/* Social media icons would go here */}
              <a href="#" className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-colors">
                <span className="text-white">f</span>
              </a>
              <a href="#" className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-colors">
                <span className="text-white">t</span>
              </a>
              <a href="#" className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-colors">
                <span className="text-white">in</span>
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 pt-8 border-t border-white border-opacity-20 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-xs text-white text-opacity-80">AI Optimization</span>
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-xs text-white text-opacity-80">Sustainable Mining</span>
            </div>
            <p className="text-xs text-white text-opacity-70">© 2024 CORE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
