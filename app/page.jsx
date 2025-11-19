'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import api from '@/lib/api';

export default function HomePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [counts, setCounts] = useState({
    total: 0,
    email: 0,
    wa: 0,
    sms: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.push('/login');
    } else {
      fetchCounts();
    }
  }, [router]);

  const fetchCounts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/templates/count');
      setCounts(response.data);
    } catch (error) {
      console.error('Error fetching counts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <main className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Dashboard</h1>
            <p className="text-sm text-gray-600">Overview of your template management system</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Templates</p>
                  <h3 className="text-3xl font-bold text-gray-900">
                    {loading ? '...' : counts.total}
                  </h3>
                </div>
                <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📝</span>
                </div>
              </div>
              <a href="/templates" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                View all templates →
              </a>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Email Templates</p>
                  <h3 className="text-3xl font-bold text-gray-900">
                    {loading ? '...' : counts.email}
                  </h3>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">✉️</span>
                </div>
              </div>
              <p className="text-sm text-gray-500">Email notifications</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">WhatsApp Templates</p>
                  <h3 className="text-3xl font-bold text-gray-900">
                    {loading ? '...' : counts.wa}
                  </h3>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💬</span>
                </div>
              </div>
              <p className="text-sm text-gray-500">WhatsApp notifications</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">SMS Templates</p>
                  <h3 className="text-3xl font-bold text-gray-900">
                    {loading ? '...' : counts.sms}
                  </h3>
                </div>
                <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📱</span>
                </div>
              </div>
              <p className="text-sm text-gray-500">SMS notifications</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Getting Started</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-indigo-600 text-xs font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Create Templates</p>
                    <p className="text-sm text-gray-600">Build email or WhatsApp notification templates</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-indigo-600 text-xs font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Add Variables</p>
                    <p className="text-sm text-gray-600">Use dynamic content with template variables</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-indigo-600 text-xs font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Manage & Activate</p>
                    <p className="text-sm text-gray-600">Control template status and manage metadata</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Key Features</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-lg">✨</span>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Dynamic Templates</p>
                    <p className="text-xs text-gray-600">Support for variables and metadata</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-lg">🎯</span>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Multi-Channel</p>
                    <p className="text-xs text-gray-600">Email and WhatsApp support</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-lg">⚡</span>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Real-time Control</p>
                    <p className="text-xs text-gray-600">Instant template activation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
