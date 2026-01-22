// Initialize theme
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// Toggle theme
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// Handle login
function handleLogin(e) {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const errorMessage = document.getElementById('error-message');

  // Validation
  if (!email || !password) {
    errorMessage.textContent = 'Please fill in all fields';
    errorMessage.classList.add('show');
    return;
  }

  // Get users from localStorage
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  // Find user
  const user = users.find(u => 
    (u.email === email || u.username === email) && u.password === password
  );

  if (user) {
    // Save current user
    localStorage.setItem('currentUser', JSON.stringify({
      username: user.username,
      email: user.email
    }));
    
    errorMessage.classList.remove('show');
    alert('Login successful!');
    window.location.href = 'index.html';
  } else {
    errorMessage.textContent = 'Invalid email/username or password';
    errorMessage.classList.add('show');
  }
}

// Handle register
function handleRegister(e) {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirm-password').value;
  const errorMessage = document.getElementById('error-message');

  // Validation
  if (!username || !email || !password || !confirmPassword) {
    errorMessage.textContent = 'Please fill in all fields';
    errorMessage.classList.add('show');
    return;
  }

  if (username.length < 3) {
    errorMessage.textContent = 'Username must be at least 3 characters';
    errorMessage.classList.add('show');
    return;
  }

  if (password.length < 6) {
    errorMessage.textContent = 'Password must be at least 6 characters';
    errorMessage.classList.add('show');
    return;
  }

  if (password !== confirmPassword) {
    errorMessage.textContent = 'Passwords do not match';
    errorMessage.classList.add('show');
    return;
  }

  // Get users from localStorage
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  // Check if user already exists
  if (users.find(u => u.email === email || u.username === username)) {
    errorMessage.textContent = 'User already exists';
    errorMessage.classList.add('show');
    return;
  }

  // Add new user
  users.push({ username, email, password });
  localStorage.setItem('users', JSON.stringify(users));
  
  // Save current user
  localStorage.setItem('currentUser', JSON.stringify({ username, email }));
  
  errorMessage.classList.remove('show');
  alert('Registration successful!');
  window.location.href = 'index.html';
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme
  initTheme();

  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  // Register form
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }
});