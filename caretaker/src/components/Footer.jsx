import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-10 bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12 px-5 shadow-lg">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="bg-white rounded-full p-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8 text-gray-900">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Pet Connect</h2>
          </div>
          <p className="text-gray-300 leading-relaxed">Connecting pets with loving homes and creating lasting bonds.</p>
        </div>
        
        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">Quick Links</h3>
          <ul className="space-y-3">
            {[
              { href: "/about", label: "About Us" },
              { href: "/adopt", label: "Adopt a Pet" },
              { href: "/services", label: "Services" },
              { href: "/contact", label: "Contact" }
            ].map(({ href, label }) => (
              <li key={href}>
                <a 
                  href={href} 
                  className="text-gray-400 transition-colors duration-300 hover:text-white hover:pl-2 block"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Contact Information */}
        <div>
          <h3 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">Contact Us</h3>
          <div className="space-y-3 text-gray-400">
            <p className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>123 Pet Street, City, Country</span>
            </p>
            <p className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>support@petconnect.com</span>
            </p>
            <p className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>(123) 456-7890</span>
            </p>
          </div>
        </div>
        
        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">Connect With Us</h3>
          <div className="flex space-x-4 mt-4">
            {[
              { Icon: Facebook, href: "#", color: "text-blue-600" },
              { Icon: Instagram, href: "#", color: "text-pink-500" },
              { Icon: Twitter, href: "#", color: "text-blue-400" },
              { Icon: Linkedin, href: "#", color: "text-blue-700" }
            ].map(({ Icon, href, color }) => (
              <a 
                key={href} 
                href={href} 
                className={`${color} hover:opacity-75 transition-opacity duration-300`}
              >
                <Icon size={24} />
              </a>
            ))}
          </div>
        </div>
      </div>
      
      {/* Copyright Section */}
      <div className="text-center text-gray-500 mt-8 pt-6 border-t border-gray-700">
        <p>&copy; {new Date().getFullYear()} Pet Connect. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-2 text-sm">
          <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
          <span>|</span>
          <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;