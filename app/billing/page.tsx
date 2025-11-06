'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { CreditCard, FileText, Download, Check } from 'lucide-react';

interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  status: string;
  plan: string;
  amount: number;
  currency: string;
}

export default function BillingPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [subscription, setSubscription] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, invoicesRes, subscriptionRes] = await Promise.all([
        fetch('/api/user/profile'),
        fetch('/api/billing/invoices'),
        fetch('/api/billing/subscription')
      ]);

      const [profileData, invoicesData, subscriptionData] = await Promise.all([
        profileRes.json(),
        invoicesRes.json(),
        subscriptionRes.json()
      ]);

      if (profileData.success) setUser(profileData.data);
      if (invoicesData.success) setInvoices(invoicesData.data);
      if (subscriptionData.success) setSubscription(subscriptionData.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar isLoggedIn={true} />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-orange border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading billing information...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar isLoggedIn={true} userEmail={user?.email} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Billing & Subscription</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Plan */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Plan</h2>
              {subscription && (
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 capitalize">{subscription.plan} Plan</h3>
                    <p className="text-gray-600 mt-1">
                      ${subscription.amount}/{subscription.billingCycle === 'monthly' ? 'month' : subscription.billingCycle === 'quarterly' ? 'quarter' : 'year'}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Next billing date: {new Date(subscription.nextBillingDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    subscription.status === 'active' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {subscription.status}
                  </div>
                </div>
              )}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button className="px-6 py-2 bg-orange text-white rounded-lg font-semibold hover:bg-orange-dark transition-colors">
                  Change Plan
                </button>
              </div>
            </div>

            {/* Invoice History */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Invoice History</h2>
              <div className="space-y-4">
                {invoices.length > 0 ? (
                  invoices.map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between border-b border-gray-200 pb-4 last:border-0">
                      <div className="flex items-center">
                        <FileText className="w-10 h-10 text-gray-400 mr-4" />
                        <div>
                          <p className="font-semibold text-gray-900">{invoice.invoiceNumber}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(invoice.date).toLocaleDateString()} - {invoice.plan} Plan
                          </p>
                        </div>
                      </div>
                      <div className="text-right flex items-center space-x-4">
                        <div>
                          <p className="font-semibold text-gray-900">${invoice.amount}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            invoice.status === 'paid' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {invoice.status}
                          </span>
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Download className="w-5 h-5 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">No invoices yet</p>
                )}
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Method</h2>
              <div className="border-2 border-gray-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <CreditCard className="w-8 h-8 text-gray-400" />
                  <Check className="w-5 h-5 text-green-500" />
                </div>
                <p className="text-sm font-medium text-gray-900">Card ending in 4242</p>
                <p className="text-xs text-gray-500">Expires 12/25</p>
              </div>
              <button className="w-full px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Update Payment Method
              </button>
            </div>

            {/* Billing Information */}
            <div className="bg-white rounded-xl shadow-md p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Billing Information</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-600">Name</p>
                  <p className="font-semibold text-gray-900">{user?.fullName}</p>
                </div>
                <div>
                  <p className="text-gray-600">Email</p>
                  <p className="font-semibold text-gray-900">{user?.email}</p>
                </div>
                {user?.company && (
                  <div>
                    <p className="text-gray-600">Company</p>
                    <p className="font-semibold text-gray-900">{user.company}</p>
                  </div>
                )}
              </div>
              <button className="w-full mt-4 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Edit Information
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
