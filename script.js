// Toggle mobile menu
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', function() {
  navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navMenu.classList.remove('active');
  });
});

document.querySelector('.navbar input').addEventListener('focus', function() {
  this.style.border = "2px solid #007bff";
});
document.querySelector('.navbar input').addEventListener('blur', function() {
  this.style.border = "";
});
