
// ==========================================
// MARLOWBY — INTERACTIVE WEBSITE FEATURES
// ==========================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


// 2. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
  ".section-heading, .step, .city-card, .price-card, .community-image, .community > div"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});


// 3. SUBSCRIPTION SELECTION

const planButtons = document.querySelectorAll(
  ".price-card .button"
);

planButtons.forEach(button => {
  button.addEventListener("click", (event) => {
    const card = event.currentTarget.closest(".price-card");
    const planName = card.querySelector("h3").textContent;
    const planPrice = card.querySelector(".price").textContent;

    sessionStorage.setItem("marlowbyPlan", planName);

    alert(
      `You've selected ${planName} (${planPrice})! ` +
      "Join our newsletter to hear about the Marlowby launch."
    );
  });
});


// 4. CITY EXPLORATION

const cityCards = document.querySelectorAll(".city-card");

cityCards.forEach(card => {
  const link = card.querySelector(".city-link");

  link.addEventListener("click", event => {
    event.preventDefault();

    const city = card.querySelector("h3").textContent;
    const description = card.querySelector("p").textContent;

    alert(
      `Welcome to ${city}!\n\n${description}\n\n` +
      "Stay tuned for this destination's Marlowby box!"
    );
  });
});


// 5. NEWSLETTER SIGNUP

const newsletterForm = document.getElementById("newsletter-form");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("form-message");

newsletterForm.addEventListener("submit", event => {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (!email || !emailInput.checkValidity()) {
    formMessage.textContent =
      "Please enter a valid email address.";

    return;
  }

  formMessage.textContent =
    "You're on the list! Welcome to the Marlowby community ♡";

  console.log("Newsletter signup:", email);

  newsletterForm.reset();
});


// 6. BACK TO TOP BUTTON

const backToTop = document.createElement("button");

backToTop.textContent = "↑";
backToTop.setAttribute("aria-label", "Back to top");

backToTop.style.cssText = `
  position: fixed;
  bottom: 25px;
  right: 25px;
  width: 45px;
  height: 45px;
  border: none;
  background: #1C344B;
  color: white;
  font-size: 22px;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: .3s;
  z-index: 99;
`;

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  const showButton = window.scrollY > 450;

  backToTop.style.opacity = showButton ? "1" : "0";
  backToTop.style.visibility = showButton ? "visible" : "hidden";
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

console.log("Marlowby website successfully initialized ♡");
