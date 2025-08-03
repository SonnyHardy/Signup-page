// DOM Elements
const form = document.getElementById('signup-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('password-toggle');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');
const googleLoginBtn = document.getElementById('google-login');
const githubLoginBtn = document.getElementById('github-login');
const successModal = document.getElementById('success-modal');
const closeModalBtn = document.getElementById('close-modal');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Password validation
const passwordStrengthRegex = {
  weak: /^.{1,7}$/,
  medium: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
  strong: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':",.<>?]).{10,}$/
};

// Toggle password visibility
passwordToggle.addEventListener('click', () => {
  const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
  passwordInput.setAttribute('type', type);

  // Update icon
  const svg = passwordToggle.querySelector('svg');
  if (type === 'text') {
    svg.innerHTML = `
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    `;
  } else {
    svg.innerHTML = `
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    `;
  }
});

// Check password strength
function checkPasswordStrength(password) {
  strengthBar.className = 'strength-bar';

  if (password.length === 0) {
    strengthText.textContent = 'Force: ';
    return;
  }

  if (passwordStrengthRegex.strong.test(password)) {
    strengthBar.classList.add('strong');
    strengthText.textContent = 'Force: Forte';
    return 'strong';
  } else if (passwordStrengthRegex.medium.test(password)) {
    strengthBar.classList.add('medium');
    strengthText.textContent = 'Force: Moyenne';
    return 'medium';
  } else {
    strengthBar.classList.add('weak');
    strengthText.textContent = 'Force: Faible';
    return 'weak';
  }
}

// Email validation
emailInput.addEventListener('input', () => {
  validateEmail();
});

function validateEmail() {
  const email = emailInput.value.trim();

  if (email === '') {
    emailInput.classList.remove('valid', 'invalid');
    emailError.textContent = '';
    return false;
  }

  if (!emailRegex.test(email)) {
    emailInput.classList.add('invalid');
    emailInput.classList.remove('valid');
    emailError.textContent = 'Veuillez entrer une adresse email valide';
    return false;
  } else {
    emailInput.classList.add('valid');
    emailInput.classList.remove('invalid');
    emailError.textContent = '';
    return true;
  }
}

// Password validation
passwordInput.addEventListener('input', () => {
  validatePassword();
});

function validatePassword() {
  const password = passwordInput.value;
  const strength = checkPasswordStrength(password);

  if (password === '') {
    passwordInput.classList.remove('valid', 'invalid');
    passwordError.textContent = '';
    return false;
  }

  if (strength === 'weak') {
    passwordInput.classList.add('invalid');
    passwordInput.classList.remove('valid');
    passwordError.textContent = 'Le mot de passe est trop faible';
    return false;
  } else {
    passwordInput.classList.add('valid');
    passwordInput.classList.remove('invalid');
    passwordError.textContent = '';
    return true;
  }
}

// Form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (isEmailValid && isPasswordValid) {
    // Normally, you would send this data to your backend
    console.log('Form submitted successfully');
    console.log('Email:', emailInput.value);
    console.log('Password:', passwordInput.value);

    // Show success modal
    successModal.classList.add('modal-open');

    // Reset form
    form.reset();
    emailInput.classList.remove('valid', 'invalid');
    passwordInput.classList.remove('valid', 'invalid');
    strengthBar.className = 'strength-bar';
    strengthText.textContent = 'Force: ';
  }
});

// Social login handlers
googleLoginBtn.addEventListener('click', () => {
  console.log('Login with Google clicked');
  // Implement Google OAuth logic here
  alert('Connexion avec Google - Cette fonctionnalité serait implémentée avec l\'API Google OAuth');
});

githubLoginBtn.addEventListener('click', () => {
  console.log('Login with GitHub clicked');
  // Implement GitHub OAuth logic here
  alert('Connexion avec GitHub - Cette fonctionnalité serait implémentée avec l\'API GitHub OAuth');
});

// Close modal
closeModalBtn.addEventListener('click', () => {
  successModal.classList.remove('modal-open');
});

// Close modal when clicking outside
successModal.addEventListener('click', (e) => {
  if (e.target === successModal) {
    successModal.classList.remove('modal-open');
  }
});
