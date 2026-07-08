/**
 * Contact form AJAX submission with success/error alerts.
 */
(function () {
  'use strict';

  const form = document.getElementById('contact-form');
  if (!form) return;

  const alertBox = document.getElementById('contact-alert');
  const submitBtn = document.getElementById('contact-submit');
  const label = submitBtn?.querySelector('.btn-label');
  const loading = submitBtn?.querySelector('.btn-loading');

  const showAlert = (type, message) => {
    if (!alertBox) return;
    alertBox.className = `alert ${type === 'success' ? 'alert-success-custom' : 'alert-danger-custom'}`;
    alertBox.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'} me-2"></i>${message}`;
    alertBox.classList.remove('d-none');
  };

  const setLoading = (isLoading) => {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    if (label) label.classList.toggle('d-none', isLoading);
    if (loading) loading.classList.toggle('d-none', !isLoading);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setLoading(true);
    if (alertBox) alertBox.classList.add('d-none');

    try {
      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());

      const res = await fetch('/contact', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        const details =
          data.errors && data.errors.length
            ? data.errors.map((err) => err.msg).join(' ')
            : data.message || 'Something went wrong.';
        showAlert('error', details);
        return;
      }

      showAlert('success', data.message || 'Message sent successfully!');
      form.reset();
    } catch (err) {
      showAlert('error', 'Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  });
})();
