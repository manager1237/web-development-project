// =========================
// HOME PAGE BUTTON INTERACTIVITY
// =========================
const clickBtn = document.getElementById("clickBtn");

if (clickBtn) {
  clickBtn.addEventListener("click", function() {
    alert("Hello! 🎉 You just clicked the button.");
    // Extra effects
    clickBtn.style.backgroundColor = "green";
    clickBtn.textContent = "Clicked!";
  });
}

// =========================
// CONTACT FORM VALIDATION
// =========================
const contactForm = document.querySelector("form");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent form submission

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("Please fill in all fields!");
      return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("Form submitted successfully! ✅");
    contactForm.reset();
  });
}

// =========================
// HEADER HOVER EFFECT
// =========================
const header = document.querySelector("header");

if (header) {
  header.addEventListener("mouseover", () => {
    header.style.backgroundColor = "#555";
  });

  header.addEventListener("mouseout", () => {
    header.style.backgroundColor = "#333";
  });
}

// =========================
// IMAGE FADE-IN ANIMATION ON LOAD
// =========================
window.addEventListener("load", () => {
  const images = document.querySelectorAll("img");
  images.forEach((img, index) => {
    setTimeout(() => {
      img.classList.add("show"); // Adds the 'show' class to trigger CSS animation
    }, index * 200); // Stagger animation by 200ms per image
  });
});
