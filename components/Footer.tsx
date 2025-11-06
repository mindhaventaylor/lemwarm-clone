import React from 'react';
import Link from 'next/link';
import { Mail, Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="text-xl font-bold">lemwarm</span>
            </div>
            <p className="text-gray-400 text-sm">
              Email deliverability platform that helps you avoid spam folders and improve inbox placement.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#features" className="text-gray-400 hover:text-orange transition-colors">Features</Link></li>
              <li><Link href="#pricing" className="text-gray-400 hover:text-orange transition-colors">Pricing</Link></li>
              <li><Link href="/services/lemwarm" className="text-gray-400 hover:text-orange transition-colors">lemwarm</Link></li>
              <li><Link href="/services/lemlist" className="text-gray-400 hover:text-orange transition-colors">lemlist</Link></li>
              <li><Link href="/services/lemcal" className="text-gray-400 hover:text-orange transition-colors">lemcal</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#about" className="text-gray-400 hover:text-orange transition-colors">About</Link></li>
              <li><Link href="#blog" className="text-gray-400 hover:text-orange transition-colors">Blog</Link></li>
              <li><Link href="#careers" className="text-gray-400 hover:text-orange transition-colors">Careers</Link></li>
              <li><Link href="#contact" className="text-gray-400 hover:text-orange transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#docs" className="text-gray-400 hover:text-orange transition-colors">Documentation</Link></li>
              <li><Link href="#help" className="text-gray-400 hover:text-orange transition-colors">Help Center</Link></li>
              <li><Link href="#status" className="text-gray-400 hover:text-orange transition-colors">Status</Link></li>
              <li><Link href="#privacy" className="text-gray-400 hover:text-orange transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; 2025 lemwarm. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-orange transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-orange transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-orange transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-orange transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
