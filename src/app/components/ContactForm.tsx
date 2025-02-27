import React from 'react';

const ContactForm = () => {
  return (
    <div id='contact' className="min-h-[100vh] bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white py-8">
      <div className="container mx-auto px-4 flex flex-col items-center">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Get in <span className="text-blue-400">Touch</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Have questions or want to work together? Send us a message!
          </p>
        </div>

        {/* Form Section */}
        <div className="w-full max-w-md bg-gray-900/60 backdrop-blur-sm shadow-lg rounded-lg p-8">
          <form>
            <div className="mb-2">
              <label className="block text-gray-400 mb-2">Full Name</label>
              <input type="text" placeholder="Enter Name" className="w-full p-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-400" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-400 mb-2">Email Address</label>
              <input type="email" placeholder="abc@abc.com" className="w-full p-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-400" />
            </div>
            <div className="mb-6">
              <label className="block text-gray-400 mb-2">Your Message</label>
              <textarea placeholder="Write your message..." className="w-full p-3 rounded-lg bg-gray-800 text-white h-28 focus:outline-none focus:ring-2 focus:ring-blue-400"></textarea>
            </div>
            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
