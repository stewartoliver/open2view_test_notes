import React from 'react';
import { createRoot } from 'react-dom/client';
import NotesFormWrapper from './components/NotesFormWrapper';

// Make React components available globally
window.React = React;
window.NotesFormWrapper = NotesFormWrapper;

// Initialize React components when the page loads
document.addEventListener('DOMContentLoaded', () => {
  // Initialize notes form if the container exists
  const notesFormContainer = document.getElementById('notes-form-container');
  if (notesFormContainer) {
    const root = createRoot(notesFormContainer);
    
    // Get data from the container
    const noteData = notesFormContainer.dataset.note ? 
      JSON.parse(notesFormContainer.dataset.note) : null;
    const submitText = notesFormContainer.dataset.submitText || 'Create Note';
    const cancelPath = notesFormContainer.dataset.cancelPath || '/notes';
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    
    root.render(
      <NotesFormWrapper
        note={noteData}
        submitText={submitText}
        cancelPath={cancelPath}
        csrfToken={csrfToken}
      />
    );
  }
});
