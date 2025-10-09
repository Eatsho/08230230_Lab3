// ====== DOM Manipulation: Add Greeting Banner ======
const header = document.querySelector("header");
if (header) {
  const greet = document.createElement("div");
  greet.classList.add("greet-banner");
  greet.textContent = "🌸 Welcome to my world of learning and creativity 🌸";
  header.insertAdjacentElement("afterend", greet);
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

// ====== Image Hover Zoom Effect ======
const profilePic = document.querySelector(".profile-pic");
if (profilePic) {
  profilePic.addEventListener("mouseover", () => {
    profilePic.style.transform = "scale(1.05)";
    profilePic.style.transition = "transform 0.3s ease";
  });
  profilePic.addEventListener("mouseout", () => {
    profilePic.style.transform = "scale(1)";
  });
}

// ====== Fade-in on Scroll Animation ======
const fadeElements = document.querySelectorAll(".about-text p, .hobbies, .poem-figure");

window.addEventListener("scroll", () => {
  fadeElements.forEach(element => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      element.classList.add("fade-in");
    }
  });
});

// ====== Footer Year Auto Update ======
const footer = document.querySelector("footer p");
if (footer) {
  const year = new Date().getFullYear();
  footer.innerHTML = `© ${year} Tsheten Lhamo. All rights reserved.`;
}

// ====== Interactive Poem Highlight Feature ======
const poem = document.querySelector(".poem");
if (poem) {
  poem.addEventListener("click", () => {
    poem.classList.toggle("highlighted");
  });
}
