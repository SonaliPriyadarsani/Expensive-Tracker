// auth.js
// Handles registration + login (stores registrationDate on registration)

document.addEventListener("DOMContentLoaded", () => {
  // ---------- REGISTER ----------
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const username = document.getElementById("register-username").value.trim();
      const email = document.getElementById("register-email").value.trim();
      const phone = document.getElementById("register-phone").value.trim();
      const gender = document.getElementById("register-gender").value;
      const address = document.getElementById("register-address").value.trim();
      const password = document.getElementById("register-password").value;

      if (!username || !email || !phone || !gender || !address || !password) {
        alert("Please fill out all fields.");
        return;
      }
      if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
      }

      let users = JSON.parse(localStorage.getItem("users")) || [];
      const existingUser = users.find((u) => u.email === email);
      if (existingUser) {
        alert("Email already registered. Please login instead.");
        return;
      }

      const newUser = {
        username,
        email,
        phone,
        gender,
        address,
        password,
        registrationDate: new Date().toISOString(), // save registration time
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Registration successful! Please login.");
      window.location.href = "login.html";
    });
  }

  // ---------- LOGIN ----------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      alert("Login successful!");
      window.location.href = "tracker.html"; // or your dashboard page
    } else {
      alert("Invalid username or password.");
    }
  });
}

});