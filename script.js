// Sticky Navigation
window.addEventListener("scroll", function() {
  let header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 50);
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Contact Form Submit
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault(); // prevent reload
  alert("✅ Thank you! Your message has been sent.");
  this.reset();
});
