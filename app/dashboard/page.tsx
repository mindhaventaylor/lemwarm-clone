'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { Mail, TrendingUp, Users, Check, AlertTriangle, Shield, BarChart3, Zap } from 'lucide-react';

interface OnboardingProgress {
  emailVerified: boolean;
  planSelected: boolean;
  emailProviderConnected: boolean;
  warmupStarted: boolean;
  currentStep: number;
}

interface Analytics {
  deliverabilityScore: number;
  totalEmailsSent: number;
  totalEmailsReceived: number;
  averageOpenRate: number;
  averageReplyRate: number;
  averageBounceRate: number;
  activeEmailAccounts: number;
  warmupProgress: number;
  dnsHealthScore: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [onboarding, setOnboarding] = useState<OnboardingProgress | null>(null);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [billingCycle, setBillingCycle] = useState<string>('monthly');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, onboardingRes, analyticsRes] = await Promise.all([
        fetch('/api/user/profile'),
        fetch('/api/onboarding/progress'),
        fetch('/api/dashboard/analytics')
      ]);

      const [profileData, onboardingData, analyticsData] = await Promise.all([
        profileRes.json(),
        onboardingRes.json(),
        analyticsRes.json()
      ]);

      if (profileData.success) {
        setUser(profileData.data);
      }
      
      if (onboardingData.success) {
        setOnboarding(onboardingData.data);
      }

      if (analyticsData.success) {
        setAnalytics(analyticsData.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlan = async () => {
    if (!selectedPlan) return;

    try {
      const response = await fetch('/api/billing/subscription', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: selectedPlan, billingCycle })
      });

      const data = await response.json();
      if (data.success) {
        fetchData();
      }
    } catch (error) {
      console.error('Error updating subscription:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar isLoggedIn={true} />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-orange border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar isLoggedIn={true} userEmail={user?.email} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-gray-600">Here's what's happening with your email deliverability</p>
        </div>

        {/* Onboarding Steps */}
        {onboarding && onboarding.currentStep < 4 && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-2 border-orange">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Setup</h2>
            <div className="space-y-4">
              {/* Step 1 */}
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                  onboarding.emailVerified ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  {onboarding.emailVerified && <Check className="w-5 h-5 text-white" />}
                  {!onboarding.emailVerified && <span className="text-white">1</span>}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Email verified</h3>
                  <p className="text-sm text-gray-600">Confirm your email address</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                  onboarding.planSelected ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  {onboarding.planSelected && <Check className="w-5 h-5 text-white" />}
                  {!onboarding.planSelected && <span className="text-white">2</span>}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Choose a plan</h3>
                  {!onboarding.planSelected && (
                    <div className="mt-3 space-y-3">
                      <div className="flex items-center space-x-4">
                        <select
                          value={selectedPlan}
                          onChange={(e) => setSelectedPlan(e.target.value)}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                        >
                          <option value="">Select a plan</option>
                          <option value="essential">Essential - $24/month</option>
                          <option value="smart">Smart - $40/month</option>
                        </select>
                        <select
                          value={billingCycle}
                          onChange={(e) => setBillingCycle(e.target.value)}
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                        >
                          <option value="monthly">Monthly</option>
                          <option value="quarterly">Quarterly</option>
                          <option value="yearly">Yearly</option>
                        </select>
                        <button
                          onClick={handleSelectPlan}
                          disabled={!selectedPlan}
                          className="px-6 py-2 bg-orange text-white rounded-lg font-semibold hover:bg-orange-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Select
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                  onboarding.emailProviderConnected ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  {onboarding.emailProviderConnected && <Check className="w-5 h-5 text-white" />}
                  {!onboarding.emailProviderConnected && <span className="text-white">3</span>}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Connect email provider</h3>
                  <p className="text-sm text-gray-600">Link your email account to start warming up</p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                  onboarding.warmupStarted ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  {onboarding.warmupStarted && <Check className="w-5 h-5 text-white" />}
                  {!onboarding.warmupStarted && <span className="text-white">4</span>}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Start lemwarm</h3>
                  <p className="text-sm text-gray-600">Begin the warm-up process</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analytics Dashboard */}
        {analytics && onboarding?.currentStep === 4 && (
          <>
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <BarChart3 className="w-8 h-8 text-orange" />
                  <span className={`text-2xl font-bold ${
                    analytics.deliverabilityScore >= 80 ? 'text-green-600' : 'text-orange'
                  }`}>
                    {analytics.deliverabilityScore}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-600">Deliverability Score</h3>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <Mail className="w-8 h-8 text-blue-500" />
                  <span className="text-2xl font-bold text-gray-900">{analytics.totalEmailsSent}</span>
                </div>
                <h3 className="text-sm font-medium text-gray-600">Emails Sent</h3>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <TrendingUp className="w-8 h-8 text-green-500" />
                  <span className="text-2xl font-bold text-gray-900">{analytics.averageOpenRate}%</span>
                </div>
                <h3 className="text-sm font-medium text-gray-600">Open Rate</h3>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <Shield className="w-8 h-8 text-purple-500" />
                  <span className="text-2xl font-bold text-gray-900">{analytics.dnsHealthScore}%</span>
                </div>
                <h3 className="text-sm font-medium text-gray-600">DNS Health</h3>
              </div>
            </div>

            {/* Detailed Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Warm-up Progress */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Warm-up Progress</h3>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-semibold text-gray-900">{analytics.warmupProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-orange h-3 rounded-full transition-all"
                      style={{ width: `${analytics.warmupProgress}%` }}
                    ></div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Accounts</span>
                    <span className="font-semibold text-gray-900">{analytics.activeEmailAccounts}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Emails Received</span>
                    <span className="font-semibold text-gray-900">{analytics.totalEmailsReceived}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Reply Rate</span>
                    <span className="font-semibold text-gray-900">{analytics.averageReplyRate}%</span>
                  </div>
                </div>
              </div>

              {/* Performance Overview */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Overview</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Zap className="w-5 h-5 text-green-500 mr-3" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Bounce Rate</p>
                      <p className="text-xs text-gray-600">{analytics.averageBounceRate}% - Excellent</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <AlertTriangle className="w-5 h-5 text-orange mr-3" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Spam Warnings</p>
                      <p className="text-xs text-gray-600">0 issues detected</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-5 h-5 text-blue-500 mr-3" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Engagement</p>
                      <p className="text-xs text-gray-600">Above average</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
