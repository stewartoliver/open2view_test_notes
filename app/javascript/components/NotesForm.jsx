import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';

const NotesForm = ({ note, onSubmit, submitText, cancelPath, isSubmitting = false }) => {
  const [formData, setFormData] = useState({
    title: note?.title || '',
    content: note?.content || '',
    public: note?.public || false
  });
  const [showPreview, setShowPreview] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const togglePreview = () => {
    setShowPreview(!showPreview);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">
          {note ? 'Edit Note' : 'New Note'}
        </h1>
        <div className="flex space-x-3">
          {note && (
            <a href={`/notes/${note.id}`} className="btn-link">
              View Note
            </a>
          )}
          <a href={cancelPath} className="btn-link">
            Back to Notes
          </a>
        </div>
      </div>

      <div className="max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="card">
            <div className="card-header">
              <h2 className="text-lg font-medium text-gray-900">
                {note ? 'Edit Note Details' : 'Note Details'}
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="title" className="form-label">
                  Title
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter note title"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="content" className="form-label">
                    Content (Markdown supported)
                  </label>
                  <button
                    type="button"
                    onClick={togglePreview}
                    className="btn-secondary text-sm px-3 py-1"
                    disabled={isSubmitting}
                  >
                    {showPreview ? 'Edit' : 'Preview'}
                  </button>
                </div>
                
                {showPreview ? (
                  <div className="border border-gray-300 rounded-md p-4 bg-gray-50 min-h-[300px] overflow-y-auto">
                    <div className="prose max-w-none">
                      <div className="markdown-content">
                        <ReactMarkdown>{formData.content}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-1">
                    <textarea
                      id="content"
                      name="content"
                      value={formData.content}
                      onChange={handleInputChange}
                      rows={12}
                      className="form-input font-mono text-sm"
                      placeholder="Write your note content here using markdown...&#10;&#10;# Headers&#10;**Bold text**&#10;*Italic text*&#10;- Lists&#10;1. Numbered lists&#10;&#10;[Links](url)&#10;![Images](image-url)"
                      required
                      disabled={isSubmitting}
                    />
                    <p className="mt-2 text-sm text-gray-500">
                      💡 <strong>Markdown Tips:</strong> Use # for headers, ** for bold, * for italic, - for lists, and [text](url) for links.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="public"
                  name="public"
                  checked={formData.public}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-sky-600 focus:ring-sky-500 border-gray-300 rounded"
                  disabled={isSubmitting}
                />
                <label htmlFor="public" className="ml-2 block text-sm text-gray-900">
                  Make this note public
                </label>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <a href={cancelPath} className="btn-secondary">
                Cancel
              </a>
              <button 
                type="submit" 
                className="btn-primary w-auto px-6"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : submitText}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NotesForm;
