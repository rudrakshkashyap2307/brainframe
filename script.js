const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const scrollServices = document.getElementById("scrollServices");
const ctaButton = document.getElementById("ctaButton");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

scrollServices.addEventListener("click", () => {
  document.getElementById("services").scrollIntoView({
    behavior: "smooth",
  });
});

ctaButton.addEventListener("click", () => {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth",
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const counters = document.querySelectorAll(".metric-value");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const end = Number(el.dataset.count);
      let current = 0;
      const step = Math.max(1, Math.floor(end / 40));
      const timer = setInterval(() => {
        current += step;
        if (current >= end) {
          el.textContent = end;
          clearInterval(timer);
        } else {
          el.textContent = current;
        }
      }, 30);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));
