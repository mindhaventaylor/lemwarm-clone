import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Shield, BarChart3, Users, Check, TrendingUp, Zap, Lock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Send emails that <span className="text-orange">actually get delivered</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              lemwarm helps you improve email deliverability, avoid spam folders, and maximize your inbox placement with automated warm-up and monitoring.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="px-8 py-4 bg-orange text-white rounded-lg text-lg font-semibold hover:bg-orange-dark transition-colors shadow-lg"
              >
                Start Free Trial
              </Link>
              <Link
                href="#pricing"
                className="px-8 py-4 bg-white text-gray-700 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors border-2 border-gray-300"
              >
                View Pricing
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange mb-2">20,000+</div>
              <div className="text-gray-600">Email Domains</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange mb-2">150+</div>
              <div className="text-gray-600">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange mb-2">98%</div>
              <div className="text-gray-600">Delivery Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything you need for perfect deliverability
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive tools to warm up your emails and maintain high delivery rates
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-xl border-2 border-gray-200 hover:border-orange transition-colors">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-orange" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Automated Warm-up</h3>
              <p className="text-gray-600">
                Gradually increase your email volume with automated warm-up sequences across 20,000+ domains worldwide.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl border-2 border-gray-200 hover:border-orange transition-colors">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-orange" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">DNS Monitoring</h3>
              <p className="text-gray-600">
                Continuous monitoring of SPF, DKIM, DMARC, and MX records to ensure optimal email authentication.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl border-2 border-gray-200 hover:border-orange transition-colors">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-orange" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Deliverability Score</h3>
              <p className="text-gray-600">
                Real-time scoring of your email deliverability with actionable insights to improve performance.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-8 rounded-xl border-2 border-gray-200 hover:border-orange transition-colors">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-orange" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Smart Analytics</h3>
              <p className="text-gray-600">
                Detailed analytics on open rates, reply rates, and bounce rates to optimize your campaigns.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-8 rounded-xl border-2 border-gray-200 hover:border-orange transition-colors">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-orange" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Blacklist Protection</h3>
              <p className="text-gray-600">
                Proactive monitoring and alerts to prevent your domain from being blacklisted.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-8 rounded-xl border-2 border-gray-200 hover:border-orange transition-colors">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-orange" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Team Collaboration</h3>
              <p className="text-gray-600">
                Manage multiple email accounts and team members with role-based access control.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-xl text-gray-600">
              Choose the plan that fits your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Essential Plan */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-orange transition-all shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Essential</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-5xl font-bold text-gray-900">$24</span>
                <span className="text-gray-600 ml-2">/month</span>
                <span className="ml-4 text-gray-500 line-through">$29</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">Essential content email</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">DNS check</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">Deliverability score</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">1 email account</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">Email support</span>
                </li>
              </ul>
              <Link
                href="/register"
                className="block w-full px-6 py-3 bg-gray-100 text-gray-900 rounded-lg text-center font-semibold hover:bg-gray-200 transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Smart Plan */}
            <div className="bg-white rounded-2xl p-8 border-2 border-orange hover:shadow-2xl transition-all shadow-lg relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-orange text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Smart</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-5xl font-bold text-orange">$40</span>
                <span className="text-gray-600 ml-2">/month</span>
                <span className="ml-4 text-gray-500 line-through">$49</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">All Essential features</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">Smart cluster</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">Smart content email</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">Enhanced deliverability monitoring</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">5 email accounts</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-600">Priority support</span>
                </li>
              </ul>
              <Link
                href="/register"
                className="block w-full px-6 py-3 bg-orange text-white rounded-lg text-center font-semibold hover:bg-orange-dark transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to improve your email deliverability?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Join thousands of businesses using lemwarm to reach the inbox
          </p>
          <Link
            href="/register"
            className="inline-block px-8 py-4 bg-white text-orange rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
