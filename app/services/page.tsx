'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Mail, Calendar, List, ArrowRight, CheckCircle } from 'lucide-react';

export default function ServicesPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar isLoggedIn={isLoggedIn} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Complete Email Marketing Ecosystem
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Three powerful services that work together to boost your email deliverability, 
            automate your outreach, and streamline your scheduling.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* LemWarm */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-orange rounded-xl flex items-center justify-center mb-6">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">LemWarm</h3>
            <p className="text-gray-600 mb-6">
              Automated email warm-up service that builds your sender reputation 
              and ensures your emails reach the inbox.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                3-4 week automated warm-up
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                20,000+ domain network
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                DNS monitoring & verification
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Deliverability scoring
              </li>
            </ul>
            <button className="w-full bg-orange text-white py-3 rounded-lg font-semibold hover:bg-orange-dark transition-colors">
              Start Warm-up
            </button>
          </div>

          {/* LemList */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mb-6">
              <List className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">LemList</h3>
            <p className="text-gray-600 mb-6">
              Cold email automation platform that helps you scale your outreach 
              with personalized campaigns and sequence management.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Email sequence automation
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Personalization at scale
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                A/B testing capabilities
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Detailed analytics
              </li>
            </ul>
            <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
              Try LemList
            </button>
          </div>

          {/* LemCal */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mb-6">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">LemCal</h3>
            <p className="text-gray-600 mb-6">
              Smart calendar and scheduling tool that makes booking meetings 
              effortless with automated availability and reminders.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Smart availability detection
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Automated reminders
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Calendar integrations
              </li>
              <li className="flex items-center text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Team scheduling
              </li>
            </ul>
            <button className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">
              Book Meetings
            </button>
          </div>
        </div>

        {/* Integration Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Seamless Integration
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              All three services work together to create a complete email marketing workflow, 
              from warming up your domain to closing deals.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
            <div className="flex items-center space-x-2">
              <Mail className="w-6 h-6 text-orange" />
              <span className="font-medium">Warm up domain</span>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <div className="flex items-center space-x-2">
              <List className="w-6 h-6 text-blue-500" />
              <span className="font-medium">Send campaigns</span>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <div className="flex items-center space-x-2">
              <Calendar className="w-6 h-6 text-green-500" />
              <span className="font-medium">Schedule meetings</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to boost your email success?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Start with LemWarm to improve your deliverability, then expand your workflow 
            with LemList and LemCal for a complete email marketing solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-orange text-white rounded-lg font-semibold hover:bg-orange-dark transition-colors">
              Start Free Trial
            </button>
            <button className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              View Pricing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
