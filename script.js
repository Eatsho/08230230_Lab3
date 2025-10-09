// ====== DOM Manipulation ======
const intro = document.querySelector(".intro");
const profilePic = intro?.querySelector(".profile-pic");
const heading = intro?.querySelector("h1");

if (intro && profilePic && heading) {
  const marquee = document.createElement("div");
  marquee.classList.add("marquee-container");

  const greet = document.createElement("p");
  greet.textContent = "Welcome to my profile 🌸";
  greet.classList.add("marquee-greet");

  // Move image and text inside container
  marquee.appendChild(greet);
  marquee.appendChild(profilePic);

  // Place the marquee after the heading
  heading.insertAdjacentElement("afterend", marquee);
}

// ====== Navigation Hover Effect ======
const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach(link => {
  link.addEventListener("mouseover", () => {
    link.style.backgroundColor = "#facc15";
    link.style.color = "#333";
  });
  link.addEventListener("mouseout", () => {
    link.style.backgroundColor = "";
    link.style.color = "white";
  });
});

// ====== Footer Year Auto Update ======
const footer = document.querySelector("footer p");
if (footer) {
  const year = new Date().getFullYear();
  footer.innerHTML = `© ${year} Tsheten Lhamo. All rights reserved.`;
}

// ====== Fade-in on Scroll Animation ======
const faders = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  faders.forEach(fade => {
    const rect = fade.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      fade.classList.add('show');
    }
  });
});

// ====== Form Validation ======
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#name");
    const email = form.querySelector("#email");
    const message = form.querySelector("#message");
    let valid = true;

    // Reset previous error styles
    [name, email, message].forEach(input => input.style.borderColor = "");

    // Name validation
    if (!name.value.trim()) {
      name.style.borderColor = "red";
      valid = false;
    }

    // Email validation (basic pattern)
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email.value)) {
      email.style.borderColor = "red";
      valid = false;
    }

    // Message validation
    if (!message.value.trim()) {
      message.style.borderColor = "red";
      valid = false;
    }

    if (valid) {
      alert("Thank you for contacting me! 🌸");
      form.reset();
    } else {
      alert("Please fill all fields correctly before submitting.");
    }
  });
}
