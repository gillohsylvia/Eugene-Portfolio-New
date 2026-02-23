function showToast(message, type) {
  const existing = document.querySelector('.toast-alert');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-alert';
  toast.textContent = message;

  toast.style.cssText = `
    position: fixed;
    top: 2rem;
    right: 2rem;
    padding: 1.4rem 2.4rem;
    border-radius: 0.8rem;
    font-size: 1.6rem;
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    color: #fff;
    z-index: 9999;
    opacity: 0;
    transform: translateY(-1rem);
    transition: opacity 0.3s ease, transform 0.3s ease;
    background: ${type === 'success' ? '#00d48a' : '#ff4d4d'};
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.3);
  `;

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-1rem)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

document.getElementById('contact_form').addEventListener('submit', function(event) {
  event.preventDefault();

  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('number').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value
  };

  fetch('https://eugene-portfolio-2.onrender.com/request', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
  })
  .then(async response => {
    const text = await response.text();

    if (!text) {
      throw new Error('Empty response from server');
    }

    const data = JSON.parse(text);

    if (response.ok) {
      showToast('Message sent successfully!', 'success');
      document.getElementById('contact_form').reset();
    } else {
      console.error(data);
      showToast('Failed to send message: ' + (data.message || 'Unknown error'), 'error');
    }
  })
  .catch(error => {
    console.error('Network error:', error);
    showToast('Server error: ' + error.message, 'error');
  });
});
