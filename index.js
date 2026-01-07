// index.js

// Run when the page loads
document.addEventListener("DOMContentLoaded", () => {
  // Check if user is already logged in (saved in localStorage)
  const loggedInUser = localStorage.getItem("loggedInUser");

  try {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (loggedInUser && loggedInUser.email && loggedInUser.password) {
    window.location.href = "tracker.html";
  } else {
    localStorage.removeItem("loggedInUser");
  }
} catch (e) {
  localStorage.removeItem("loggedInUser");
}


  // Optional: Add a little animation to the heading
  const heading = document.querySelector("h1");
  if (heading) {
    heading.style.opacity = 0;
    setTimeout(() => {
      heading.style.transition = "opacity 1.5s ease-in-out";
      heading.style.opacity = 1;
    }, 200);
  }
});
