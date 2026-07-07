const form = document.getElementById('settingsForm');
const message = document.getElementById('formMessage');

const fields = {
  fullName: document.getElementById('fullName'),
  email: document.getElementById('email'),
  password: document.getElementById('password'),
  confirmPassword: document.getElementById('confirmPassword'),
  theme: document.getElementById('theme')
};

const errorMap = {
  fullName: document.getElementById('fullNameError'),
  email: document.getElementById('emailError'),
  password: document.getElementById('passwordError'),
  confirmPassword: document.getElementById('confirmPasswordError'),
  theme: document.getElementById('themeError')
};

function setError(fieldName, text) {
  const field = fields[fieldName];
  const error = errorMap[fieldName];
  if (field) {
    field.classList.toggle('invalid', Boolean(text));
  }
  if (error) {
    error.textContent = text;
  }
}

function validateFullName() {
  const value = fields.fullName.value.trim();
  if (!value) {
    setError('fullName', 'Please enter your full name.');
    return false;
  }
  if (value.length < 2) {
    setError('fullName', 'Name must be at least 2 characters.');
    return false;
  }
  setError('fullName', '');
  return true;
}

function validateEmail() {
  const value = fields.email.value.trim();
  if (!value) {
    setError('email', 'Email is required.');
    return false;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(value)) {
    setError('email', 'Enter a valid email address.');
    return false;
  }
  setError('email', '');
  return true;
}

function validatePassword() {
  const value = fields.password.value;
  if (!value) {
    setError('password', 'Password is required.');
    return false;
  }
  if (value.length < 8) {
    setError('password', 'Use at least 8 characters.');
    return false;
  }
  if (!/(?=.*[A-Z])(?=.*\d)/.test(value)) {
    setError('password', 'Include one uppercase letter and one number.');
    return false;
  }
  setError('password', '');
  return true;
}

function validateConfirmPassword() {
  const value = fields.confirmPassword.value;
  if (!value) {
    setError('confirmPassword', 'Please confirm your password.');
    return false;
  }
  if (value !== fields.password.value) {
    setError('confirmPassword', 'Passwords do not match.');
    return false;
  }
  setError('confirmPassword', '');
  return true;
}

function validateTheme() {
  const value = fields.theme.value;
  if (!value) {
    setError('theme', 'Choose a theme.');
    return false;
  }
  setError('theme', '');
  return true;
}

function validateForm() {
  const checks = [
    validateFullName(),
    validateEmail(),
    validatePassword(),
    validateConfirmPassword(),
    validateTheme()
  ];

  return checks.every(Boolean);
}

Object.values(fields).forEach((field) => {
  field.addEventListener('input', () => {
    if (field.id === 'fullName') validateFullName();
    if (field.id === 'email') validateEmail();
    if (field.id === 'password') {
      validatePassword();
      validateConfirmPassword();
    }
    if (field.id === 'confirmPassword') validateConfirmPassword();
    if (field.id === 'theme') validateTheme();
  });

  field.addEventListener('blur', () => {
    if (field.id === 'fullName') validateFullName();
    if (field.id === 'email') validateEmail();
    if (field.id === 'password') {
      validatePassword();
      validateConfirmPassword();
    }
    if (field.id === 'confirmPassword') validateConfirmPassword();
    if (field.id === 'theme') validateTheme();
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const isValid = validateForm();

  if (isValid) {
    message.textContent = 'Settings saved successfully.';
    message.className = 'form-message success';
  } else {
    message.textContent = 'Please fix the highlighted fields.';
    message.className = 'form-message error';
  }
});
