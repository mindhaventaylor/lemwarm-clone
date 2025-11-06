'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Menu, X } from 'lucide-react';

interface NavbarProps {
  isLoggedIn?: boolean;
  userEmail?: string;
}

export default function Navbar({ isLoggedIn = false, userEmail }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="text-xl font-bold text-gray-900">lemwarm</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex ml-10 space-x-8">
              {isLoggedIn ? (
                <>
                  <Link href="/dashboard" className="text-gray-700 hover:text-orange transition-colors">
                    Dashboard
                  </Link>
                  <Link href="/billing" className="text-gray-700 hover:text-orange transition-colors">
                    Billing
                  </Link>
                  <Link href="/settings" className="text-gray-700 hover:text-orange transition-colors">
                    Settings
                  </Link>
                </>
              ) : (
                <>
                  <Link href="#features" className="text-gray-700 hover:text-orange transition-colors">
                    Features
                  </Link>
                  <Link href="#pricing" className="text-gray-700 hover:text-orange transition-colors">
                    Pricing
                  </Link>
                  <Link href="/services" className="text-gray-700 hover:text-orange transition-colors">
                    Services
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <button className="p-2 text-gray-600 hover:text-orange transition-colors">
                  <Search className="w-5 h-5" />
                </button>
                <span className="text-sm text-gray-700">{userEmail}</span>
                <button
                  onClick={async () => {
                    try {
                      const response = await fetch('/api/auth/logout', {
                        method: 'POST',
                        credentials: 'include'
                      });
                      
                      if (response.ok) {
                        window.location.href = '/';
                      }
                    } catch (error) {
                      console.error('Logout failed:', error);
                    }
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-gray-700 hover:text-orange transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-orange text-white rounded-lg hover:bg-orange-dark transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-orange transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            {isLoggedIn ? (
              <div className="flex flex-col space-y-4">
                <Link href="/dashboard" className="text-gray-700 hover:text-orange transition-colors">
                  Dashboard
                </Link>
                <Link href="/billing" className="text-gray-700 hover:text-orange transition-colors">
                  Billing
                </Link>
                <Link href="/settings" className="text-gray-700 hover:text-orange transition-colors">
                  Settings
                </Link>
                <button
                  onClick={async () => {
                    try {
                      const response = await fetch('/api/auth/logout', {
                        method: 'POST',
                        credentials: 'include'
                      });
                      
                      if (response.ok) {
                        window.location.href = '/';
                      }
                    } catch (error) {
                      console.error('Logout failed:', error);
                    }
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-center"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-4">
                <Link href="#features" className="text-gray-700 hover:text-orange transition-colors">
                  Features
                </Link>
                <Link href="#pricing" className="text-gray-700 hover:text-orange transition-colors">
                  Pricing
                </Link>
                <Link href="/services" className="text-gray-700 hover:text-orange transition-colors">
                  Services
                </Link>
                <Link
                  href="/login"
                  className="px-4 py-2 text-gray-700 hover:text-orange transition-colors text-center"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-orange text-white rounded-lg hover:bg-orange-dark transition-colors text-center"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
