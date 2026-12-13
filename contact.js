const form = document.getElementById('contact-form');
const status = document.getElementById('status');
const messages = {
  name: 'Enter your name.',
  email: 'Enter an email address like name@example.com.',
  message: 'Write a message.'
};
const fields = Object.keys(messages).map(id => document.getElementById(id));
form.noValidate = true;

function check(field) {
  const ok = field.validity.valid && field.value.trim() !== '';
  field.setAttribute('aria-invalid', String(!ok));
  document.getElementById(field.id + '-error').textContent = ok ? '' : messages[field.id];
  return ok;
}

fields.forEach(f => f.addEventListener('input', () => {
  if (f.getAttribute('aria-invalid') === 'true') check(f);
}));

form.addEventListener('submit', event => {
  const invalid = fields.filter(f => !check(f));
  if (invalid.length) {
    event.preventDefault();
    status.textContent = '';
    invalid[0].focus();
  } else {
    status.textContent = 'Opening your email app. Send the draft to finish.';
  }
});
