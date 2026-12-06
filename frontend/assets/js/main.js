/*==================== MODULE IMPORTS ====================*/

import { initNavigation } from "./components/navigation.js";
import { initLoginModal } from "./components/login-modal.js";
import { initAdminSidebar } from "./components/admin-sidebar.js";
import { initSwiperServices } from "./components/swiper-services.js";
import { initScrollUp } from "./components/scroll-up.js";
import { initScrollActiveLink } from "./components/scroll-active-link.js";
import { initTheme } from "./components/theme.js";
import { initAuthViews } from "./components/auth-views.js";
import { initProductStock } from "./pages/product-stock.js";
import { initCutRegistration } from "./pages/cut-registration.js";
import { initHaircutScheduling } from "./pages/haircut-scheduling.js";
import { initProductAdministration } from "./pages/product-administration.js";
import { initProfileCompletion } from "./pages/profile-completion.js";

/*==================== APPLICATION INITIALIZATION ====================*/

document.addEventListener("DOMContentLoaded", initNavigation);
document.addEventListener("DOMContentLoaded", initLoginModal);

/*==================== PROFILE COMPLETION ====================*/

document.addEventListener("DOMContentLoaded", initProfileCompletion);

/*==================== ADMINISTRATIVE SIDEBAR ====================*/

document.addEventListener("DOMContentLoaded", initAdminSidebar);

/*==================== PRODUCT ADMINISTRATION ====================*/

document.addEventListener("DOMContentLoaded", initProductAdministration);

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

document.addEventListener("DOMContentLoaded", initSwiperServices);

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

initScrollUp();

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/

document.addEventListener("DOMContentLoaded", initScrollActiveLink);

/*==================== DARK LIGHT THEME ====================*/

document.addEventListener("DOMContentLoaded", initTheme);

/*==================== SIGN IN AND SIGN UP VIEWS ====================*/

document.addEventListener("DOMContentLoaded", initAuthViews);

/*==================== PRODUCT STOCK OPERATIONS ====================*/

document.addEventListener("DOMContentLoaded", initProductStock);

/*==================== CUT REGISTRATION ====================*/

document.addEventListener("DOMContentLoaded", initCutRegistration);

/*==================== HAIRCUT SCHEDULING & SERVICE OPERATIONS ====================*/

document.addEventListener("DOMContentLoaded", initHaircutScheduling);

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
