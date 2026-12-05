/*==================== MENU TOGGLE ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const navMenu = document.getElementById("nav-menu");
  const navToggle = document.getElementById("nav-toggle");
  const navClose = document.getElementById("nav-close");
  const navLinks = document.querySelectorAll(".nav-menu .nav-link");

  if (!navMenu) return;

  // Open the mobile menu
  const openMenu = () => {
    navMenu.classList.add("show-menu");
    navToggle?.setAttribute("aria-expanded", "true");
  };

  // Close the mobile menu
  const closeMenu = () => {
    navMenu.classList.remove("show-menu");
    navToggle?.setAttribute("aria-expanded", "false");
  };

  // Register menu controls
  navToggle?.addEventListener("click", openMenu);
  navClose?.addEventListener("click", closeMenu);

  // Close the menu when selecting a navigation link
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close the menu when pressing Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("show-menu")) {
      closeMenu();
      navToggle?.focus();
    }
  });

  // Close the mobile menu when switching to desktop
  const desktopMedia = window.matchMedia("(min-width: 1024px)");

  desktopMedia.addEventListener("change", (event) => {
    if (event.matches) {
      closeMenu();
    }
  });
});

/*==================== LOGIN MODAL ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const login = document.getElementById("login");
  const loginBtn = document.getElementById("login-btn");
  const loginClose = document.getElementById("login-close");
  const loginForm = document.getElementById("login-form");
  const loginMessage = document.getElementById("login-message");
  const loginForgot = document.getElementById("login-forgot");
  const loginSignup = document.getElementById("login-signup");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  // Validate required elements
  if (!login || !loginBtn || !loginClose) return;

  // Display feedback messages
  const showMessage = (message) => {
    if (loginMessage) {
      loginMessage.textContent = message;
    }
  };

  // Open the login modal
  const openLogin = () => {
    if (login.open) return;

    showMessage("");

    login.showModal();
    document.body.classList.add("login-open");

    emailInput?.focus();
  };

  // Close the login modal
  const closeLogin = () => {
    if (login.open) {
      login.close();
    }
  };

  // Register modal events
  loginBtn.addEventListener("click", openLogin);
  loginClose.addEventListener("click", closeLogin);

  // Close the modal when clicking outside its bounds
  login.addEventListener("click", (event) => {
    if (event.target !== login) return;

    const rect = login.getBoundingClientRect();
    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (isOutside) closeLogin();
  });

  // Restore the page state after closing
  login.addEventListener("close", () => {
    document.body.classList.remove("login-open");

    if (passwordInput) {
      passwordInput.value = "";
    }

    showMessage("");
    loginBtn.focus();
  });

  // Handle login submission
  loginForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    showMessage("O serviço de autenticação ainda não está disponível.");
  });

  // Handle password recovery
  loginForgot?.addEventListener("click", () => {
    showMessage("A recuperação de senha ainda não está disponível.");
  });

  // Handle account registration
  loginSignup?.addEventListener("click", () => {
    showMessage("O cadastro ainda não está disponível.");
  });
});

/*==================== SEARCH TOGGLE ====================*/
// Search is disabled until the search button is available.
/*
document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("search");
  const searchBtn = document.getElementById("search-btn");
  const searchClose = document.getElementById("search-close");

  if (!search || !searchBtn || !searchClose) return;

  searchBtn.addEventListener("click", () => search.classList.add("show-search"));
  searchClose.addEventListener("click", () => search.classList.remove("show-search"));
});
*/

/*==================== SWIPER SERVICES ====================*/

document.addEventListener("DOMContentLoaded", () => {
  if (typeof Swiper !== "function") return;

  if (!document.querySelector(".services-container")) return;

  new Swiper(".services-container", {
    // Coverflow effect
    effect: "coverflow",
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 1,
    },

    // General settings
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    loop: true,
    spaceBetween: 32,
    speed: 800,

    // Automatic slide transition
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    // Pagination
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    // Navigation
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});

/*==================== EMAIL JS ====================*/
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const contactMessage = document.getElementById("contact-message");

  // Validate elements before registering the event listener
  if (contactForm && contactMessage) {
    const serviceID = "service_jovs1ae";
    const templateID = "template_ngtimpg";
    const userID = "dGNXLaxyY9AODOLkj";

    const sendEmail = async (e) => {
      e.preventDefault();
      contactMessage.textContent = "Sending..."; // Display feedback while sending

      try {
        await emailjs.sendForm(serviceID, templateID, contactForm, userID);
        contactMessage.textContent = "Message sent successfully";
      } catch (error) {
        console.error("EmailJS error:", error);
        contactMessage.textContent = "Message not sent (service error)";
      } finally {
        setTimeout(() => (contactMessage.textContent = ""), 5000);
        contactForm.reset();
      }
    };

    contactForm.addEventListener("submit", sendEmail);
  }
});

/*==================== SCROLL UP ====================*/
const scrollUpButton = document.getElementById("scroll-up");
const scrollThreshold = 200; // Scroll threshold for showing the button

const handleScrollUp = () => {
  if (!scrollUpButton) return;

  // Check whether the scroll threshold has been reached
  if (window.scrollY >= scrollThreshold) {
    scrollUpButton.classList.add("show-scroll");
  } else {
    scrollUpButton.classList.remove("show-scroll");
  }
};

// Register the scroll event listener
window.addEventListener("scroll", handleScrollUp);

// Set the initial button state
handleScrollUp();

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll("section[id]");

const handleScrollActive = () => {
  const scrollY = window.scrollY + 50; // Apply an activation offset of 50 pixels

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const link = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

    // Check whether the scroll position is inside the section
    const isActive =
      scrollY > sectionTop && scrollY <= sectionTop + sectionHeight;

    // Toggle the active link class
    if (link) {
      link.classList.toggle("active-link", isActive);
    }
  });
};

// Register the scroll event listener
window.addEventListener("scroll", handleScrollActive);

// Set the initial navigation link state
handleScrollActive();

/*==================== DARK LIGHT THEME ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const themeButton = document.getElementById("theme-button");

  if (!themeButton) return;

  const themeIcon = themeButton.querySelector("i");
  const darkThemeClass = "dark-theme";
  const storageKey = "prime-hairs-theme";

  /* Apply the selected theme */

  const applyTheme = (theme) => {
    const isDark = theme === "dark";

    document.body.classList.toggle(darkThemeClass, isDark);

    themeIcon?.classList.toggle("ri-moon-line", !isDark);
    themeIcon?.classList.toggle("ri-sun-line", isDark);

    themeButton.setAttribute("aria-pressed", String(isDark));

    themeButton.setAttribute(
      "aria-label",
      isDark ? "Ativar tema claro" : "Ativar tema escuro",
    );
  };

  /* Restore the saved theme preference */

  let savedTheme = "light";

  try {
    savedTheme =
      localStorage.getItem(storageKey) ||
      localStorage.getItem("selected-theme") ||
      "light";
  } catch (error) {
    console.warn("Não foi possível recuperar o tema.", error);
  }

  applyTheme(savedTheme);

  /* Toggle the theme */

  themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.contains(darkThemeClass);
    const newTheme = isDark ? "light" : "dark";

    applyTheme(newTheme);

    try {
      localStorage.setItem(storageKey, newTheme);
    } catch (error) {
      console.warn("Não foi possível salvar o tema.", error);
    }
  });
});

/*===== SIGN IN AND SIGN UP VIEWS ====*/
document.addEventListener("DOMContentLoaded", () => {
  const signUp = document.getElementById("sign-up");
  const signIn = document.getElementById("sign-in");
  const loginIn = document.getElementById("login-in");
  const loginUp = document.getElementById("login-up");

  if (signUp && signIn && loginIn && loginUp) {
    const toggleLoginView = (showSignUp) => {
      // Remove and add classes based on the showSignUp flag
      if (showSignUp) {
        loginIn.classList.add("none");
        loginIn.classList.remove("block");
        loginUp.classList.add("block");
        loginUp.classList.remove("none");
      } else {
        loginIn.classList.add("block");
        loginIn.classList.remove("none");
        loginUp.classList.add("none");
        loginUp.classList.remove("block");
      }
    };

    signUp.addEventListener("click", () => toggleLoginView(true));
    signIn.addEventListener("click", () => toggleLoginView(false));
  }
});

/*==================== PRELOADER ====================*/
// Hide the preloader after the page has loaded
window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");
  if (preloader) preloader.style.display = "none";

  // Show the content wrapper if it exists
  const content = document.querySelector(".content");
  if (content) content.style.display = "block";
});
