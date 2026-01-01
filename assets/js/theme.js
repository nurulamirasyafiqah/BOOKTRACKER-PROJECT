// Toggle Dark/Light mode
document.addEventListener("DOMContentLoaded", 
  function() {
  // Create toggle button with icon
  const toggleBtn = document.createElement("button");
  toggleBtn.className = "btn btn-theme btn-sm ms-2"; 
  
  const icon = document.createElement("i");
  icon.className = "fa-solid fa-moon"; // default icon
  toggleBtn.appendChild(icon);

  const navbar = document.querySelector(".navbar .container-fluid");
  navbar.appendChild(toggleBtn);

  // Toggle dark/light mode
  toggleBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
      icon.className = "fa-solid fa-sun"; // light icon
      localStorage.setItem("theme", "dark");
    } else {
      icon.className = "fa-solid fa-moon"; // dark icon
      localStorage.setItem("theme", "light");
    }
  });

  // Load theme preference
  if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
    icon.className = "fa-solid fa-sun";
  }
});

