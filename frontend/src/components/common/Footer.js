import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiYoutube, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { GiKnifeFork } from 'react-icons/gi';

const Footer = () => (
  <footer className="bg-[#080808] border-t border-white/5 pt-16 pb-8">
    <div className="container-max px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
              <GiKnifeFork className="text-black text-lg" />
            </div>
            <span className="font-serif text-xl font-bold text-white">Luxe<span className="text-gold">Dine</span></span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-5">
            Experience the finest dining with our premium hotel & restaurant. Crafted with passion, served with elegance.
          </p>
          <div className="flex gap-3">
            {[
              { icon: FiInstagram, href: '#', color: 'hover:text-pink-400' },
              { icon: FiFacebook, href: '#', color: 'hover:text-blue-400' },
              { icon: FiYoutube, href: '#', color: 'hover:text-red-400' },
            ].map(({ icon: Icon, href, color }, i) => (
              <a key={i} href={href} className={`w-9 h-9 glass rounded-full flex items-center justify-center text-gray-400 ${color} transition-all hover:scale-110`}>
                <Icon className="text-sm" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-lg text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {[['Home', '/'], ['Menu', '/menu'], ['Reserve Table', '/reservation'], ['Order Online', '/order'], ['Feedback', '/feedback']].map(([label, path]) => (
              <li key={path}>
                <Link to={path} className="text-gray-400 text-sm hover:text-amber-400 transition-colors flex items-center gap-2">
                  <span className="w-1 h-1 bg-amber-500 rounded-full" />{label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-serif text-lg text-white mb-4">Contact Us</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-gray-400 text-sm">
              <FiMapPin className="text-amber-400 mt-0.5 shrink-0" />
              <span>123 Luxury Avenue, Food Street, Mumbai - 400001</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400 text-sm">
              <FiPhone className="text-amber-400 shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400 text-sm">
              <FiMail className="text-amber-400 shrink-0" />
              <span>info@luxedine.com</span>
            </li>
          </ul>
          <div className="mt-4 text-gray-400 text-sm">
            <p className="font-medium text-gray-300 mb-1">Opening Hours</p>
            <p>Mon–Sun: 11:00 AM – 11:00 PM</p>
          </div>
        </div>

        {/* Map */}
        <div>
          <h4 className="font-serif text-lg text-white mb-4">Find Us</h4>
          <div className="rounded-xl overflow-hidden h-36 glass border border-white/10">
            <iframe
              title="Restaurant Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1703000000000!5m2!1sen!2sin"
              width="100%" height="100%" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-gray-500 text-sm">© 2024 LuxeDine. All rights reserved.</p>
        <p className="text-gray-500 text-sm">Crafted with ❤️ for premium dining experience</p>
      </div>
    </div>
  </footer>
);

export default Footer;
