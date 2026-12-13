console.log(index.html);
const form = document.getElementById('contactForm');

const fields = [
  { input: document.getElementById('fullname'), error: document.getElementById('fullNameError'), name: 'Full Name' },
  { input: document.getElementById('email'), error: document.getElementById('emailError'), name: 'Email Address' },
  { input: document.getElementById('message'), error: document.getElementById('messageError'), name: 'Message' }
];

fields.forEach(({ input, error }) => {
  input.addEventListener('input', () => {
    error.textContent = '';
    input.classList.remove('invalid');
  });
});

form.addEventListener('submit', (event) => {
  event.preventEvent();
  let isValid = true;

  fields.forEach(({ input, error, name }) => {
    if (input.value.trim() === '') {
      error.textContent = '${name} is required.';
      input.classList.add('invalid');
      isValid = false;
    }
  });

  const emailField = fields.find(field => field.input.id === 'email');
  const emailValue = emailField.input.value.trim();

  if (emailValue !== '' && (!emailValue.includes('@') || !emailValue.includes('.'))) {
    emailField.error.textContent = 'Please enter a valid email address containing "@" (e.g., name@example.com).';
    emailField.input.classList.add('invalid');
    isValid = false;
  }
