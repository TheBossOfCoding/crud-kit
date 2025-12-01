
class CRUDkit {
  constructor(settings = {}) {
    this.settings = {
      spinnerClass: 'spinner-border spinner-border-sm',
      toastDuration: 3000,
      confirmDeleteMessage: 'Are you sure you want to delete this item?',
      loadingText: 'Loading...',
      ...settings
    };
    
    this.init();
  }

  init() {
    console.log('CRUDkit initialized');
  }

    save(options) {
        // STEP 1: Validate options
        if (!options || typeof options !== 'object') {
            throw new Error('Options object is required for save() method.');
        }

        let isOptionValid = true;
        let errorMessages = [];

        // Check for form selector OR form element
        if (!options.formSelector && !options.formElement) {
            isOptionValid = false;
            errorMessages.push('formSelector or formElement is required.');
        }

        if (!options.url || typeof options.url !== 'string' || options.url.trim() === '') {
            isOptionValid = false;
            errorMessages.push('url is required.');
        }

        if (!isOptionValid) {
            throw new Error('Invalid options for save() method: ' + errorMessages.join(' '));
        }

        // STEP 2: Get the form element
        const formElement = options.formElement || document.querySelector(options.formSelector);
        
        if (!formElement || formElement.nodeName !== 'FORM') {
            throw new Error('Form element not found or invalid.');
        }
        
        // STEP 3: Find submit button
        const submitButton = options.submitButtonSelector 
            ? formElement.querySelector(options.submitButtonSelector)
            : formElement.querySelector('button[type="submit"], input[type="submit"]');
        
        // STEP 4: Validate form
        const validationResult = this._validateForm(formElement);
        if (!validationResult.valid) {
            this._showErrorModal('Please fix the following errors:<br>' + validationResult.errors.join('<br>'));
            return; // Stop here, don't submit
        }
        
        // STEP 5: Get form data (the actual values)
        const formData = this._getFormData(formElement);
        
        // STEP 6: Show spinner
        const buttonState = this._showButtonSpinner(submitButton);
        
        // STEP 7: Make request
        this._makeRequest(options.url, 'POST', formData)
            .then(response => {
                // Success!
                this._hideButtonSpinner(submitButton, buttonState);
                this._showToast('Saved successfully!', 'success');
                
                if (options.onSuccess) {
                    options.onSuccess(response);
                }
            })
            .catch(error => {
                // Error!
                this._hideButtonSpinner(submitButton, buttonState);
                this._showErrorModal('Save failed: ' + error.message);
                
                if (options.onError) {
                    options.onError(error);
                }
            });
    }

    delete(options) {
        // options should contain:
        // - url: API endpoint for delete (e.g., '/api/users/123')
        // - confirmMessage: (optional) custom confirmation text
        // - onSuccess: callback function when delete succeeds
        // - onError: callback function when delete fails
        
        // STEP 1: Validate that we have required parameters
        // Check if url was provided
        // Throw error if missing
        
        // STEP 2: Show confirmation modal
        // Create and display a modal asking "Are you sure?"
        // Use confirmMessage from options or default from settings
        // Modal should have:
        //   - Message text
        //   - Cancel button (closes modal)
        //   - Confirm/Delete button (proceeds with delete)
        // Helper function: this._showConfirmModal(message, onConfirm)
        
        // STEP 3: Wait for user choice
        // If user clicks Cancel:
        //   - Close modal
        //   - Return/exit (do nothing)
        // If user clicks Confirm:
        //   - Proceed to next step
        
        // STEP 4: Show spinner on the Confirm button
        // Disable the confirm button and show loading state
        // Keep modal open but prevent further clicks
        // Helper function: this._showButtonSpinner(confirmButton)
        
        // STEP 5: Make AJAX DELETE request
        // Use fetch() API with DELETE method
        // Send to the provided url
        // Helper function: this._makeRequest(url, 'DELETE')
        
        // STEP 6: Handle the response
        // If successful:
        //   - Close the confirmation modal
        //   - Show success toast ("Item deleted successfully")
        //   - Call options.onSuccess callback if provided
        // If error:
        //   - Hide spinner on confirm button
        //   - Show error message in the modal (or close modal and show error modal)
        //   - Call options.onError callback if provided
        
        console.log('Delete called with:', options);
    }
    
    _showButtonSpinner(button) {
        if (!button) return null;
        
        const originalState = {
            innerHTML: button.innerHTML,
            disabled: button.disabled
        };
        
        const spinnerHtml = `<span class="${this.settings.spinnerClass}"></span> ${this.settings.loadingText}`;
        
        button.innerHTML = spinnerHtml;
        button.disabled = true;
        
        return originalState;
    }

    _hideButtonSpinner(button, originalState) {
        if (!button || !originalState) return;
        
        button.innerHTML = originalState.innerHTML;
        button.disabled = originalState.disabled;
    }

    _hideButtonSpinner(button, originalState) {
        // Restore button's original HTML content
        // Restore button's original disabled state
    }

    _validateForm(form) {
        // Check each input with validation attributes:
        // - required: field must not be empty
        // - type="email": must be valid email format
        // - pattern: must match regex pattern
        // - minlength/maxlength: check length
        // - min/max (for numbers): check range
        // 
        // Use HTML5 Constraint Validation API:
        // - input.checkValidity() returns true/false
        // - input.validationMessage gives error message
        //
        // Collect all errors and return them
        // Return: { valid: true/false, errors: [...] }
    }

    _getFormData(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        return data;
    }

    _makeRequest(url, method, data) {
        // Use fetch() API to make HTTP request
        // Return a Promise that resolves with response
        // 
        // Example structure:
        // return fetch(url, {
        //   method: method,
        //   headers: { 'Content-Type': 'application/json' },
        //   body: data ? JSON.stringify(data) : null
        // })
        // .then(response => {
        //   if (!response.ok) throw new Error('Request failed');
        //   return response.json();
        // });
        //
        // Should handle:
        // - Network errors
        // - HTTP error status codes (400, 500, etc.)
        // - Parsing JSON response
    }

    _showToast(message, type) {
        // type can be: 'success', 'error', 'info', 'warning'
        // Create a toast notification element
        // Style it based on type (green for success, red for error)
        // Append to a toast container in the page
        // Auto-hide after this.settings.toastDuration milliseconds
        // 
        // Could use libraries like Toastify, or build custom HTML:
        // <div class="toast toast-success">Message here</div>
    }

    _showErrorModal(message) {
        // Create a modal with error message
        // Modal structure:
        //   - Backdrop (darkened overlay)
        //   - Modal dialog with:
        //     - Error icon
        //     - Error message text
        //     - Close button
        // Append to document body
        // Add click listener to close when backdrop or button clicked
    }

    _showConfirmModal(message, onConfirm) {
        // Create a confirmation modal
        // Modal structure:
        //   - Backdrop
        //   - Modal dialog with:
        //     - Confirmation message
        //     - Cancel button (just closes modal)
        //     - Confirm button (calls onConfirm callback)
        // 
        // When Confirm clicked:
        //   - Call onConfirm()
        //   - Keep modal open (will be closed after delete completes)
        // When Cancel clicked:
        //   - Close and remove modal
        //   - Do nothing else
        //
        // Return reference to confirm button so we can add spinner to it
    }

    _closeModal(modal) {
        // Remove modal element from DOM
        // Remove backdrop
        // Cleanup any event listeners
    }
}

// ==============================================
// EXPORT
// ==============================================
// If using modules:
// export default CRUDkit;

// If using traditional script tag (IIFE pattern):
// (function(window) {
//   // ... all the code above ...
//   window.CRUDkit = CRUDkit;
// })(window);
