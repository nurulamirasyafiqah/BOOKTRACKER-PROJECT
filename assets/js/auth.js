// Login 
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const errorMsg = document.getElementById("errorMsg");

  // FORCE hide error on page load
  errorMsg.style.display = "none";

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Hide error every submit
    errorMsg.style.display = "none";

    if (username === "admin" && password === "1234") {
      window.location.href = "dashboard.html";
    } else {
      errorMsg.style.display = "block";
      loginForm.reset();
    }
  });
});

// Toggle Password
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const icon = togglePassword.querySelector("i");

// CLICK TO TOGGLE
togglePassword.addEventListener("click", function () {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";

  icon.classList.toggle("fa-eye");
  icon.classList.toggle("fa-eye-slash");
});

// PRESS & HOLD (desktop + mobile)
togglePassword.addEventListener("mousedown", showPassword);
togglePassword.addEventListener("touchstart", showPassword);

togglePassword.addEventListener("mouseup", hidePassword);
togglePassword.addEventListener("mouseleave", hidePassword);
togglePassword.addEventListener("touchend", hidePassword);

function showPassword() {
  passwordInput.type = "text";
  icon.classList.remove("fa-eye");
  icon.classList.add("fa-eye-slash");
}

function hidePassword() {
  passwordInput.type = "password";
  icon.classList.remove("fa-eye-slash");
  icon.classList.add("fa-eye");
}
