'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import api from '@/lib/api';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import TemplateForm from '@/components/TemplateForm';

export default function CreateTemplatePage() {
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.push('/login');
    }
  }, [router]);

  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      await api.post('/templates/add', formData);
      alert('Template created successfully!');
      router.push('/templates');
    } catch (err) {
      alert('Failed to create template: ' + (err.response?.data?.detail || err.message));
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
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Create Template</h1>
            <p className="text-sm text-gray-600">Add a new notification template</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <TemplateForm onSubmit={handleSubmit} isLoading={loading} />
          </div>
        </main>
      </div>
    </div>
  );
}
