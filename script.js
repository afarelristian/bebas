document.addEventListener('DOMContentLoaded', function () {

  // Toggle password visibility
  const togglePassword = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');

  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function () {
      const isPassword = passwordInput.getAttribute('type') === 'password';
      passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
      this.innerHTML = isPassword
        ? '<i class="fa-solid fa-eye-slash"></i>'
        : '<i class="fa-solid fa-eye"></i>';
    });
  }

  // Simple visual validation feedback before submit (does not block Mikrotik flow)
  const loginForm = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');

  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();

      if (!username || !password) {
        e.preventDefault();
        loginForm.classList.add('shake');
        setTimeout(() => loginForm.classList.remove('shake'), 500);
        return false;
      }

      const btn = loginForm.querySelector('.btn-login');
      if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i> Memproses...';
        btn.disabled = true;
      }
      // Form will submit naturally to $(link-login-only) handled by Mikrotik
    });
  }

  // Remember username locally (in-memory only fallback to keep simple, no localStorage usage per policy)
});
