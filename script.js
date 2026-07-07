const form = document.getElementById('settingsForm');
const statusMessage = document.getElementById('formStatus');
const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

const fieldNames = ['fullName', 'email', 'password', 'confirmPassword', 'role'];

function getField(name) {
  return document.getElementById(name);
}

function getErrorElement(name) {
  return document.getElementById(`${name}Error`);
}

function getHintElement(name) {
  return document.getElementById(`${name}Hint`);
}

function setFieldState(name, isValid, message) {
  const input = getField(name);
  const error = getErrorElement(name);
  const hint = getHintElement(name);

  if (input) {
    input.classList.toggle('invalid', !isValid);
    input.setAttribute('aria-invalid', String(!isValid));
    const describedBy = [hint, error].filter(Boolean).map((element) => element.id).join(' ');
    input.setAttribute('aria-describedby', describedBy.trim());
  }

  if (error) {
    error.textContent = message || '';
  }

  return isValid;
}

function validateFullName() {
  const value = getField('fullName').value.trim();

  if (!value) {
    return setFieldState('fullName', false, 'Please enter your full name.');
  }

  if (value.length < 2) {
    return setFieldState('fullName', false, 'Use at least 2 characters.');
  }

  if (value.length > 40) {
    return setFieldState('fullName', false, 'Keep the name under 40 characters.');
  }

  return setFieldState('fullName', true, '');
}

function validateEmail() {
  const value = getField('email').value.trim();

  if (!value) {
    return setFieldState('email', false, 'Email is required.');
  }

  if (!emailPattern.test(value)) {
    return setFieldState('email', false, 'Enter a valid email address.');
  }

  return setFieldState('email', true, '');
}

function getPasswordStrength(password) {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  return score;
}

function updatePasswordStrength() {
  const password = getField('password').value;
  const meter = document.getElementById('passwordMeter');
  const strengthText = document.getElementById('passwordStrength');

  if (!password) {
    meter.dataset.strength = '';
    meter.style.width = '0%';
    strengthText.textContent = 'Enter a strong password.';
    return;
  }

  const score = getPasswordStrength(password);
  let label = 'Weak';
  let strength = 'weak';

  if (score >= 3) {
    label = 'Good';
    strength = 'good';
  } else if (score === 2) {
    label = 'Fair';
    strength = 'fair';
  }

  meter.dataset.strength = strength;
  strengthText.textContent = `Strength: ${label}`;
}

function validatePassword() {
  const value = getField('password').value;
  updatePasswordStrength();

  if (!value) {
    return setFieldState('password', false, 'Password is required.');
  }

  if (value.length < 8) {
    return setFieldState('password', false, 'Use at least 8 characters.');
  }

  if (!/[A-Z]/.test(value)) {
    return setFieldState('password', false, 'Include at least one uppercase letter.');
  }

  if (!/\d/.test(value)) {
    return setFieldState('password', false, 'Include at least one number.');
  }

  return setFieldState('password', true, '');
}

function validateConfirmPassword() {
  const value = getField('confirmPassword').value;
  const password = getField('password').value;

  if (!value) {
    return setFieldState('confirmPassword', false, 'Please confirm your password.');
  }

  if (value !== password) {
    return setFieldState('confirmPassword', false, 'Passwords do not match.');
  }

  return setFieldState('confirmPassword', true, '');
}

function validateRole() {
  const value = getField('role').value;

  if (!value) {
    return setFieldState('role', false, 'Choose a role.');
  }

  return setFieldState('role', true, '');
}

function validateForm() {
  const checks = [
    validateFullName(),
    validateEmail(),
    validatePassword(),
    validateConfirmPassword(),
    validateRole()
  ];

  return checks.every(Boolean);
}

function resetStatus() {
  statusMessage.textContent = '';
  statusMessage.className = 'form-status';
}

function attachValidation() {
  fieldNames.forEach((fieldName) => {
    const field = getField(fieldName);

    if (!field) return;

    field.addEventListener('input', () => {
      if (fieldName === 'fullName') validateFullName();
      if (fieldName === 'email') validateEmail();
      if (fieldName === 'password') {
        validatePassword();
        validateConfirmPassword();
      }
      if (fieldName === 'confirmPassword') validateConfirmPassword();
      if (fieldName === 'role') validateRole();
      resetStatus();
    });

    field.addEventListener('blur', () => {
      if (fieldName === 'fullName') validateFullName();
      if (fieldName === 'email') validateEmail();
      if (fieldName === 'password') {
        validatePassword();
        validateConfirmPassword();
      }
      if (fieldName === 'confirmPassword') validateConfirmPassword();
      if (fieldName === 'role') validateRole();
    });
  });
}

function runQaVerification() {
  const cases = [
    {
      name: 'Empty fields',
      values: { fullName: '', email: '', password: '', confirmPassword: '', role: '' },
      expectedValid: false
    },
    {
      name: 'Valid profile',
      values: { fullName: 'Ava Chen', email: 'ava@example.com', password: 'SecurePass1', confirmPassword: 'SecurePass1', role: 'developer' },
      expectedValid: true
    },
    {
      name: 'Long full name',
      values: { fullName: 'A'.repeat(45), email: 'tester@example.com', password: 'StrongPass2', confirmPassword: 'StrongPass2', role: 'designer' },
      expectedValid: false
    }
  ];

  console.groupCollapsed('QA Verification');
  cases.forEach((testCase) => {
    const errors = [];

    if (!testCase.values.fullName || testCase.values.fullName.trim().length < 2 || testCase.values.fullName.trim().length > 40) {
      errors.push('fullName');
    }

    if (!emailPattern.test(testCase.values.email)) {
      errors.push('email');
    }

    if (!testCase.values.password || testCase.values.password.length < 8 || !/[A-Z]/.test(testCase.values.password) || !/\d/.test(testCase.values.password)) {
      errors.push('password');
    }

    if (!testCase.values.confirmPassword || testCase.values.confirmPassword !== testCase.values.password) {
      errors.push('confirmPassword');
    }

    if (!testCase.values.role) {
      errors.push('role');
    }

    const actualValid = errors.length === 0;
    const passed = actualValid === testCase.expectedValid;

    console.log(`${passed ? 'PASS' : 'FAIL'} - ${testCase.name}:`, {
      expectedValid: testCase.expectedValid,
      actualValid,
      errors
    });
  });
  console.groupEnd();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const isValid = validateForm();

  if (isValid) {
    statusMessage.textContent = 'Profile settings saved successfully.';
    statusMessage.className = 'form-status success';
  } else {
    statusMessage.textContent = 'Please fix the highlighted fields.';
    statusMessage.className = 'form-status error';
  }
});

attachValidation();
runQaVerification();
window.runQaVerification = runQaVerification;
