import React, { useState } from 'react';

const Dashboard = () => {
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Page Header */}
      <div className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl text-green-500 font-normal leading-tight mb-4">
              Operations Command Center
            </h1>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto">
              Monitor your mining operations with comprehensive KPI tracking, real-time alerts, and intelligent insights that drive operational excellence.
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard Section */}
      <div className="px-6 py-16 bg-gray-200 bg-opacity-30">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-2xl text-blue-900 font-bold leading-10 mb-4">
              Glanceable Insights for Stable Growth
            </h2>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto">
              Monitor your mining operations in real-time with comprehensive dashboards that provide actionable insights for continuous improvement.
            </p>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Left Column - KPI Cards */}
            <div className="lg:col-span-2 space-y-6">
              {/* Energy Efficiency Card */}
              <div className="bg-white rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.66674 9.33334C2.54059 9.33377 2.4169 9.2984 2.31005 9.23133C2.20319 9.16426 2.11757 9.06824 2.06311 8.95445C2.00865 8.84065 1.9876 8.71373 2.00241 8.58845C2.01721 8.46316 2.06726 8.34465 2.14674 8.24667L8.74674 1.44667C8.79625 1.38953 8.86372 1.35091 8.93806 1.33716C9.01241 1.32341 9.08923 1.33535 9.1559 1.37101C9.22257 1.40667 9.27513 1.46394 9.30497 1.53341C9.3348 1.60289 9.34013 1.68044 9.32008 1.75334L8.04008 5.76667C8.00233 5.86769 7.98966 5.97635 8.00314 6.08334C8.01662 6.19034 8.05585 6.29246 8.11747 6.38096C8.17909 6.46946 8.26126 6.54168 8.35693 6.59145C8.45259 6.64121 8.55891 6.66702 8.66674 6.66667H13.3334C13.4596 6.66624 13.5833 6.70162 13.6901 6.76869C13.797 6.83576 13.8826 6.93177 13.937 7.04557C13.9915 7.15937 14.0125 7.28628 13.9977 7.41157C13.9829 7.53685 13.9329 7.65537 13.8534 7.75334L7.25341 14.5533C7.2039 14.6105 7.13644 14.6491 7.06209 14.6629C6.98774 14.6766 6.91093 14.6647 6.84426 14.629C6.77759 14.5933 6.72502 14.5361 6.69519 14.4666C6.66535 14.3971 6.66002 14.3196 6.68008 14.2467L7.96008 10.2333C7.99782 10.1323 8.0105 10.0237 7.99702 9.91667C7.98354 9.80968 7.9443 9.70755 7.88268 9.61906C7.82106 9.53056 7.73889 9.45833 7.64323 9.40857C7.54756 9.3588 7.44125 9.33299 7.33341 9.33334H2.66674Z" stroke="#008000" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="bg-green-500 rounded-lg px-3 py-1 flex items-center gap-2">
                    <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.09375 3.5H11.0938V6.5" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11.0938 3.5L6.84375 7.75L4.34375 5.25L1.09375 8.5" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-white text-xs">+12%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-gray-500 text-xs">Energy Efficiency</p>
                  <p className="text-gray-500 text-lg">74%</p>
                </div>
              </div>

              {/* Carbon Reduction Card */}
              <div className="bg-white rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7.3334 13.3333C6.16277 13.3369 5.03357 12.9003 4.16975 12.1103C3.30592 11.3202 2.77058 10.2343 2.66989 9.06805C2.5692 7.90176 2.91053 6.74022 3.62617 5.81381C4.34181 4.88739 5.37949 4.26378 6.5334 4.06665C10.3334 3.33331 11.3334 2.98665 12.6667 1.33331C13.3334 2.66665 14.0001 4.11998 14.0001 6.66665C14.0001 10.3333 10.8134 13.3333 7.3334 13.3333Z" stroke="#008000" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M1.33325 14C1.33325 12 2.56659 10.4267 4.71992 10C6.33325 9.68 7.99992 8.66667 8.66659 8" stroke="#008000" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="bg-blue-900 rounded-lg px-3 py-1 flex items-center gap-2">
                    <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.60156 8.5H11.6016V5.5" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11.6016 8.5L7.35156 4.25L4.85156 6.75L1.60156 3.5" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-white text-xs">-18%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-gray-500 text-xs">Carbon Reduction</p>
                  <p className="text-gray-500 text-lg">2.4M kg</p>
                </div>
              </div>

              {/* Equipment Uptime Card */}
              <div className="bg-white rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.5341 6.66666C14.8385 8.16086 14.6215 9.71427 13.9193 11.0679C13.2171 12.4214 12.072 13.4934 10.6751 14.1049C9.27816 14.7164 7.71382 14.8305 6.24293 14.4282C4.77205 14.026 3.48353 13.1316 2.59225 11.8943C1.70097 10.657 1.26081 9.15148 1.34518 7.62892C1.42954 6.10635 2.03332 4.65872 3.05583 3.52744C4.07835 2.39616 5.45779 1.64961 6.96411 1.4123C8.47043 1.17498 10.0126 1.46123 11.3334 2.22333" stroke="#003366" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M6 7.33335L8 9.33335L14.6667 2.66669" stroke="#003366" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="bg-green-500 rounded-lg px-3 py-1 flex items-center gap-2">
                    <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.92188 3.5H11.9219V6.5" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11.9219 3.5L7.67188 7.75L5.17188 5.25L1.92188 8.5" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-white text-xs">+5%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-gray-500 text-xs">Equipment Uptime</p>
                  <p className="text-gray-500 text-lg">89%</p>
                </div>
              </div>

              {/* Cost Savings Card */}
              <div className="bg-white rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.6667 4.66669H14.6667V8.66669" stroke="#008000" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M14.6666 4.66669L8.99992 10.3334L5.66659 7.00002L1.33325 11.3334" stroke="#008000" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="bg-green-500 rounded-lg px-3 py-1 flex items-center gap-2">
                    <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.25781 3.5H11.2578V6.5" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11.2578 3.5L7.00781 7.75L4.50781 5.25L1.25781 8.5" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-white text-xs">+25%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-gray-500 text-xs">Cost Savings</p>
                  <p className="text-gray-500 text-lg">$1.2M</p>
                </div>
              </div>
            </div>

            {/* Middle Column - Energy Analytics */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 h-full">
                {/* Card Header */}
                <div className="flex items-center gap-2 mb-6">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.33325 11.6667C3.17555 11.6672 3.02094 11.623 2.88737 11.5391C2.75381 11.4553 2.64677 11.3353 2.5787 11.193C2.51063 11.0508 2.48432 10.8921 2.50283 10.7355C2.52133 10.5789 2.5839 10.4308 2.68325 10.3083L10.9332 1.80833C10.9951 1.73689 11.0795 1.68862 11.1724 1.67144C11.2653 1.65425 11.3613 1.66917 11.4447 1.71375C11.528 1.75832 11.5937 1.82991 11.631 1.91675C11.6683 2.00359 11.675 2.10053 11.6499 2.19166L10.0499 7.20833C10.0027 7.3346 9.98689 7.47043 10.0037 7.60417C10.0206 7.7379 10.0696 7.86556 10.1467 7.97618C10.2237 8.0868 10.3264 8.17709 10.446 8.23929C10.5656 8.3015 10.6984 8.33377 10.8332 8.33333H16.6666C16.8243 8.33279 16.9789 8.37701 17.1124 8.46084C17.246 8.54468 17.3531 8.6647 17.4211 8.80695C17.4892 8.94919 17.5155 9.10784 17.497 9.26444C17.4785 9.42105 17.4159 9.56919 17.3166 9.69166L9.06658 18.1917C9.00469 18.2631 8.92036 18.3114 8.82743 18.3285C8.73449 18.3457 8.63848 18.3308 8.55514 18.2862C8.4718 18.2417 8.40609 18.1701 8.3688 18.0832C8.33151 17.9964 8.32485 17.8995 8.34991 17.8083L9.94991 12.7917C9.99709 12.6654 10.0129 12.5296 9.99609 12.3958C9.97924 12.2621 9.9302 12.1344 9.85317 12.0238C9.77614 11.9132 9.67343 11.8229 9.55385 11.7607C9.43426 11.6985 9.30137 11.6662 9.16658 11.6667H3.33325Z" stroke="#008000" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3 className="text-gray-500 text-base">Energy Consumption Analytics</h3>
                </div>

                {/* Progress Bars */}
                <div className="space-y-4 mb-6">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-sm">Mill Energy Efficiency</span>
                      <span className="text-gray-500 text-sm">74%</span>
                    </div>
                    <div className="w-full bg-green-200 rounded-full h-3">
                      <div className="bg-green-500 h-3 rounded-full" style={{ width: '74%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-sm">Overall System Performance</span>
                      <span className="text-gray-500 text-sm">89%</span>
                    </div>
                    <div className="w-full bg-green-200 rounded-full h-3">
                      <div className="bg-green-500 h-3 rounded-full" style={{ width: '89%' }}></div>
                    </div>
                  </div>
                </div>

                {/* Chart Area - Placeholder */}
                <div className="h-48 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-500 rounded-lg mx-auto mb-2 flex items-center justify-center">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 20V10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 20V4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M6 20V14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <p className="text-gray-500 text-sm">Energy Analytics Chart</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-1 space-y-6">
              {/* Live Alerts Card */}
              <div className="bg-white rounded-2xl p-6">
                {/* Card Header */}
                <div className="flex items-center gap-2 mb-6">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.1083 15L11.4416 3.33332C11.2962 3.07682 11.0854 2.86347 10.8307 2.71504C10.576 2.56661 10.2864 2.4884 9.99161 2.4884C9.69678 2.4884 9.40724 2.56661 9.1525 2.71504C8.89777 2.86347 8.68697 3.07682 8.54161 3.33332L1.87494 15C1.72801 15.2544 1.65096 15.5432 1.65162 15.8371C1.65227 16.1309 1.73059 16.4194 1.87865 16.6732C2.0267 16.927 2.23923 17.1371 2.49469 17.2823C2.75014 17.4275 3.03945 17.5026 3.33327 17.5H16.6666C16.959 17.4997 17.2462 17.4225 17.4993 17.2761C17.7525 17.1297 17.9626 16.9192 18.1087 16.6659C18.2548 16.4126 18.3316 16.1253 18.3316 15.8329C18.3315 15.5405 18.2545 15.2532 18.1083 15Z" stroke="#FF6900" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10 7.5V10.8333" stroke="#FF6900" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10 14.1667H10.0083" stroke="#FF6900" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3 className="text-gray-500 text-base">Live Alerts</h3>
                </div>

                {/* Alert Items */}
                <div className="space-y-4">
                  {/* Green Alert */}
                  <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4">
                    <p className="text-gray-500 text-sm leading-5 mb-1">
                      Mill #3 operating at optimal efficiency
                    </p>
                    <p className="text-gray-500 text-xs">2 min ago</p>
                  </div>

                  {/* Orange Alert */}
                  <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-4">
                    <p className="text-gray-500 text-sm leading-5 mb-1">
                      Crusher #1 energy usage above threshold
                    </p>
                    <p className="text-gray-500 text-xs">15 min ago</p>
                  </div>

                  {/* Blue Alert */}
                  <div className="bg-blue-50 border-l-4 border-blue-900 rounded-lg p-4">
                    <p className="text-gray-500 text-sm leading-5 mb-1">
                      Maintenance scheduled for Mill #2
                    </p>
                    <p className="text-gray-500 text-xs">1 hour ago</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions Card */}
              <div className="bg-white rounded-2xl p-6">
                <h3 className="text-gray-500 text-base mb-6">Quick Actions</h3>
                
                <div className="space-y-3">
                  <button className="w-full flex items-center gap-3 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 1V15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M1 8H15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-sm font-medium">Generate Report</span>
                  </button>

                  <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.44754 2.75733C6.48427 2.37089 6.66376 2.01203 6.95094 1.75085C7.23812 1.48968 7.61235 1.34495 8.00054 1.34495C8.38872 1.34495 8.76296 1.48968 9.05014 1.75085C9.33732 2.01203 9.5168 2.37089 9.55354 2.75733C9.57561 3.00697 9.65751 3.24761 9.79229 3.45889C9.92707 3.67017 10.1108 3.84587 10.3278 3.97112C10.5449 4.09636 10.789 4.16747 11.0393 4.17841C11.2897 4.18936 11.539 4.13982 11.7662 4.034C12.1189 3.87385 12.5187 3.85068 12.8875 3.96899C13.2564 4.0873 13.5681 4.33863 13.7619 4.67407C13.9557 5.00951 14.0177 5.40505 13.936 5.78371C13.8542 6.16238 13.6345 6.49708 13.3195 6.72267C13.1145 6.86656 12.9471 7.05774 12.8315 7.28002C12.7159 7.50229 12.6556 7.74914 12.6556 7.99967C12.6556 8.2502 12.7159 8.49704 12.8315 8.71932C12.9471 8.94159 13.1145 9.13277 13.3195 9.27667C13.6345 9.50226 13.8542 9.83695 13.936 10.2156C14.0177 10.5943 13.9557 10.9898 13.7619 11.3253C13.5681 11.6607 13.2564 11.912 12.8875 12.0303C12.5187 12.1487 12.1189 12.1255 11.7662 11.9653C11.539 11.8595 11.2897 11.81 11.0393 11.8209C10.789 11.8319 10.5449 11.903 10.3278 12.0282C10.1108 12.1535 9.92707 12.3292 9.79229 12.5404C9.65751 12.7517 9.57561 12.9924 9.55354 13.242C9.5168 13.6284 9.33732 13.9873 9.05014 14.2485C8.76296 14.5097 8.38872 14.6544 8.00054 14.6544C7.61235 14.6544 7.23812 14.5097 6.95094 14.2485C6.66376 13.9873 6.48427 13.6284 6.44754 13.242C6.4255 12.9923 6.3436 12.7515 6.20878 12.5402C6.07396 12.3288 5.89018 12.1531 5.67302 12.0278C5.45586 11.9026 5.21172 11.8315 4.96126 11.8206C4.7108 11.8097 4.4614 11.8594 4.2342 11.9653C3.88146 12.1255 3.48175 12.1487 3.11287 12.0303C2.74399 11.912 2.43232 11.6607 2.23853 11.3253C2.04473 10.9898 1.98268 10.5943 2.06444 10.2156C2.14621 9.83695 2.36594 9.50226 2.68087 9.27667C2.88595 9.13277 3.05336 8.94159 3.16893 8.71932C3.2845 8.49704 3.34484 8.2502 3.34484 7.99967C3.34484 7.74914 3.2845 7.50229 3.16893 7.28002C3.05336 7.05774 2.88595 6.86656 2.68087 6.72267C2.36638 6.49696 2.14704 6.1624 2.06547 5.78399C1.9839 5.40558 2.04594 5.01036 2.23953 4.67514C2.43311 4.33992 2.74441 4.08865 3.11293 3.97016C3.48145 3.85167 3.88086 3.87442 4.23354 4.034C4.46071 4.13982 4.71003 4.18936 4.9604 4.17841C5.21078 4.16747 5.45482 4.09636 5.67189 3.97112C5.88896 3.84587 6.07266 3.67017 6.20745 3.45889C6.34223 3.24761 6.42413 3.00697 6.4462 2.75733" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 10C9.10457 10 10 9.10457 10 8C10 6.89543 9.10457 6 8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10Z" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-sm font-medium">System Settings</span>
                  </button>

                  <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.6667 4.66663L8.67271 8.48463C8.4693 8.60277 8.23827 8.665 8.00304 8.665C7.76782 8.665 7.53678 8.60277 7.33337 8.48463L1.33337 4.66663" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M13.3334 2.66663H2.66671C1.93033 2.66663 1.33337 3.26358 1.33337 3.99996V12C1.33337 12.7363 1.93033 13.3333 2.66671 13.3333H13.3334C14.0698 13.3333 14.6667 12.7363 14.6667 12V3.99996C14.6667 3.26358 14.0698 2.66663 13.3334 2.66663Z" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-sm font-medium">Send Alert</span>
                  </button>

                  <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5.8335 1.33334V4.00001" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11.1665 1.33334V4.00001" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M13.1667 2.66666H3.83333C3.09695 2.66666 2.5 3.26361 2.5 3.99999V13.3333C2.5 14.0697 3.09695 14.6667 3.83333 14.6667H13.1667C13.903 14.6667 14.5 14.0697 14.5 13.3333V3.99999C14.5 3.26361 13.903 2.66666 13.1667 2.66666Z" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2.5 6.66666H14.5" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-sm font-medium">Schedule Maintenance</span>
                  </button>

                  <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.5 10V2" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M14.5 10V12.6667C14.5 13.0203 14.3595 13.3594 14.1095 13.6095C13.8594 13.8595 13.5203 14 13.1667 14H3.83333C3.47971 14 3.14057 13.8595 2.89052 13.6095C2.64048 13.3594 2.5 13.0203 2.5 12.6667V10" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M5.1665 6.66666L8.49984 9.99999L11.8332 6.66666" stroke="#374151" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-sm font-medium">Export Data</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
