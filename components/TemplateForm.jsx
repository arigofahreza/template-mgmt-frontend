'use client';

import { useState } from 'react';

export default function TemplateForm({ initialData = {}, onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    channel: initialData.channel || 'email',
    subject: initialData.subject || '',
    body: initialData.body || '',
    metadatas: initialData.metadatas || {},
    variables: initialData.variables || {},
    is_active: initialData.is_active !== undefined ? initialData.is_active : true,
  });

  const [metadatasText, setMetadatasText] = useState(
    JSON.stringify(initialData.metadatas || {}, null, 2)
  );
  const [variablesText, setVariablesText] = useState(
    JSON.stringify(initialData.variables || {}, null, 2)
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      const parsedMetadatas = metadatasText ? JSON.parse(metadatasText) : {};
      const parsedVariables = variablesText ? JSON.parse(variablesText) : {};
      
      onSubmit({
        ...formData,
        metadatas: parsedMetadatas,
        variables: parsedVariables,
      });
    } catch (error) {
      alert('Invalid JSON format in metadatas or variables');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Template Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
            placeholder="Enter template name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Channel *
          </label>
          <select
            name="channel"
            value={formData.channel}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
          >
            <option value="email">Email</option>
            <option value="wa">WhatsApp</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Subject *
        </label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
          placeholder="Enter subject"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Body *
        </label>
        <textarea
          name="body"
          value={formData.body}
          onChange={handleChange}
          required
          rows="6"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none text-sm"
          placeholder="Enter template body"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Metadatas (JSON)
          </label>
          <textarea
            value={metadatasText}
            onChange={(e) => setMetadatasText(e.target.value)}
            rows="6"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none font-mono text-xs"
            placeholder='{"key": "value"}'
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Variables (JSON)
          </label>
          <textarea
            value={variablesText}
            onChange={(e) => setVariablesText(e.target.value)}
            rows="6"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none font-mono text-xs"
            placeholder='{"variable_name": "default_value"}'
          />
        </div>
      </div>

      <div className="flex items-center gap-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <input
          type="checkbox"
          name="is_active"
          checked={formData.is_active}
          onChange={handleChange}
          className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
        />
        <label className="text-sm font-medium text-gray-700">
          Active template
        </label>
      </div>

      <div className="flex gap-3 pt-4 border-t border-gray-200">
        <button
          type="submit"
          disabled={isLoading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Saving...' : 'Save Template'}
        </button>
      </div>
    </form>
  );
}
