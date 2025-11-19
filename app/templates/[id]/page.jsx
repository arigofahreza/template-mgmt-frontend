'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import api from '@/lib/api';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import TemplateForm from '@/components/TemplateForm';

export default function TemplateDetailPage() {
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    fetchTemplate();
  }, [router, id]);

  const fetchTemplate = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/templates/get-one/${id}`);
      setTemplate(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch template: ' + (err.response?.data?.detail || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      setSaving(true);
      await api.put(`/templates/update/${id}`, formData);
      alert('Template updated successfully!');
      router.push('/templates');
    } catch (err) {
      alert('Failed to update template: ' + (err.response?.data?.detail || err.message));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this template?')) {
      return;
    }

    try {
      await api.delete(`/templates/delete/${id}`);
      alert('Template deleted successfully!');
      router.push('/templates');
    } catch (err) {
      alert('Failed to delete template: ' + (err.response?.data?.detail || err.message));
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Edit Template</h1>
              <p className="text-sm text-gray-600">Update template information</p>
            </div>
            <button
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
            >
              Delete Template
            </button>
          </div>

          {loading ? (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-sm text-gray-600">Loading template...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          ) : template ? (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <TemplateForm
                initialData={template}
                onSubmit={handleSubmit}
                isLoading={saving}
              />
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
