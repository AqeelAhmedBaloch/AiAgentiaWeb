import React from "react";

const Perfect = () => {
  return (
    <section id="perfect" className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white min-h-screen py-8 sm:py-12">
      <div className="container px-4 sm:px-6 mx-auto">
        {/* Header Section */}
        <div className="flex flex-wrap w-full mb-8 sm:mb-12 flex-col items-center text-center">
          <div className="w-full px-4 sm:px-0 sm:w-4/5 lg:w-2/3">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-3 sm:mb-4 text-purple-300">
              Choose the Perfect AI Plan.
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl mx-auto">
              Scale your business with intelligent AI solutions tailored for you.
            </p>
          </div>
        </div>

        {/* Card Section  */}
        <div className="flex flex-col lg:flex-row justify-center items-center gap-6 sm:gap-8 px-4">
          {/* Starter Plan */}
          <div className="w-full sm:w-[380px] lg:w-[320px] mb-6 lg:mb-0">
            <div className="bg-slate-800/80 text-white p-6 sm:p-8 rounded-xl shadow-lg text-center transform transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:shadow-2xl hover:border-2 hover:border-purple-500 backdrop-blur-none h-full cursor-pointer">
              <h2 className="text-lg font-semibold text-purple-300">Starter</h2>
              <p className="text-3xl font-bold mt-2">
                $<span className="text-4xl">499</span>/month
              </p>
              <div className="mt-4 space-y-2 text-sm text-gray-300">
                <p className="flex items-center gap-5">
                  ✅ 2 AI Agent Instances
                </p>
                <p className="flex items-center gap-2">
                  ✅ Basic Neural Processing
                </p>
                <p className="flex items-center gap-2">
                  ✅ 24/7 Support
                </p>
                <p className="flex items-center gap-2">
                  ✅ Weekly Analytics
                </p>
                <p className="flex items-center gap-2">
                  ✅ Basic Integration Support
                </p>
              </div>
              <button className="mt-6 w-full py-2 bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-blue-600 transition-colors duration-150">
                Get Started
              </button>
            </div>
          </div>

          {/* Professional Plan */}
          <div className="w-full sm:w-[380px] lg:w-[320px] mb-6 lg:mb-0">
            <div className="bg-gradient-to-br from-slate-800/90 via-blue-900/50 to-purple-900/50 text-white p-6 sm:p-8 rounded-xl shadow-lg text-center transform transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:shadow-blue-500/20 hover:border-2 hover:border-blue-400 backdrop-blur-sm relative h-full cursor-pointer">
              {/* <div className="absolute -top-2 right-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 text-xs rounded-full shadow-lg">
                Popular
              </div> */}
              <h2 className="text-lg font-semibold text-blue-300">Professional</h2>
              <p className="text-3xl font-bold mt-2">
                $<span className="text-4xl text-purple-300">999</span><span className="text-blue-300">/month</span>
              </p>
              <div className="mt-4 space-y-2 text-sm text-blue-200">
                <p className="flex items-center gap-5">✅ 5 AI Agent Instances</p>
                <p className="flex items-center gap-2">✅ Advanced Neural Processing</p>
                <p className="flex items-center gap-2">✅ Priority Support</p>
                <p className="flex items-center gap-2">✅ Daily Analytics</p>
                <p className="flex items-center gap-2">✅ Full Integration Support</p>
              </div>
              <button className="mt-6 w-full py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-600 transition-colors duration-150 shadow-lg">
                Get Started
              </button>
            </div>
          </div>

          {/* Enterprise Plan */}
          <div className="w-full sm:w-[380px] lg:w-[320px]">
            <div className="bg-slate-800/80 text-white p-6 sm:p-8 rounded-xl shadow-lg text-center transform transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:shadow-2xl hover:border-2 hover:border-purple-500 backdrop-blur-none h-full cursor-pointer">
              <h2 className="text-lg font-semibold text-purple-300">Enterprise</h2>
              <p className="text-3xl font-bold mt-2">
                $<span className="text-4xl">1499</span>/month
              </p>
              <div className="mt-4 space-y-2 text-sm text-gray-300">
                <p className="flex items-center gap-5">✅ Unlimited AI Agents</p>
                <p className="flex items-center gap-2">✅ Custom Neural Networks</p>
                <p className="flex items-center gap-2">✅ 24/7 Dedicated Support</p>
                <p className="flex items-center gap-2">✅ Real-time Analytics</p>
                <p className="flex items-center gap-2">✅ Custom Integration Solutions</p>
              </div>
              <button className="mt-6 w-full py-2 bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-blue-600 transition-colors duration-150">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Perfect;
