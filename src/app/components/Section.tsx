import React from "react";
import { FaBrain, FaCloud, FaRobot, FaNetworkWired } from "react-icons/fa";

const Section = () => {
  return (
    <section id="technology" className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white py-6 md:py-10 px-4 md:px-12 lg:px-44">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center mb-6 md:mb-10 px-2 md:px-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-purple-300 mb-3 md:mb-4">
            Powering AI with advanced technology.
          </h1>
          <p className="text-xs md:text-sm text-gray-400 max-w-3xl">
            Agentic AI harnesses cutting-edge AI to enable seamless automation and smart decision-making.
          </p>
        </div>

        {/* First Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { icon: <FaBrain />, title: "Machine Learning", desc: "AI that continuously improves through data-driven learning." },
            { icon: <FaCloud />, title: "Cloud AI", desc: "Highly scalable AI models deployed in secure cloud environments." },
            { icon: <FaRobot />, title: "Autonomous Agents", desc: "AI-powered virtual assistants that streamline workflows." },
            { icon: <FaNetworkWired />, title: "Deep Learning", desc: "Neural networks that mimic human intelligence and decision-making." },
          ].map((item, index) => (
            <div key={index} className="bg-slate-800/50 backdrop-blur-sm p-4 md:p-6 rounded-lg border border-purple-500/20 hover:border-purple-500 transition-all duration-300 flex flex-col items-center hover:scale-105 cursor-pointer">
              <div className="text-purple-400 text-3xl md:text-4xl mb-2">{item.icon}</div>
              <h2 className="text-base md:text-lg text-purple-200 font-medium text-center mb-2">{item.title}</h2>
              <p className="text-xs md:text-sm text-gray-300 text-center">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section;
