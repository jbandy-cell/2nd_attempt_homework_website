const form = document.getElementById('contactForm');
const apiResult = document.getElementById('apiResult');
console.log("JS file connected!");


const fields = [
  { input: document.getElementById('fullname'), error: document.getElementById('fullNameError'), name: 'Full Name' },
  { input: document.getElementById('email'), error: document.getElementById('emailError'), name: 'Email Address' },
  { input: document.getElementById('phone'), error: document.getElementById('phoneError'), name: 'Phone Number' },
  { input: document.getElementById('message'), error: document.getElementById('messageError'), name: 'Message' }
];

fields.forEach(({ input, error }) => {
  input.addEventListener('input', () => {
    error.textContent = '';
    input.classList.remove('invalid');
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let isValid = true;

  fields.forEach(({ input, error, name }) => {
    if (input.value.trim() === '') {
      error.textContent = `${name} is required.`;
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

  if (!isValid) return;

  apiResult.style.display = 'block';
  apiResult.textContent = 'Submitting form...';

  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: fields[0].input.value.trim(),
      email: emailValue,
      phone: fields[2].input.value.trim(),
      message: fields[3].input.value.trim()
    })
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      apiResult.innerHTML = `
        <strong>Success!</strong><br>
        Form Validated and sent.<br>
        <small>API Response ID: #${data.id} for ${data.name}</small>
      `;
      form.reset();
    })
    .catch((error) => {
      apiResult.textContent = `Submission failed: ${error.message}`;
    });
});
