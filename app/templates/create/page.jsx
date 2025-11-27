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

  const handleSubmit = async (formData, files) => {
    try {
      setLoading(true);
      
      // Create FormData for multipart/form-data
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('channel', formData.channel);
      formDataToSend.append('subject', formData.subject || '');
      formDataToSend.append('body', formData.body);
      formDataToSend.append('variables', JSON.stringify(formData.variables));
      formDataToSend.append('metadatas', JSON.stringify(formData.metadatas));
      formDataToSend.append('is_active', formData.is_active);
      formDataToSend.append('created_by', 'admin'); // Get from auth context
      
      // Append files
      if (files && files.length > 0) {
        files.forEach(file => {
          formDataToSend.append('files', file);
        });
      }
      
      await api.post('/templates/add', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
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
