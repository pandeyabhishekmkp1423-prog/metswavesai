/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-navy pt-24 pb-12 text-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">Metawaves AI</span>
          </div>
          <p className="text-gray-400 leading-relaxed mb-8">
            Empowering the next generation of digital creators and AI engineers with high-end, industry-focused training modules.
          </p>
          <div className="flex gap-4">
            {[<Facebook size={20} />, <Twitter size={20} />, <Instagram size={20} />, <Linkedin size={20} />].map((icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 flex items-center gap-2">
            <span className="w-6 h-1 bg-primary rounded-full"></span> Quick Links
          </h4>
          <ul className="space-y-4 text-gray-400">
            {['Home', 'About Us', 'Latest Events', 'Blogs & News', 'Contact'].map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-primary hover:translate-x-1 transition-all inline-block">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 flex items-center gap-2">
            <span className="w-6 h-1 bg-primary rounded-full"></span> Our Courses
          </h4>
          <ul className="space-y-4 text-gray-400">
            {['AI & ML', 'UI/UX Design', 'Video Editing', 'Full Stack Dev', 'Digital Marketing'].map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-primary hover:translate-x-1 transition-all inline-block">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 flex items-center gap-2">
            <span className="w-6 h-1 bg-primary rounded-full"></span> Contact Info
          </h4>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <MapPin size={18} />
              </div>
              <p className="text-gray-400 text-sm">123 AI Boulevard, Creative Hub, Silicon Valley, CA 94043</p>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Phone size={18} />
              </div>
              <p className="text-gray-400 text-sm">+1 (555) 000-1234</p>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Mail size={18} />
              </div>
              <p className="text-gray-400 text-sm">admissions@metawaves.ai</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-500 text-sm text-center">
          © 2024 Metawaves AI Education. All Rights Reserved. Designed for the Future.
        </p>
        <div className="flex gap-8 text-gray-500 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookies Settings</a>
        </div>
      </div>
    </footer>
  );
}
