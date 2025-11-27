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

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [existingAttachments, setExistingAttachments] = useState(initialData.attachments || []);
  const [showPreview, setShowPreview] = useState(false);
  const [previewMode, setPreviewMode] = useState('split'); // 'split', 'preview-only', 'edit-only'
  const [showTemplateMenu, setShowTemplateMenu] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [showUploadSuccess, setShowUploadSuccess] = useState(false);
  const [lastUploadedImage, setLastUploadedImage] = useState(null);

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

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const removeExistingAttachment = (index) => {
    setExistingAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const isHtmlContent = (text) => {
    // Check if content contains HTML tags
    const htmlTagRegex = /<\/?[a-z][\s\S]*>/i;
    return htmlTagRegex.test(text);
  };

  const replaceVariablesInPreview = (text) => {
    let preview = text;
    try {
      const vars = variablesText ? JSON.parse(variablesText) : {};
      Object.keys(vars).forEach(key => {
        const regex = new RegExp(`{{\\s*${key}\\s*}}`, 'g');
        preview = preview.replace(regex, vars[key]);
      });
    } catch (error) {
      // If JSON parse fails, just return original text
    }
    return preview;
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/svg+xml', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      alert('Invalid file type. Please upload JPG, PNG, GIF, SVG, or WebP images.');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size too large. Maximum size is 5MB.');
      return;
    }

    try {
      setUploadingImage(true);
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('http://localhost:8123/api/v1/images/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      setUploadedImages(prev => [...prev, data]);
      setLastUploadedImage(data);
      
      // Insert image tag to body at cursor position or end
      const imageTag = `<img src="${data.url}" alt="${data.filename}" style="max-width: 100%; height: auto;" />`;
      setFormData(prevData => ({ ...prevData, body: prevData.body + '\n' + imageTag }));
      
      // Show success modal
      setShowUploadSuccess(true);
    } catch (error) {
      alert('Failed to upload image: ' + error.message);
    } finally {
      setUploadingImage(false);
      // Reset file input
      e.target.value = '';
    }
  };

  const copyImageUrl = (url) => {
    navigator.clipboard.writeText(url);
    alert('Image URL copied to clipboard!');
  };

  const insertImageTag = (url, filename) => {
    const imageTag = `<img src="${url}" alt="${filename}" style="max-width: 100%; height: auto;" />`;
    setFormData(prevData => ({ ...prevData, body: prevData.body + '\n' + imageTag }));
  };

  const insertHtmlTemplate = (type) => {
    const templates = {
      welcome: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #4F46E5; color: white; padding: 20px; text-align: center; }
    .content { padding: 20px; background: #f9fafb; }
    .button { display: inline-block; padding: 12px 24px; background: #4F46E5; color: white; text-decoration: none; border-radius: 5px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Welcome to Our Platform!</h1>
    </div>
    <div class="content">
      <p>Hi {{name}},</p>
      <p>Thank you for joining us. We're excited to have you on board!</p>
      <p style="text-align: center; margin: 30px 0;">
        <a href="https://example.com" class="button">Get Started</a>
      </p>
      <p>Best regards,<br>The Team</p>
    </div>
  </div>
</body>
</html>`,
      notification: `<!DOCTYPE html>
<html>
<head>
  <style>
    .notification { border-left: 4px solid #10B981; padding: 16px; background: #F0FDF4; margin: 20px 0; }
    .notification h3 { margin: 0 0 8px 0; color: #065F46; }
    .notification p { margin: 0; color: #047857; }
  </style>
</head>
<body>
  <div class="notification">
    <h3>{{title}}</h3>
    <p>{{message}}</p>
    <small>Sent at: {{timestamp}}</small>
  </div>
</body>
</html>`,
      invoice: `<!DOCTYPE html>
<html>
<head>
  <style>
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
    th { background: #f3f4f6; font-weight: bold; }
    .total { font-size: 18px; font-weight: bold; color: #4F46E5; }
  </style>
</head>
<body>
  <h2>Invoice #{{invoice_number}}</h2>
  <p>Dear {{customer_name}},</p>
  <table>
    <tr><th>Item</th><th>Amount</th></tr>
    <tr><td>{{item_name}}</td><td>{{amount}}</td></tr>
    <tr><td class="total">Total</td><td class="total">{{total}}</td></tr>
  </table>
  <p>Thank you for your business!</p>
</body>
</html>`
    };
    
    setFormData({ ...formData, body: templates[type] });
    setShowTemplateMenu(false);
    setPreviewMode('split');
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
      }, selectedFiles, existingAttachments);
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
        {formData.subject.includes('{{') && formData.subject.includes('}}') && (
          <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded">
            <p className="text-xs font-medium text-blue-700 mb-1">Preview with variables:</p>
            <p className="text-sm text-gray-900">{replaceVariablesInPreview(formData.subject)}</p>
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Body *
          </label>
          <div className="flex items-center gap-2">
            {!isHtmlContent(formData.body) && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowTemplateMenu(!showTemplateMenu)}
                  className="px-3 py-1 text-xs font-medium rounded bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  📋 HTML Templates
                </button>
                {showTemplateMenu && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowTemplateMenu(false)}
                    />
                    <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                      <button
                        type="button"
                        onClick={() => insertHtmlTemplate('welcome')}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-t-lg"
                      >
                        📧 Welcome Email
                      </button>
                      <button
                        type="button"
                        onClick={() => insertHtmlTemplate('notification')}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        🔔 Notification
                      </button>
                      <button
                        type="button"
                        onClick={() => insertHtmlTemplate('invoice')}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-b-lg"
                      >
                        🧾 Invoice
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
        
        {isHtmlContent(formData.body) && (
          <div className="mb-2 p-2 bg-indigo-50 border border-indigo-200 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs text-indigo-700">💡 HTML detected - Variables like <code className="px-1 bg-white rounded">{'{{name}}'}</code> will be replaced in preview</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <input
                  type="file"
                  id="image-upload"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={uploadingImage}
                />
                <label
                  htmlFor="image-upload"
                  className={`px-3 py-1 text-xs font-medium rounded cursor-pointer ${
                    uploadingImage
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {uploadingImage ? '⏳ Uploading...' : '🖼️ Upload Image'}
                </label>
              </div>
              <button
                type="button"
                onClick={() => setPreviewMode('edit-only')}
                className={`px-3 py-1 text-xs font-medium rounded ${
                  previewMode === 'edit-only'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                ✏️ Edit
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('split')}
                className={`px-3 py-1 text-xs font-medium rounded ${
                  previewMode === 'split'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                ⚡ Split
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('preview-only')}
                className={`px-3 py-1 text-xs font-medium rounded ${
                  previewMode === 'preview-only'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                👁️ Preview
              </button>
            </div>
          </div>
        )}
        
        <div className={`grid gap-4 ${previewMode === 'split' && isHtmlContent(formData.body) ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {(previewMode === 'edit-only' || previewMode === 'split' || !isHtmlContent(formData.body)) && (
            <div>
              {previewMode === 'split' && isHtmlContent(formData.body) && (
                <div className="mb-2 text-xs font-medium text-gray-600">HTML Code</div>
              )}
              {previewMode === 'split' && isHtmlContent(formData.body) ? (
                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <textarea
                    name="body"
                    value={formData.body}
                    onChange={handleChange}
                    required
                    className="w-full h-[522px] px-3 py-2 border-0 focus:ring-2 focus:ring-indigo-500 outline-none resize-y text-sm font-mono"
                    placeholder="Enter template body (supports HTML)"
                  />
                </div>
              ) : (
                <textarea
                  name="body"
                  value={formData.body}
                  onChange={handleChange}
                  required
                  rows="10"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-y text-sm font-mono"
                  placeholder="Enter template body (supports HTML)"
                />
              )}
            </div>
          )}
          
          {(previewMode === 'preview-only' || previewMode === 'split') && isHtmlContent(formData.body) && (
            <div>
              {previewMode === 'split' && (
                <div className="mb-2 text-xs font-medium text-gray-600">Preview</div>
              )}
              <div className="border border-gray-300 rounded-lg overflow-hidden resize-y" style={{ minHeight: '240px', maxHeight: '800px', height: '522px' }}>
                <div className="bg-gray-800 px-3 py-2 border-b border-gray-700 flex items-center justify-between">
                  <span className="text-xs font-medium text-white">HTML Preview</span>
                  <span className="text-xs text-gray-400">Variables replaced</span>
                </div>
                <div 
                  className="p-4 bg-white overflow-auto"
                  style={{ height: 'calc(100% - 42px)' }}
                  dangerouslySetInnerHTML={{ __html: replaceVariablesInPreview(formData.body) }}
                />
              </div>
            </div>
          )}
        </div>

        {uploadedImages.length > 0 && (
          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-xs font-medium text-green-800 mb-2">📸 Uploaded Images ({uploadedImages.length}):</p>
            <div className="space-y-2">
              {uploadedImages.map((image, index) => (
                <div key={index} className="flex items-center justify-between bg-white p-2 rounded border border-green-200">
                  <div className="flex items-center gap-2 flex-1">
                    <img src={image.url} alt={image.filename} className="w-10 h-10 object-cover rounded" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-900 truncate">{image.filename}</p>
                      <p className="text-xs text-gray-500">{(image.size / 1024).toFixed(2)} KB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => copyImageUrl(image.url)}
                      className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                      title="Copy URL"
                    >
                      📋 Copy URL
                    </button>
                    <button
                      type="button"
                      onClick={() => insertImageTag(image.url, image.filename)}
                      className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200"
                      title="Insert to body"
                    >
                      ➕ Insert
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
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

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Attachments
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
          <div className="text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="mt-4">
              <label htmlFor="file-upload" className="cursor-pointer">
                <span className="text-indigo-600 hover:text-indigo-700 font-medium">Upload files</span>
                <input
                  id="file-upload"
                  name="files"
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  className="sr-only"
                />
              </label>
              <p className="text-xs text-gray-500 mt-1">PDF, Excel, Word, Images up to 10MB each</p>
            </div>
          </div>

          {/* Selected Files */}
          {selectedFiles.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">New Files:</p>
              <ul className="space-y-2">
                {selectedFiles.map((file, index) => (
                  <li key={index} className="flex items-center justify-between bg-white p-2 rounded border border-gray-200">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">📎</span>
                      <span className="text-sm text-gray-700">{file.name}</span>
                      <span className="text-xs text-gray-500">({(file.size / 1024).toFixed(2)} KB)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Existing Attachments */}
          {existingAttachments.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Existing Attachments:</p>
              <ul className="space-y-2">
                {existingAttachments.map((attachment, index) => (
                  <li key={index} className="flex items-center justify-between bg-blue-50 p-2 rounded border border-blue-200">
                    <div className="flex items-center gap-2">
                      <span className="text-blue-600">📎</span>
                      <a
                        href={attachment.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:text-blue-700 underline"
                      >
                        {attachment.filename}
                      </a>
                      <span className="text-xs text-gray-500">({(attachment.size / 1024).toFixed(2)} KB)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeExistingAttachment(index)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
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

      {/* Image Upload Success Modal */}
      {showUploadSuccess && lastUploadedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✅</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Image Uploaded Successfully!</h3>
              <div className="mb-4">
                <img 
                  src={lastUploadedImage.url} 
                  alt={lastUploadedImage.filename} 
                  className="max-w-full h-auto rounded border border-gray-200 mx-auto"
                  style={{ maxHeight: '200px' }}
                />
              </div>
              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <p className="text-sm font-medium text-gray-700 mb-1">{lastUploadedImage.filename}</p>
                <p className="text-xs text-gray-500">Size: {(lastUploadedImage.size / 1024).toFixed(2)} KB</p>
                <div className="mt-2 p-2 bg-white rounded border border-gray-200">
                  <p className="text-xs text-gray-600 break-all">{lastUploadedImage.url}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">Image tag has been inserted into the body</p>
              <button
                type="button"
                onClick={() => setShowUploadSuccess(false)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
