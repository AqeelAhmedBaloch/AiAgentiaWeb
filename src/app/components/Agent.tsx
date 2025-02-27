import React from "react";
import { FaBrain, FaCloud, FaRobot, FaNetworkWired } from "react-icons/fa";
const Agent = () => {
  return (
    <div>
      {/* Second Section */}
      <section id="agent" className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white py-4 px-4 md:px-12 lg:px-44">
        <div className="text-center mt-8 md:mt-16 px-2 md:px-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-purple-300 mb-4">
            AI Agents: Smarter, Faster, Efficient.
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 max-w-3xl mx-auto">
            Boost productivity with AI-driven agents that automate tasks,
            optimize workflows, and enhance decision-making. 🚀
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-12">
          {[
            {
              icon: <FaBrain />,
              title: "Smart Automation",
              desc: "Reduce manual effort with AI-powered workflows.",
            },
            {
              icon: <FaCloud />,
              title: "Real-Time Decision Making",
              desc: "Adaptive intelligence for dynamic solutions.",
            },
            {
              icon: <FaRobot />,
              title: "Seamless Integration",
              desc: "Works effortlessly with existing systems.",
            },
            {
              icon: <FaNetworkWired />,
              title: "Scalable & Secure",
              desc: "Built for performance and reliability.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm p-4 md:p-6 rounded-lg border border-purple-500/20 hover:border-purple-500 transition-all duration-300 flex flex-col items-center hover:scale-105 cursor-pointer"
            >
              <div className="text-purple-400 text-3xl md:text-4xl mb-2">{item.icon}</div>
              <h2 className="text-lg md:text-xl text-purple-200 font-medium text-center mb-2">
                {item.title}
              </h2>
              <p className="text-xs md:text-sm text-gray-300 text-center">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Agent;
