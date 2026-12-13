// Footer.jsx - Beautiful Footer Component
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube, 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope,
  FaArrowUp 
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full bg-linear-to-r from-gray-900 via-black to-gray-900 border-t-4 border-indigo-600/50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl animate-ping"></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Logo Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-3 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h2 className="text-3xl font-bold bg-linear-to-r from-white to-gray-200 bg-clip-text text-transparent">
                  TravelHub
                </h2>
                <p className="text-gray-400 text-sm mt-1">Your journey starts here</p>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="flex space-x-4 mb-8">
              {[
                { icon: FaFacebook, color: 'from-blue-600 to-blue-700', href: '#' },
                { icon: FaTwitter, color: 'from-sky-400 to-sky-500', href: '#' },
                { icon: FaInstagram, color: 'from-pink-500 to-purple-600', href: '#' },
                { icon: FaYoutube, color: 'from-red-500 to-red-600', href: '#' }
              ].map(({ icon: Icon, color, href }, index) => (
                <a
                  key={index}
                  href={href}
                  className="group p-3 rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-110 hover:shadow-xl border border-white/20"
                >
                  <Icon className={`w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300`} />
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
              <h4 className="text-white font-semibold mb-4 flex items-center">
                📧 Stay Updated
              </h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                />
                <button className="bg-linear-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-8 flex items-center">
              🚀 Quick Links
              <span className="ml-2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            </h4>
            <div className="space-y-4 text-gray-300">
              {[
                'Popular Destinations',
                'Flight Bookings',
                'Hotel Deals',
                'Car Rentals',
                'Travel Insurance',
                'Group Tours'
              ].map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex items-center space-x-3 group hover:text-white transition-all duration-300 hover:translate-x-2"
                >
                  <div className="w-2 h-2 bg-linear-to-r from-blue-400 to-indigo-500 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 origin-left" />
                  <span>{link}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold text-white mb-8">🛫 Services</h4>
            <div className="space-y-4 text-gray-300">
              {[
                'Domestic Flights',
                'International Tours',
                'Luxury Resorts',
                'Adventure Packages',
                'Visa Assistance',
                '24/7 Support'
              ].map((service, index) => (
                <a
                  key={index}
                  href="#"
                  className="block py-2 px-3 rounded-xl hover:bg-white/10 hover:text-white transition-all duration-300"
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold text-white mb-8">📞 Contact Us</h4>
            <div className="space-y-6 text-gray-300">
              <div className="flex items-start space-x-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300">
                <FaMapMarkerAlt className="w-6 h-6 mt-1 text-emerald-400 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Sīrkāzhi, Tamil Nadu</p>
                  <p className="text-sm">India - 609110</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300">
                <FaPhone className="w-6 h-6 text-blue-400 hrink-0" />
                <div>
                  <p className="font-semibold text-white">+91 98765 43210</p>
                  <p className="text-sm text-gray-400">24/7 Support</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300">
                <FaEnvelope className="w-6 h-6 text-orange-400 shrink-0" />
                <span className="font-mono font-semibold text-white break-all">
                  hello@travelhub.com
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 mt-16 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-gray-400 text-sm">
            <p>
              © 2026 TravelHub. All rights reserved. | 
              <a href="#" className="text-white hover:text-blue-400 ml-2 font-semibold transition-colors">
                Privacy Policy
              </a>
            </p>
            
            <div className="flex items-center space-x-6">
              <span>Powered by</span>
              <div className="flex items-center space-x-2 text-white text-xs bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
                React + Tailwind
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-full shadow-2xl hover:shadow-3xl hover:scale-110 transition-all duration-300 border-4 border-white/20 backdrop-blur-sm z-50 flex items-center justify-center animate-bounce" title="Back to Top">
        <FaArrowUp className="w-6 h-6" />
      </button>

      {/* Custom Scrollbar for Footer (optional) */}
        <style dangerouslySetInnerHTML={{
        __html: `
            .footer-container::-webkit-scrollbar {
            width: 6px;
            }
            .footer-container::-webkit-scrollbar-track {
            background: rgba(255,255,255,0.05);
            border-radius: 10px;
            }
            .footer-container::-webkit-scrollbar-thumb {
            background: linear-gradient(to bottom, #3b82f6, #6366f1);
            border-radius: 10px;
            }
        `
        }} />
    </footer>
  );
};

export default Footer;
