/*==================== MENU TOGGLE ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const navMenu = document.getElementById("nav-menu");
  const navToggle = document.getElementById("nav-toggle");
  const navClose = document.getElementById("nav-close");
  const navLinks = document.querySelectorAll(".nav-menu .nav-link");
  const desktopMedia = window.matchMedia("(min-width: 1024px)");

  // Validate required elements
  if (!navMenu || !navToggle || !navClose) return;

  // Check the current menu state
  const isMenuOpen = () => navMenu.classList.contains("show-menu");

  // Open the mobile menu
  const openMenu = () => {
    if (desktopMedia.matches || isMenuOpen()) return;

    navMenu.classList.add("show-menu");
    navToggle.setAttribute("aria-expanded", "true");

    navClose.focus({ preventScroll: true });
  };

  // Close the mobile menu
  const closeMenu = ({ restoreFocus = true } = {}) => {
    navMenu.classList.remove("show-menu");
    navToggle.setAttribute("aria-expanded", "false");

    if (restoreFocus && !desktopMedia.matches) {
      navToggle.focus({ preventScroll: true });
    }
  };

  // Toggle the mobile menu
  navToggle.addEventListener("click", () => {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Register the close control
  navClose.addEventListener("click", () => closeMenu());

  // Close the menu when selecting a navigation link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (isMenuOpen()) closeMenu();
    });
  });

  // Close the menu when pressing Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen()) {
      closeMenu();
    }
  });

  // Close the menu when clicking outside
  document.addEventListener("click", (event) => {
    if (!isMenuOpen()) return;

    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedToggle = navToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      closeMenu({ restoreFocus: false });
    }
  });

  // Synchronize the menu with the desktop breakpoint
  desktopMedia.addEventListener("change", (event) => {
    const focusedElement = document.activeElement;

    closeMenu({ restoreFocus: false });

    if (event.matches && focusedElement === navClose) {
      navLinks[0]?.focus({ preventScroll: true });
    }

    if (!event.matches && navMenu.contains(focusedElement)) {
      navToggle.focus({ preventScroll: true });
    }
  });

  // Initialize the menu state
  closeMenu({ restoreFocus: false });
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
  const servicesContainer = document.querySelector(".services-container");
  const autoplayButton = document.getElementById("services-autoplay");

  // Validate the library and carousel container
  if (typeof Swiper !== "function" || !servicesContainer) return;

  // Prevent duplicate initialization
  if (servicesContainer.swiper) return;

  const slides = servicesContainer.querySelectorAll(".swiper-slide");
  const pagination = servicesContainer.querySelector(".swiper-pagination");
  const nextButton = servicesContainer.querySelector(".swiper-button-next");
  const prevButton = servicesContainer.querySelector(".swiper-button-prev");

  // Validate available slides
  if (!slides.length) return;

  // Respect the user's motion preference
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const swiper = new Swiper(servicesContainer, {
    // Coverflow effect
    effect: "coverflow",
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 1,
    },

    // General settings
    grabCursor: slides.length > 1,
    centeredSlides: true,
    slidesPerView: "auto",
    loop: slides.length > 1,
    spaceBetween: 32,
    speed: reducedMotion ? 0 : 800,

    // Automatic slide transition
    autoplay:
      reducedMotion || slides.length <= 1
        ? false
        : {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          },

    // Keyboard navigation
    keyboard: {
      enabled: true,
      onlyInViewport: true,
      pageUpDown: false,
    },

    // Accessibility
    a11y: {
      enabled: true,
      prevSlideMessage: "Serviço anterior",
      nextSlideMessage: "Próximo serviço",
      firstSlideMessage: "Primeiro serviço",
      lastSlideMessage: "Último serviço",
      paginationBulletMessage: "Ir para o serviço {{index}}",
    },

    // Optional pagination
    pagination: pagination
      ? {
          el: pagination,
          clickable: true,
        }
      : false,

    // Optional navigation controls
    navigation:
      nextButton && prevButton
        ? {
            nextEl: nextButton,
            prevEl: prevButton,
          }
        : false,
  });

  // Validate autoplay availability
  if (
    !autoplayButton ||
    reducedMotion ||
    slides.length <= 1 ||
    typeof swiper.autoplay?.start !== "function" ||
    typeof swiper.autoplay?.stop !== "function"
  ) {
    return;
  }

  const autoplayIcon = autoplayButton.querySelector("i");
  const autoplayText = autoplayButton.querySelector("span");

  // Synchronize the autoplay control
  const updateAutoplayButton = () => {
    const isPlaying = swiper.autoplay.running;

    autoplayIcon?.classList.toggle("ri-pause-line", isPlaying);
    autoplayIcon?.classList.toggle("ri-play-line", !isPlaying);

    if (autoplayText) {
      autoplayText.textContent = isPlaying
        ? "Pausar animação"
        : "Retomar animação";
    }
  };

  // Toggle automatic slide transitions
  autoplayButton.addEventListener("click", () => {
    if (swiper.autoplay.running) {
      swiper.autoplay.stop();
    } else {
      swiper.autoplay.start();
    }

    updateAutoplayButton();
  });

  // Synchronize autoplay state changes
  swiper.on("autoplayStart", updateAutoplayButton);
  swiper.on("autoplayStop", updateAutoplayButton);

  // Initialize and display the control
  updateAutoplayButton();
  autoplayButton.hidden = false;
});

/*==================== EMAIL JS ====================*/
/*document.addEventListener("DOMContentLoaded", () => {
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
});*/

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

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const navLinks = [
    ...document.querySelectorAll('.nav-menu .nav-link[href^="#"]'),
  ];

  // Match navigation links to section IDs exactly and keep document order.
  const sections = [...document.querySelectorAll("section[id]")]
    .map((section) => ({
      section,
      link: navLinks.find(
        (link) => link.getAttribute("href") === `#${section.id}`,
      ),
    }))
    .filter(({ link }) => link);

  if (!sections.length) return;

  let framePending = false;

  const handleScrollActive = () => {
    framePending = false;

    // Use the current header boundary instead of a fixed scroll offset.
    const activationLine =
      Math.max(0, header?.getBoundingClientRect().bottom ?? 0) + 1;

    let activeLink = sections[0].link;

    // Keep the last reached section active between sections.
    for (const { section, link } of sections) {
      if (section.getBoundingClientRect().top <= activationLine) {
        activeLink = link;
      }
    }

    // Ensure the last section can become active near the page bottom.
    const scrollHeight = document.documentElement.scrollHeight;
    const maxScroll = scrollHeight - window.innerHeight;

    if (maxScroll > 0 && window.scrollY >= maxScroll - 2) {
      activeLink = sections[sections.length - 1].link;
    }

    // Keep a single active link and expose the current location
    // to assistive technology.
    navLinks.forEach((link) => {
      const isActive = link === activeLink;

      link.classList.toggle("active-link", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  // Limit updates to one per animation frame.
  const scheduleUpdate = () => {
    if (framePending) return;

    framePending = true;
    window.requestAnimationFrame(handleScrollActive);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  window.addEventListener("hashchange", scheduleUpdate);

  // Recalculate when responsive layouts change section geometry.
  if (typeof ResizeObserver === "function") {
    const observer = new ResizeObserver(scheduleUpdate);

    if (header) observer.observe(header);

    sections.forEach(({ section }) => observer.observe(section));
  }

  handleScrollActive();
});

/*==================== DARK LIGHT THEME ====================*/

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeButton = document.getElementById("theme-button");
  const themeIcon = themeButton?.querySelector("i");

  const darkThemeClass = "dark-theme";
  const storageKey = "prime-hairs-theme";

  // Check the current theme
  const isDarkTheme = () => {
    return root.classList.contains(darkThemeClass);
  };

  // Synchronize the theme button
  const updateThemeButton = () => {
    if (!themeButton) return;

    const isDark = isDarkTheme();

    themeIcon?.classList.toggle("ri-moon-line", !isDark);
    themeIcon?.classList.toggle("ri-sun-line", isDark);

    themeButton.setAttribute("aria-pressed", String(isDark));

    themeButton.setAttribute(
      "aria-label",
      isDark ? "Ativar tema claro" : "Ativar tema escuro",
    );
  };

  // Apply the selected theme
  const applyTheme = (theme) => {
    root.classList.toggle(darkThemeClass, theme === "dark");

    updateThemeButton();
  };

  // Restore the saved theme preference
  try {
    const savedTheme =
      localStorage.getItem(storageKey) ||
      localStorage.getItem("selected-theme") ||
      "light";

    applyTheme(savedTheme);
  } catch (error) {
    updateThemeButton();
    console.warn("Não foi possível recuperar o tema.", error);
  }

  // Validate the theme control
  if (!themeButton) return;

  // Toggle and persist the selected theme
  themeButton.addEventListener("click", () => {
    const newTheme = isDarkTheme() ? "light" : "dark";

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

const initializePreloader = () => {
  const preloader = document.getElementById("preloader");
  const heroImage = document.querySelector(".home-img");

  // Hide the loading overlay.
  const hidePreloader = () => {
    document.documentElement.classList.remove("is-loading");
  };

  // Validate the loading overlay.
  if (!preloader) {
    hidePreloader();
    return;
  }

  // Release the overlay when keyboard navigation begins.
  document.addEventListener("focusin", hidePreloader, {
    once: true,
  });

  // Hide immediately when the main image is already available.
  if (!heroImage || heroImage.complete) {
    hidePreloader();
    return;
  }

  // Wait only for the main image instead of all page resources.
  heroImage.addEventListener("load", hidePreloader, {
    once: true,
  });

  // Release the overlay if the main image fails to load.
  heroImage.addEventListener("error", hidePreloader, {
    once: true,
  });
};

// Initialize when the DOM is available.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePreloader, {
    once: true,
  });
} else {
  initializePreloader();
}
