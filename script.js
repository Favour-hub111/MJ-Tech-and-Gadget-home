const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const contactForm = document.getElementById('contact-form');
const formStatus = document.querySelector('.form-status');
const submitButton = contactForm?.querySelector('button[type="submit"]');

navToggle?.addEventListener('click', () => {
  siteNav?.classList.toggle('active');
});

function showStatus(message, type = 'info') {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.classList.remove('success', 'error');
  formStatus.classList.add(type);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
  return /^\+?[0-9\s\-()]{7,20}$/.test(phone.trim());
}

async function submitContactForm(event) {
  event.preventDefault();

  if (!contactForm) return;

  const name = contactForm.name?.value.trim();
  const email = contactForm.email?.value.trim();
  const phone = contactForm.phone?.value.trim();
  const inquiryType = contactForm.inquiry_type?.value;
  const subject = contactForm.subject?.value.trim();
  const message = contactForm.message?.value.trim();

  if (!name || !email || !phone || !inquiryType || !subject || !message) {
    showStatus('Please fill in all of the fields before sending.', 'error');
    return;
  }

  if (!validateEmail(email)) {
    showStatus('Please enter a valid email address.', 'error');
    return;
  }

  if (!validatePhone(phone)) {
    showStatus('Please enter a valid phone number.', 'error');
    return;
  }

  submitButton?.setAttribute('disabled', 'true');
  submitButton?.classList.add('loading');
  showStatus('Sending your inquiry, please wait…');

  try {
    const formData = new FormData(contactForm);
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    showStatus('Your message has been sent successfully! We will contact you soon.', 'success');
    contactForm.reset();
  } catch (error) {
    console.error('Contact form submit error:', error);
    showStatus('There was a problem sending your message. Please try again in a few minutes or email us directly.', 'error');
  } finally {
    submitButton?.removeAttribute('disabled');
    submitButton?.classList.remove('loading');
  }
}

contactForm?.addEventListener('submit', submitContactForm);
