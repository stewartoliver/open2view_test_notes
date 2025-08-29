import React, { useState } from 'react';
import NotesForm from './NotesForm';

const NotesFormWrapper = ({ note, submitText, cancelPath, csrfToken }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState([]);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setErrors([]);

    // Check if we have a CSRF token
    if (!csrfToken) {
      setErrors(['CSRF token not found. Please refresh the page and try again.']);
      setIsSubmitting(false);
      return;
    }

    try {
      const url = note ? `/notes/${note.id}` : '/notes';
      const method = note ? 'PATCH' : 'POST';
      
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken,
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          note: formData
        })
      });

      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Server returned non-JSON response. Please try again.');
      }

      const result = await response.json();

      if (response.ok && result.success) {
        // Redirect on success
        window.location.href = result.redirect_url;
      } else {
        // Handle errors
        if (result.errors && Array.isArray(result.errors)) {
          setErrors(result.errors);
        } else {
          setErrors(['An unexpected error occurred. Please try again.']);
        }
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      if (error.message.includes('non-JSON response')) {
        setErrors([error.message]);
      } else {
        setErrors(['Network error. Please check your connection and try again.']);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {errors.length > 0 && (
        <div className="page-container mb-4">
          <div className="alert-error">
            <h3 className="font-medium mb-2">Please fix the following errors:</h3>
            <ul className="list-disc list-inside text-sm">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      
      <NotesForm
        note={note}
        onSubmit={handleSubmit}
        submitText={submitText}
        cancelPath={cancelPath}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

export default NotesFormWrapper;
