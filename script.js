document.addEventListener("DOMContentLoaded", () => {
  // --- Testimonial Section ---
  const testimonial = {
    text: `Our Golden Retriever, Luna, is an absolute joy! The breeder was so professional and helpful<br>
    throughout the adoption process. Luna came with her vaccinations and health records,<br>
    which gave us peace of mind. We couldn’t ask for a better experience and will definitely<br>
    recommend [Breeder Name] to others.`,
    name: "Jake P.",
    img: "./images/Mask Group (21).png"
  };

  const textBox = document.querySelector(".testimonial-box p");
  const profileImg = document.querySelector(".profile-img");
  const profileName = document.querySelector(".testimonial-profile h4");

  if (textBox && profileImg && profileName) {
    textBox.innerHTML = testimonial.text;
    profileImg.src = testimonial.img;
    profileName.textContent = testimonial.name;
  }

  const buttons = document.querySelectorAll(".arrow-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      textBox.style.opacity = 0;
      profileImg.style.opacity = 0;
      profileName.style.opacity = 0;

      setTimeout(() => {
        textBox.style.opacity = 1;
        profileImg.style.opacity = 1;
        profileName.style.opacity = 1;
      }, 200);
    });
  });

  // --- Hamburger Menu Toggle ---
  const menuToggle = document.querySelector(".hamburger-icon"); // select your SVG hamburger
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // --- About Us Counter Animation ---
  const stats = document.querySelectorAll(".stat-item h4");

  const animateCounter = (el, target) => {
    let count = 0;
    const increment = target / 100; // adjust speed
    const interval = setInterval(() => {
      count += increment;
      if (count >= target) {
        el.textContent = target.toLocaleString(); // final number
        clearInterval(interval);
      } else {
        el.textContent = Math.ceil(count).toLocaleString();
      }
    }, 20); // speed of counting
  };

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const h4 = entry.target.querySelector("h4");
          const target = parseInt(entry.target.getAttribute("data-target"));
          animateCounter(h4, target);
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll(".stat-item").forEach(item => {
    observer.observe(item);
  });

});
