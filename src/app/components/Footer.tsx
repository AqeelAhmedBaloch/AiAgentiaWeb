import { FaFacebook, FaLinkedin, FaGithub, FaRobot } from "react-icons/fa";

export default function Footer() {

  const socials = [
      { name: 'Facebook', icon: <FaFacebook className="w-4 h-4" />, href: '#' },
      { name: 'LinkedIn', icon: <FaLinkedin className="w-4 h-4" />, href: '#' },
      { name: 'GitHub', icon: <FaGithub className="w-4 h-4" />, href: '#' }
    ];

    return (
      <footer className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-gray-300 pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-6">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12">
            {/* Logo & Description */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-2 text-white">
                <span><FaRobot/></span>Agentia<span className="text-purple-400">World</span>
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed pr-4">
                AI-powered automation solutions that enhance customer experiences, improve efficiency, and drive business growth.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-500 tracking-wide">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                {['Home', 'Technology', 'Agents', 'Pricing', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-purple-400 transition-colors duration-200 flex items-center gap-2">
                      <span className="h-1 w-1 bg-purple-500 rounded-full"></span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Services */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-500 tracking-wide">Our Services</h3>
              <ul className="space-y-2 text-sm">
                {['AI Chatbots', 'Business Automation', 'Data Analytics', 'AI Consulting', 'Custom AI Solutions'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-purple-400 transition-colors duration-200 flex items-center gap-2">
                      <span className="h-1 w-1 bg-purple-500 rounded-full"></span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-500 tracking-wide">Stay Connected</h3>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <span className="text-purple-400">📧</span>
                  aqeelahmedbaloch@gmail.com
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-purple-400">📞</span>
                  +92 0321-2272-327
                </p>
              </div>

              <div className="pt-4 space-y-3">
                <p className="text-sm">Subscribe to our newsletter</p>
                <div className="flex">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-l-md focus:outline-none focus:border-purple-500 text-sm"
                  />
                  <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-r-md text-white transition-colors duration-200 text-sm">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800/50 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400">© 2025 Agentia World. All rights reserved.</p>
              <div className="flex items-center gap-6">
                {socials.map(({ name, icon, href }) => (
                  <a key={name} href={href} className="text-sm text-gray-400 hover:text-purple-400 transition-colors duration-200 flex items-center gap-2">{icon} {name}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
}
